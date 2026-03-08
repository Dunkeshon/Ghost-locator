const Ably = require("ably");

module.exports = async function handler(req, res) {
  // Only allow GET requests
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const client = new Ably.Rest(process.env.ABLY_API_KEY.trim());
    const tokenRequest = await client.auth.createTokenRequest({
      capability: {
        "motion":  ["subscribe"],          // receive sensor data from Arduino
        "vibrate": ["publish", "subscribe"], // send vibrate command to Arduino
        "encoder": ["subscribe"],           // receive encoder rotation events
        "buttons": ["subscribe"],           // receive dual button press events
        "power":   ["subscribe"],           // receive power on/off commands
        "sound":   ["subscribe"]            // receive sound sensor data from Arduino
      }
    });
    res.json(tokenRequest);
  } catch (err) {
    res.status(500).json({ error: "Failed to create token" });
  }
};
