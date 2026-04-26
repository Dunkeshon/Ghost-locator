# Ghost Locator



![image](./DOCS/image%205.png)

The Ghost Locator is an interactive system that bridges the physical and digital worlds. It uses an Arduino-based handheld client and a Web-based mobile interface to simulate a paranormal investigation tool. By leveraging real-time socket communication, the system syncs physical sensations (vibration, hardware switches) with digital data (GPS, Google Maps, and environmental sensors).

## Core Technologies

*   **Web Client:** HTML, CSS, JavaScript, hosted on Vercel.
*   **Hardware Client:** Arduino with Wi-Fi capabilities (ESP32)
*   **Communication Layer:** Ably Realtime (WebSockets) for low-latency Pub/Sub messaging.
*   **Geospatial:** Google Maps API

## System Architecture

The project follows a Peer-to-Peer messaging pattern brokered by Ably. Instead of a traditional server, both the Arduino and the Web Client act as "nodes" that publish and subscribe to specific data channels.

### Communication Channels (Ably Capabilities)

The system is partitioned into specific functional capabilities to ensure organized data flow:

```json
capability: {
  "vibrate": ["publish", "subscribe"], // send vibrate command to Arduino
  "encoder": ["subscribe"],           // receive encoder rotation events
  "buttons": ["subscribe"],           // receive dual button press events
  "power":   ["subscribe"],           // receive power on/off commands
  "sound":   ["subscribe"]            // receive sound sensor data from Arduino
}
```

## Web Interface Logic

The web client acts as the "Head-Up Display" (HUD) for the investigator. It handles the heavy computational logic, including distance checking and map rendering.

### 1. UI Navigation (Panel Management)

The UI is divided into three distinct functional layers, controlled by physical Arduino inputs:

*   **Panel 1 (Ghost Preview):** Displays target ghost data and Street View thumbnails. Switched via the Rotary Encoder.
*   **Panel 2 (Radar/Direction):** Shows proximity and directional data. Switched via Arduino Button 1.
*   **Panel 3 (Compass/Environmental):** Displays real-time plots for Temperature, Humidity, Sound, and EMP. Switched via Arduino Button 2.

### 2. Proximity Logic (The "Catch")

The browser runs a background check every 10 seconds to calculate the distance between the user’s current phone GPS coordinates and the target Ghost's coordinates.

*   **Threshold:** 30 meters.
*   **Action:** If in range, the web client publishes a command to Ably.
*   **Arduino Response:** Activates a 7-second vibration and LED flickering sequence.

### 3. Power State Sync

The physical On/Off switch on the Arduino mimics a hardware "cold boot."

*   **OFF State:** The web client applies an "off" overlay, simulating a dead screen.
*   **ON State:** Triggers a startup animation and sound effect before revealing the interface.

*(website screenshot placeholder)*

## Hardware Integration

The Arduino client serves as the physical interface, housing the sensors and haptic actuators.

### Hardware Components

*   **Inputs:** Rotary Encoder (navigation), 2x Push Buttons (panel switching), On/Off Switch (power state), temperature, humidity, Sound, EMP Sensors.
*   **Outputs:** Vibration Motors (haptic feedback), LED (visual alerts).
*   **Connectivity:** Wi-Fi module communicating via Ably’s MQTT (websocket)

## Google Maps Integration

### 1. Geolocation (lat & lng)

These coordinates represent the exact point in the real world where the ghost is located.

*   **Calculation:** Every 10 seconds, JS code uses the browser's `navigator.geolocation` to get the current position and compares it against these values.
*   **Proximity Trigger:** This is the data used to determine if the distance is < 30 meters, which then fires the vibrate command via Ably.

### 2. Street View Preview (preview)

Instead of a standard 2D top-down map, you are using the Street View Static API.

*   **Visual Context:** The preview URL fetches a pre-rendered image of the location.
*   **User Experience:** When the Rotary Encoder on the Arduino cycles to this ghost ID, this thumbnail is displayed on Panel 1. It gives the investigator a "visual lock" on the target’s physical environment.

### 3. Navigation & Orientation

When the user clicks the Compass on the web client, the system uses the lat and lng to:

*   Calculate a Heading (Bearing) from the phone's current position to the ghost.
*   Display the relative direction on the Radar Panel (Panel 2), helping the user physically navigate toward the target coordinates.

## Ghost Data Entry Example

```javascript
{ 
  id: 1, 
  name: "Ghost #1", 
  subtitle: "Loc. 46.0070, 8.9417", 
  lat: 46.0069733, 
  lng: 8.9416655, 
  preview: "https://streetviewpixels-pa.googleapis.com/v1/thumbnail?cb_client=maps_sv.tactile&w=600&h=400&panoid=C876M04a0ocL9PD1kC7obg&yaw=354.5324596328963&pitch=18.053470232479228", 
  zoom: "3a" 
}
```

![image](./DOCS/P1044783%201.png)


