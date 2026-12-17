// "Fly the site": a small top-down flight sim where each airport opens a page.
// Pure canvas 2D, no dependencies. World units are pixels at zoom 1.

export type Dest = {
  id: string;
  code: string;
  name: string;
  sub: string;
  url: string;
  x: number;
  y: number;
  kind: 'complete' | 'in-progress' | 'exploratory' | 'info' | 'contact';
  metric?: string;
  img?: string;
};

const WORLD_W = 3600;
const WORLD_H = 2600;
const TS = 3; // world px per terrain px
const NEAR = 105; // airport capture radius
const MAX_BANK = (35 * Math.PI) / 180;
const KIND_COLOR: Record<Dest['kind'], string> = {
  complete: '#3df5a7',
  'in-progress': '#ffb547',
  exploratory: '#63cdfa',
  info: '#c9a7ff',
  contact: '#ff7a8a',
};

// ───────────────────────── noise / terrain ─────────────────────────
function mulberry32(a: number) {
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeNoise(seed: number) {
  const rnd = mulberry32(seed);
  const perm = new Uint8Array(512);
  const p = Array.from({ length: 256 }, (_, i) => i);
  for (let i = 255; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [p[i], p[j]] = [p[j], p[i]];
  }
  for (let i = 0; i < 512; i++) perm[i] = p[i & 255];
  const val = Float32Array.from({ length: 256 }, () => rnd());
  const h = (i: number, j: number) => val[perm[(perm[i & 255] + j) & 255]];
  const vnoise = (x: number, y: number) => {
    const xi = Math.floor(x), yi = Math.floor(y);
    const xf = x - xi, yf = y - yi;
    const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
    const a = h(xi, yi), b = h(xi + 1, yi), c = h(xi, yi + 1), d = h(xi + 1, yi + 1);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  };
  return (x: number, y: number) => {
    let s = 0, amp = 0.5, f = 1, norm = 0;
    for (let o = 0; o < 5; o++) {
      s += amp * vnoise(x * f, y * f);
      norm += amp;
      amp *= 0.5;
      f *= 2.03;
    }
    return s / norm;
  };
}

function lerp(a: number, b: number, t: number) { return a + (b - a) * t; }
function mix(c1: number[], c2: number[], t: number) { return [lerp(c1[0], c2[0], t), lerp(c1[1], c2[1], t), lerp(c1[2], c2[2], t)]; }

const BANDS: [number, number[]][] = [
  [0.0, [8, 28, 48]],
  [0.36, [14, 52, 82]],
  [0.43, [28, 88, 118]],
  [0.455, [196, 180, 136]],
  [0.48, [92, 128, 66]],
  [0.58, [62, 104, 52]],
  [0.68, [44, 80, 44]],
  [0.76, [104, 102, 78]],
  [0.85, [140, 134, 120]],
  [0.93, [226, 230, 226]],
  [1.01, [240, 244, 242]],
];
function colorAt(e: number) {
  for (let i = 0; i < BANDS.length - 1; i++) {
    const [e0, c0] = BANDS[i], [e1, c1] = BANDS[i + 1];
    if (e <= e1) return mix(c0, c1, Math.max(0, Math.min(1, (e - e0) / (e1 - e0))));
  }
  return BANDS[BANDS.length - 1][1];
}

function buildTerrain(dests: Dest[]) {
  const w = Math.ceil(WORLD_W / TS), h = Math.ceil(WORLD_H / TS);
  const n = makeNoise(29);
  const elev = new Float32Array(w * h);
  for (let j = 0; j < h; j++) {
    for (let i = 0; i < w; i++) {
      const x = i * TS, y = j * TS;
      let e = n(x / 700, y / 700);
      // continent falloff toward edges
      const dx = (x / WORLD_W - 0.5) * 2, dy = (y / WORLD_H - 0.5) * 2;
      const r = Math.sqrt(dx * dx * 0.8 + dy * dy * 0.9);
      e = e * 1.25 - 0.18 - Math.max(0, r - 0.55) * 0.9 + 0.1;
      // guarantee land (and flat-ish ground) at every airport
      for (const d of dests) {
        const dx2 = x - d.x, dy2 = y - d.y;
        const r2 = dx2 * dx2 + dy2 * dy2;
        if (r2 > 640000) continue; // > 800 px away: negligible
        const k = Math.exp(-r2 / 67600); // (260 px)^2
        e = lerp(e, Math.max(e, 0.53), k);
      }
      elev[j * w + i] = e;
    }
  }
  const cv = document.createElement('canvas');
  cv.width = w;
  cv.height = h;
  const ctx = cv.getContext('2d')!;
  const img = ctx.createImageData(w, h);
  for (let j = 0; j < h; j++) {
    for (let i = 0; i < w; i++) {
      const e = elev[j * w + i];
      let c = colorAt(e);
      if (e > 0.455) {
        // hillshade from the north-west
        const e2 = elev[Math.max(0, j - 1) * w + Math.max(0, i - 1)];
        const s = Math.max(-0.35, Math.min(0.35, (e - e2) * 9));
        c = c.map((v) => v * (1 + s));
      } else {
        // subtle water ripple
        const rip = Math.sin(i * 0.35 + j * 0.12) * 2;
        c = c.map((v) => v + rip);
      }
      const k = (j * w + i) * 4;
      img.data[k] = c[0];
      img.data[k + 1] = c[1];
      img.data[k + 2] = c[2];
      img.data[k + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return cv;
}

// ───────────────────────── main ─────────────────────────
export function startFlight(opts: {
  canvas: HTMLCanvasElement;
  minimap: HTMLCanvasElement;
  dests: Dest[];
  ui: {
    intro: HTMLElement;
    panel: HTMLElement;
    hud: HTMLElement;
    spd: HTMLElement;
    alt: HTMLElement;
    hdg: HTMLElement;
    visited: HTMLElement;
    toast: HTMLElement;
    autoBtn: HTMLElement;
  };
}) {
  const { canvas, minimap, dests, ui } = opts;
  const ctx = canvas.getContext('2d')!;
  const mctx = minimap.getContext('2d')!;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const terrain = buildTerrain(dests);
  // minimap background
  const MM_W = minimap.width, MM_H = minimap.height;
  const mmBg = document.createElement('canvas');
  mmBg.width = MM_W;
  mmBg.height = MM_H;
  mmBg.getContext('2d')!.drawImage(terrain, 0, 0, MM_W, MM_H);

  // runway orientations (stable per airport)
  const rr = mulberry32(7);
  const runwayAng = new Map(dests.map((d) => [d.id, rr() * Math.PI]));

  // clouds
  const cr = mulberry32(11);
  const clouds = Array.from({ length: 34 }, () => ({
    x: cr() * WORLD_W,
    y: cr() * WORLD_H,
    puffs: Array.from({ length: 5 + Math.floor(cr() * 5) }, () => ({ dx: (cr() - 0.5) * 140, dy: (cr() - 0.5) * 60, r: 30 + cr() * 46 })),
  }));

  // visited (session)
  const visited = new Set<string>(JSON.parse(sessionStorage.getItem('nks-visited') || '[]'));
  const saveVisited = () => sessionStorage.setItem('nks-visited', JSON.stringify([...visited]));

  // plane state
  const last = sessionStorage.getItem('nks-last');
  const lastDest = dests.find((d) => d.id === last);
  const plane = {
    x: lastDest ? lastDest.x : WORLD_W / 2,
    y: lastDest ? lastDest.y + 40 : WORLD_H / 2 + 120,
    h: lastDest ? Math.PI : 0, // heading, 0 = north, clockwise
    v: 150,
    vTarget: 150,
    bank: 0,
    alt: lastDest ? 200 : 2500,
    scale: 1,
  };
  const trail: { x: number; y: number }[] = [];

  let introOpen = !lastDest;
  let autopilot = false;
  let apIndex = 0;
  let apHold = 0;
  let landing: { d: Dest; t: number } | null = null;
  let active: Dest | null = null;
  const keys = new Set<string>();
  let steer: { x: number; y: number } | null = null;
  let toastT = 0;

  // view
  let vw = 0, vh = 0, zoom = 1;
  const cam = { x: plane.x, y: plane.y };
  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    vw = canvas.clientWidth;
    vh = canvas.clientHeight;
    canvas.width = Math.round(vw * dpr);
    canvas.height = Math.round(vh * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    zoom = vw < 700 ? 0.68 : vw < 1100 ? 0.85 : 1;
  }
  resize();
  addEventListener('resize', resize);

  const toScreen = (x: number, y: number) => ({ x: (x - cam.x) * zoom + vw / 2, y: (y - cam.y) * zoom + vh / 2 });
  const toWorld = (sx: number, sy: number) => ({ x: (sx - vw / 2) / zoom + cam.x, y: (sy - vh / 2) / zoom + cam.y });
  const wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));

  function toast(msg: string, secs = 2.2) {
    ui.toast.textContent = msg;
    ui.toast.classList.add('show');
    toastT = secs;
  }

  // ───────── input ─────────
  const FLIGHT_KEYS = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'a', 'd', 'w', 's', 'A', 'D', 'W', 'S'];
  addEventListener('keydown', (e) => {
    if (introOpen) return;
    if (FLIGHT_KEYS.includes(e.key)) {
      keys.add(e.key.toLowerCase());
      e.preventDefault();
      if (autopilot) setAutopilot(false);
    } else if ((e.key === 'Enter' || e.key === ' ') && active && !landing) {
      e.preventDefault();
      land(active);
    } else if (e.key === 'p' || e.key === 'P') {
      setAutopilot(!autopilot);
    }
  });
  addEventListener('keyup', (e) => keys.delete(e.key.toLowerCase()));
  addEventListener('blur', () => keys.clear());

  canvas.addEventListener('pointerdown', (e) => {
    if (introOpen) return;
    canvas.setPointerCapture(e.pointerId);
    steer = toWorld(e.offsetX, e.offsetY);
    if (autopilot) setAutopilot(false);
  });
  canvas.addEventListener('pointermove', (e) => { if (steer) steer = toWorld(e.offsetX, e.offsetY); });
  const endSteer = () => (steer = null);
  canvas.addEventListener('pointerup', endSteer);
  canvas.addEventListener('pointercancel', endSteer);

  function setAutopilot(on: boolean) {
    autopilot = on;
    apHold = 0;
    ui.autoBtn.classList.toggle('on', on);
    ui.autoBtn.textContent = on ? '■ Stop autopilot' : '▶ Autopilot tour';
    if (on) {
      // resume at the first not-yet-visited stop
      const i = dests.findIndex((d) => !visited.has(d.id) && d.kind !== 'contact');
      apIndex = i >= 0 ? i : 0;
      toast(`Autopilot engaged → ${dests[apIndex].code}`);
    }
  }
  ui.autoBtn.addEventListener('click', () => setAutopilot(!autopilot));

  function land(d: Dest) {
    if (d.url.startsWith('mailto:')) {
      location.href = d.url;
      return;
    }
    landing = { d, t: 0 };
    setAutopilot(false);
    sessionStorage.setItem('nks-last', d.id);
    visited.add(d.id);
    saveVisited();
  }

  // public hooks for the intro buttons
  const api = {
    takeOff(withAutopilot = false) {
      introOpen = false;
      ui.intro.classList.add('hidden');
      ui.hud.classList.remove('hidden');
      sessionStorage.setItem('nks-flown', '1');
      if (withAutopilot) setAutopilot(true);
      else toast('Arrow keys / WASD to fly · click & hold to steer', 4);
      canvas.focus();
    },
    showIntro() {
      introOpen = true;
      setAutopilot(false);
      ui.intro.classList.remove('hidden');
      ui.hud.classList.add('hidden');
    },
  };
  if (!introOpen) {
    ui.intro.classList.add('hidden');
    ui.hud.classList.remove('hidden');
    toast(`Departed ${lastDest!.code} · pick your next stop`, 3);
  }

  // panel
  function renderPanel(d: Dest | null) {
    if (!d) {
      ui.panel.classList.remove('show');
      return;
    }
    const color = KIND_COLOR[d.kind];
    ui.panel.style.setProperty('--k', color);
    ui.panel.innerHTML = `
      ${d.img ? `<img src="${d.img}" alt="" />` : ''}
      <div class="pb">
        <div class="pc"><span class="code">${d.code}</span><span class="kind">${d.kind === 'info' ? 'info' : d.kind === 'contact' ? 'radio' : d.kind.replace('-', ' ')}</span></div>
        <h3>${d.name}</h3>
        <p>${d.sub}</p>
        ${d.metric ? `<p class="metric">${d.metric}</p>` : ''}
        <a class="land" href="${d.url}">${d.url.startsWith('mailto:') ? 'Open radio (email)' : 'Land & open'} <kbd>↵</kbd></a>
      </div>`;
    ui.panel.querySelector('a.land')!.addEventListener('click', (e) => {
      e.preventDefault();
      land(d);
    });
    ui.panel.classList.add('show');
  }

  // ───────── update ─────────
  function update(dt: number, t: number) {
    // attract mode behind the intro: gentle orbit
    let targetBank = 0;
    let desired: number | null = null;

    if (landing) {
      landing.t += dt;
      plane.vTarget = 60;
      plane.alt = Math.max(0, plane.alt - 2400 * dt);
      plane.scale = Math.max(0.55, 1 - landing.t * 0.5);
      // line up with runway
      const ang = runwayAng.get(landing.d.id)! + Math.PI / 2;
      const dh = wrap(ang - plane.h);
      const dh2 = wrap(ang + Math.PI - plane.h);
      targetBank = Math.max(-MAX_BANK, Math.min(MAX_BANK, (Math.abs(dh) < Math.abs(dh2) ? dh : dh2) * 1.5));
      if (landing.t > 0.9) {
        location.href = landing.d.url;
        landing.t = -1e9; // stop re-triggering
      }
    } else if (introOpen) {
      if (!reduce) targetBank = MAX_BANK * 0.45;
      plane.vTarget = reduce ? 0 : 130;
    } else {
      if (keys.has('arrowleft') || keys.has('a')) targetBank = -MAX_BANK;
      if (keys.has('arrowright') || keys.has('d')) targetBank = MAX_BANK;
      if (keys.has('arrowup') || keys.has('w')) plane.vTarget = Math.min(290, plane.vTarget + 140 * dt);
      if (keys.has('arrowdown') || keys.has('s')) plane.vTarget = Math.max(80, plane.vTarget - 140 * dt);

      if (steer) desired = Math.atan2(steer.x - plane.x, -(steer.y - plane.y));

      if (autopilot) {
        const d = dests[apIndex];
        const dist = Math.hypot(d.x - plane.x, d.y - plane.y);
        if (apHold > 0) {
          apHold -= dt;
          targetBank = MAX_BANK * 0.8; // orbit the airport
          plane.vTarget = 120;
          if (apHold <= 0) {
            visited.add(d.id);
            saveVisited();
            apIndex = (apIndex + 1) % dests.length;
            if (dests[apIndex].kind === 'contact') apIndex = (apIndex + 1) % dests.length;
            toast(`Next stop → ${dests[apIndex].code} · ${dests[apIndex].name}`);
          }
        } else {
          desired = Math.atan2(d.x - plane.x, -(d.y - plane.y));
          plane.vTarget = dist > 500 ? 250 : 150;
          if (dist < 60) apHold = 4.5;
        }
      }

      // edge of airspace: turn back toward the middle
      const m = 160;
      if (plane.x < m || plane.y < m || plane.x > WORLD_W - m || plane.y > WORLD_H - m) {
        desired = Math.atan2(WORLD_W / 2 - plane.x, -(WORLD_H / 2 - plane.y));
        if (toastT <= 0) toast('Edge of airspace, turning back');
      }
      if (desired !== null) targetBank = Math.max(-MAX_BANK, Math.min(MAX_BANK, wrap(desired - plane.h) * 1.8));
    }

    plane.bank += (targetBank - plane.bank) * Math.min(1, dt * 4);
    plane.v += (plane.vTarget - plane.v) * Math.min(1, dt * 1.5);
    const turnRate = 1.25 * Math.tan(plane.bank) * Math.sqrt(150 / Math.max(plane.v, 60));
    plane.h = wrap(plane.h + turnRate * dt);
    plane.x += Math.sin(plane.h) * plane.v * dt;
    plane.y -= Math.cos(plane.h) * plane.v * dt;
    if (!landing) {
      const altTarget = introOpen ? 2500 : 900 + (plane.v - 80) * 10;
      plane.alt += (altTarget - plane.alt) * Math.min(1, dt * 0.8);
    }

    // trail
    if (!reduce && plane.v > 1) {
      trail.push({ x: plane.x, y: plane.y });
      if (trail.length > 70) trail.shift();
    }

    // camera with lead
    const lead = 0.55;
    const tx = plane.x + Math.sin(plane.h) * plane.v * lead;
    const ty = plane.y - Math.cos(plane.h) * plane.v * lead;
    cam.x += (tx - cam.x) * Math.min(1, dt * 2.2);
    cam.y += (ty - cam.y) * Math.min(1, dt * 2.2);

    // clouds drift
    if (!reduce) for (const c of clouds) { c.x = (c.x + 9 * dt + WORLD_W) % WORLD_W; }

    // proximity
    let near: Dest | null = null;
    let best = Infinity;
    for (const d of dests) {
      const dd = Math.hypot(d.x - plane.x, d.y - plane.y);
      if (dd < NEAR && dd < best) { best = dd; near = d; }
    }
    if (autopilot && apHold > 0) near = dests[apIndex]; // show the stop while orbiting it
    if (introOpen) near = null;
    if (near !== active) {
      active = near;
      renderPanel(active);
    }

    // HUD
    ui.spd.textContent = String(Math.round(plane.v * 0.5)).padStart(3, '0');
    ui.alt.textContent = String(Math.round(plane.alt / 10) * 10).padStart(4, '0');
    ui.hdg.textContent = String(Math.round(((plane.h * 180) / Math.PI + 360) % 360)).padStart(3, '0');
    ui.visited.textContent = `${[...visited].filter((id) => dests.some((d) => d.id === id)).length}/${dests.length}`;
    if (toastT > 0) {
      toastT -= dt;
      if (toastT <= 0) ui.toast.classList.remove('show');
    }
    void t;
  }

  // ───────── draw ─────────
  function drawPlaneShape(c: CanvasRenderingContext2D, fill: string, stroke: string | null, stripe: string | null) {
    const wingScale = Math.cos(plane.bank);
    c.beginPath();
    // fuselage
    c.moveTo(0, -26);
    c.quadraticCurveTo(5, -20, 5, -6);
    c.lineTo(3.5, 20);
    c.lineTo(-3.5, 20);
    c.lineTo(-5, -6);
    c.quadraticCurveTo(-5, -20, 0, -26);
    c.closePath();
    c.fillStyle = fill;
    c.fill();
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = 1; c.stroke(); }
    // wings
    c.save();
    c.scale(wingScale, 1);
    c.beginPath();
    c.roundRect(-34, -10, 68, 9, 3);
    c.fillStyle = fill;
    c.fill();
    if (stroke) c.stroke();
    if (stripe) { c.fillStyle = stripe; c.fillRect(-34, -10, 7, 9); c.fillRect(27, -10, 7, 9); }
    c.restore();
    // tailplane
    c.beginPath();
    c.roundRect(-12, 15, 24, 6, 2);
    c.fillStyle = fill;
    c.fill();
    if (stroke) c.stroke();
    if (stripe) { c.fillStyle = stripe; c.fillRect(-1.2, -4, 2.4, 22); }
  }

  function draw(t: number) {
    ctx.clearRect(0, 0, vw, vh);

    // terrain
    const tl = toWorld(0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.fillStyle = '#081c30';
    ctx.fillRect(0, 0, vw, vh);
    ctx.drawImage(terrain, tl.x / TS, tl.y / TS, vw / zoom / TS, vh / zoom / TS, 0, 0, vw, vh);

    // cloud shadows (on ground)
    ctx.fillStyle = 'rgba(0,0,0,0.16)';
    for (const c of clouds) {
      const s = toScreen(c.x + 60, c.y + 80);
      if (s.x < -300 || s.y < -300 || s.x > vw + 300 || s.y > vh + 300) continue;
      ctx.beginPath();
      for (const p of c.puffs) { ctx.moveTo(s.x + p.dx * zoom + p.r * zoom, s.y + p.dy * zoom); ctx.arc(s.x + p.dx * zoom, s.y + p.dy * zoom, p.r * zoom, 0, Math.PI * 2); }
      ctx.fill();
    }

    // flight-plan route
    ctx.save();
    ctx.setLineDash([6, 10]);
    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    dests.forEach((d, i) => { const s = toScreen(d.x, d.y); if (i === 0) ctx.moveTo(s.x, s.y); else ctx.lineTo(s.x, s.y); });
    ctx.stroke();
    ctx.restore();

    // airports
    for (const d of dests) {
      const s = toScreen(d.x, d.y);
      if (s.x < -160 || s.y < -160 || s.x > vw + 160 || s.y > vh + 160) continue;
      const color = KIND_COLOR[d.kind];
      const ang = runwayAng.get(d.id)!;
      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.scale(zoom, zoom);
      // apron / grass clearing
      ctx.fillStyle = 'rgba(30, 50, 30, 0.35)';
      ctx.beginPath();
      ctx.ellipse(0, 0, 92, 48, ang, 0, Math.PI * 2);
      ctx.fill();
      // runway
      ctx.rotate(ang);
      ctx.fillStyle = '#2a2e33';
      ctx.fillRect(-78, -9, 156, 18);
      ctx.fillStyle = '#e9eef2';
      for (let k = -62; k < 62; k += 16) ctx.fillRect(k, -0.9, 9, 1.8);
      for (let k = -6; k <= 6; k += 3) { ctx.fillRect(-76, k - 0.6, 7, 1.2); ctx.fillRect(69, k - 0.6, 7, 1.2); }
      ctx.restore();

      // beacon
      const pulse = reduce ? 0.5 : (Math.sin(t * 3 + d.x) + 1) / 2;
      const isActive = active === d;
      ctx.beginPath();
      ctx.arc(s.x, s.y, (isActive ? 26 : 14 + pulse * 10) * zoom, 0, Math.PI * 2);
      ctx.strokeStyle = color;
      ctx.globalAlpha = isActive ? 0.9 : 0.25 + pulse * 0.35;
      ctx.lineWidth = isActive ? 2.5 : 1.5;
      ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.beginPath();
      ctx.arc(s.x, s.y, 4, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();

      // label
      const label = d.code;
      ctx.font = '600 12px "JetBrains Mono", monospace';
      const lw = ctx.measureText(label).width + 12;
      const ly = s.y - 58 * zoom - 10;
      ctx.fillStyle = 'rgba(7,11,16,0.82)';
      ctx.strokeStyle = color;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(s.x - lw / 2, ly - 11, lw, 20, 4);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = color;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, s.x, ly);
      ctx.font = '500 12.5px "Inter Variable", system-ui, sans-serif';
      ctx.fillStyle = '#eef4f8';
      ctx.shadowColor = 'rgba(0,0,0,0.8)';
      ctx.shadowBlur = 4;
      ctx.fillText(d.name + (visited.has(d.id) ? '  ✓' : ''), s.x, ly + 22);
      ctx.shadowBlur = 0;
    }

    // contrail
    if (trail.length > 2) {
      for (const side of [-1, 1]) {
        ctx.beginPath();
        trail.forEach((p, i) => {
          const s = toScreen(p.x, p.y);
          if (i === 0) ctx.moveTo(s.x, s.y); else ctx.lineTo(s.x, s.y);
        });
        ctx.strokeStyle = 'rgba(255,255,255,0.10)';
        ctx.lineWidth = 2 + side * 0.5 + 1;
        ctx.stroke();
      }
    }

    // plane shadow then plane
    const ps = toScreen(plane.x, plane.y);
    const sh = (plane.alt / 2500) * 46 * zoom;
    ctx.save();
    ctx.translate(ps.x + sh, ps.y + sh * 1.2);
    ctx.rotate(plane.h);
    ctx.scale(zoom * plane.scale * 0.95, zoom * plane.scale * 0.95);
    drawPlaneShape(ctx, 'rgba(0,0,0,0.35)', null, null);
    ctx.restore();

    ctx.save();
    ctx.translate(ps.x, ps.y);
    ctx.rotate(plane.h);
    const ps2 = zoom * plane.scale * (1 + plane.alt / 12000);
    ctx.scale(ps2, ps2);
    drawPlaneShape(ctx, '#f3f6f8', '#9aa7b1', '#ff8a3d');
    // prop disc
    ctx.beginPath();
    ctx.ellipse(0, -28, 9, 2.2, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(220,230,240,0.45)';
    ctx.fill();
    // nav lights
    const blink = Math.sin(t * 6) > 0.6 ? 1 : 0.25;
    ctx.fillStyle = `rgba(255,60,60,${blink})`;
    ctx.beginPath(); ctx.arc(-34 * Math.cos(plane.bank), -6, 2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = `rgba(60,255,120,${blink})`;
    ctx.beginPath(); ctx.arc(34 * Math.cos(plane.bank), -6, 2, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    // clouds (above plane, parallax)
    for (const c of clouds) {
      const sx = (c.x - cam.x) * zoom * 1.25 + vw / 2;
      const sy = (c.y - cam.y) * zoom * 1.25 + vh / 2;
      if (sx < -300 || sy < -300 || sx > vw + 300 || sy > vh + 300) continue;
      // fade clouds near the plane so it never hides
      const dp = Math.hypot(sx - ps.x, sy - ps.y);
      const a = Math.min(0.55, Math.max(0.08, (dp - 60) / 400));
      ctx.fillStyle = `rgba(245,248,252,${a})`;
      ctx.beginPath();
      for (const p of c.puffs) { ctx.moveTo(sx + p.dx * zoom + p.r * zoom * 1.1, sy + p.dy * zoom); ctx.arc(sx + p.dx * zoom, sy + p.dy * zoom, p.r * zoom * 1.1, 0, Math.PI * 2); }
      ctx.fill();
    }

    // steer target marker
    if (steer) {
      const s = toScreen(steer.x, steer.y);
      ctx.strokeStyle = 'rgba(61,245,167,0.8)';
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(s.x, s.y, 10, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(s.x - 16, s.y); ctx.lineTo(s.x - 6, s.y); ctx.moveTo(s.x + 6, s.y); ctx.lineTo(s.x + 16, s.y);
      ctx.moveTo(s.x, s.y - 16); ctx.lineTo(s.x, s.y - 6); ctx.moveTo(s.x, s.y + 6); ctx.lineTo(s.x, s.y + 16); ctx.stroke();
    }

    // off-screen airport pointers
    if (!introOpen) {
      // keep pointers clear of the HUD bars at the top and bottom
      const padX = 30, padTop = 84, padBot = vw < 760 ? 130 : 78;
      const cx = vw / 2, cy = (padTop + (vh - padBot)) / 2;
      const hw = vw / 2 - padX, hh = (vh - padBot - padTop) / 2;
      for (const d of dests) {
        const s = toScreen(d.x, d.y);
        if (s.x > 0 && s.y > 0 && s.x < vw && s.y < vh) continue;
        const dx = s.x - cx, dy = s.y - cy;
        const k = Math.min(hw / Math.abs(dx || 1e-6), hh / Math.abs(dy || 1e-6));
        const ex = cx + dx * k, ey = cy + dy * k;
        const a = Math.atan2(dy, dx);
        const color = KIND_COLOR[d.kind];
        const isTarget = autopilot && dests[apIndex] === d;
        ctx.save();
        ctx.translate(ex, ey);
        ctx.globalAlpha = isTarget ? 1 : 0.7;
        ctx.save();
        ctx.rotate(a);
        ctx.beginPath(); ctx.moveTo(9, 0); ctx.lineTo(-5, -6); ctx.lineTo(-5, 6); ctx.closePath();
        ctx.fillStyle = color; ctx.fill();
        ctx.restore();
        ctx.font = '600 10.5px "JetBrains Mono", monospace';
        ctx.fillStyle = color;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(d.code, -Math.cos(a) * 22, -Math.sin(a) * 16);
        ctx.restore();
      }
    }

    // minimap
    mctx.clearRect(0, 0, MM_W, MM_H);
    mctx.drawImage(mmBg, 0, 0);
    mctx.fillStyle = 'rgba(7,11,16,0.25)';
    mctx.fillRect(0, 0, MM_W, MM_H);
    const sx = MM_W / WORLD_W, sy = MM_H / WORLD_H;
    for (const d of dests) {
      mctx.fillStyle = KIND_COLOR[d.kind];
      mctx.beginPath(); mctx.arc(d.x * sx, d.y * sy, visited.has(d.id) ? 2.2 : 3, 0, Math.PI * 2); mctx.fill();
    }
    mctx.strokeStyle = 'rgba(255,255,255,0.5)';
    mctx.lineWidth = 1;
    mctx.strokeRect(tl.x * sx, tl.y * sy, (vw / zoom) * sx, (vh / zoom) * sy);
    mctx.save();
    mctx.translate(plane.x * sx, plane.y * sy);
    mctx.rotate(plane.h);
    mctx.fillStyle = '#fff';
    mctx.beginPath(); mctx.moveTo(0, -5); mctx.lineTo(3.5, 4); mctx.lineTo(-3.5, 4); mctx.closePath(); mctx.fill();
    mctx.restore();
  }

  let lastT = performance.now();
  function frame(now: number) {
    const dt = Math.min((now - lastT) / 1000, 0.05);
    lastT = now;
    update(dt, now / 1000);
    draw(now / 1000);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  // BFCache: coming back via the browser's back button restores a frozen "landing" state
  addEventListener('pageshow', (e) => {
    if ((e as PageTransitionEvent).persisted) {
      landing = null;
      plane.scale = 1;
      plane.alt = 300;
      plane.v = plane.vTarget = 150;
      plane.h = wrap(plane.h + Math.PI);
    }
  });

  return api;
}
