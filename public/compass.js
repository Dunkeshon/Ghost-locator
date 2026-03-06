// ─── Ghost Locations ──────────────────────────────────────────────────────────
const GHOSTS = [
  {
    id: 1, name: "Ghost #1", subtitle: "Loc. 46.0070, 8.9417",
    lat: 46.0069733, lng: 8.9416655,
    preview: "https://streetviewpixels-pa.googleapis.com/v1/thumbnail?cb_client=maps_sv.tactile&w=600&h=400&panoid=C876M04a0ocL9PD1kC7obg&yaw=6.33&pitch=23.28",
    emoji: "👻"
  },
  {
    id: 2, name: "Ghost #2", subtitle: "Loc. 46.0060, 8.9622",
    lat: 46.0059688, lng: 8.9621567,
    preview: "https://streetviewpixels-pa.googleapis.com/v1/thumbnail?cb_client=maps_sv.tactile&w=600&h=400&panoid=EEemGWDN4jnh66SYy3RPtQ&yaw=168.82&pitch=0",
    emoji: "👻"
  },
  {
    id: 3, name: "Ghost #3", subtitle: "Loc. 46.0035, 8.9532",
    lat: 46.0035446, lng: 8.9531922,
    preview: "https://streetviewpixels-pa.googleapis.com/v1/thumbnail?cb_client=maps_sv.tactile&w=600&h=400&panoid=pbKP7orCwXQjdpk4cE57XA&yaw=114.02&pitch=10.80",
    emoji: "👻"
  },
  {
    id: 4, name: "Ghost #4", subtitle: "Lugano",
    lat: 46.0072439, lng: 8.9569184,
    preview: "https://streetviewpixels-pa.googleapis.com/v1/thumbnail?cb_client=maps_sv.tactile&w=600&h=400&panoid=GBseE__rWjpYAsvOirv2Yg&yaw=60.87&pitch=11.73",
    emoji: "👻"
  },
  {
    id: 5, name: "Ghost #5", subtitle: "MANOR Lugano A",
    lat: 46.0053068, lng: 8.9507561,
    preview: "https://streetviewpixels-pa.googleapis.com/v1/thumbnail?cb_client=maps_sv.tactile&w=600&h=400&panoid=MENV8Va9cWJ0Ky1qcApbWg&yaw=91.50&pitch=30.36",
    emoji: "👻"
  },
  {
    id: 6, name: "Ghost #6", subtitle: "MANOR Lugano B",
    lat: 46.005871, lng: 8.9507157,
    preview: "https://streetviewpixels-pa.googleapis.com/v1/thumbnail?cb_client=maps_sv.tactile&w=600&h=400&panoid=b8nkygchB692WVfsDJxaDg&yaw=27.81&pitch=21.06",
    emoji: "👻"
  },
  {
    id: 7, name: "Ghost #7", subtitle: "Loc. 45.9911, 8.9491",
    lat: 45.9910583, lng: 8.9491009,
    preview: "https://streetviewpixels-pa.googleapis.com/v1/thumbnail?cb_client=maps_sv.tactile&w=600&h=400&panoid=glcYjfi_YOEhVGnz1wA6-Q&yaw=227.69&pitch=4.03",
    emoji: "👻"
  },
  {
    id: 8, name: "Ghost #8", subtitle: "Loc. 46.0008, 8.9498",
    lat: 46.0008077, lng: 8.9497536,
    preview: "https://streetviewpixels-pa.googleapis.com/v1/thumbnail?cb_client=maps_sv.tactile&w=600&h=400&panoid=MQkGJ4JfSJMOfrxChw3L5g&yaw=81.62&pitch=-4.83",
    emoji: "👻"
  },
  {
    id: 9, name: "Ghost #9", subtitle: "Loc. 46.0015, 8.9499",
    lat: 46.0015176, lng: 8.9499249,
    preview: "https://streetviewpixels-pa.googleapis.com/v1/thumbnail?cb_client=maps_sv.tactile&w=600&h=400&panoid=s-EOf1nOnyEjfN5p9cEcSg&yaw=128.85&pitch=15.01",
    emoji: "👻"
  },
  {
    id: 10, name: "Ghost #10", subtitle: "Loc. 46.0115, 8.9550",
    lat: 46.0115374, lng: 8.9549663,
    preview: "https://streetviewpixels-pa.googleapis.com/v1/thumbnail?cb_client=maps_sv.tactile&w=600&h=400&panoid=2ELPizgumNk6EbUdo6jYvw&yaw=336.39&pitch=17.18",
    emoji: "👻"
  },
  {
    id: 11, name: "Ghost #11", subtitle: "Saceba, Morbio Inferiore",
    lat: 45.8550783, lng: 9.012394,
    preview: "https://lh3.googleusercontent.com/gpms-cs-s/AFfmt2YbJ9ClQ3dCbRo8FOvFRn4kiBJHg7_ZycefX1Z_RI6aJkUAbAXb8AtY95ea8bxLAXo054ESWhT7960JAC0PJV4YH8GQMyMgX2QCFGwikEWKWWsN3qCvHpcX-2iGNyR4ImB4_qHEvg=w600-h400-k-no-pi-3.92-ya30.94-ro0-fo100",
    emoji: "👻"
  }
];

// ─── DOM refs ─────────────────────────────────────────────────────────────────
const compassCanvas    = document.getElementById("compass-canvas");
const compassCtx       = compassCanvas.getContext("2d");
const radarCanvas      = document.getElementById("radar-canvas");
const radarCtx         = radarCanvas.getContext("2d");
const pager            = document.getElementById("pager");
const screenLeft       = document.getElementById("screen-left");
const screenCenter     = document.getElementById("screen-center");
const screenRight      = document.getElementById("screen-right");
const gpsStatus        = document.getElementById("gps-status");
const ghostListEl      = document.getElementById("ghost-list");
const ghostPreviewImg  = document.getElementById("ghost-preview");
const ghostHint        = document.getElementById("ghost-hint");
const ghostDistDisplay = document.getElementById("ghost-dist-display");
const emfValueEl       = document.getElementById("emf-value");
const compassWrap      = document.getElementById("compass-wrap");
const compassTapHint   = document.getElementById("compass-tap-hint");
const plotWrap         = document.getElementById("plot-wrap");
const plotCanvas       = document.getElementById("plot-canvas");
const plotCtx          = plotCanvas.getContext("2d");
const plotLabel        = document.getElementById("plot-label");
const radarWrap        = document.getElementById("radar-wrap");
const freqWrap         = document.getElementById("freq-wrap");
const freqCanvas       = document.getElementById("freq-canvas");
const freqCtx          = freqCanvas.getContext("2d");
const freqLabel        = document.getElementById("freq-label");

// ─── State ────────────────────────────────────────────────────────────────────
let smoothHeading    = null;
let smoothGhostAngle = null;
let userLat          = null;
let userLng          = null;
let selectedGhost    = null;
let sweepAngle       = 0;
let previousSweepAngle = 0;
let ghostLastSeen    = 0;
let ghostBlipX       = null;  // frozen canvas X when swept
let ghostBlipY       = null;  // frozen canvas Y when swept
let compassActive    = false;

// ─── Audio: Web Audio API (reliable on mobile) ───────────────────────────────
let audioCtx = null;
let sonarBuffer = null;

function ensureAudioCtx() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    fetch("freesound_community-sonar-ping-95840.mp3")
      .then(r => r.arrayBuffer())
      .then(ab => audioCtx.decodeAudioData(ab))
      .then(buf => { sonarBuffer = buf; })
      .catch(e => console.warn("Sonar load failed:", e));
  }
  if (audioCtx.state === "suspended") audioCtx.resume();
}

function playSonar() {
  if (!audioCtx || !sonarBuffer) return;
  const src = audioCtx.createBufferSource();
  src.buffer = sonarBuffer;
  src.connect(audioCtx.destination);
  src.start(0);
}

// Unlock AudioContext on first user interaction
document.addEventListener("click",      () => ensureAudioCtx(), { passive: true });
document.addEventListener("touchstart", () => ensureAudioCtx(), { passive: true });

let radarSpeed = 1.08; 

// ─── Screen 3 State (0=Compass, 1=Temp, 2=Humidity, 3=EMF) ─────────
let rightScreenMode = 0;
const MAX_HISTORY = 50;
const history = { temp: [], hum: [], emf: [] };
function pushHistory(arr, val) {
  if (typeof val !== 'number') return;
  arr.push(val);
  if (arr.length > MAX_HISTORY) arr.shift();
}

// ─── Math helpers ─────────────────────────────────────────────────────────────
function smoothAngle(prev, next, factor) {
  const delta = ((next - prev + 540) % 360) - 180;
  return (prev + delta * factor + 360) % 360;
}
function getHeading(e) {
  if (e.webkitCompassHeading !== undefined && e.webkitCompassAccuracy !== -1) return e.webkitCompassHeading;
  if (e.alpha != null) return (360 - e.alpha) % 360;
  return null;
}
function haversine(lat1, lng1, lat2, lng2) {
  const R = 6371000, dLat = (lat2-lat1)*Math.PI/180, dLng = (lng2-lng1)*Math.PI/180;
  const a = Math.sin(dLat/2)**2 + Math.cos(lat1*Math.PI/180)*Math.cos(lat2*Math.PI/180)*Math.sin(dLng/2)**2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
}
function bearing(lat1, lng1, lat2, lng2) {
  const dLng = (lng2-lng1)*Math.PI/180, lat1R = lat1*Math.PI/180, lat2R = lat2*Math.PI/180;
  return (Math.atan2(Math.sin(dLng)*Math.cos(lat2R), Math.cos(lat1R)*Math.sin(lat2R)-Math.sin(lat1R)*Math.cos(lat2R)*Math.cos(dLng))*180/Math.PI+360)%360;
}
function formatDist(m) { return m < 1000 ? `${Math.round(m)} m` : `${(m/1000).toFixed(2)} km`; }

// ─── Canvas: Compass rose ─────────────────────────────────────────────────────
function drawCompass() {
  const W    = compassCanvas.width  = compassCanvas.offsetWidth;
  const H    = compassCanvas.height = compassCanvas.offsetHeight;
  const maxR = Math.min(W,H)/2 - 6;
  const cx   = W - maxR - 6, cy = H/2;  // same centre as before

  compassCtx.clearRect(0, 0, W, H);
  compassCtx.fillStyle = "#000";
  compassCtx.fillRect(0, 0, W, H);

  const heading    = smoothHeading || 0;
  const hdgRad     = heading * Math.PI / 180;
  const ACCENT     = "#B4D237";
  const R          = maxR * 0.60;   // ring outer radius (leaves room for outer labels)
  const ringThick  = R * 0.34;      // thick band
  const ringMidR   = R - ringThick / 2;

  // ── Rotating layer: ticks + degree labels ─────────────────────────────────
  compassCtx.save();
  compassCtx.translate(cx, cy);
  compassCtx.rotate(-hdgRad);

  for (let a = 0; a < 360; a += 10) {
    const rad   = (a - 90) * Math.PI / 180;
    const cos   = Math.cos(rad), sin = Math.sin(rad);
    const major = a % 30 === 0;
    const tIn   = R + 4;
    const tOut  = R + (major ? 20 : 11);
    compassCtx.strokeStyle = major ? ACCENT : "rgba(180,210,55,.45)";
    compassCtx.lineWidth   = major ? 2 : 1;
    compassCtx.beginPath();
    compassCtx.moveTo(tIn * cos,  tIn * sin);
    compassCtx.lineTo(tOut * cos, tOut * sin);
    compassCtx.stroke();

    if (major) {
      const lR = R + 34;
      compassCtx.save();
      compassCtx.translate(lR * cos, lR * sin);
      compassCtx.rotate(rad + Math.PI / 2);
      compassCtx.fillStyle    = (a % 90 === 0) ? ACCENT : "#6B8A1E";
      compassCtx.font         = `${Math.max(8, R * 0.10)}px system-ui`;
      compassCtx.textAlign    = "center";
      compassCtx.textBaseline = "middle";
      compassCtx.fillText(a + "°", 0, 0);
      compassCtx.restore();
    }
  }

  compassCtx.restore();

  // ── Main ring ─────────────────────────────────────────────────────────────
  compassCtx.beginPath();
  compassCtx.arc(cx, cy, ringMidR, 0, Math.PI * 2);
  compassCtx.strokeStyle = ACCENT;
  compassCtx.lineWidth   = ringThick;
  compassCtx.stroke();

  // ── Ghost dot on ring surface ─────────────────────────────────────────────
  if (selectedGhost && userLat !== null) {
    const ghostBear = bearing(userLat, userLng, selectedGhost.lat, selectedGhost.lng);
    const relRad    = (ghostBear - heading - 90) * Math.PI / 180;
    const dotX      = cx + ringMidR * Math.cos(relRad);
    const dotY      = cy + ringMidR * Math.sin(relRad);
    compassCtx.fillStyle = "#ffcc00";
    compassCtx.beginPath();
    compassCtx.arc(dotX, dotY, Math.max(5, R * 0.07), 0, Math.PI * 2);
    compassCtx.fill();
  }

  // ── Fixed cardinal labels (N/S/E/W unchanged by heading) ─────────────────
  const cardR = maxR * 0.94;
  [["N",0,"#ff3333"],["E",90,"#B7B4AC"],["S",180,"#B7B4AC"],["W",270,"#B7B4AC"]].forEach(([lbl,deg,col]) => {
    const rad = (deg - 90) * Math.PI / 180;
    compassCtx.fillStyle    = col;
    compassCtx.font         = `bold ${Math.max(12, maxR * 0.14)}px system-ui`;
    compassCtx.textAlign    = "center";
    compassCtx.textBaseline = "middle";
    compassCtx.fillText(lbl, cx + cardR * Math.cos(rad), cy + cardR * Math.sin(rad));
  });

  // ── Centre: heading value + direction name ────────────────────────────────
  const dirs   = ["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"];
  const dirStr = dirs[Math.round(heading / 22.5) % 16];
  compassCtx.textAlign    = "center";
  compassCtx.textBaseline = "middle";
  compassCtx.fillStyle = ACCENT;
  compassCtx.font      = `bold ${Math.max(16, R * 0.30)}px system-ui`;
  compassCtx.fillText(`${Math.round(heading)}°`, cx, cy - R * 0.07);
  compassCtx.font      = `${Math.max(11, R * 0.16)}px system-ui`;
  compassCtx.fillText(dirStr, cx, cy + R * 0.22);
}


// ─── Canvas: Radar ────────────────────────────────────────────────────────────
function drawRadar() {
  const W = radarCanvas.width  = radarCanvas.offsetWidth;
  const H = radarCanvas.height = radarCanvas.offsetHeight;
  const cx = W/2, cy = H/2, R = Math.min(W,H)/2 - 10;

  radarCtx.clearRect(0, 0, W, H);
  radarCtx.fillStyle = "#000a05"; radarCtx.fillRect(0, 0, W, H);

  // Grid circles
  radarCtx.strokeStyle = "rgba(0,140,70,.45)"; radarCtx.lineWidth = 1;
  for (let i = 1; i <= 4; i++) {
    radarCtx.beginPath(); radarCtx.arc(cx, cy, R * i/4, 0, Math.PI*2); radarCtx.stroke();
  }
  // Grid radials
  for (let a = 0; a < 360; a += 30) {
    const rad = (a - 90) * Math.PI / 180;
    radarCtx.beginPath();
    radarCtx.moveTo(cx, cy);
    radarCtx.lineTo(cx + R * Math.cos(rad), cy + R * Math.sin(rad));
    radarCtx.stroke();
  }
  // Outer rim
  radarCtx.strokeStyle = "rgba(0,200,100,.75)"; radarCtx.lineWidth = 1.5;
  radarCtx.beginPath(); radarCtx.arc(cx, cy, R, 0, Math.PI*2); radarCtx.stroke();

  // Degree ticks on rim
  for (let a = 0; a < 360; a += 10) {
    const rad = (a - 90) * Math.PI / 180;
    const cos = Math.cos(rad), sin = Math.sin(rad);
    const tl = a % 30 === 0 ? 9 : 5;
    radarCtx.strokeStyle = "rgba(0,200,100,.6)"; radarCtx.lineWidth = 1;
    radarCtx.beginPath();
    radarCtx.moveTo((R - tl) * cos + cx, (R - tl) * sin + cy);
    radarCtx.lineTo(R * cos + cx, R * sin + cy);
    radarCtx.stroke();
    if (a % 30 === 0) {
      radarCtx.fillStyle = "rgba(228,228,43,.55)";
      radarCtx.font = `${Math.max(8, R * 0.065)}px monospace`;
      radarCtx.textAlign = "center"; radarCtx.textBaseline = "middle";
      radarCtx.fillText(a, (R - 18) * cos + cx, (R - 18) * sin + cy);
    }
  }

  // Sweep trail
  const sweepRad = (sweepAngle - 90) * Math.PI / 180;
  const trailRad = 70 * Math.PI / 180;
  radarCtx.save();
  radarCtx.beginPath();
  radarCtx.moveTo(cx, cy);
  radarCtx.arc(cx, cy, R - 2, sweepRad - trailRad, sweepRad);
  radarCtx.closePath();
  const g = radarCtx.createLinearGradient(
    cx + R * Math.cos(sweepRad - trailRad), cy + R * Math.sin(sweepRad - trailRad),
    cx + R * Math.cos(sweepRad),            cy + R * Math.sin(sweepRad)
  );
  g.addColorStop(0, "rgba(0,255,100,0)");
  g.addColorStop(1, "rgba(0,255,100,.28)");
  radarCtx.fillStyle = g; radarCtx.fill(); radarCtx.restore();

  // Leading edge line
  radarCtx.strokeStyle = "rgba(50,255,140,.9)"; radarCtx.lineWidth = 2;
  radarCtx.beginPath();
  radarCtx.moveTo(cx, cy);
  radarCtx.lineTo(cx + R * Math.cos(sweepRad), cy + R * Math.sin(sweepRad));
  radarCtx.stroke();

  // Ghost blip
  if (selectedGhost && userLat !== null) {
    const dist = haversine(userLat, userLng, selectedGhost.lat, selectedGhost.lng);
    const bear = bearing(userLat, userLng, selectedGhost.lat, selectedGhost.lng);
    const currentRelBear = (bear - (smoothHeading||0) + 360) % 360;
    
    // Check if the sweep passed the ghost angle (±5° tolerance for heading/GPS jitter)
    const SWEEP_TOLERANCE = 5;
    const lo = (previousSweepAngle - SWEEP_TOLERANCE + 360) % 360;
    const hi = (sweepAngle + SWEEP_TOLERANCE) % 360;
    let crossed = false;
    if (lo <= hi) {
      crossed = currentRelBear >= lo && currentRelBear <= hi;
    } else { // Wraps around 0/360
      crossed = currentRelBear >= lo || currentRelBear <= hi;
    }
    // Only fire once per sweep pass (suppress if still within the fading window)
    if (crossed && (Date.now() - ghostLastSeen) > 1000) {
      ghostLastSeen = Date.now();
      // Freeze the blip position at the moment the sweep hits
      const maxRange = Math.max(dist * 1.4, 500);
      const pr = (dist / maxRange) * (R - 15);
      const relRad = (currentRelBear - 90) * Math.PI / 180;
      ghostBlipX = cx + pr * Math.cos(relRad);
      ghostBlipY = cy + pr * Math.sin(relRad);
      playSonar();
    }

    const timeSinceSeen = Date.now() - ghostLastSeen;
    if (timeSinceSeen < 6000 && ghostBlipX !== null) {
      // Fade out over 6 seconds using the frozen position
      let alpha = 1.0 - (timeSinceSeen / 6000);
      if (alpha < 0) alpha = 0;
      
      const bx = ghostBlipX, by = ghostBlipY;
      
      // 2 times bigger initially, shrinking over time
      const currentRadius = 3 + (3 * alpha);
      const currentGlow = 10 + (10 * alpha);
      
      const glow = radarCtx.createRadialGradient(bx, by, 0, bx, by, currentGlow);
      glow.addColorStop(0, `rgba(255,255,255,${0.9 * alpha})`);
      glow.addColorStop(1, "rgba(255,255,255,0)");
      
      radarCtx.fillStyle = glow;
      radarCtx.beginPath(); radarCtx.arc(bx, by, currentGlow, 0, Math.PI*2); radarCtx.fill();
      
      radarCtx.fillStyle = `rgba(255,255,255,${alpha})`;
      radarCtx.beginPath(); radarCtx.arc(bx, by, currentRadius, 0, Math.PI*2); radarCtx.fill();
    }
  }

  // User dot (centre, red)
  radarCtx.fillStyle = "#ff3333";
  radarCtx.beginPath(); radarCtx.arc(cx, cy, 4, 0, Math.PI*2); radarCtx.fill();

  previousSweepAngle = sweepAngle;
  sweepAngle = (sweepAngle + radarSpeed) % 360;
}

// ─── Canvas: Plots ────────────────────────────────────────────────────────────
function drawPlot() {
  if (rightScreenMode === 0) return; // compass active

  const W = plotCanvas.width  = plotCanvas.offsetWidth;
  const H = plotCanvas.height = plotCanvas.offsetHeight;
  plotCtx.clearRect(0, 0, W, H);

  // Background
  plotCtx.fillStyle = "#0c0c14";
  plotCtx.fillRect(0, 0, W, H);

  // Grid
  plotCtx.strokeStyle = "rgba(255,255,255,0.05)";
  plotCtx.lineWidth = 1;
  plotCtx.beginPath();
  for(let i=1; i<4; i++) {
    plotCtx.moveTo(0, H * i/4); plotCtx.lineTo(W, H * i/4);
    plotCtx.moveTo(W * i/4, 0); plotCtx.lineTo(W * i/4, H);
  }
  plotCtx.stroke();

  let data = [];
  let color = "#fff";
  if (rightScreenMode === 1) { data = history.temp; color = "#ffaaaa"; }
  if (rightScreenMode === 2) { data = history.hum;  color = "#aaffaa"; }
  if (rightScreenMode === 3) { data = history.emf;  color = "#aaaaff"; }

  if (data.length < 2) {
    plotCtx.fillStyle = "rgba(255,255,255,0.3)";
    plotCtx.font = "16px monospace";
    plotCtx.textAlign = "center"; plotCtx.textBaseline = "middle";
    plotCtx.fillText("Waiting for data...", W/2, H/2);
    return;
  }

  // Fixed scale 0 to 100
  const minVal = 0;
  let maxVal = 100;
  
  // If EMF spikes above 100, let it autoscale up, otherwise keep 100 top
  const actualMax = Math.max(...data);
  if (actualMax > 100) maxVal = actualMax;

  const range = (maxVal - minVal) || 1; // avoid /0

  // Draw Line
  plotCtx.strokeStyle = color;
  plotCtx.lineWidth = 3;
  plotCtx.lineJoin = "round";
  plotCtx.beginPath();

  const stepX = W / (MAX_HISTORY - 1);
  const padY = H * 0.15; // 15% top/bottom padding
  const graphH = H - padY * 2;

  // We map data to right edge, empty space on left if history not full
  const xOffset = W - (data.length - 1) * stepX;

  for (let i = 0; i < data.length; i++) {
    const norm = (data[i] - minVal) / range;
    const x = xOffset + i * stepX;
    const y = H - padY - (norm * graphH);
    if (i === 0) plotCtx.moveTo(x, y);
    else         plotCtx.lineTo(x, y);
  }
  plotCtx.stroke();

  // Highlight latest point
  const lastY = H - padY - (((data[data.length-1] - minVal) / range) * graphH);
  plotCtx.fillStyle = color;
  plotCtx.beginPath();
  plotCtx.arc(W, lastY, 5, 0, Math.PI*2);
  plotCtx.fill();

  // Axis Labels
  plotCtx.fillStyle = "rgba(255,255,255,0.4)";
  plotCtx.font = "12px monospace";
  plotCtx.textAlign = "left";
  plotCtx.fillText(maxVal.toFixed(1), 8, padY);
  plotCtx.fillText(minVal.toFixed(1), 8, H - padY);
}

// ─── Microphone frequency analyser ────────────────────────────────────────────
let micAnalyser   = null;
let micDataArray  = null;
let micInitiated  = false;

function initMic() {
  if (micInitiated) return;
  micInitiated = true;
  navigator.mediaDevices.getUserMedia({ audio: true, video: false })
    .then(stream => {
      // Reuse the shared AudioContext created for sonar if available
      const ctx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      if (!audioCtx) audioCtx = ctx;
      if (ctx.state === "suspended") ctx.resume();
      const source   = ctx.createMediaStreamSource(stream);
      micAnalyser    = ctx.createAnalyser();
      micAnalyser.fftSize = 256;
      micAnalyser.smoothingTimeConstant = 0.75;
      source.connect(micAnalyser);
      micDataArray = new Uint8Array(micAnalyser.frequencyBinCount);
    })
    .catch(e => {
      freqLabel.textContent = "Mic access denied";
      console.warn("Mic error:", e);
    });
}

function drawFreq() {
  if (rightScreenMode !== 4) return;
  const W = freqCanvas.width  = freqCanvas.offsetWidth;
  const H = freqCanvas.height = freqCanvas.offsetHeight;
  freqCtx.clearRect(0, 0, W, H);
  freqCtx.fillStyle = "#000a05";
  freqCtx.fillRect(0, 0, W, H);

  // Grid lines
  freqCtx.strokeStyle = "rgba(52,255,120,.08)";
  freqCtx.lineWidth = 1;
  for (let i = 1; i < 4; i++) {
    freqCtx.beginPath();
    freqCtx.moveTo(0, H * i / 4);
    freqCtx.lineTo(W, H * i / 4);
    freqCtx.stroke();
  }

  if (!micAnalyser || !micDataArray) {
    freqCtx.fillStyle = "rgba(180,210,55,.35)";
    freqCtx.font = "16px monospace";
    freqCtx.textAlign = "center";
    freqCtx.textBaseline = "middle";
    freqCtx.fillText("Waiting for microphone…", W / 2, H / 2);
    return;
  }

  micAnalyser.getByteFrequencyData(micDataArray);

  const bins    = micDataArray.length;
  const padX    = 8;
  const barW    = Math.max(2, (W - padX * 2) / bins - 1);
  const gap     = Math.max(1, (W - padX * 2) / bins - barW);
  const GREEN   = "#B4D237";
  const GREEN_D = "rgba(180,210,55,.35)";

  for (let i = 0; i < bins; i++) {
    const val    = micDataArray[i]; // 0–255
    const barH   = (val / 255) * (H - 20);
    const x      = padX + i * (barW + gap);
    const y      = H - barH;

    // Bar gradient: bright green at top, dim at bottom
    const grad = freqCtx.createLinearGradient(0, y, 0, H);
    grad.addColorStop(0, GREEN);
    grad.addColorStop(1, GREEN_D);
    freqCtx.fillStyle = grad;
    freqCtx.fillRect(x, y, barW, barH);

    // Peak dot
    if (val > 20) {
      freqCtx.fillStyle = "#fff";
      freqCtx.fillRect(x, y - 2, barW, 2);
    }
  }

  // Frequency axis labels (Hz)
  const nyquist   = (audioCtx && audioCtx.sampleRate) ? audioCtx.sampleRate / 2 : 22050;
  const labelFreqs = [250, 500, 1000, 2000, 4000, 8000];
  freqCtx.fillStyle   = "rgba(180,210,55,.5)";
  freqCtx.font        = "10px monospace";
  freqCtx.textAlign   = "center";
  freqCtx.textBaseline = "bottom";
  labelFreqs.forEach(f => {
    const x = padX + (f / nyquist) * (W - padX * 2);
    if (x < W - 20) {
      freqCtx.fillText(f >= 1000 ? (f/1000) + "k" : f, x, H);
      freqCtx.strokeStyle = "rgba(180,210,55,.15)";
      freqCtx.beginPath(); freqCtx.moveTo(x, 0); freqCtx.lineTo(x, H - 12); freqCtx.stroke();
    }
  });
}

// ─── Render loop ──────────────────────────────────────────────────────────────
function renderLoop() {
  if (rightScreenMode === 0) drawCompass();
  else if (rightScreenMode === 4) drawFreq();
  else drawPlot();
  drawRadar();
  requestAnimationFrame(renderLoop);
}
renderLoop();

// ─── Ghost keyboard navigation ────────────────────────────────────────────────
let currentGhostIndex = 0;

function buildGhostList() { /* ghost list UI removed — navigation via ← → keys */ }

function navigateGhost(delta) {
  currentGhostIndex = (currentGhostIndex + delta + GHOSTS.length) % GHOSTS.length;
  selectGhost(GHOSTS[currentGhostIndex]);
}

document.addEventListener("keydown", e => {
  // Scrollwheel (encoder): ← / → navigate ghosts
  if (e.key === "ArrowLeft")  navigateGhost(-1);
  if (e.key === "ArrowRight") navigateGhost(+1);
  // Buttons: 1 = right (next screen mode), 2 = left (prev screen mode)
  if (e.key === "1") pressButton("right");
  if (e.key === "2") pressButton("left");
});

// Shared button-press handler (called from Ably + keyboard)
function pressButton(btn) {
  if (btn === "right") rightScreenMode = (rightScreenMode + 1) % 5;
  if (btn === "left")  rightScreenMode = (rightScreenMode - 1 + 5) % 5;
  compassWrap.style.display = rightScreenMode === 0 ? "block" : "none";
  plotWrap.style.display    = (rightScreenMode >= 1 && rightScreenMode <= 3) ? "block" : "none";
  freqWrap.style.display    = rightScreenMode === 4 ? "block" : "none";
  if (rightScreenMode === 1) plotLabel.textContent = "Temperature Plot";
  if (rightScreenMode === 2) plotLabel.textContent = "Humidity Plot";
  if (rightScreenMode === 3) plotLabel.textContent = "EMF Plot";
  if (rightScreenMode === 4) initMic(); // start mic on first switch
}

function updateCardDistances() { /* no cards to update */ }

function selectGhost(ghost) {
  selectedGhost = ghost;
  ghostPreviewImg.src = ghost.preview;
  const nameEl = document.getElementById("ghost-name-indicator");
  if (nameEl) nameEl.textContent = `${ghost.emoji} ${ghost.name} · ${ghost.subtitle} (${currentGhostIndex + 1}/${GHOSTS.length})`;
  updateGhostDisplay();
}

function updateGhostDisplay() {
  if (!selectedGhost) return;
  if (userLat === null) {
    ghostDistDisplay.textContent = "—";
    ghostHint.textContent = "No GPS";
    return;
  }
  const dist = haversine(userLat, userLng, selectedGhost.lat, selectedGhost.lng);
  const bear = bearing(userLat, userLng, selectedGhost.lat, selectedGhost.lng);
  ghostDistDisplay.textContent = formatDist(dist);
  if (smoothHeading !== null) {
    let diff = (bear - smoothHeading + 360) % 360;
    if (diff > 180) diff -= 360;
    ghostHint.textContent = `${formatDist(dist)} · ${Math.abs(diff).toFixed(0)}° ${diff > 0 ? "RIGHT ›" : "‹ LEFT"}`;
  } else {
    ghostHint.textContent = formatDist(dist);
  }
}

// ─── Compass tap: enable compass / toggle fullscreen ──────────────────────────
compassWrap.addEventListener("click", async () => {
  if (!compassActive) {
    // First tap — enable compass
    if (typeof DeviceOrientationEvent !== "undefined" && typeof DeviceOrientationEvent.requestPermission === "function") {
      const p = await DeviceOrientationEvent.requestPermission();
      if (p !== "granted") return;
    }
    window.addEventListener("deviceorientation", onOrientation, true);
    compassActive = true;
    compassTapHint.textContent = "Tap to toggle fullscreen";
    // Enter fullscreen on first activation
    if (document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else if (document.documentElement.webkitRequestFullscreen) {
      document.documentElement.webkitRequestFullscreen();
    }
  } else {
    // Subsequent taps — toggle fullscreen (Android behaviour)
    if (!document.fullscreenElement && !document.webkitFullscreenElement) {
      if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(() => {});
      } else if (document.documentElement.webkitRequestFullscreen) {
        document.documentElement.webkitRequestFullscreen();
      }
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      } else if (document.webkitExitFullscreen) {
        document.webkitExitFullscreen();
      }
    }
  }
});

// ─── DeviceOrientation ────────────────────────────────────────────────────────
function onOrientation(e) {
  const h = getHeading(e); if (h == null) return;
  if (smoothHeading == null) smoothHeading = h;
  smoothHeading = smoothAngle(smoothHeading, h, 0.12);
  updateGhostDisplay();
}

// ─── Radar tap: vibrate command ───────────────────────────────────────────────
// The actual Ably publish is wired up inside the Ably block below.
// We expose a callback so the radar tap can trigger it.
let vibratePublish = null;

radarWrap.addEventListener("click", () => {
  if (vibratePublish) vibratePublish();
});

// ─── GPS ──────────────────────────────────────────────────────────────────────
function initGPS() {
  if (!navigator.geolocation) { gpsStatus.textContent = "❌ GPS unavailable"; return; }
  gpsStatus.textContent = "📡 Acquiring…";
  navigator.geolocation.watchPosition(
    pos => {
      userLat = pos.coords.latitude; userLng = pos.coords.longitude;
      gpsStatus.textContent = `📍 ±${Math.round(pos.coords.accuracy)} m`;
      updateCardDistances(); updateGhostDisplay();
    },
    err => { gpsStatus.textContent = "❌ GPS denied"; },
    { enableHighAccuracy: true, maximumAge: 5000, timeout: 20000 }
  );
}

// ─── data from arduino Magnetometer (EMF) ─────────────────────────────────────────────────
function recordEMF(val) { emfValueEl.textContent = typeof val === "number" ? val.toFixed(1) + " µT" : val + " raw"; }

function initMagnetometer() {
  if (typeof Magnetometer === "undefined") { emfValueEl.textContent = "N/A"; return; }
  const start = () => {
    const s = new Magnetometer({ frequency: 10 });
    s.addEventListener("reading", () => recordEMF(Math.sqrt(s.x**2 + s.y**2 + s.z**2)));
    s.addEventListener("error", () => { emfValueEl.textContent = "err"; });
    s.start();
  };
  navigator.permissions ? navigator.permissions.query({ name:"magnetometer" }).then(r => { if (r.state !== "denied") start(); else emfValueEl.textContent="denied"; }).catch(start) : start();
}

// ─── Ably: sensor data ────────────────────────────────────────────────────────
(function () {
  const tempEl = document.getElementById("temp-value");
  const humEl  = document.getElementById("humidity-value");
  fetch("/api/token").then(r => r.json()).then(tr => {
    const ablyClient = new Ably.Realtime({ authCallback: (p, cb) => cb(null, tr) });
    const decodeAblyMsg = (msg) => {
      if (typeof msg.data === "string") return msg.data;
      if (msg.data instanceof ArrayBuffer || msg.data instanceof Uint8Array) {
        return new TextDecoder().decode(msg.data instanceof ArrayBuffer ? new Uint8Array(msg.data) : msg.data);
      }
      return String(msg.data);
    };

    const motionCh = ablyClient.channels.get("motion");
    motionCh.subscribe(msg => {
      let data;
      try { data = JSON.parse(decodeAblyMsg(msg)); } catch { return; }
      if (data.temp !== undefined) {
        tempEl.textContent = data.temp + " °C";
        pushHistory(history.temp, data.temp);
      }
      if (data.hum  !== undefined) {
        humEl.textContent  = data.hum  + " %";
        pushHistory(history.hum, data.hum);
      }
      if (data.emf  !== undefined) {
        recordEMF(data.emf);
        pushHistory(history.emf, data.emf);
      }
    });

    // Encoder: fire ghost navigation with debounce to prevent double-triggering
    let lastEncoderTime = 0;
    const encoderCh = ablyClient.channels.get("encoder");
    encoderCh.subscribe(msg => {
      const now = Date.now();
      if (now - lastEncoderTime < 150) return;  // Debounce: ignore rapid successive messages
      lastEncoderTime = now;
      
      const dir = decodeAblyMsg(msg).trim();
      if (dir === "right") navigateGhost(+1);
      if (dir === "left")  navigateGhost(-1);
    });

    // Dual Button: toggle right screen modes
    const buttonsCh = ablyClient.channels.get("buttons");
    buttonsCh.subscribe(msg => {
      const btn = decodeAblyMsg(msg).trim();
      pressButton(btn);
    });

    // Wire vibrate publish to radar tap
    const vibrateCh = ablyClient.channels.get("vibrate");
    vibratePublish = () => {
      vibrateCh.publish("cmd", "go", err => {
        if (!err) {
          const hint = radarWrap.querySelector(".radar-tap-hint");
          if (hint) { hint.textContent = "Sent! 📳"; setTimeout(() => { hint.textContent = "Tap to vibrate"; }, 1000); }
        }
      });
    };
  }).catch(e => console.warn("Ably:", e));
})();

// ─── Init ─────────────────────────────────────────────────────────────────────
buildGhostList();
// Select a random ghost by default
currentGhostIndex = Math.floor(Math.random() * GHOSTS.length);
selectGhost(GHOSTS[currentGhostIndex]);
initGPS();
initMagnetometer();

// ─── Fit fixed 1912×850 layout to any actual viewport size ───────────────────
const scaleRoot = document.getElementById('scale-root');
function fitToViewport() {
  // Use visualViewport when available (Android Chrome reports correct dimensions
  // even when the address bar is shown/hidden; window.innerHeight can be stale)
  const vp = window.visualViewport;
  const vw = vp ? vp.width  : window.innerWidth;
  const vh = vp ? vp.height : window.innerHeight;
  const scale = Math.min(vw / 1912, vh / 850);
  scaleRoot.style.transform = `scale(${scale})`;
  // Centre horizontally / vertically if letterboxed
  const offsetX = vp ? vp.offsetLeft : 0;
  const offsetY = vp ? vp.offsetTop  : 0;
  scaleRoot.style.left = `${offsetX + (vw - 1912 * scale) / 2}px`;
  scaleRoot.style.top  = `${offsetY + (vh - 850  * scale) / 2}px`;
}
// visualViewport fires on Android address-bar show/hide; fallback to resize
if (window.visualViewport) {
  window.visualViewport.addEventListener('resize', fitToViewport);
  window.visualViewport.addEventListener('scroll', fitToViewport);
}
window.addEventListener('resize',        fitToViewport);
window.addEventListener('orientationchange', () => setTimeout(fitToViewport, 100));
document.addEventListener('fullscreenchange',       fitToViewport);
document.addEventListener('webkitfullscreenchange', fitToViewport);
fitToViewport(); // run immediately on page load
