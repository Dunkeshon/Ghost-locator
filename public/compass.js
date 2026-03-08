// ─── Ghost Locations ──────────────────────────────────────────────────────────
const GHOSTS = [
  {
    id: 1, name: "Ghost #1", subtitle: "Loc. 46.0070, 8.9417",
    lat: 46.0069733, lng: 8.9416655,
    preview: "https://streetviewpixels-pa.googleapis.com/v1/thumbnail?cb_client=maps_sv.tactile&w=600&h=400&panoid=C876M04a0ocL9PD1kC7obg&yaw=354.5324596328963&pitch=18.053470232479228",
    zoom: "3a",
    emoji: "👻"
  },
  {
    id: 2, name: "Ghost #2", subtitle: "Loc. 46.0060, 8.9622",
    lat: 46.0059688, lng: 8.9621567,
    preview: "https://streetviewpixels-pa.googleapis.com/v1/thumbnail?cb_client=maps_sv.tactile&w=600&h=400&panoid=EEemGWDN4jnh66SYy3RPtQ&yaw=140.0655797494291&pitch=3.9945959196673186",
    zoom: "3a",
    emoji: "👻"
  },
  {
    id: 3, name: "Ghost #3", subtitle: "Loc. 46.0035, 8.9532",
    lat: 46.0035446, lng: 8.9531922,
    preview: "https://streetviewpixels-pa.googleapis.com/v1/thumbnail?cb_client=maps_sv.tactile&w=600&h=400&panoid=pbKP7orCwXQjdpk4cE57XA&yaw=135.65295637333423&pitch=12.132150690253638",
    zoom: "3a",
    emoji: "👻"
  },
  {
    id: 4, name: "Ghost #4", subtitle: "Lugano",
    lat: 46.0072439, lng: 8.9569184,
    preview: "https://streetviewpixels-pa.googleapis.com/v1/thumbnail?cb_client=maps_sv.tactile&w=600&h=400&panoid=GBseE__rWjpYAsvOirv2Yg&yaw=45.84323026450014&pitch=17.05451745878551",
    zoom: "3a",
    emoji: "👻"
  },
  {
    id: 5, name: "Ghost #5", subtitle: "MANOR Lugano A",
    lat: 46.0053068, lng: 8.9507561,
    preview: "https://streetviewpixels-pa.googleapis.com/v1/thumbnail?cb_client=maps_sv.tactile&w=600&h=400&panoid=MENV8Va9cWJ0Ky1qcApbWg&yaw=74.63102997028348&pitch=17.59917495295838",
    zoom: "3a",
    emoji: "👻"
  },
  {
    id: 6, name: "Ghost #6", subtitle: "MANOR Lugano B",
    lat: 46.005871, lng: 8.9507157,
    preview: "https://streetviewpixels-pa.googleapis.com/v1/thumbnail?cb_client=maps_sv.tactile&w=600&h=400&panoid=b8nkygchB692WVfsDJxaDg&yaw=11.75337935405552&pitch=15.149408169572837",
    zoom: "3a",
    emoji: "👻"
  },
  {
    id: 7, name: "Ghost #7", subtitle: "Loc. 45.9911, 8.9491",
    lat: 45.9910583, lng: 8.9491009,
    preview: "https://streetviewpixels-pa.googleapis.com/v1/thumbnail?cb_client=maps_sv.tactile&w=600&h=400&panoid=glcYjfi_YOEhVGnz1wA6-Q&yaw=240.5050549957345&pitch=12.450853775952496",
    zoom: "3a",
    emoji: "👻"
  },
  {
    id: 8, name: "Ghost #8", subtitle: "Loc. 46.0008, 8.9498",
    lat: 46.0008077, lng: 8.9497536,
    preview: "https://streetviewpixels-pa.googleapis.com/v1/thumbnail?cb_client=maps_sv.tactile&w=600&h=400&panoid=MQkGJ4JfSJMOfrxChw3L5g&yaw=127.41083628157409&pitch=8.834510422305726",
    zoom: "3a",
    emoji: "👻"
  },
  {
    id: 9, name: "Ghost #9", subtitle: "Loc. 46.0115, 8.9550",
    lat: 46.0115374, lng: 8.9549663,
    preview: "https://streetviewpixels-pa.googleapis.com/v1/thumbnail?cb_client=maps_sv.tactile&w=600&h=400&panoid=2ELPizgumNk6EbUdo6jYvw&yaw=341.10362177751983&pitch=18.93785140984687",
    zoom: "3a",
    emoji: "👻"
  },
  {
    id: 10, name: "Ghost #10", subtitle: "Saceba, Morbio Inferiore",
    lat: 45.8550783, lng: 9.012394,
    preview: "https://lh3.googleusercontent.com/gpms-cs-s/AFfmt2YbJ9ClQ3dCbRo8FOvFRn4kiBJHg7_ZycefX1Z_RI6aJkUAbAXb8AtY95ea8bxLAXo054ESWhT7960JAC0PJV4YH8GQMyMgX2QCFGwikEWKWWsN3qCvHpcX-2iGNyR4ImB4_qHEvg=w600-h400-k-no-pi-17.311609617833597-ya23.18947305678364-ro0-fo100",
    zoom: "3a",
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
let isPowerOn        = false;  // Power state: default OFF
let hasReceivedSignal = false; // Track if we've received any signal from socket
let radarMode        = 0;  // 0 = sweep radar, 1 = direction arrow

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

// ─── Screen 3 State (0=Compass, 1=Temp, 2=Humidity, 3=EMF, 4=Sound) ─────────
let rightScreenMode = 0;
const MAX_HISTORY = 50;
const history = { temp: [], hum: [], emf: [], sound: [] };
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

// ─── TV Power Animation ───────────────────────────────────────────────────────
function playTVAnimation(turnOn) {
  const overlay = document.getElementById("tv-power-overlay");
  const canvas = document.getElementById("tv-power-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  
  const centerX = canvas.width / 2;
  const centerY = canvas.height / 2;
  const maxRadius = Math.sqrt(canvas.width ** 2 + canvas.height ** 2) / 2;
  
  overlay.style.display = "block";
  
  let startTime = Date.now();
  const duration = 800; // 800ms animation
  
  function animate() {
    const elapsed = Date.now() - startTime;
    const progress = Math.min(elapsed / duration, 1);
    
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    if (turnOn) {
      // Expanding circle + glitches turning ON
      const radius = progress * maxRadius;
      
      // Draw expanding circle with scanlines
      ctx.strokeStyle = "rgba(255,255,255,0.1)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
      ctx.stroke();
      
      // Add scanline glitches
      for (let i = 0; i < 20; i++) {
        if (Math.random() < progress * 0.7) {
          const y = centerY + (Math.random() - 0.5) * radius * 2;
          const x1 = centerX - radius;
          const x2 = centerX + radius;
          ctx.strokeStyle = `rgba(255,255,255,${Math.random() * 0.3})`;
          ctx.lineWidth = Math.random() * 3 + 1;
          ctx.beginPath();
          ctx.moveTo(x1, y);
          ctx.lineTo(x2, y);
          ctx.stroke();
        }
      }
      
      // Inner bright growing circle
      const innerGradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, radius * 0.8);
      innerGradient.addColorStop(0, `rgba(255,255,200,${progress * 0.3})`);
      innerGradient.addColorStop(1, "rgba(255,255,200,0)");
      ctx.fillStyle = innerGradient;
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius * 0.8, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Contracting circle turning OFF
      const radius = (1 - progress) * maxRadius;
      
      // Draw contracting circle with scanlines
      ctx.strokeStyle = "rgba(255,255,255,0.1)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
      ctx.stroke();
      
      // Add scanline glitches
      for (let i = 0; i < 20; i++) {
        if (Math.random() < (1 - progress) * 0.7) {
          const y = centerY + (Math.random() - 0.5) * radius * 2;
          const x1 = centerX - radius;
          const x2 = centerX + radius;
          ctx.strokeStyle = `rgba(255,255,255,${Math.random() * 0.3})`;
          ctx.lineWidth = Math.random() * 3 + 1;
          ctx.beginPath();
          ctx.moveTo(x1, y);
          ctx.lineTo(x2, y);
          ctx.stroke();
        }
      }
      
      // Fading bright circle
      const innerGradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, radius * 0.8);
      innerGradient.addColorStop(0, `rgba(255,255,200,${(1 - progress) * 0.3})`);
      innerGradient.addColorStop(1, "rgba(255,255,200,0)");
      ctx.fillStyle = innerGradient;
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius * 0.8, 0, Math.PI * 2);
      ctx.fill();
    }
    
    if (progress < 1) {
      requestAnimationFrame(animate);
    } else {
      overlay.style.display = "none";
    }
  }
  
  animate();
}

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
    // Continuous slow pulse (1 cycle per second)
    const timeSec = Date.now() / 1000;
    const pulse   = (Math.sin(timeSec * Math.PI * 2) + 1) / 2; // 0.0 to 1.0

    // Base size + pulse envelope
    const baseR = Math.max(12, R * 0.12);
    const dotR  = baseR + (pulse * 6);

    // Outer halo (pulsing much larger)
    const haloR = dotR * 3.5 + (pulse * 15);
    const halo = compassCtx.createRadialGradient(dotX, dotY, 0, dotX, dotY, haloR);
    halo.addColorStop(0,   `rgba(255,210,0,${0.35 + pulse * 0.25})`);
    halo.addColorStop(1,   "rgba(255,210,0,0.00)");
    compassCtx.beginPath();
    compassCtx.arc(dotX, dotY, haloR, 0, Math.PI * 2);
    compassCtx.fillStyle = halo;
    compassCtx.fill();

    // Glowing filled dot
    compassCtx.save();
    compassCtx.shadowColor = "#ffcc00";
    compassCtx.shadowBlur  = 18 + pulse * 12;
    compassCtx.beginPath();
    compassCtx.arc(dotX, dotY, dotR, 0, Math.PI * 2);
    compassCtx.fillStyle = "#ffcc00";
    compassCtx.fill();
    compassCtx.restore();

    // Bright white core highlight
    compassCtx.beginPath();
    const hlOff = dotR * 0.28;
    compassCtx.arc(dotX - hlOff, dotY - hlOff, dotR * 0.35, 0, Math.PI * 2);
    compassCtx.fillStyle = "rgba(255,255,255,0.85)";
    compassCtx.fill();
  }

  // ── Fixed cardinal labels (N/S/E/W unchanged by heading) ─────────────────
  const cardR = maxR * 0.94;
  [["N",0,"#B4D237"],["E",90,"#B7B4AC"],["S",180,"#B7B4AC"],["W",270,"#B7B4AC"]].forEach(([lbl,deg,col]) => {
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

  if (radarMode === 0) {
    // ─── SWEEP RADAR MODE ───
    // Grid circles
    radarCtx.strokeStyle = "rgba(180,210,55,.45)"; radarCtx.lineWidth = 1;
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
    radarCtx.strokeStyle = "rgba(180,210,55,.75)"; radarCtx.lineWidth = 1.5;
    radarCtx.beginPath(); radarCtx.arc(cx, cy, R, 0, Math.PI*2); radarCtx.stroke();

    // Degree ticks on rim
    for (let a = 0; a < 360; a += 10) {
      const rad = (a - 90) * Math.PI / 180;
      const cos = Math.cos(rad), sin = Math.sin(rad);
      const tl = a % 30 === 0 ? 9 : 5;
      radarCtx.strokeStyle = "rgba(180,210,55,.6)"; radarCtx.lineWidth = 1;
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
    g.addColorStop(0, "rgba(180,210,55,0)");
    g.addColorStop(1, "rgba(180,210,55,.32)");
    radarCtx.fillStyle = g; radarCtx.fill(); radarCtx.restore();

    // Leading edge line
    radarCtx.strokeStyle = "rgba(228,228,43,.85)"; radarCtx.lineWidth = 2;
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
        if (isPowerOn) playSonar();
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
        glow.addColorStop(0, `rgba(176,110,255,${0.9 * alpha})`); // #b06eff matching ghost text
        glow.addColorStop(1, "rgba(176,110,255,0)");
        
        radarCtx.fillStyle = glow;
        radarCtx.beginPath(); radarCtx.arc(bx, by, currentGlow, 0, Math.PI*2); radarCtx.fill();
        
        radarCtx.fillStyle = `rgba(255,255,255,${alpha})`; // core stays white
        radarCtx.beginPath(); radarCtx.arc(bx, by, currentRadius, 0, Math.PI*2); radarCtx.fill();
      }
    }

    // User dot (centre, same red as temp plot)
    radarCtx.fillStyle = "#ff6b6b";
    radarCtx.beginPath(); radarCtx.arc(cx, cy, 4, 0, Math.PI*2); radarCtx.fill();

    previousSweepAngle = sweepAngle;
    sweepAngle = (sweepAngle + radarSpeed) % 360;
  } else {
    // ─── DIRECTION ARROW MODE ───
    // Background circles
    radarCtx.strokeStyle = "rgba(180,210,55,.25)"; radarCtx.lineWidth = 1;
    for (let i = 1; i <= 4; i++) {
      radarCtx.beginPath(); radarCtx.arc(cx, cy, R * i/4, 0, Math.PI*2); radarCtx.stroke();
    }
    
    // Degree ticks and labels around the rim
    for (let a = 0; a < 360; a += 10) {
      const rad = (a - 90) * Math.PI / 180;
      const cos = Math.cos(rad), sin = Math.sin(rad);
      const tl = a % 30 === 0 ? 12 : 6;
      radarCtx.strokeStyle = "rgba(180,210,55,.6)"; radarCtx.lineWidth = a % 30 === 0 ? 2 : 1;
      radarCtx.beginPath();
      radarCtx.moveTo((R - tl) * cos + cx, (R - tl) * sin + cy);
      radarCtx.lineTo(R * cos + cx, R * sin + cy);
      radarCtx.stroke();
      
      // Add degree labels every 30°
      if (a % 30 === 0) {
        radarCtx.fillStyle = "rgba(228,228,43,.7)";
        radarCtx.font = `bold ${Math.max(10, R * 0.08)}px Roboto`;
        radarCtx.textAlign = "center"; radarCtx.textBaseline = "middle";
        radarCtx.fillText(a + "°", (R - 22) * cos + cx, (R - 22) * sin + cy);
      }
    }
    
    // Outer rim
    radarCtx.strokeStyle = "rgba(180,210,55,.75)"; radarCtx.lineWidth = 1.5;
    radarCtx.beginPath(); radarCtx.arc(cx, cy, R, 0, Math.PI*2); radarCtx.stroke();

    // User dot at center
    radarCtx.fillStyle = "#ff6b6b";
    radarCtx.beginPath(); radarCtx.arc(cx, cy, 5, 0, Math.PI*2); radarCtx.fill();

    // Draw direction arrow pointing to ghost
    if (selectedGhost && userLat !== null) {
      const bear = bearing(userLat, userLng, selectedGhost.lat, selectedGhost.lng);
      const currentHeading = smoothHeading || 0;
      const ghostDirection = (bear - currentHeading + 360) % 360;
      
      const arrowRad = (ghostDirection - 90) * Math.PI / 180;
      const arrowLen = R * 0.65;
      const tipX = cx + arrowLen * Math.cos(arrowRad);
      const tipY = cy + arrowLen * Math.sin(arrowRad);
      
      // Arrow shaft
      radarCtx.strokeStyle = "#E4E42B";
      radarCtx.lineWidth = 4;
      radarCtx.beginPath();
      radarCtx.moveTo(cx, cy);
      radarCtx.lineTo(tipX, tipY);
      radarCtx.stroke();
      
      // Arrow head (inverted triangle pointing toward ghost)
      const headSize = R * 0.12;
      const backAngle1 = arrowRad - Math.PI + 0.4; // Back left
      const backAngle2 = arrowRad - Math.PI - 0.4; // Back right
      const head1X = cx + headSize * Math.cos(backAngle1);
      const head1Y = cy + headSize * Math.sin(backAngle1);
      const head2X = cx + headSize * Math.cos(backAngle2);
      const head2Y = cy + headSize * Math.sin(backAngle2);
      
      radarCtx.fillStyle = "#E4E42B";
      radarCtx.beginPath();
      radarCtx.moveTo(tipX, tipY);
      radarCtx.lineTo(head1X, head1Y);
      radarCtx.lineTo(head2X, head2Y);
      radarCtx.closePath();
      radarCtx.fill();
      
      // Distance text below the arrow
      const dist = haversine(userLat, userLng, selectedGhost.lat, selectedGhost.lng);
      radarCtx.fillStyle = "#E4E42B";
      radarCtx.font = `bold ${Math.max(14, R * 0.14)}px Roboto`;
      radarCtx.textAlign = "center"; radarCtx.textBaseline = "top";
      radarCtx.fillText(`${Math.round(dist)} m`, cx, cy + (R * 0.8));
    }
  }
}

// ─── Canvas: Plots ────────────────────────────────────────────────────────────
function drawPlot() {
  if (rightScreenMode === 0) return; // compass active

  const W = plotCanvas.width  = plotCanvas.offsetWidth;
  const H = plotCanvas.height = plotCanvas.offsetHeight;
  plotCtx.clearRect(0, 0, W, H);

  // Background - pure black
  plotCtx.fillStyle = "#000000";
  plotCtx.fillRect(0, 0, W, H);

  // Axis lines (left and bottom)
  plotCtx.strokeStyle = "#ffffff";
  plotCtx.lineWidth = 2;
  const padY = H * 0.15; // 15% top/bottom padding
  const padX = 50; // left padding for axis
  plotCtx.beginPath();
  // Left axis
  plotCtx.moveTo(padX, padY);
  plotCtx.lineTo(padX, H - padY);
  // Bottom axis
  plotCtx.lineTo(W - 10, H - padY);
  plotCtx.stroke();

  let data = [];
  let color = "#00ff00"; // All plots green
  if (rightScreenMode === 1) { data = history.temp; }
  if (rightScreenMode === 2) { data = history.hum;  }
  if (rightScreenMode === 3) { data = history.emf;  }
  if (rightScreenMode === 4) { data = history.sound; }

  if (data.length < 2) {
    plotCtx.fillStyle = "rgba(255,255,255,0.3)";
    plotCtx.font = "16px 'Roboto', sans-serif";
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

  // Clip drawing area to right of axis (padX onwards)
  plotCtx.save();
  plotCtx.beginPath();
  plotCtx.rect(padX, 0, W - padX, H);
  plotCtx.clip();

  // Draw Line
  plotCtx.strokeStyle = color;
  plotCtx.lineWidth = 3;
  plotCtx.lineJoin = "round";
  plotCtx.shadowColor = color;
  plotCtx.shadowBlur = 8;
  plotCtx.beginPath();

  const stepX = W / (MAX_HISTORY - 1);
  const graphH = H - padY * 2;

  // We map data to right edge, empty space on left if history not full
  const xOffset = W - (data.length - 1) * stepX;

  for (let i = 0; i < data.length; i++) {
    const norm = (data[i] - minVal) / range;
    const x = padX + (xOffset - padX + i * stepX);
    const y = H - padY - (norm * graphH);
    if (i === 0) plotCtx.moveTo(x, y);
    else         plotCtx.lineTo(x, y);
  }
  plotCtx.stroke();

  // Highlight latest point
  const lastVal = data[data.length - 1];
  const lastY = H - padY - (((lastVal - minVal) / range) * graphH);
  plotCtx.fillStyle = color;
  plotCtx.beginPath();
  plotCtx.arc(W - 10, lastY, 6, 0, Math.PI*2);
  plotCtx.fill();
  plotCtx.restore();

  // Axis Labels - green, Roboto, positioned after y-axis
  plotCtx.fillStyle = "#00ff00";
  plotCtx.font = "bold 20px 'Roboto', sans-serif";
  plotCtx.textAlign = "left";
  plotCtx.textBaseline = "middle";
  plotCtx.fillText(maxVal.toFixed(1), padX + 8, padY);
  plotCtx.fillText(minVal.toFixed(1), padX + 8, H - padY);

  // Display current data value - green, Roboto, positioned at top-right
  plotCtx.fillStyle = "#00ff00";
  plotCtx.font = "bold 18px 'Roboto', sans-serif";
  plotCtx.textAlign = "right";
  plotCtx.textBaseline = "top";
  plotCtx.fillText(lastVal.toFixed(1), W - 20, padY + 10);
}

// ─── Render loop ──────────────────────────────────────────────────────────────
function renderLoop() {
  if (rightScreenMode === 0) drawCompass();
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
  if (btn === "right") {
    // Button 1: Toggle between radar modes (sweep vs direction arrow)
    radarMode = (radarMode + 1) % 2;
  }
  if (btn === "left") {
    // Button 2: Cycle through graph/compass modes
    rightScreenMode = (rightScreenMode + 1) % 5;
    if (rightScreenMode === 0) {
      // Cycle back to compass
      compassWrap.style.display = "block";
      plotWrap.style.display = "none";
    } else {
      compassWrap.style.display = "none";
      plotWrap.style.display = "block";
      if (rightScreenMode === 1) plotLabel.textContent = "Temperature Plot";
      if (rightScreenMode === 2) plotLabel.textContent = "Humidity Plot";
      if (rightScreenMode === 3) plotLabel.textContent = "EMF Plot";
      if (rightScreenMode === 4) plotLabel.textContent = "Sound Plot";
    }
  }
  if (btn === "center") togglePower();  // Button 3: Toggle power on/off
}

// ─── Power Toggle ─────────────────────────────────────────────────────────────
let powerToggleInProgress = false;

function togglePower() {
  // Debounce: prevent rapid consecutive toggles
  if (powerToggleInProgress) return;
  powerToggleInProgress = true;
  
  isPowerOn = !isPowerOn;
  
  const onSound = document.getElementById("power-on-sound");
  const offSound = document.getElementById("power-off-sound");
  
  // Stop all audio first
  if (onSound) {
    onSound.pause();
    onSound.currentTime = 0;
  }
  if (offSound) {
    offSound.pause();
    offSound.currentTime = 0;
  }
  
  // Wait a moment before playing new sound to avoid overlap
  setTimeout(() => {
    const soundElement = isPowerOn ? onSound : offSound;
    
    // Stop the alarm immediately if powering down
    if (!isPowerOn) {
      const alarmSound = document.getElementById("alarm-sound");
      if (alarmSound) {
        alarmSound.pause();
        alarmSound.currentTime = 0;
      }
    }

    if (soundElement) {
      soundElement.currentTime = 0;
      const playPromise = soundElement.play();
      if (playPromise !== undefined) {
        playPromise
          .catch(e => console.warn("Sound playback failed:", e))
          .finally(() => {
            // Allow next toggle after sound is attempted
            setTimeout(() => { powerToggleInProgress = false; }, 100);
          });
      } else {
        powerToggleInProgress = false;
      }
    } else {
      powerToggleInProgress = false;
    }
  }, 50);
  
  // Play TV animation
  playTVAnimation(isPowerOn);
  
  // If powering off, fade out content or show disabled state
  const layout = document.getElementById("pager");
  if (isPowerOn) {
    layout.style.opacity = "1";
    layout.style.pointerEvents = "auto";
  } else {
    layout.style.opacity = "0";
    layout.style.pointerEvents = "none";
  }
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
    ghostHint.textContent = "";
    return;
  }
  const dist = haversine(userLat, userLng, selectedGhost.lat, selectedGhost.lng);
  const bear = bearing(userLat, userLng, selectedGhost.lat, selectedGhost.lng);
  ghostDistDisplay.textContent = formatDist(dist);
  if (smoothHeading !== null) {
    let diff = (bear - smoothHeading + 360) % 360;
    if (diff > 180) diff -= 360;
    ghostHint.textContent = "";
  } else {
    ghostHint.textContent = "";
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
   // compassTapHint.textContent = "Tap to toggle fullscreen";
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
      gpsStatus.textContent = `±${Math.round(pos.coords.accuracy)} m`;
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
    
    // Auto power-on when first signal is received
    const autoPowerOnOnce = () => {
      if (!hasReceivedSignal && !isPowerOn) {
        hasReceivedSignal = true;
        console.log("Signal detected - auto power ON");
        togglePower();
      }
    };
    
    const decodeAblyMsg = (msg) => {
      if (typeof msg.data === "string") return msg.data;
      if (msg.data instanceof ArrayBuffer || msg.data instanceof Uint8Array) {
        return new TextDecoder().decode(msg.data instanceof ArrayBuffer ? new Uint8Array(msg.data) : msg.data);
      }
      return String(msg.data);
    };

    const motionCh = ablyClient.channels.get("motion");
    motionCh.subscribe(msg => {
      autoPowerOnOnce();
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
      if (data.sound !== undefined) {
        pushHistory(history.sound, data.sound);
      }
    });

    // Dual Button: handle buffered button presses from Arduino
    const buttonsCh = ablyClient.channels.get("buttons");
    buttonsCh.subscribe(msg => {
      autoPowerOnOnce();
      const btnStr = decodeAblyMsg(msg).trim();
      // Handle comma-separated buffered buttons: "left,right,left"
      const buttons = btnStr.split(",").map(b => b.trim());
      buttons.forEach(btn => {
        if (btn === "left" || btn === "right") {
          pressButton(btn);
        }
      });
    });

    // Encoder: fire ghost navigation with debounce to prevent double-triggering
    let lastEncoderTime = 0;
    const encoderCh = ablyClient.channels.get("encoder");
    encoderCh.subscribe(msg => {
      autoPowerOnOnce();
      const now = Date.now();
      if (now - lastEncoderTime < 150) return;  // Debounce: ignore rapid successive messages
      lastEncoderTime = now;
      
      const dir = decodeAblyMsg(msg).trim();
      if (dir === "right") navigateGhost(+1);
      if (dir === "left")  navigateGhost(-1);
    });

    // Power control: receive on/off signals from Arduino
    const powerCh = ablyClient.channels.get("power");
    powerCh.subscribe(msg => {
      autoPowerOnOnce();
      const cmd = decodeAblyMsg(msg).trim().toLowerCase();
      if (cmd === "on" || cmd === "off" || cmd === "power:on" || cmd === "power:off") {
        pressButton("center");
      }
    });

    // Wire vibrate publish to radar tap
    const vibrateCh = ablyClient.channels.get("vibrate");
    
    // Listen for vibrate commands (either from this UI or elsewhere) to play sound
    vibrateCh.subscribe(msg => {
      autoPowerOnOnce();
      const cmd = decodeAblyMsg(msg).trim().toLowerCase();
      if (cmd === "go" && isPowerOn) {
        const alarmSound = document.getElementById("alarm-sound");
        if (alarmSound) {
          alarmSound.currentTime = 0;
          const playPromise = alarmSound.play();
          if (playPromise !== undefined) {
            playPromise.catch(e => console.warn("Alarm playback failed:", e));
          }
          // Stop after exactly 5 seconds to match Arduino vibrator timeout
          setTimeout(() => {
            alarmSound.pause();
            alarmSound.currentTime = 0;
          }, 5000);
        }
      }
    });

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

// ─── Auto-vibrate when near ghost ─────────────────────────────────────────────
setInterval(() => {
  if (isPowerOn && selectedGhost && userLat !== null && typeof vibratePublish === 'function') {
    const dist = haversine(userLat, userLng, selectedGhost.lat, selectedGhost.lng);
    if (dist <= 30) {
      vibratePublish();
      console.log(`Auto-vibrating: Ghost is ${Math.round(dist)}m away.`);
    }
  }
}, 10000);

// ─── Init ─────────────────────────────────────────────────────────────────────
buildGhostList();
// Select a random ghost by default
currentGhostIndex = Math.floor(Math.random() * GHOSTS.length);
selectGhost(GHOSTS[currentGhostIndex]);
initGPS();
initMagnetometer();

// Set initial dark screen state (power OFF)
const layout = document.getElementById("pager");
if (layout) {
  layout.style.opacity = "0";
  layout.style.pointerEvents = "none";
}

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
