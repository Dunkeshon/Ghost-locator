require("dotenv").config();
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const Ably = require("ably");
const QRCode = require("qrcode");
const os = require("os");

const PORT = process.env.PORT || 3000;

// --- Express + Socket.IO setup ---
const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static("public"));

// --- Ably subscription (server-side only) ---
const ably = new Ably.Realtime(process.env.ABLY_API_KEY);
const channel = ably.channels.get("motion");

channel.subscribe((msg) => {
  let data;

  // Handle binary (MQTT) or string payloads
  if (msg.data instanceof Uint8Array || msg.data instanceof ArrayBuffer) {
    const text = new TextDecoder().decode(
      msg.data instanceof ArrayBuffer ? new Uint8Array(msg.data) : msg.data
    );
    try { data = JSON.parse(text); } catch { return; }
  } else if (typeof msg.data === "string") {
    try { data = JSON.parse(msg.data); } catch { return; }
  } else {
    data = msg.data; // already an object
  }

  // Broadcast to every connected browser / phone
  io.emit("motion", data);
});

// --- Socket.IO connections ---
io.on("connection", (socket) => {
  console.log(`Client connected: ${socket.id}`);
  socket.on("disconnect", () => {
    console.log(`Client disconnected: ${socket.id}`);
  });
});

// --- QR code endpoint ---
function getLocalIP() {
  const interfaces = os.networkInterfaces();
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name]) {
      if (iface.family === "IPv4" && !iface.internal) {
        return iface.address;
      }
    }
  }
  return "localhost";
}

app.get("/qr", async (_req, res) => {
  const ip = getLocalIP();
  const url = `http://${ip}:${PORT}/receiver.html`;
  try {
    const qrDataUrl = await QRCode.toDataURL(url, { width: 300 });
    res.json({ url, qr: qrDataUrl });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// --- Start ---
server.listen(PORT, () => {
  const ip = getLocalIP();
  const url = `http://${ip}:${PORT}`;
  console.log(`\n  🚀  Server running at ${url}`);
  console.log(`  📱  Receiver page:   ${url}/receiver.html\n`);

  QRCode.toString(
    `${url}/receiver.html`,
    { type: "terminal", small: true },
    (err, qr) => {
      if (!err) {
        console.log("  Scan this QR code with your phone:\n");
        console.log(qr);
      }
    }
  );
});
