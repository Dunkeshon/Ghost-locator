#include <DHT.h>
#include <Grove_Temperature_And_Humidity_Sensor.h>

#include <WiFi.h>
#include <WiFiClientSecure.h>
#include <PubSubClient.h>
#include "secrets.h"  // ⚠️ contains WiFi & Ably credentials (gitignored)


#define ON_OFF_SWITCH_PIN 2
#define TEMPERATURE_HUMIDITY 10
#define VIBRATOR_1 4   // D4 → GPIO4
#define VIBRATOR_2 7   // D7 → GPIO7

#define LED_PIN    11
#define DHTTYPE    DHT11
#define EMF_PIN    19   // KY-035 Hall Effect sensor → A2/D19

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
  pinMode(LED_PIN,   OUTPUT);
  pinMode(VIBRATOR_1, OUTPUT);
  pinMode(VIBRATOR_2, OUTPUT);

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

  // Switch: controls LED; returns early (no data send) when OFF
  int switchState = digitalRead(ON_OFF_SWITCH_PIN);
  if (switchState == LOW) {
    digitalWrite(LED_PIN, HIGH);
  } else {
    digitalWrite(LED_PIN, LOW);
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

  // ---- Publish real sensor data ----
  char payload[128];
  snprintf(payload, sizeof(payload),
           "{\"temp\":%.1f,\"hum\":%.1f,\"emf\":%d}",
           temp, hum, emfVal);

  bool ok = client.publish("motion", payload);
  Serial.println(payload);
  Serial.println(ok ? "OK" : "FAILED");

  delay(200);
}