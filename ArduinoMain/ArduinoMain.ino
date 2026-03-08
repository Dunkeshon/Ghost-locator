#include <DHT.h>
#include <Grove_Temperature_And_Humidity_Sensor.h>

#include <WiFi.h>
#include <WiFiClientSecure.h>
#include <PubSubClient.h>
#include "secrets.h"  // ⚠️ contains WiFi & Ably credentials (gitignored)


#define ON_OFF_SWITCH_PIN 2
#define TEMPERATURE_HUMIDITY 10
#define VIBRATOR_1 3   
#define VIBRATOR_2 11   
#define LED_BLINK_PIN 8

// #define LED_PIN        13  // moved from D11 (D11 now used for encoder DT)
#define DHTTYPE        DHT11
#define EMF_PIN        19  // KY-035 Hall Effect sensor → A2/D19

// ── Grove Sound Sensor ─────────────────────────────
const int SOUND_PIN_ADC = A0;  // analog input pin - yellow wire (analog audio level)

// ── Grove Dual Button ──────────────────────────────
#define BUTTON_LEFT_PIN  13 // white wire
#define BUTTON_RIGHT_PIN 12 

int lastBtnLeft  = HIGH;
int lastBtnRight = HIGH;
unsigned long lastBtnLeftMs  = 0;
unsigned long lastBtnRightMs = 0;

// Button press buffer - record presses to send with next sensor data
String buttonBuffer = "";  // CSV string of button presses: "left,right,left"

// ── Non-blocking timing ─────────────────────────
unsigned long lastSensorReadMs = 0;
const unsigned long SENSOR_PUBLISH_INTERVAL = 200;  // 200ms publication cycle

unsigned long vibrateStartMs = 0;
boolean vibrateActive = false;

unsigned long lastLedBlinkMs = 0;
bool ledBlinkState = false;

// ── On/Off Switch ──────────────────────────────
int lastSwitchState = HIGH;
unsigned long lastSwitchChangeMs = 0;

// ── Grove Encoder ───────────────────────────────
#define ENCODER_CLK 7 
#define ENCODER_DT  4  

volatile int encoderState = 0;      // tracks previous state for noise rejection
volatile int encoderDelta = 0;      // +1 = CW, -1 = CCW
volatile unsigned long lastEncoderInt = 0;

// Quadrature encoder interrupt handler with state machine
// Prevents false triggers from button noise or mechanical bounce
void IRAM_ATTR onEncoderCLK() {
  unsigned long now = millis();
  // Only process if enough time has passed since last interrupt (10ms debounce)
  if (now - lastEncoderInt < 10) return;
  
  int clk = digitalRead(ENCODER_CLK);
  int dt = digitalRead(ENCODER_DT);
  int newState = (clk << 1) | dt;  // 4-state value: 00, 01, 10, 11
  
  // Quadrature state machine - only recognize valid transitions
  // This prevents single state flickers from generating false steps
  if (encoderState != newState) {
    if ((encoderState == 0 && newState == 1) ||  // 00 -> 01 (CW)
        (encoderState == 1 && newState == 3) ||  // 01 -> 11 (CW)
        (encoderState == 3 && newState == 2) ||  // 11 -> 10 (CW)
        (encoderState == 2 && newState == 0)) {  // 10 -> 00 (CW)
      encoderDelta++;
    }
    else if ((encoderState == 0 && newState == 2) ||  // 00 -> 10 (CCW)
             (encoderState == 2 && newState == 3) ||  // 10 -> 11 (CCW)
             (encoderState == 3 && newState == 1) ||  // 11 -> 01 (CCW)
             (encoderState == 1 && newState == 0)) {  // 01 -> 00 (CCW)
      encoderDelta--;
    }
    encoderState = newState;
    lastEncoderInt = now;
  }
}

DHT dht(TEMPERATURE_HUMIDITY, DHTTYPE);

// ---------------- WIFI ----------------
const char* ssid     = WIFI_SSID;
const char* password = WIFI_PASSWORD;

// ---------------- ABLY MQTT ----------------
const char* mqtt_host = "main.mqtt.ably.net";
const int   mqtt_port = 8883;
const char* mqtt_user = MQTT_USER;
const char* mqtt_pass = MQTT_PASS;

WiFiClientSecure secureClient;
PubSubClient     client(secureClient);

// ---- Vibrators helpers ----
void vibratorOn()  { digitalWrite(VIBRATOR_1, HIGH); digitalWrite(VIBRATOR_2, HIGH); }
void vibratorOff() { digitalWrite(VIBRATOR_1, LOW);  digitalWrite(VIBRATOR_2, LOW);  }

// Non-blocking vibration for 5 seconds - varying intensity handled in loop
void doVibrate() {
  vibrateStartMs = millis();
  vibrateActive = true;
  // Set last update in the past so it triggers immediately on first loop
  lastLedBlinkMs = millis() - 250; 
}

// ---- MQTT incoming message callback ----
void mqttCallback(char* topic, byte* payload, unsigned int length) {
  Serial.print("MQTT msg: "); Serial.println(topic);
  if (String(topic) == "vibrate") {
    Serial.println("Vibrating!");
    doVibrate();
  }
}

// ---- Connection helpers ----
unsigned long lastWifiCheckMs = 0;
bool wifiStarted = false;

void connectWifi() {
  if (WiFi.status() == WL_CONNECTED) {
    if (wifiStarted) {
      Serial.println(" connected!");
      Serial.println(WiFi.localIP());
      wifiStarted = false;
    }
    return;
  }

  unsigned long now = millis();
  if (!wifiStarted) {
    WiFi.begin(ssid, password);
    Serial.print("Connecting to WiFi");
    wifiStarted = true;
    lastWifiCheckMs = now;
  } else if (now - lastWifiCheckMs >= 500) {
    Serial.print(".");
    lastWifiCheckMs = now;
  }
}

unsigned long lastAblyConnectMs = 0;

void connectAbly() {
  if (WiFi.status() != WL_CONNECTED) return; // Wait for WiFi first
  if (client.connected()) return; // Already connected

  unsigned long now = millis();
  if (now - lastAblyConnectMs >= 2000 || lastAblyConnectMs == 0) {
    lastAblyConnectMs = now;
    if (lastAblyConnectMs == 0) lastAblyConnectMs = 1;

    Serial.print("Connecting to Ably MQTT...");
    if (client.connect("esp32-client", mqtt_user, mqtt_pass)) {
      Serial.println(" connected!");
      client.subscribe("vibrate");   // listen for vibrate commands from web app
    } else {
      Serial.print(" failed rc=");
      Serial.print(client.state());
      Serial.println(" — retry in 2s");
    }
  }
}

// ---- Setup ----
void setup() {
  pinMode(ON_OFF_SWITCH_PIN, INPUT_PULLUP);
  // pinMode(LED_PIN,   OUTPUT);
  pinMode(VIBRATOR_1, OUTPUT);
  pinMode(VIBRATOR_2, OUTPUT);
  pinMode(LED_BLINK_PIN, OUTPUT);
  digitalWrite(LED_BLINK_PIN, LOW); // Start with LED OFF until connected

  // Dual Button
  pinMode(BUTTON_LEFT_PIN,  INPUT);
  pinMode(BUTTON_RIGHT_PIN, INPUT);

  // Encoder
  pinMode(ENCODER_CLK, INPUT_PULLUP);
  pinMode(ENCODER_DT,  INPUT_PULLUP);
  attachInterrupt(digitalPinToInterrupt(ENCODER_CLK), onEncoderCLK, CHANGE);
  attachInterrupt(digitalPinToInterrupt(ENCODER_DT), onEncoderCLK, CHANGE);

  Serial.begin(9600);
  
  unsigned long startL = millis();
  while (millis() - startL < 1000) {
    // Wait using millis instead of blocking delay()
  }

  dht.begin();
  connectWifi();

  secureClient.setInsecure();
  client.setServer(mqtt_host, mqtt_port);
  client.setBufferSize(2048); // INCREASED FROM 1024 TO 2048 TO PREVENT PAYLOAD FAILURES
  client.setCallback(mqttCallback);  // register vibrate handler

  connectAbly();
}

// ---- Loop ----
void loop() {
  unsigned long now = millis();
  
  // Maintain connections robustly at the very start of the loop
  connectWifi();
  if (WiFi.status() == WL_CONNECTED) {
    connectAbly();
    if (client.connected()) {
      client.loop(); // Handle Keep-Alives and incoming messages
    }
  }

  // ── Dual Button (Active LOW): detect HIGH -> LOW transition ──
  int btnLeft = digitalRead(BUTTON_LEFT_PIN);
  int btnRight = digitalRead(BUTTON_RIGHT_PIN);

  if (btnLeft == LOW && lastBtnLeft == HIGH && (now - lastBtnLeftMs > 50)) {
    // Record button press in buffer instead of publishing immediately
    if (buttonBuffer.length() > 0) buttonBuffer += ",";
    buttonBuffer += "left";
    Serial.println("btn: left BUFFERED");
    lastBtnLeftMs = now;
  }
  if (btnRight == LOW && lastBtnRight == HIGH && (now - lastBtnRightMs > 50)) {
    // Record button press in buffer instead of publishing immediately
    if (buttonBuffer.length() > 0) buttonBuffer += ",";
    buttonBuffer += "right";
    Serial.println("btn: right BUFFERED");
    lastBtnRightMs = now;
  }
  lastBtnLeft = btnLeft;
  lastBtnRight = btnRight;
  
  // ── Encoder ──
  int delta = 0;
  noInterrupts();
  delta = encoderDelta;
  encoderDelta = 0;
  interrupts();

  if (delta != 0 && client.connected()) {
    const char* dir = (delta > 0) ? "right" : "left";
    bool ok = client.publish("encoder", dir);
    Serial.print("encoder: "); Serial.print(dir);
    Serial.println(ok ? " OK" : " FAILED");
  }

  // Switch: send power on/off commands to Ably
  int switchState = digitalRead(ON_OFF_SWITCH_PIN);
  
  // Detect state change with debounce
  if (switchState != lastSwitchState && millis() - lastSwitchChangeMs > 100) {
    lastSwitchChangeMs = millis();
    lastSwitchState = switchState;
    
    if (client.connected()) {
      const char* cmd = (switchState == LOW) ? "on" : "off";
      bool ok = client.publish("power", cmd);
      Serial.print("power: "); Serial.print(cmd);
      Serial.println(ok ? " OK" : " FAILED");
    }
  }

  if (switchState == LOW) {
    // Power is ON - Execute vibrator logic and read sensors
    
    // Set LED to ON by default if connected to Ably (when not vibrating)
    if (!vibrateActive) {
      if (client.connected()) {
        digitalWrite(LED_BLINK_PIN, HIGH);
      } else {
        digitalWrite(LED_BLINK_PIN, LOW);
      }
    }

    // Handle vibrator timeout (non-blocking)
    if (vibrateActive) {
      if (now - vibrateStartMs >= 5000) { // 5 seconds duration
        digitalWrite(VIBRATOR_1, LOW);
        digitalWrite(VIBRATOR_2, LOW);
        digitalWrite(LED_BLINK_PIN, client.connected() ? HIGH : LOW); // Return to default based on connection
        vibrateActive = false;
      } else {
        // Blink 2 times a second (250ms ON, 250ms OFF)
        if (now - lastLedBlinkMs >= 250) {
          lastLedBlinkMs = now;
          ledBlinkState = !ledBlinkState;
          
          if (ledBlinkState) {
            digitalWrite(VIBRATOR_1, HIGH);
            digitalWrite(VIBRATOR_2, HIGH);
            digitalWrite(LED_BLINK_PIN, HIGH);
          } else {
            digitalWrite(VIBRATOR_1, LOW);
            digitalWrite(VIBRATOR_2, LOW);
            digitalWrite(LED_BLINK_PIN, LOW);
          }
        }
      }
    }
    
  } else {
    // Power is OFF - don't read sensors, turn off devices
    if (vibrateActive) {
      digitalWrite(VIBRATOR_1, LOW);
      digitalWrite(VIBRATOR_2, LOW);
      vibrateActive = false;
    }
    digitalWrite(LED_BLINK_PIN, LOW); // LED always OFF when switch is OFF
    return;
  }

  // ---- Non-blocking sensor read and publish cycle (200ms interval) ----
  if (now - lastSensorReadMs >= SENSOR_PUBLISH_INTERVAL) {
    lastSensorReadMs = now;
    
    // ---- Read sensors ----
    float temp_hum_val[2] = {0};
    float temp = 0, hum = 0;
    if (!dht.readTempAndHumidity(temp_hum_val)) {
      hum  = temp_hum_val[0];
      temp = temp_hum_val[1];
    }
    int emfVal = analogRead(EMF_PIN);
    int soundVal = analogRead(SOUND_PIN_ADC);  // Read analog output from sound sensor

    // ---- Publish real sensor data ----
    if (client.connected()) {
      char payload[128];
      snprintf(payload, sizeof(payload),
               "{\"temp\":%.1f,\"hum\":%.1f,\"emf\":%d,\"sound\":%d}",
               temp, hum, emfVal, soundVal);

      bool ok2 = client.publish("motion", payload);
      Serial.print(payload);
      Serial.println(ok2 ? " OK" : " FAILED");

      // ---- Publish any buffered buttons to buttons channel ----
      if (buttonBuffer.length() > 0) {
        bool okBtn = client.publish("buttons", buttonBuffer.c_str());
        Serial.print("Buttons sent: ");
        Serial.print(buttonBuffer);
        Serial.println(okBtn ? " OK" : " FAILED");
        if (okBtn) {
           buttonBuffer = "";  // Clear buffer only on successful send
        }
      }
    }
  }
}