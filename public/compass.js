// ─── Ghost Locations ──────────────────────────────────────────────────────────
// Add more ghosts here following the same structure
const GHOSTS = [
  {
    id: 1,
    name: "Ghost #1",
    subtitle: "Campus West",
    lat: 46.0113267,
    lng: 8.9587053,
    preview: "https://streetviewpixels-pa.googleapis.com/v1/thumbnail?cb_client=maps_sv.tactile&w=600&h=300&panoid=yS095__gcWFub9XVN9h5Lw&yaw=231.76&pitch=-3.85",
    emoji: "👻"
  },
  {
    id: 2,
    name: "Ghost #2",
    subtitle: "Campus East",
    lat: 46.0122124,
    lng: 8.9641131,
    preview: "https://streetviewpixels-pa.googleapis.com/v1/thumbnail?cb_client=maps_sv.tactile&w=600&h=300&panoid=-QV1Uj7p2rn9m_aFXoy6cw&yaw=314.86&pitch=11.34",
    emoji: "👻"
  }
];

// ─── DOM refs ─────────────────────────────────────────────────────────────────
const needle          = document.getElementById("needle");
const ghostNeedle     = document.getElementById("ghost-needle");
const headingDisplay  = document.getElementById("value");
const btn             = document.getElementById("start");
const ghostListEl     = document.getElementById("ghost-list");
const ghostDetailEl   = document.getElementById("ghost-detail");
const ghostPreviewImg = document.getElementById("ghost-preview");
const ghostMetaName   = document.getElementById("ghost-meta-name");
const ghostMetaDist   = document.getElementById("ghost-meta-dist");
const ghostMetaBear   = document.getElementById("ghost-meta-bear");
const ghostHint       = document.getElementById("ghost-hint");
const gpsStatus       = document.getElementById("gps-status");
// EMF
const emfValueEl      = document.getElementById("emf-value");
const emfCard         = document.getElementById("emf-card");
const sensorsViewEl   = document.getElementById("sensors-view");
const emfPlotViewEl   = document.getElementById("emf-plot-view");
const plotCloseBtn    = document.getElementById("plot-close");
const emfCanvas       = document.getElementById("emf-canvas");
const emfCtx          = emfCanvas ? emfCanvas.getContext("2d") : null;

// ─── State ────────────────────────────────────────────────────────────────────
let smoothHeading    = null;
let smoothGhostAngle = null;
let userLat          = null;
let userLng          = null;
let selectedGhost    = null;

// EMF history (rolling buffer)
const EMF_MAX_SAMPLES = 100;
const emfHistory      = [];
let   plotVisible     = false;

// ─── Math helpers ─────────────────────────────────────────────────────────────

function smoothAngle(prev, next, factor) {
  const delta = ((next - prev + 540) % 360) - 180;
  return (prev + delta * factor + 360) % 360;
}

function getHeading(event) {
  if (event.webkitCompassHeading !== undefined && event.webkitCompassAccuracy !== -1) {
    return event.webkitCompassHeading;
  }
  if (event.alpha != null) return (360 - event.alpha) % 360;
  return null;
}

function haversine(lat1, lng1, lat2, lng2) {
  const R = 6371000;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function bearing(lat1, lng1, lat2, lng2) {
  const dLng  = (lng2 - lng1) * Math.PI / 180;
  const lat1R = lat1 * Math.PI / 180;
  const lat2R = lat2 * Math.PI / 180;
  const y = Math.sin(dLng) * Math.cos(lat2R);
  const x = Math.cos(lat1R) * Math.sin(lat2R) -
            Math.sin(lat1R) * Math.cos(lat2R) * Math.cos(dLng);
  return (Math.atan2(y, x) * 180 / Math.PI + 360) % 360;
}

function formatDist(m) {
  return m < 1000 ? `${Math.round(m)} m` : `${(m / 1000).toFixed(2)} km`;
}

// ─── EMF / Magnetometer ───────────────────────────────────────────────────────

function recordEMF(uT) {
  emfHistory.push(uT);
  if (emfHistory.length > EMF_MAX_SAMPLES) emfHistory.shift();
  emfValueEl.textContent = uT.toFixed(1) + " µT";
  if (plotVisible) drawEMFPlot();
}

function drawEMFPlot() {
  if (!emfCtx || emfHistory.length < 2) return;

  // Match canvas pixel size to its CSS size
  const W = emfCanvas.width  = emfCanvas.offsetWidth;
  const H = emfCanvas.height = emfCanvas.offsetHeight;

  const pad = { t: 10, r: 6, b: 18, l: 34 };
  const cw  = W - pad.l - pad.r;
  const ch  = H - pad.t - pad.b;

  emfCtx.clearRect(0, 0, W, H);

  // Compute Y range with a little margin
  const lo_raw = Math.min(...emfHistory);
  const hi_raw = Math.max(...emfHistory);
  const range  = hi_raw - lo_raw || 1;
  const lo     = lo_raw - range * 0.08;
  const hi     = hi_raw + range * 0.12;

  // ── Grid lines + Y labels ──
  const gridCount = 4;
  emfCtx.strokeStyle = "rgba(255,255,255,0.07)";
  emfCtx.lineWidth   = 1;
  emfCtx.font        = "9px system-ui";
  emfCtx.fillStyle   = "rgba(255,255,255,0.3)";
  emfCtx.textAlign   = "right";

  for (let i = 0; i <= gridCount; i++) {
    const gy  = pad.t + (ch / gridCount) * i;
    const val = hi - (hi - lo) * (i / gridCount);
    emfCtx.beginPath();
    emfCtx.moveTo(pad.l, gy);
    emfCtx.lineTo(pad.l + cw, gy);
    emfCtx.stroke();
    emfCtx.fillText(val.toFixed(0), pad.l - 3, gy + 3);
  }

  // ── X axis label ──
  emfCtx.fillStyle  = "rgba(255,255,255,0.2)";
  emfCtx.textAlign  = "left";
  emfCtx.font       = "8px system-ui";
  emfCtx.fillText("0", pad.l, H - 3);
  emfCtx.textAlign  = "right";
  emfCtx.fillText(`${emfHistory.length} samples`, pad.l + cw, H - 3);

  // ── Line + fill ──
  const toX = (i) => pad.l + (i / (EMF_MAX_SAMPLES - 1)) * cw;
  const toY = (v) => pad.t + ch - ((v - lo) / (hi - lo)) * ch;

  // Gradient stroke
  const grad = emfCtx.createLinearGradient(pad.l, 0, pad.l + cw, 0);
  grad.addColorStop(0, "rgba(176,110,255,0.4)");
  grad.addColorStop(1, "#b06eff");

  emfCtx.beginPath();
  emfHistory.forEach((v, i) => {
    // Plot from the right end of the buffer space
    const startIdx = EMF_MAX_SAMPLES - emfHistory.length;
    const xi = toX(startIdx + i);
    const yi = toY(v);
    i === 0 ? emfCtx.moveTo(xi, yi) : emfCtx.lineTo(xi, yi);
  });
  emfCtx.strokeStyle = grad;
  emfCtx.lineWidth   = 1.5;
  emfCtx.lineJoin    = "round";
  emfCtx.stroke();

  // Fill under line
  const lastX = toX(EMF_MAX_SAMPLES - 1);
  const firstX = toX(EMF_MAX_SAMPLES - emfHistory.length);
  emfCtx.lineTo(lastX, pad.t + ch);
  emfCtx.lineTo(firstX, pad.t + ch);
  emfCtx.closePath();
  emfCtx.fillStyle = "rgba(176,110,255,0.07)";
  emfCtx.fill();

  // ── Current value badge ──
  const last = emfHistory[emfHistory.length - 1];
  emfCtx.fillStyle = "#b06eff";
  emfCtx.font      = "bold 9px system-ui";
  emfCtx.textAlign = "right";
  emfCtx.fillText(last.toFixed(1) + " µT", W - pad.r, pad.t + 9);
}

// Toggle between sensor cards and EMF plot
emfCard.addEventListener("click", () => {
  plotVisible = true;
  sensorsViewEl.style.display    = "none";
  emfPlotViewEl.style.display    = "flex";
  drawEMFPlot();
});

plotCloseBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  plotVisible = false;
  emfPlotViewEl.style.display = "none";
  sensorsViewEl.style.display = "";
});

// Initialise phone magnetometer via Web Sensor API
function initMagnetometer() {
  if (typeof Magnetometer === "undefined") {
    emfValueEl.textContent = "N/A";
    console.warn("Magnetometer API not available on this device/browser.");
    return;
  }

  const startSensor = () => {
    const sensor = new Magnetometer({ frequency: 10 });

    sensor.addEventListener("reading", () => {
      const { x, y, z } = sensor;
      const magnitude = Math.sqrt(x * x + y * y + z * z); // µT
      recordEMF(magnitude);
    });

    sensor.addEventListener("error", (e) => {
      console.warn("Magnetometer error:", e.error.name, e.error.message);
      emfValueEl.textContent = "err";
    });

    sensor.start();
  };

  // Request permission if the Permissions API is available
  if (navigator.permissions) {
    navigator.permissions.query({ name: "magnetometer" })
      .then(result => {
        if (result.state !== "denied") startSensor();
        else emfValueEl.textContent = "denied";
      })
      .catch(() => startSensor()); // query not supported, just try
  } else {
    startSensor();
  }
}

// ─── Ghost list UI ────────────────────────────────────────────────────────────

function buildGhostList() {
  GHOSTS.forEach(ghost => {
    const card = document.createElement("div");
    card.className = "ghost-card";
    card.dataset.id = ghost.id;
    card.innerHTML = `
      <div class="ghost-card-emoji">${ghost.emoji}</div>
      <div class="ghost-card-info">
        <div class="ghost-card-name">${ghost.name}</div>
        <div class="ghost-card-sub">${ghost.subtitle}</div>
        <div class="ghost-card-dist" id="dist-${ghost.id}">— m</div>
      </div>
      <div class="ghost-card-arrow">›</div>
    `;
    card.addEventListener("click", () => selectGhost(ghost));
    ghostListEl.appendChild(card);
  });
}

function updateCardDistances() {
  if (userLat === null) return;
  GHOSTS.forEach(ghost => {
    const el = document.getElementById(`dist-${ghost.id}`);
    if (el) el.textContent = formatDist(haversine(userLat, userLng, ghost.lat, ghost.lng));
  });
}

function selectGhost(ghost) {
  selectedGhost = ghost;
  document.querySelectorAll(".ghost-card").forEach(c => c.classList.remove("selected"));
  const card = document.querySelector(`.ghost-card[data-id="${ghost.id}"]`);
  if (card) card.classList.add("selected");

  ghostPreviewImg.src = ghost.preview;
  ghostPreviewImg.style.display = "block";
  ghostMetaName.textContent = `${ghost.name} — ${ghost.subtitle}`;
  ghostDetailEl.classList.add("visible");
  ghostNeedle.style.opacity = "1";
  updateGhostDisplay();
}

// ─── Ghost compass logic ──────────────────────────────────────────────────────

function updateGhostDisplay() {
  if (!selectedGhost) return;

  if (userLat === null) {
    ghostMetaDist.textContent = "Waiting for GPS…";
    ghostMetaBear.textContent = "";
    ghostHint.textContent     = "No GPS signal";
    return;
  }

  const dist = haversine(userLat, userLng, selectedGhost.lat, selectedGhost.lng);
  const bear = bearing(userLat, userLng, selectedGhost.lat, selectedGhost.lng);

  ghostMetaDist.textContent = formatDist(dist) + " away";
  ghostMetaBear.textContent = `Bearing ${bear.toFixed(1)}°`;

  if (smoothGhostAngle === null) smoothGhostAngle = bear;
  smoothGhostAngle = smoothAngle(smoothGhostAngle, bear, 0.12);
  ghostNeedle.style.transform = `rotate(${smoothGhostAngle}deg)`;

  if (smoothHeading !== null) {
    let diff = (bear - smoothHeading + 360) % 360;
    if (diff > 180) diff -= 360;
    const dir = diff > 0 ? "RIGHT ›" : "‹ LEFT";
    ghostHint.textContent = `${formatDist(dist)}  ·  ${Math.abs(diff).toFixed(0)}° ${dir}`;
  } else {
    ghostHint.textContent = formatDist(dist);
  }
}

// ─── Compass ─────────────────────────────────────────────────────────────────

function onOrientation(event) {
  const heading = getHeading(event);
  if (heading == null) return;

  if (smoothHeading == null) smoothHeading = heading;
  smoothHeading = smoothAngle(smoothHeading, heading, 0.12);

  needle.style.transform     = `rotate(${smoothHeading}deg)`;
  headingDisplay.textContent = `Heading: ${smoothHeading.toFixed(1)}°`;

  updateGhostDisplay();
}

async function startCompass() {
  // Request true fullscreen on Android Chrome (requires a user gesture)
  if (document.documentElement.requestFullscreen) {
    document.documentElement.requestFullscreen().catch(() => {});
  } else if (document.documentElement.webkitRequestFullscreen) {
    document.documentElement.webkitRequestFullscreen();
  }

  if (
    typeof DeviceOrientationEvent !== "undefined" &&
    typeof DeviceOrientationEvent.requestPermission === "function"
  ) {
    const perm = await DeviceOrientationEvent.requestPermission();
    if (perm !== "granted") return;
  }
  window.addEventListener("deviceorientation", onOrientation, true);
  btn.style.display = "none";
}

btn.addEventListener("click", startCompass);

// ─── GPS (phone hardware via Geolocation API) ─────────────────────────────────

function initGPS() {
  if (!navigator.geolocation) {
    gpsStatus.textContent = "❌ GPS unavailable";
    return;
  }
  gpsStatus.textContent = "📡 Acquiring GPS…";
  navigator.geolocation.watchPosition(
    pos => {
      userLat = pos.coords.latitude;
      userLng = pos.coords.longitude;
      gpsStatus.textContent = `📍 ±${Math.round(pos.coords.accuracy)} m`;
      updateCardDistances();
      updateGhostDisplay();
    },
    err => {
      gpsStatus.textContent = "❌ GPS denied";
      console.warn("GPS error:", err.message);
    },
    { enableHighAccuracy: true, maximumAge: 5000, timeout: 20000 }
  );
}

// ─── Init ─────────────────────────────────────────────────────────────────────
buildGhostList();
initGPS();
initMagnetometer();

// ─── Ably: live sensor data from Arduino + vibrate command ────────────────────
(function () {
  const tempEl     = document.getElementById("temp-value");
  const humEl      = document.getElementById("humidity-value");
  const vibrateBtn = document.getElementById("vibrate-btn");

  fetch("/api/token")
    .then(r => r.json())
    .then(tokenRequest => {
      const ablyClient = new Ably.Realtime({
        authCallback: (params, cb) => cb(null, tokenRequest)
      });

      // Subscribe to Arduino sensor data
      const motionCh = ablyClient.channels.get("motion");
      motionCh.subscribe(msg => {
        let data;
        if (msg.data instanceof Uint8Array || msg.data instanceof ArrayBuffer) {
          const bytes = msg.data instanceof ArrayBuffer ? new Uint8Array(msg.data) : msg.data;
          try { data = JSON.parse(new TextDecoder().decode(bytes)); } catch { return; }
        } else if (typeof msg.data === "string") {
          try { data = JSON.parse(msg.data); } catch { return; }
        } else { data = msg.data; }

        if (data.temp !== undefined) tempEl.textContent = data.temp + " °C";
        if (data.hum  !== undefined) humEl.textContent  = data.hum  + " %";
        if (data.emf  !== undefined) {
          // Also feed EMF history plot (raw ADC value)
          recordEMF(data.emf);
        }
      });

      // Vibrate button → publish command to ESP32
      const vibrateCh = ablyClient.channels.get("vibrate");
      vibrateBtn.addEventListener("click", () => {
        vibrateCh.publish("cmd", "go", err => {
          if (!err) {
            vibrateBtn.textContent = "Sent! 📳";
            setTimeout(() => { vibrateBtn.textContent = "📳 Vibrate"; }, 1000);
          }
        });
      });
    })
    .catch(err => console.warn("Ably connect failed:", err));
})();
