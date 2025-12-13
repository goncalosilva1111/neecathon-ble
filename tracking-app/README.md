# Location Tracking App

This is a Next.js app for real-time location tracking using WiFi positioning.

## Setup

1. Install dependencies:
   ```
   npm install
   ```

2. Run the development server:
   ```
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## How it works

- The ESP8266 scans nearby WiFi networks and sends the data to a geolocation API to get latitude/longitude.
- The ESP8266 then POSTs the location to `/api/location` on this server.
- The server broadcasts the location via Socket.io to connected clients.
- The web app displays the location on a map in real-time.

## ESP8266 Code

You'll need to implement the ESP8266 code to:
1. Scan WiFi networks.
2. Send data to a geolocation service (e.g., Google Geolocation API).
3. POST the location to the server.

Example ESP8266 code snippet (using Arduino IDE):

```cpp
#include <ESP8266WiFi.h>
#include <ESP8266HTTPClient.h>
#include <WiFiClient.h>

// Replace with your WiFi credentials
const char* ssid = "your-ssid";
const char* password = "your-password";

// Server URL
const char* serverUrl = "http://your-server-ip:3000/api/location";

void setup() {
  Serial.begin(115200);
  WiFi.begin(ssid, password);
  while (WiFi.status() != WL_CONNECTED) {
    delay(1000);
  }
}

void loop() {
  // Scan WiFi networks
  int n = WiFi.scanNetworks();
  String json = "{ \"wifiAccessPoints\": [";
  for (int i = 0; i < n; ++i) {
    json += "{ \"macAddress\": \"" + WiFi.BSSIDstr(i) + "\", \"signalStrength\": " + String(WiFi.RSSI(i)) + " }";
    if (i < n - 1) json += ",";
  }
  json += "] }";

  // Send to geolocation API (e.g., Google)
  // You'll need an API key
  HTTPClient http;
  http.begin("https://www.googleapis.com/geolocation/v1/geolocate?key=YOUR_API_KEY");
  http.addHeader("Content-Type", "application/json");
  int httpResponseCode = http.POST(json);
  if (httpResponseCode > 0) {
    String response = http.getString();
    // Parse response to get lat/lng
    // Then send to our server
    HTTPClient http2;
    http2.begin(serverUrl);
    http2.addHeader("Content-Type", "application/json");
    http2.POST("{\"lat\": " + lat + ", \"lng\": " + lng + "}");
    http2.end();
  }
  http.end();

  delay(60000); // Update every minute
}
```

Note: You'll need to sign up for Google Geolocation API and get an API key. Also, ensure the ESP8266 can connect to the internet.