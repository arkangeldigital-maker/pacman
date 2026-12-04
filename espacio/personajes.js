// Personajes y planetas de "Guardianes del Espacio: ¡Viaje por el Sistema Solar!"
// Todo son figuras propias hechas con formas de Three.js: dos pequeños
// astronautas originales (el Capitán Cometa y la Capitana Luna) y planetas
// con carita, pintados con canvas. No se usan imágenes ni modelos de nadie.
import * as THREE from './three.module.min.js';
const TAU = Math.PI * 2;

/* ---------- Utilidades ---------- */
export function canvasTex(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
function rng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }

const matCache = new Map();
export function M(color, o = {}) {
  const key = color + JSON.stringify(o);
  if (!matCache.has(key)) matCache.set(key, new THREE.MeshStandardMaterial({ color, roughness: 0.5, metalness: 0, ...o }));
  return matCache.get(key);
}
export const sphere = (r, w = 28, h = 20) => new THREE.SphereGeometry(r, w, h);
export const cyl = (rt, rb, h, s = 20) => new THREE.CylinderGeometry(rt, rb, h, s);
export const cone = (r, h, s = 16) => new THREE.ConeGeometry(r, h, s);
export const caps = (r, l) => new THREE.CapsuleGeometry(r, l, 6, 16);
export function mk(geo, mat, parent, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  if (parent) parent.add(m);
  return m;
}
export function pivot(parent, x = 0, y = 0, z = 0) {
  const p = new THREE.Group();
  p.position.set(x, y, z);
  parent.add(p);
  return p;
}
export function starGeo(R = 0.5, r = 0.22, depth = 0.12) {
  const s = new THREE.Shape();
  for (let i = 0; i < 10; i++) {
    const a = i / 10 * TAU + Math.PI / 2, rr = i % 2 ? r : R;
    i ? s.lineTo(Math.cos(a) * rr, Math.sin(a) * rr) : s.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
  }
  s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelSize: depth * 0.4, bevelThickness: depth * 0.4, bevelSegments: 2 });
  g.center();
  return g;
}

/* ---------- Carita (ojos grandes y sonrisa) ---------- */
function addFace(parent, r, { z = 0, y = 0, eye = 0.16, sep = 0.32, blush = '#ff8fb3', dark = '#1d1b3a' } = {}) {
  const f = pivot(parent, 0, y, z);
  for (const s of [-1, 1]) {
    const e = mk(sphere(eye * r, 18, 14), M(dark, { roughness: 0.25 }), f, s * sep * r, 0.08 * r, 0);
    e.scale.set(1, 1.25, 0.6);
    mk(sphere(eye * 0.38 * r, 10, 8), M('#ffffff', { emissive: '#ffffff', emissiveIntensity: 0.6 }), e, -0.3 * eye * r, 0.35 * eye * r, 0.75 * eye * r);
    const b = mk(sphere(0.11 * r, 14, 10), M(blush, { transparent: true, opacity: 0.75 }), f, s * (sep + 0.17) * r, -0.14 * r, -0.03 * r);
    b.scale.set(1.3, 0.75, 0.3);
  }
  const smile = mk(new THREE.TorusGeometry(0.15 * r, 0.035 * r, 8, 20, Math.PI), M(dark), f, 0, -0.1 * r, 0);
  smile.rotation.z = Math.PI;
  return f;
}

/* ---------- Astronautas originales ---------- */
// colores: suit (traje), a1 (color principal), a2 (color secundario), skin, hair
export const HEROES = {
  cometa: { name: 'Capitán Cometa', suit: '#f7f9ff', a1: '#ff8a1f', a2: '#2fa8ff', skin: '#f2c19a', hair: '#6b3d1f', girl: false },
  luna: { name: 'Capitana Luna', suit: '#f7f9ff', a1: '#ff5fa8', a2: '#22cbb8', skin: '#e9b48a', hair: '#2b1a12', girl: true },
};

export function makeExplorer(key) {
  const c = HEROES[key];
  const root = new THREE.Group();
  const body = pivot(root, 0, 0, 0);
  const suit = M(c.suit, { roughness: 0.4 });
  const a1 = M(c.a1, { roughness: 0.4 });
  const a2 = M(c.a2, { roughness: 0.4 });

  // Piernas y botas
  const legs = [];
  for (const s of [-1, 1]) {
    const leg = pivot(body, s * 0.2, 0.72, 0);
    mk(caps(0.15, 0.32), suit, leg, 0, -0.25, 0);
    const boot = mk(sphere(0.2, 18, 14), a1, leg, 0, -0.58, 0.05);
    boot.scale.set(1, 0.75, 1.3);
    mk(new THREE.TorusGeometry(0.16, 0.04, 8, 18), a2, leg, 0, -0.45, 0).rotation.x = Math.PI / 2;
    legs.push(leg);
  }
  // Cuerpo
  const torso = mk(caps(0.42, 0.42), suit, body, 0, 1.05, 0);
  torso.scale.set(1, 1, 0.85);
  mk(new THREE.TorusGeometry(0.4, 0.07, 10, 28), a2, body, 0, 0.82, 0).rotation.x = Math.PI / 2;
  const hebilla = mk(cyl(0.11, 0.11, 0.06, 18), M('#ffd23f', { metalness: 0.3, roughness: 0.3 }), body, 0, 0.82, 0.38);
  hebilla.rotation.x = Math.PI / 2;
  // Escudo del pecho: círculo con estrella
  const badge = mk(cyl(0.2, 0.2, 0.05, 28), a2, body, 0, 1.15, 0.36);
  badge.rotation.x = Math.PI / 2 - 0.12;
  const st = mk(starGeo(0.15, 0.065, 0.04), M('#ffd23f', { emissive: '#ffb800', emissiveIntensity: 0.4 }), body, 0, 1.15, 0.4);
  st.rotation.x = -0.12;
  // Hombreras
  for (const s of [-1, 1]) { const h = mk(sphere(0.17, 16, 12), a1, body, s * 0.43, 1.38, 0); h.scale.set(1.1, 0.7, 1); }

  // Brazos
  const arms = [];
  for (const s of [-1, 1]) {
    const arm = pivot(body, s * 0.48, 1.36, 0);
    mk(caps(0.12, 0.34), suit, arm, 0, -0.28, 0);
    mk(sphere(0.15, 16, 12), a1, arm, 0, -0.55, 0);
    arm.rotation.z = s * 0.35;
    arms.push(arm);
  }

  // Mochila cohete
  const pack = pivot(body, 0, 1.05, -0.38);
  const bx = mk(new THREE.BoxGeometry(0.62, 0.66, 0.26), a2, pack, 0, 0, 0);
  bx.geometry.translate(0, 0, 0);
  const flames = [];
  for (const s of [-1, 1]) {
    mk(cyl(0.12, 0.14, 0.62, 16), M('#d9dde8', { metalness: 0.5, roughness: 0.3 }), pack, s * 0.2, -0.05, -0.16);
    mk(cone(0.12, 0.18, 16), a1, pack, s * 0.2, 0.34, -0.16);
    const fl = pivot(pack, s * 0.2, -0.38, -0.16);
    const outer = mk(cone(0.12, 0.5, 14), new THREE.MeshBasicMaterial({ color: '#ff9a2e', transparent: true, opacity: 0.85 }), fl, 0, -0.25, 0);
    outer.rotation.x = Math.PI;
    const inner = mk(cone(0.065, 0.3, 12), new THREE.MeshBasicMaterial({ color: '#fff3a0' }), fl, 0, -0.16, 0);
    inner.rotation.x = Math.PI;
    flames.push(fl);
  }

  // Cabeza
  const head = pivot(body, 0, 1.82, 0);
  mk(sphere(0.36, 28, 22), M(c.skin, { roughness: 0.65 }), head, 0, 0, 0);
  addFace(head, 0.36, { z: 0.33, y: -0.02, eye: 0.17, sep: 0.36 });
  const hairM = M(c.hair, { roughness: 0.8 });
  const cap = mk(new THREE.SphereGeometry(0.375, 28, 16, 0, TAU, 0, Math.PI * 0.42), hairM, head, 0, 0.01, -0.02);
  cap.rotation.x = -0.35;
  if (c.girl) {
    // dos chonguitos y flequillo
    for (const s of [-1, 1]) {
      mk(sphere(0.14, 16, 12), hairM, head, s * 0.33, 0.18, -0.05);
      mk(sphere(0.05, 10, 8), a1, head, s * 0.27, 0.24, 0.05);
    }
    const fr = mk(new THREE.SphereGeometry(0.38, 24, 10, -0.9, 1.8, 0.28, 0.35), hairM, head, 0, 0, 0);
    fr.rotation.y = 0;
  } else {
    // copete
    const tuft = mk(cone(0.1, 0.22, 10), hairM, head, 0.05, 0.36, 0.12);
    tuft.rotation.x = 0.6; tuft.rotation.z = -0.4;
  }
  // Casco de burbuja
  mk(sphere(0.56, 32, 24), new THREE.MeshStandardMaterial({ color: '#d6f1ff', transparent: true, opacity: 0.22, roughness: 0.05, metalness: 0.1, depthWrite: false }), head, 0, 0.04, 0);
  const shine = mk(sphere(0.12, 12, 10), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.55, depthWrite: false }), head, -0.25, 0.3, 0.38);
  shine.scale.set(1, 0.6, 0.3);
  mk(new THREE.TorusGeometry(0.42, 0.08, 10, 28), a1, head, 0, -0.42, 0).rotation.x = Math.PI / 2;
  // Antena
  mk(cyl(0.025, 0.025, 0.3, 8), M('#c8ccd8', { metalness: 0.5 }), head, 0.22, 0.68, 0);
  const tip = mk(sphere(0.07, 12, 10), M(c.a2, { emissive: c.a2, emissiveIntensity: 0.9 }), head, 0.22, 0.85, 0);

  root.traverse((o) => { if (o.isMesh) o.castShadow = false; });
  return { group: root, body, arms, legs, head, flames, tip, color: c.a1, name: c.name };
}

/* ---------- Sol y planetas ---------- */
const PAINT = {
  sol(g, w, h, R) {
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0, '#ffcf3a'); gr.addColorStop(0.5, '#ffb21f'); gr.addColorStop(1, '#ffcf3a');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 260; i++) { g.fillStyle = R() < 0.5 ? 'rgba(255,240,140,.45)' : 'rgba(255,130,20,.35)'; g.beginPath(); g.arc(R() * w, R() * h, 4 + R() * 16, 0, TAU); g.fill(); }
  },
  mercurio(g, w, h, R) {
    g.fillStyle = '#a9a4a0'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 90; i++) { const x = R() * w, y = R() * h, r = 3 + R() * 16; g.fillStyle = 'rgba(80,76,72,.45)'; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.fillStyle = 'rgba(220,216,210,.4)'; g.beginPath(); g.arc(x - r * 0.25, y - r * 0.25, r * 0.6, 0, TAU); g.fill(); }
  },
  venus(g, w, h, R) {
    g.fillStyle = '#f2cf7f'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 40; i++) { g.strokeStyle = R() < 0.5 ? 'rgba(255,240,190,.55)' : 'rgba(214,158,70,.45)'; g.lineWidth = 6 + R() * 14; g.beginPath(); const y = R() * h; g.moveTo(0, y); for (let x = 0; x <= w; x += 32) g.lineTo(x, y + Math.sin(x / 50 + i) * 10); g.stroke(); }
  },
  tierra(g, w, h, R) {
    g.fillStyle = '#2b7fe0'; g.fillRect(0, 0, w, h);
    const blob = (cx, cy, s, col) => { g.fillStyle = col; for (let i = 0; i < 14; i++) { g.beginPath(); g.arc(cx + (R() - 0.5) * s * 1.6, cy + (R() - 0.5) * s, s * (0.3 + R() * 0.4), 0, TAU); g.fill(); } };
    blob(90, 95, 52, '#3fb94f'); blob(150, 165, 40, '#3fb94f'); blob(265, 90, 60, '#46c157'); blob(300, 170, 34, '#d9b25a'); blob(420, 150, 38, '#3fb94f'); blob(455, 80, 30, '#46c157');
    g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, 16); g.fillRect(0, h - 16, w, 16);
    g.fillStyle = 'rgba(255,255,255,.7)';
    for (let i = 0; i < 26; i++) { g.beginPath(); g.ellipse(R() * w, 30 + R() * (h - 60), 18 + R() * 30, 5 + R() * 5, 0, 0, TAU); g.fill(); }
  },
  marte(g, w, h, R) {
    g.fillStyle = '#d9562b'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 70; i++) { g.fillStyle = R() < 0.5 ? 'rgba(140,45,20,.4)' : 'rgba(240,140,80,.35)'; g.beginPath(); g.ellipse(R() * w, R() * h, 8 + R() * 30, 5 + R() * 14, R() * 3, 0, TAU); g.fill(); }
    g.fillStyle = '#fff4ee'; g.fillRect(0, 0, w, 14); g.fillRect(0, h - 10, w, 10);
  },
  jupiter(g, w, h, R) {
    const cols = ['#f3e3c6', '#d9a571', '#f0d7ae', '#b9774a', '#f6ead4', '#cf9461', '#efd9b8', '#a8693f', '#f3e3c6'];
    let y = 0; const bh = h / cols.length;
    cols.forEach((c) => { g.fillStyle = c; g.fillRect(0, y, w, bh + 2); y += bh; });
    for (let i = 0; i < 30; i++) { g.strokeStyle = 'rgba(255,255,255,.18)'; g.lineWidth = 3; g.beginPath(); const yy = R() * h; g.moveTo(0, yy); for (let x = 0; x <= w; x += 24) g.lineTo(x, yy + Math.sin(x / 30 + i) * 4); g.stroke(); }
    // gran mancha roja (dibujada en el lado que mira a la cámara con la carita)
    g.fillStyle = '#c9472a'; g.beginPath(); g.ellipse(w * 0.62, h * 0.66, 34, 20, 0, 0, TAU); g.fill();
    g.fillStyle = '#e0714c'; g.beginPath(); g.ellipse(w * 0.62, h * 0.66, 20, 11, 0, 0, TAU); g.fill();
  },
  saturno(g, w, h) {
    const cols = ['#f6e7b8', '#e8cf8a', '#f3dea2', '#d8b66a', '#f6e7b8', '#e3c47d', '#f6e7b8'];
    let y = 0; const bh = h / cols.length;
    cols.forEach((c) => { g.fillStyle = c; g.fillRect(0, y, w, bh + 2); y += bh; });
  },
  urano(g, w, h) {
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0, '#b8f3f2'); gr.addColorStop(0.5, '#7fdde0'); gr.addColorStop(1, '#a8eeee');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
  },
  neptuno(g, w, h, R) {
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0, '#4a7cf0'); gr.addColorStop(0.5, '#2f56d6'); gr.addColorStop(1, '#4a7cf0');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 16; i++) { g.strokeStyle = 'rgba(190,215,255,.4)'; g.lineWidth = 3 + R() * 4; g.beginPath(); const yy = R() * h; g.moveTo(R() * w, yy); g.lineTo(R() * w, yy + (R() - 0.5) * 8); g.stroke(); }
    g.fillStyle = '#1c2f8a'; g.beginPath(); g.ellipse(w * 0.6, h * 0.62, 24, 13, 0, 0, TAU); g.fill();
  },
  luna(g, w, h, R) {
    g.fillStyle = '#d7d7dc'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 50; i++) { g.fillStyle = 'rgba(130,130,140,.45)'; g.beginPath(); g.arc(R() * w, R() * h, 3 + R() * 12, 0, TAU); g.fill(); }
  },
};
const texCache = new Map();
export function planetTex(key) {
  if (!texCache.has(key)) texCache.set(key, canvasTex(512, 256, (g, w, h) => PAINT[key](g, w, h, rng(key.length * 977 + key.charCodeAt(0)))));
  return texCache.get(key);
}

let ringTex = null;
function getRingTex() {
  if (ringTex) return ringTex;
  ringTex = canvasTex(256, 256, (g, w) => {
    const c = w / 2;
    const bands = [[0.56, 'rgba(0,0,0,0)'], [0.6, 'rgba(214,190,140,.55)'], [0.68, 'rgba(240,222,170,.9)'], [0.74, 'rgba(200,170,110,.75)'], [0.78, 'rgba(0,0,0,0)'], [0.82, 'rgba(236,214,160,.85)'], [0.92, 'rgba(210,186,130,.7)'], [1, 'rgba(0,0,0,0)']];
    for (let i = bands.length - 1; i >= 0; i--) { g.fillStyle = bands[i][1]; g.beginPath(); g.arc(c, c, bands[i][0] * c, 0, TAU); g.fill(); if (bands[i][1].endsWith(',0)')) { g.save(); g.globalCompositeOperation = 'destination-out'; g.beginPath(); g.arc(c, c, bands[i][0] * c, 0, TAU); g.fill(); g.restore(); } }
  });
  return ringTex;
}

// Crea un planeta con carita. La carita no gira: mira siempre hacia +z.
export function makePlanet(key, r, { face = true, glow = false } = {}) {
  const group = new THREE.Group();
  const mat = glow
    ? new THREE.MeshBasicMaterial({ map: planetTex(key) })
    : new THREE.MeshStandardMaterial({ map: planetTex(key), roughness: 0.85, metalness: 0 });
  const spin = mk(sphere(r, 40, 28), mat, group);
  let ring = null;
  if (key === 'saturno') {
    ring = mk(new THREE.RingGeometry(r * 1.25, r * 2.3, 64), new THREE.MeshBasicMaterial({ map: getRingTex(), transparent: true, side: THREE.DoubleSide, depthWrite: false }), group);
    // la textura es un cuadrado con círculos: reasignar UVs planas
    const pos = ring.geometry.attributes.position, uv = ring.geometry.attributes.uv, R2 = r * 2.3;
    for (let i = 0; i < pos.count; i++) uv.setXY(i, pos.getX(i) / (2 * R2) + 0.5, pos.getY(i) / (2 * R2) + 0.5);
    ring.rotation.x = -Math.PI / 2 + 0.42;
  }
  if (key === 'urano') {
    ring = mk(new THREE.TorusGeometry(r * 1.6, r * 0.02, 6, 64), new THREE.MeshBasicMaterial({ color: '#d9fbff', transparent: true, opacity: 0.5 }), group);
    ring.rotation.y = Math.PI / 2 - 0.3;
  }
  if (key === 'tierra') {
    const atm = mk(sphere(r * 1.06, 32, 24), new THREE.MeshBasicMaterial({ color: '#8fd0ff', transparent: true, opacity: 0.18, depthWrite: false }), group);
    atm.renderOrder = 1;
  }
  if (key === 'venus') {
    mk(sphere(r * 1.05, 32, 24), new THREE.MeshBasicMaterial({ color: '#fff0c0', transparent: true, opacity: 0.22, depthWrite: false }), group);
  }
  let faceG = null;
  if (face) {
    faceG = addFace(group, r, { z: r * 0.96, y: 0, eye: 0.12, sep: 0.3, dark: key === 'neptuno' ? '#0d1440' : '#1d1b3a', blush: key === 'marte' ? '#ff4040' : '#ff8fb3' });
    // pega la carita a la superficie
    faceG.children.forEach((m) => { m.position.z = Math.sqrt(Math.max(0, r * r - m.position.x ** 2 - m.position.y ** 2)) - r * 0.96 - (m.geometry.type === 'TorusGeometry' ? 0.005 * r : 0); });
  }
  return { group, spin, ring, face: faceG, r };
}
