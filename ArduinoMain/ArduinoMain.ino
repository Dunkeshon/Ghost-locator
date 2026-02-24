#include <DHT.h>
#include <Grove_Temperature_And_Humidity_Sensor.h>

#include <WiFi.h>
#include <WiFiClientSecure.h>
#include <PubSubClient.h>
#include "secrets.h"  // ⚠️ contains WiFi & Ably credentials (gitignored)


#define ON_OFF_SWITCH_PIN 2
#define TEMPERATURE_HUMIDITY 10
#define LED_PIN 11
#define DHTTYPE DHT11

DHT dht(TEMPERATURE_HUMIDITY, DHTTYPE);

// ---------------- WIFI ----------------
const char* ssid     = WIFI_SSID;
const char* password = WIFI_PASSWORD;

// ---------------- ABLY MQTT (OFFICIAL) ----------------
const char* mqtt_host = "main.mqtt.ably.net";
const int   mqtt_port = 8883;

const char* mqtt_user = MQTT_USER;
const char* mqtt_pass = MQTT_PASS;

WiFiClientSecure secureClient;
PubSubClient client(secureClient);





//  fake number for test
int alphaVal = 0;   // 0..359
int betaVal  = -90; // -90..90
int gammaVal = -90; // -90..90

void connectWifi() {
  WiFi.begin(ssid, password);
  Serial.print("Connecting to WiFi");
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.println(" connected!");
  Serial.print("IP: ");
  Serial.println(WiFi.localIP());
}

void connectAbly() {
  while (!client.connected()) {
    Serial.print("Connecting to Ably MQTT...");
    if (client.connect("esp32-client", mqtt_user, mqtt_pass)) {
      Serial.println(" connected!");
    } else {
      Serial.print(" failed, rc=");
      Serial.print(client.state());
      Serial.println(" retrying in 2 seconds...");
      delay(2000);
    }
  }
}

void setup() {

  pinMode(ON_OFF_SWITCH_PIN, INPUT_PULLUP);  // low-on, High - off 
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(9600);
  delay(1000);

  Wire.begin();
  dht.begin();

  connectWifi();

  // per test (in produzione: CA cert)
  secureClient.setInsecure();

  client.setServer(mqtt_host, mqtt_port);
  client.setBufferSize(1024);

  connectAbly();
}

void loop() {
//-------------on/off--------------
  int onOffswitchState = digitalRead(ON_OFF_SWITCH_PIN);
  
  if (onOffswitchState == LOW) {
    Serial.println("Switch is ON");
    digitalWrite(LED_PIN, HIGH);
  } else {
    Serial.println("Switch is OFF");
    digitalWrite(LED_PIN, LOW);
    return;
  }
  delay(100);

//-------------temperature & humidity--------------
  float temp_hum_val[2] = {0};
  if (!dht.readTempAndHumidity(temp_hum_val)) {
    Serial.print("Humidity: ");
    Serial.print(temp_hum_val[0]);
    Serial.print(" %\t");
    Serial.print("Temperature: ");
    Serial.print(temp_hum_val[1]);
    Serial.println(" *C");
  } else {
    Serial.println("Failed to get temperature and humidity value.");
  }


  if (!client.connected()) connectAbly();
  client.loop();

  // JSON (string)
  char payload[128];
  snprintf(payload, sizeof(payload),
           "{\"alpha\":%d,\"beta\":%d,\"gamma\":%d}",
           alphaVal, betaVal, gammaVal);

  bool ok = client.publish("motion", payload);

  Serial.print("Sent: ");
  Serial.println(payload);
  Serial.println(ok ? "OK" : "FAILED");

  // fake data
  alphaVal = (alphaVal + 10) % 360;

  betaVal += 5;
  if (betaVal > 90) betaVal = -90;

  gammaVal += 7;
  if (gammaVal > 90) gammaVal = -90;

  delay(200); 
}