// Connect to Ably via token from serverless function
fetch("/api/token")
  .then(function (r) { return r.json(); })
  .then(function (tokenRequest) {
    var client = new Ably.Realtime({
      authCallback: function (params, cb) { cb(null, tokenRequest); }
    });

    // ── Subscribe to sensor data ──────────────────────────────────────────
    var motionChannel = client.channels.get("motion");

    motionChannel.subscribe(function (msg) {
      var data;

      // Handle binary (MQTT) or string payloads
      if (msg.data instanceof Uint8Array || msg.data instanceof ArrayBuffer) {
        var bytes = msg.data instanceof ArrayBuffer ? new Uint8Array(msg.data) : msg.data;
        try { data = JSON.parse(new TextDecoder().decode(bytes)); } catch (e) { return; }
      } else if (typeof msg.data === "string") {
        try { data = JSON.parse(msg.data); } catch (e) { return; }
      } else {
        data = msg.data;
      }

      document.getElementById("val-temp").textContent = data.temp !== undefined ? data.temp + " °C" : "—";
      document.getElementById("val-hum").textContent  = data.hum  !== undefined ? data.hum  + " %"  : "—";
      document.getElementById("val-emf").textContent  = data.emf  !== undefined ? data.emf  + " raw" : "—";
    });

    // ── Publish vibrate command ───────────────────────────────────────────
    var vibrateChannel = client.channels.get("vibrate");

    document.getElementById("vibrate-btn").addEventListener("click", function () {
      vibrateChannel.publish("cmd", "go", function (err) {
        var btn = document.getElementById("vibrate-btn");
        if (err) {
          console.error("Vibrate publish failed:", err);
        } else {
          btn.textContent = "Sent! 📳";
          setTimeout(function () { btn.textContent = "⚡ Vibrate"; }, 1000);
        }
      });
    });

    client.connection.on("connected", function () {
      document.getElementById("status").textContent = "Connected ✓";
    });
    client.connection.on("disconnected", function () {
      document.getElementById("status").textContent = "Disconnected";
    });
  })
  .catch(function (err) {
    document.getElementById("status").textContent = "Connection failed: " + err.message;
  });
