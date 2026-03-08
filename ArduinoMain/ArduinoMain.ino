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

// Full-power vibration for 1 second
void doVibrate() {
  digitalWrite(VIBRATOR_1, HIGH);
  digitalWrite(VIBRATOR_2, HIGH);
  delay(1000);
  digitalWrite(VIBRATOR_1, LOW);
  digitalWrite(VIBRATOR_2, LOW);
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
void connectWifi() {
  WiFi.begin(ssid, password);
  Serial.print("Connecting to WiFi");
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.println(" connected!");
  Serial.println(WiFi.localIP());
}

void connectAbly() {
  while (!client.connected()) {
    Serial.print("Connecting to Ably MQTT...");
    if (client.connect("esp32-client", mqtt_user, mqtt_pass)) {
      Serial.println(" connected!");
      client.subscribe("vibrate");   // listen for vibrate commands from web app
    } else {
      Serial.print(" failed rc=");
      Serial.print(client.state());
      Serial.println(" — retry in 2s");
      delay(2000);
    }
  }
}

// ---- Setup ----
void setup() {
  pinMode(ON_OFF_SWITCH_PIN, INPUT_PULLUP);
  // pinMode(LED_PIN,   OUTPUT);
  pinMode(VIBRATOR_1, OUTPUT);
  pinMode(VIBRATOR_2, OUTPUT);

  // Dual Button
  pinMode(BUTTON_LEFT_PIN,  INPUT);
  pinMode(BUTTON_RIGHT_PIN, INPUT);

  // Encoder
  pinMode(ENCODER_CLK, INPUT_PULLUP);
  pinMode(ENCODER_DT,  INPUT_PULLUP);
  attachInterrupt(digitalPinToInterrupt(ENCODER_CLK), onEncoderCLK, CHANGE);
  attachInterrupt(digitalPinToInterrupt(ENCODER_DT), onEncoderCLK, CHANGE);

  Serial.begin(9600);
  delay(1000);

  dht.begin();
  connectWifi();

  secureClient.setInsecure();
  client.setServer(mqtt_host, mqtt_port);
  client.setBufferSize(1024);
  client.setCallback(mqttCallback);  // register vibrate handler

  connectAbly();
}

// ---- Loop ----
void loop() {
  // Always handle incoming MQTT messages (vibrate command works even if switch OFF)
  if (!client.connected()) connectAbly();
  client.loop();

  // ── Dual Button (Active LOW): detect HIGH -> LOW transition ──
  unsigned long now = millis();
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

  if (delta != 0) {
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
    
    const char* cmd = (switchState == LOW) ? "on" : "off";
    bool ok = client.publish("power", cmd);
    Serial.print("power: "); Serial.print(cmd);
    Serial.println(ok ? " OK" : " FAILED");
  }

  if (switchState == LOW) {
    // Power is ON - continue to read sensors
  } else {
    // Power is OFF - don't read sensors
    return;
  }

  delay(100);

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
  char payload[128];
  snprintf(payload, sizeof(payload),
           "{\"temp\":%.1f,\"hum\":%.1f,\"emf\":%d,\"sound\":%d}",
           temp, hum, emfVal, soundVal);

  bool ok2 = client.publish("motion", payload);
  Serial.println(payload);

  // ---- Publish any buffered buttons to buttons channel ----
  if (buttonBuffer.length() > 0) {
    bool okBtn = client.publish("buttons", buttonBuffer.c_str());
    Serial.print("Buttons sent: ");
    Serial.print(buttonBuffer);
    Serial.println(okBtn ? " OK" : " FAILED");
    buttonBuffer = "";  // Clear buffer after sending
  }
  Serial.println(ok2 ? "OK" : "FAILED");

  delay(200);
}