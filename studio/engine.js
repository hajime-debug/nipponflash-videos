import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

const W = 720, H = 1280;
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setSize(W, H); renderer.setPixelRatio(1);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(50, W / H, 0.1, 340);
const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(new THREE.Vector2(W / 2, H / 2), 0.8, 0.5, 0.82);
composer.addPass(bloom);
composer.addPass(new OutputPass());

// ---------------- helpers ----------------
const lerp = (a, b, x) => a + (b - a) * x;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ease = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const deg = d => d * Math.PI / 180;
const JP = '"Noto Sans CJK JP", "Noto Serif CJK JP", sans-serif';
const glowMats = [];
const matCache = {};
function mat(c, extra) {
  if (!extra && matCache[c] !== undefined) return matCache[c];
  const m = new THREE.MeshLambertMaterial({ color: c, ...(extra || {}) });
  if (!extra) matCache[c] = m;
  return m;
}
function glow(c, base = 0.6) { const m = new THREE.MeshLambertMaterial({ color: c, emissive: c, emissiveIntensity: base }); m.userData.base = base; glowMats.push(m); return m; }
const basic = (c) => new THREE.MeshBasicMaterial({ color: c });
const BOXG = new THREE.BoxGeometry(1, 1, 1);
function box(w, h, d, m, x, y, z, parent, shadow = true) {
  const mesh = new THREE.Mesh(BOXG, (typeof m === 'number' || typeof m === 'string') ? mat(m) : m);
  mesh.scale.set(w, h, d); mesh.position.set(x, y, z);
  mesh.castShadow = shadow; mesh.receiveShadow = true; parent.add(mesh); return mesh;
}
function cyl(rt, rb, h, m, x, y, z, parent, seg = 12, shadow = true) {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), (typeof m === 'number' || typeof m === 'string') ? mat(m) : m);
  mesh.position.set(x, y, z); mesh.castShadow = shadow; mesh.receiveShadow = true; parent.add(mesh); return mesh;
}
function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
function rr(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
function texPlane(tex, w, h, parent, x, y, z, ry = 0, lit = false) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), lit ? new THREE.MeshLambertMaterial({ map: tex, transparent: true }) : new THREE.MeshBasicMaterial({ map: tex, transparent: true }));
  m.position.set(x, y, z); m.rotation.y = ry; parent.add(m); return m;
}
function vertSign(text, bg, fg, w = 1.3, h = 4.2) {
  return canvasTex(128, 420, (g) => { g.fillStyle = bg; g.fillRect(0, 0, 128, 420); g.strokeStyle = fg; g.lineWidth = 8; g.strokeRect(6, 6, 116, 408);
    g.fillStyle = fg; g.font = `bold 84px ${JP}`; g.textAlign = 'center'; g.textBaseline = 'middle';
    const chars = [...text]; chars.forEach((c, i) => g.fillText(c, 64, 420 / (chars.length + 1) * (i + 1))); });
}
const softTex = canvasTex(64, 64, (g) => { const gr = g.createRadialGradient(32, 32, 2, 32, 32, 30); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); });

// ---------------- lighting presets ----------------
function skyTex(top, mid, bot) { return canvasTex(4, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, top); gr.addColorStop(0.55, mid); gr.addColorStop(1, bot); g.fillStyle = gr; g.fillRect(0, 0, w, h); }); }
const PRESETS = {
  day: { sky: skyTex('#2f8fe8', '#8cc8ff', '#eaf6ff'), hemi: [0xdff0ff, 0x8a7a60, 1.25], sun: [0xfff2dd, 1.6], sunPos: [30, 60, 25], fog: [0xcfe6ff, 80, 230], bloom: 0, glow: 0.35 },
  sunset: { sky: skyTex('#2d2b6e', '#e5705a', '#ffcf86'), hemi: [0xffc9a0, 0x5a4060, 1.0], sun: [0xffa060, 1.8], sunPos: [-40, 22, -40], fog: [0xe8907a, 70, 220], bloom: 0.55, glow: 0.9 },
  night: { sky: skyTex('#040818', '#101b52', '#40306e'), hemi: [0x9aa6ff, 0x403050, 0.85], sun: [0xaabbff, 0.6], sunPos: [-20, 50, 20], fog: [0x161c45, 55, 190], bloom: 0.55, glow: 0.9, stars: true },
  indoor: { sky: skyTex('#3a2a20', '#3a2a20', '#3a2a20'), hemi: [0xfff4e6, 0x8a7060, 1.45], sun: [0xffe6c8, 1.05], sunPos: [10, 40, 30], fog: null, bloom: 0.35, glow: 1.0 },
  shop: { sky: skyTex('#cfd6e0', '#cfd6e0', '#cfd6e0'), hemi: [0xf4f8ff, 0xb4bcc8, 1.7], sun: [0xffffff, 0.8], sunPos: [10, 40, 30], fog: null, bloom: 0.3, glow: 1.0 },
  club: { sky: skyTex('#0a0418', '#0a0418', '#0a0418'), hemi: [0xe0c8ff, 0x503060, 1.5], sun: [0xffc0e8, 1.0], sunPos: [10, 40, 30], fog: null, bloom: 0.45, glow: 0.9 },
};
const hemi = new THREE.HemisphereLight(0xffffff, 0x888888, 1); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xffffff, 1); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024);
Object.assign(sun.shadow.camera, { left: -35, right: 35, top: 35, bottom: -35, far: 220 }); sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.05;
scene.add(sun); scene.add(sun.target);
const stars = (() => { const g = new THREE.BufferGeometry(); const p = []; for (let i = 0; i < 500; i++) { const a = rnd(i) * Math.PI * 2, e = 0.12 + rnd(i + 99) * 1.3; p.push(Math.cos(a) * Math.cos(e) * 250, Math.sin(e) * 250, Math.sin(a) * Math.cos(e) * 250); }
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); const s = new THREE.Points(g, new THREE.PointsMaterial({ color: 0xffffff, size: 1.6, sizeAttenuation: false, fog: false })); scene.add(s); return s; })();
let curPreset = null;
function applyPreset(name, sunOverride) {
  const p = PRESETS[name]; curPreset = p;
  scene.background = p.sky; hemi.color.set(p.hemi[0]); hemi.groundColor.set(p.hemi[1]); hemi.intensity = p.hemi[2];
  sun.color.set(p.sun[0]); sun.intensity = p.sun[1];
  const sp = sunOverride || p.sunPos; sun.position.set(sp[0], sp[1], sp[2]); sun.target.position.set(0, 0, 0);
  scene.fog = p.fog ? new THREE.Fog(p.fog[0], p.fog[1], p.fog[2]) : null;
  bloom.strength = p.bloom; glowMats.forEach(m => m.emissiveIntensity = m.userData.base * p.glow / 0.6);
  stars.visible = !!p.stars; stars.position.copy(camera.position);
}

// ---------------- faces ----------------
const SKIN = '#ffd9b3';
function faceTex(expr, opt = {}) {
  const skin = opt.skin || SKIN;
  return canvasTex(128, 128, (g) => {
    g.fillStyle = skin; g.fillRect(0, 0, 128, 128);
    if (opt.mask) { g.fillStyle = opt.mask; g.fillRect(0, 0, 128, 34); g.fillRect(0, 70, 128, 58); }
    const ink = '#1b1b1b'; g.fillStyle = ink; g.strokeStyle = ink; g.lineCap = 'round'; g.lineJoin = 'round';
    const eye = (x, side) => {
      if (expr === 'sleep') { g.lineWidth = 6; g.beginPath(); g.moveTo(x - 10, 52); g.quadraticCurveTo(x, 60, x + 10, 52); g.stroke(); }
      else if (expr === 'surprised' || expr === 'shock') { g.beginPath(); g.ellipse(x, 50, 9, 12, 0, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(x + 3, 45, 3, 0, 7); g.fill(); g.fillStyle = ink; }
      else if (expr === 'love') { g.fillStyle = '#ff3b7a'; g.beginPath(); g.moveTo(x, 62); g.bezierCurveTo(x - 16, 50, x - 10, 36, x, 46); g.bezierCurveTo(x + 10, 36, x + 16, 50, x, 62); g.fill(); g.fillStyle = ink; }
      else if (expr === 'stars') { g.fillStyle = '#ffc400'; g.beginPath(); for (let k = 0; k < 10; k++) { const r = k % 2 ? 5 : 12, a = k * Math.PI / 5 - Math.PI / 2; g.lineTo(x + Math.cos(a) * r, 51 + Math.sin(a) * r); } g.fill(); g.fillStyle = ink; }
      else if (expr === 'happy' || expr === 'laugh') { g.lineWidth = 6; g.beginPath(); g.moveTo(x - 9, 54); g.quadraticCurveTo(x, 42, x + 9, 54); g.stroke(); }
      else { rr(g, x - 6, 40, 12, 20, 6); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(x + 2, 45, 2.5, 0, 7); g.fill(); g.fillStyle = ink; }
    };
    eye(44, -1); eye(84, 1);
    g.lineWidth = 6;
    if (['sad', 'cry'].includes(expr)) { g.beginPath(); g.moveTo(30, 33); g.lineTo(52, 28); g.moveTo(98, 33); g.lineTo(76, 28); g.stroke(); }
    if (['angry', 'determined'].includes(expr)) { g.beginPath(); g.moveTo(30, 28); g.lineTo(54, 36); g.moveTo(98, 28); g.lineTo(74, 36); g.stroke(); }
    if (opt.glasses) { g.lineWidth = 4; g.strokeRect(28, 38, 32, 26); g.strokeRect(68, 38, 32, 26); g.beginPath(); g.moveTo(60, 50); g.lineTo(68, 50); g.stroke(); g.lineWidth = 6; }
    if (!opt.mask) {
      if (['sad', 'cry'].includes(expr)) { g.beginPath(); g.moveTo(48, 98); g.quadraticCurveTo(64, 84, 80, 98); g.stroke(); }
      else if (expr === 'surprised' || expr === 'shock') { g.beginPath(); g.ellipse(64, 92, 9, 11, 0, 0, 7); g.fill(); }
      else if (expr === 'sleep' || expr === 'determined') { g.beginPath(); g.moveTo(52, 92); g.lineTo(76, 92); g.stroke(); }
      else if (expr === 'angry') { g.beginPath(); g.moveTo(48, 96); g.quadraticCurveTo(64, 86, 80, 96); g.stroke(); }
      else if (['happy', 'proud', 'love', 'stars', 'laugh'].includes(expr)) { g.fillStyle = '#7a1c1c'; g.beginPath(); g.moveTo(42, 82); g.quadraticCurveTo(64, 112, 86, 82); g.closePath(); g.fill(); g.fillStyle = '#ff8a8a'; g.beginPath(); g.ellipse(64, 96, 10, 5, 0, 0, 7); g.fill(); g.fillStyle = ink; }
      else { g.beginPath(); g.moveTo(48, 88); g.quadraticCurveTo(64, 98, 80, 88); g.stroke(); }
      if (opt.beard) { g.fillStyle = '#f2f2f2'; g.beginPath(); g.moveTo(30, 100); g.lineTo(98, 100); g.lineTo(64, 128); g.fill(); g.fillRect(36, 76, 56, 8); }
    }
    if (expr === 'cry' || expr === 'proud') { g.fillStyle = '#5ab4ff'; g.beginPath(); g.ellipse(34, 74, 5, 10, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(94, 74, 5, 10, 0, 0, 7); g.fill(); }
    if (!opt.mask && !opt.beard) { g.fillStyle = 'rgba(255,110,110,0.35)'; g.beginPath(); g.ellipse(26, 76, 9, 6, 0, 0, 7); g.ellipse(102, 76, 9, 6, 0, 0, 7); g.fill(); }
  });
}
const faceCache = {};
const getFace = (e, opt) => { const k = e + JSON.stringify(opt); return faceCache[k] || (faceCache[k] = faceTex(e, opt)); };

// ---------------- badges & sprites ----------------
const badgeCache = {};
function badgeTex(text, bg) {
  const k = text + bg; if (badgeCache[k]) return badgeCache[k];
  return badgeCache[k] = canvasTex(512, 128, (g, w) => {
    g.font = `bold 60px "DejaVu Sans", ${JP}, "Noto Color Emoji"`; const tw = Math.min(500, g.measureText(text).width + 64), x = (w - tw) / 2;
    g.fillStyle = 'rgba(0,0,0,0.35)'; rr(g, x + 4, 18, tw, 94, 47); g.fill(); g.fillStyle = bg; rr(g, x, 12, tw, 94, 47); g.fill();
    g.strokeStyle = 'rgba(255,255,255,0.85)'; g.lineWidth = 5; rr(g, x, 12, tw, 94, 47); g.stroke();
    g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, w / 2, 61);
  });
}
function iconTex(ch, color) { return canvasTex(128, 128, (g) => { g.font = `bold 100px "DejaVu Sans", "Noto Color Emoji"`; g.fillStyle = color; g.textAlign = 'center'; g.textBaseline = 'middle'; g.strokeStyle = 'rgba(0,0,0,0.5)'; g.lineWidth = 6; g.strokeText(ch, 64, 70); g.fillText(ch, 64, 70); }); }

// ---------------- characters ----------------
const STYLES = {
  yuki: { shirt: 0xffc928, pants: 0x2b3a67, shoes: 0xffffff, hair: 0x2a1a14, bangs: true, long: true, stripe: 0xff5a5a },
  yuki_ninja: { shirt: 0x1a1a24, pants: 0x1a1a24, shoes: 0x111111, hood: 0x1a1a24, mask: '#1a1a24', stripe: 0xffc928, headband: 0xffc928, belt: 0xffc928 },
  salary: { shirt: 0xf5f5f5, sleeves: 0x1f2a44, pants: 0x1f2a44, tie: 0xc81e3a, hair: 0x111111, shoes: 0x111111 },
  grandma: { shirt: 0x8e5bd6, pants: 0x5b4a7a, hair: 0xd0d0d0, bun: true, shoes: 0x6b4423, apron: 0xf3e3c3 },
  grandpa: { shirt: 0x2f5d8a, pants: 0x3a3a3a, hair: 0xcfcfcf, headband: 0xffffff, shoes: 0x2a6b3a },
  kid: { shirt: 0x34c759, pants: 0x1e3a8a, hair: 0x2a1a14, shoes: 0xff3b30, scale: 0.72 },
  chef: { shirt: 0x1c1c1c, pants: 0x2b2b2b, hair: 0x1a1a1a, headband: 0xffffff, apron: 0x3a2a1e, shoes: 0x111111 },
  teacher: { shirt: 0xd9c7a3, pants: 0x5a4636, hair: 0x5a3a1e, long: true, glasses: true, shoes: 0x3a2a1e, skirt: 0x5a4636 },
  student_f: { shirt: 0xf8f8f8, sleeves: 0xf8f8f8, pants: SKIN, skirt: 0x1f2a5a, collar: 0x1f2a5a, tie: 0xe11d48, hair: 0x1a1210, long: true, bangs: true, shoes: 0x3a2a1e, tieShort: true },
  yuki_school: { shirt: 0xf8f8f8, sleeves: 0xf8f8f8, pants: SKIN, skirt: 0x1f2a5a, collar: 0xc81e3a, tie: 0xffc928, hair: 0x2a1a14, long: true, bangs: true, shoes: 0x3a2a1e, tieShort: true },
  student_m: { shirt: 0x15151c, pants: 0x15151c, buttons: true, hair: 0x111111, shoes: 0x111111 },
  friend_a: { shirt: 0x00b4d8, pants: 0x222244, hair: 0x7a3a1a, shoes: 0xffffff },
  friend_b: { shirt: 0xff4d8d, pants: 0x2a2a2a, hair: 0x111111, long: true, bangs: true, shoes: 0xffffff },
  ninja: { shirt: 0x1d2235, pants: 0x1d2235, hood: 0x1d2235, mask: '#1d2235', shoes: 0x111111, belt: 0x8b1e2d },
  ninja_red: { shirt: 0x3a1218, pants: 0x3a1218, hood: 0x3a1218, mask: '#3a1218', shoes: 0x111111, belt: 0x111111 },
  sensei: { shirt: 0x8a8f99, sleeves: 0x8a8f99, pants: 0x1f1f2a, hair: 0xf0f0f0, bun: true, beard: true, shoes: 0x111111, wide: true, belt: 0x1f1f2a },
  baker: { shirt: 0xffffff, pants: 0x777777, hair: 0x5a3a1e, chefhat: true, apron: 0xffffff, shoes: 0x333333 },
  postwoman: { shirt: 0x2e7d32, pants: 0x1b3a1d, hair: 0x2a1a14, long: true, cap: 0x2e7d32, shoes: 0x111111, bag: 0x6d4c41 },
};
const CROWD = [{ shirt: 0x3bb273, pants: 0x333333, hair: 0x2a1a14 }, { shirt: 0xe94f64, pants: 0x2d4059, hair: 0x111111, long: true }, { shirt: 0x4f8ff0, pants: 0x444444, hair: 0x5a3a1e },
  { shirt: 0xff9f43, pants: 0x2b3a67, hair: 0x111111, bangs: true }, { shirt: 0x9b59b6, pants: 0x333333, hair: 0x2a1a14 }, { shirt: 0x1abc9c, pants: 0x2d4059, hair: 0x7a4a2a, long: true },
  { shirt: 0xf1f1f1, pants: 0x1f2a44, hair: 0x111111, tie: 0x2255aa }, { shirt: 0xffd166, pants: 0x3d405b, hair: 0x2a1a14 }, { shirt: 0xef476f, pants: 0x073b4c, hair: 0x111111, bangs: true },
  { shirt: 0x06d6a0, pants: 0x333333, hair: 0x4a2a1a }, { shirt: 0xf4a261, pants: 0x264653, hair: 0x2a1a14, long: true }, { shirt: 0x8338ec, pants: 0x222222, hair: 0x111111 }];
Object.assign(STYLES, {
  yuki_swim: { shirt: 0xff5e8a, sleeves: 0xffd9b3, pants: 0xffd9b3, skirt: 0xff5e8a, hair: 0x2a1a14, bangs: true, long: true, shoes: 0xffffff },
  bather_a: { shirt: 0xffd9b3, sleeves: 0xffd9b3, pants: 0xffd9b3, hair: 0x2a1a14 }, bather_b: { shirt: 0xffd9b3, sleeves: 0xffd9b3, pants: 0xffd9b3, hair: 0xdcdcdc, beard: true },
  bather_c: { shirt: 0xffd9b3, sleeves: 0xffd9b3, pants: 0xffd9b3, hair: 0x111111, bun: true }, yuki_bath: { shirt: 0xffd9b3, sleeves: 0xffd9b3, pants: 0xffd9b3, hair: 0x2a1a14, bangs: true, long: true },
  stationstaff: { shirt: 0x24407a, sleeves: 0x24407a, pants: 0x24407a, hair: 0x111111, cap: 0xffffff, hands: 0xffffff, shoes: 0x111111, tie: 0xffffff },
  yuki_yukata: { shirt: 0x3b6fd4, sleeves: 0x3b6fd4, pants: 0x3b6fd4, skirt: 0x3b6fd4, belt: 0xffd60a, hair: 0x2a1a14, bangs: true, long: true, shoes: 0xc9a05b },
  yuki_yukata2: { shirt: 0x3b6fd4, sleeves: 0x3b6fd4, pants: 0x3b6fd4, skirt: 0x3b6fd4, belt: 0xffd60a, hair: 0x2a1a14, bangs: true, long: true, shoes: 0xc9a05b },
  okami: { shirt: 0xb91c1c, sleeves: 0xb91c1c, pants: 0xb91c1c, skirt: 0xb91c1c, belt: 0xffd60a, hair: 0xdcdcdc, bun: true, shoes: 0x8a6a2a },
  yuki_coat: { shirt: 0xd62828, sleeves: 0xd62828, pants: 0x2b3a67, hair: 0x2a1a14, bangs: true, long: true, shoes: 0xffffff, collar: 0xffffff },
  clerk: { shirt: 0x16a34a, sleeves: 0x16a34a, pants: 0x2b2b2b, hair: 0x2a1a14, apron: 0xffffff, cap: 0x16a34a, shoes: 0x222222 },
  salary2: { shirt: 0xe8eef7, sleeves: 0x2c3e66, pants: 0x2c3e66, tie: 0x2a9d8f, hair: 0x111111, shoes: 0x111111 },
  toban: { shirt: 0xffffff, sleeves: 0xffffff, pants: 0x1f2a5a, hair: 0x111111, cap: 0xffffff, shoes: 0xffffff },
  toban_f: { shirt: 0xffffff, sleeves: 0xffffff, pants: SKIN, skirt: 0x1f2a5a, hair: 0x1a1210, long: true, bangs: true, cap: 0xffffff, shoes: 0xffffff },
  yuki_toban: { shirt: 0xffffff, sleeves: 0xffffff, pants: SKIN, skirt: 0x1f2a5a, hair: 0x2a1a14, long: true, bangs: true, cap: 0xffffff, shoes: 0xffffff, stripe: 0xffc928 },
  police: { shirt: 0x8fb3d9, sleeves: 0x8fb3d9, pants: 0x1f2a44, tie: 0x1f2a44, cap: 0x1f2a44, hair: 0x111111, shoes: 0x111111, belt: 0x111111 },
  santa: { shirt: 0xd62828, sleeves: 0xd62828, pants: 0xd62828, hair: 0xffffff, beard: true, belt: 0x111111, shoes: 0x111111, hands: 0xffffff }
});
CROWD.forEach((c, i) => STYLES['crowd' + i] = { ...c, shoes: 0x222222 });

function makeProps(arm) {
  const P = {};
  const g = (n) => { const o = new THREE.Group(); o.position.set(0, -1.8, 0.3); o.visible = false; arm.add(o); P[n] = o; return o; };
  { const o = g('broom'); box(0.16, 4.2, 0.16, 0xc8a165, 0, -0.4, 0.4, o); box(1.2, 0.8, 0.35, 0xd9c27a, 0, -2.6, 0.4, o); o.rotation.x = 0.5; }
  { const o = g('mic'); cyl(0.15, 0.1, 1.0, 0x222222, 0, 0.1, 0, o); const b = new THREE.Mesh(new THREE.SphereGeometry(0.28, 10, 8), mat(0x9a9a9a)); b.position.y = 0.7; o.add(b); }
  { const o = g('chopsticks'); box(0.07, 0.07, 1.8, 0xb5651d, -0.08, 0, 0.7, o); box(0.07, 0.07, 1.8, 0xb5651d, 0.08, 0, 0.7, o); }
  { const o = g('fish'); box(0.5, 0.35, 1.5, 0x8fa3b8, 0, 0, 0.6, o); const t = box(0.5, 0.6, 0.15, 0x8fa3b8, 0, 0, 1.4, o); t.rotation.x = 0.6; }
  { const o = g('bokken'); box(0.16, 0.16, 4.2, 0x9c6b3c, 0, 0, 1.8, o); }
  { const o = g('bowl'); cyl(0.75, 0.45, 0.6, 0xb3261e, 0, 0.25, 0.5, o, 14); cyl(0.68, 0.68, 0.05, 0xc98a3a, 0, 0.55, 0.5, o, 14, false); }
  { const o = g('star'); const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: iconTex('★', '#ffd60a'), transparent: true })); s.scale.set(1.4, 1.4, 1); s.position.set(0, 0.6, 0.6); o.add(s); }
  { const o = g('onigiri'); box(0.9, 0.9, 0.5, 0xffffff, 0, 0.2, 0.6, o); box(0.9, 0.45, 0.52, 0x14291d, 0, -0.05, 0.6, o, false); }
  { const o = g('dango'); box(0.08, 0.08, 2.4, 0xd9b07a, 0, 0, 0.9, o); [[0xf9a8c9, 1.6], [0xffffff, 1.05], [0x86c06c, 0.5]].forEach(([c, z]) => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.3, 10, 8), mat(c)); m.position.set(0, 0, z); o.add(m); }); }
  { const o = g('bag'); box(0.9, 1.1, 0.5, 0xf5f7fa, 0, -0.2, 0.2, o); box(0.5, 0.5, 0.1, 0x22a06b, 0, -0.1, 0.48, o, false); box(0.1, 0.5, 0.1, 0xf5f7fa, 0, 0.55, 0.2, o, false); }
  { const o = g('bucket'); cyl(0.55, 0.42, 0.9, 0xd62828, 0, 0.2, 0.7, o, 12); cyl(0.57, 0.57, 0.14, 0xffffff, 0, 0.7, 0.7, o, 12, false); cyl(0.4, 0.4, 0.12, 0xc98a3a, 0, 0.84, 0.7, o, 8, false); }
  { const o = g('cake'); box(1.1, 0.5, 1.1, 0xffe9d6, 0, 0, 0.7, o); box(1.15, 0.12, 1.15, 0xffffff, 0, 0.3, 0.7, o, false); box(0.25, 0.25, 0.25, 0xe11d48, 0, 0.5, 0.7, o, false); }
  { const o = g('phone'); box(0.45, 0.8, 0.12, 0x111111, 0, 0.4, 0.8, o); box(0.36, 0.66, 0.03, glow(0x7dd3fc, 0.9), 0, 0.4, 0.88, o, false); }
  { const o = g('wallet'); box(0.75, 0.5, 0.18, 0x6b3f1d, 0, 0.3, 0.8, o); box(0.77, 0.08, 0.2, 0xc98a3a, 0, 0.42, 0.8, o, false); }
  { const o = g('towel'); box(1.1, 0.35, 0.8, 0xffffff, 0, 0.1, 0.8, o); box(1.12, 0.1, 0.82, 0x3b6fd4, 0, 0.2, 0.8, o, false); }
  { const o = g('can'); cyl(0.28, 0.28, 0.75, 0x1d9bf0, 0, 0.2, 0.7, o, 12); cyl(0.29, 0.29, 0.12, 0xdddddd, 0, 0.6, 0.7, o, 12, false); }
  { const o = g('trash'); box(0.35, 0.12, 0.25, 0xe8e2d0, 0, 0.0, 0.7, o); box(0.3, 0.3, 0.3, 0xffffff, 0, 0.15, 0.75, o, false); }
  { const o = g('bill'); box(1.0, 0.04, 0.5, 0xd8e4c4, 0, 0, 0.8, o); box(0.3, 0.05, 0.3, 0x9c7a4a, 0.25, 0.01, 0.8, o, false); box(0.12, 0.05, 0.4, 0x6b8f5e, -0.3, 0.01, 0.8, o, false); }
  { const o = g('gift'); box(0.9, 0.8, 0.9, 0xe11d48, 0, 0, 0.7, o); box(0.95, 0.15, 0.2, 0xffd60a, 0, 0.2, 0.7, o, false); box(0.2, 0.15, 0.95, 0xffd60a, 0, 0.2, 0.7, o, false); }
  { const o = g('tray'); box(1.6, 0.08, 1.1, 0x8fb8d8, 0, 0, 0.8, o); cyl(0.3, 0.22, 0.28, 0xffffff, -0.4, 0.17, 0.6, o, 10, false); cyl(0.3, 0.22, 0.28, 0xe8a33d, 0.4, 0.17, 0.6, o, 10, false); box(0.28, 0.5, 0.28, 0xffffff, 0.45, 0.29, 1.15, o, false); box(0.29, 0.14, 0.29, 0x3b82f6, 0.45, 0.4, 1.15, o, false); }
  { const o = g('umbrella'); box(0.07, 3.0, 0.07, 0x333333, 0, -1.0, 0.4, o); cyl(0.04, 0.32, 2.2, 0x2563eb, 0, -1.3, 0.4, o, 10); box(0.1, 0.1, 0.5, 0x7a4a24, 0, 0.5, 0.6, o, false); o.rotation.x = 0.15; }
  { const o = g('umbrella_bag'); box(0.07, 3.0, 0.07, 0x333333, 0, -1.0, 0.4, o); cyl(0.04, 0.32, 2.2, 0x2563eb, 0, -1.3, 0.4, o, 10); box(0.1, 0.1, 0.5, 0x7a4a24, 0, 0.5, 0.6, o, false);
    const sl = cyl(0.42, 0.42, 2.9, new THREE.MeshLambertMaterial({ color: 0xffffff, transparent: true, opacity: 0.45 }), 0, -1.15, 0.4, o, 12, false); o.rotation.x = 0.15; }
  { const o = g('umbrella_open'); box(0.08, 4.6, 0.08, 0x333333, 0, 2.2, 0.4, o); cyl(0.12, 3.2, 1.1, 0x2563eb, 0, 4.6, 0.4, o, 12); cyl(0.1, 0.1, 0.4, 0x333333, 0, 5.3, 0.4, o, 6, false); }
  { const o = g('ladle'); box(0.09, 0.09, 2.0, 0xc0c6cc, 0, 0.1, 0.9, o); const c = cyl(0.32, 0.22, 0.25, 0xc0c6cc, 0, 0.0, 1.95, o, 10, false); }
  { const o = g('pot'); cyl(0.75, 0.7, 1.1, 0xc0c6cc, 0, -0.2, 0.9, o, 14); cyl(0.78, 0.78, 0.1, 0x9aa1a8, 0, 0.38, 0.9, o, 14, false); }
  { const o = g('chopsticks_food'); box(0.07, 0.07, 1.8, 0xb5651d, -0.08, 0, 0.7, o); box(0.07, 0.07, 1.8, 0xb5651d, 0.08, 0, 0.7, o); box(0.34, 0.3, 0.75, 0xf2b93b, 0, 0, 1.75, o); box(0.2, 0.18, 0.25, 0xe8552d, 0, 0, 2.2, o, false); }
  { const o = g('milk'); box(0.4, 0.75, 0.4, 0xffffff, 0, 0.2, 0.7, o); box(0.41, 0.2, 0.41, 0x3b82f6, 0, 0.45, 0.7, o, false); }
  return P;
}

const actors = new Map();
function makeChar(o) {
  const root = new THREE.Group();
  const body = new THREE.Group(); root.add(body);
  const hips = new THREE.Group(); hips.position.y = 2; body.add(hips);
  const legs = [-0.5, 0.5].map(x => { const p = new THREE.Group(); p.position.set(x, 0, 0); box(0.98, 2, 1, o.pants, 0, -1, 0, p); if (o.shoes) box(1.03, 0.37, 1.13, o.shoes, 0, -1.84, 0.05, p); hips.add(p); return p; });
  if (o.skirt) box(2.15, 1.0, 1.15, o.skirt, 0, -0.4, 0, hips);
  const upper = new THREE.Group(); hips.add(upper);
  box(2, 2, 1, o.shirt, 0, 1, 0, upper);
  if (o.apron) box(1.7, 2.4, 0.08, o.apron, 0, 0.5, 0.53, upper, false);
  if (o.tie) box(0.3, o.tieShort ? 0.5 : 1.4, 0.06, o.tie, 0, o.tieShort ? 1.65 : 1.2, 0.53, upper, false);
  if (o.collar) { box(2.04, 0.35, 1.04, o.collar, 0, 1.85, 0, upper, false); box(1.0, 0.5, 0.06, o.collar, 0, 1.6, 0.52, upper, false); }
  if (o.stripe) box(2.03, 0.35, 1.03, o.stripe, 0, 1.3, 0, upper, false);
  if (o.belt) box(2.04, 0.3, 1.04, o.belt, 0, 0.15, 0, upper, false);
  if (o.buttons) for (let k = 0; k < 3; k++) box(0.15, 0.15, 0.05, 0xd4a017, 0, 0.5 + k * 0.5, 0.52, upper, false);
  const aw = o.wide ? 1.25 : 0.98;
  const arms = [-1.5, 1.5].map(x => { const p = new THREE.Group(); p.position.set(x * (o.wide ? 1.08 : 1), 1.85, 0); box(aw, 2, aw > 1 ? 1.2 : 1, o.sleeves || o.shirt, 0, -0.85, 0, p); box(0.99, 0.5, 1.01, o.hands || SKIN, 0, -1.65, 0, p); upper.add(p); return p; });
  const head = new THREE.Group(); head.position.y = 2.65; upper.add(head);
  const skinM = mat(o.hood || 0xffd9b3);
  const faceOpt = { mask: o.mask, glasses: o.glasses, beard: o.beard };
  const faceM = new THREE.MeshLambertMaterial({ map: getFace('neutral', faceOpt) });
  const hm = new THREE.Mesh(new THREE.BoxGeometry(1.3, 1.3, 1.3), [skinM, skinM, skinM, skinM, faceM, skinM]); hm.castShadow = true; head.add(hm);
  if (o.hair) { box(1.42, 0.45, 1.42, o.hair, 0, 0.62, -0.02, head); box(1.42, 1.0, 0.3, o.hair, 0, 0.15, -0.6, head);
    if (o.bangs) box(1.42, 0.25, 0.2, o.hair, 0, 0.42, 0.62, head); if (o.long) box(1.42, 1.7, 0.3, o.hair, 0, -0.35, -0.62, head); if (o.bun) box(0.7, 0.6, 0.7, o.hair, 0, 1.1, -0.2, head); }
  if (o.headband) box(1.36, 0.22, 1.36, o.headband, 0, 0.42, 0, head, false);
  if (o.cap) { box(1.5, 0.45, 1.5, o.cap, 0, 0.82, 0, head); box(1.5, 0.12, 0.6, o.cap, 0, 0.62, 0.9, head); }
  if (o.chefhat) { box(1.3, 1.1, 1.3, 0xffffff, 0, 1.2, 0, head); box(1.6, 0.5, 1.6, 0xffffff, 0, 1.8, 0, head); }
  if (o.bag) box(0.4, 1.4, 1.4, o.bag, 1.25, 0.6, 0, upper);
  const hats = {};
  { const h = new THREE.Group(); h.visible = false; head.add(h); box(1.5, 0.45, 1.5, 0xffffff, 0, 0.9, 0, h); box(1.2, 0.5, 1.2, 0xd62828, 0, 1.3, 0, h); box(0.8, 0.5, 0.8, 0xd62828, 0.1, 1.75, 0, h); box(0.4, 0.4, 0.4, 0xffffff, 0.35, 2.1, 0, h, false); hats.santa = h; }
  { const h = new THREE.Group(); h.visible = false; head.add(h); box(1.4, 0.4, 1.4, 0xffffff, 0, 0.9, 0, h); box(1.42, 0.12, 1.42, 0x3b6fd4, 0, 0.8, 0, h, false); hats.towel = h; }
  const props = makeProps(arms[1]);
  const propsL = makeProps(arms[0]);
  const badge = new THREE.Sprite(new THREE.SpriteMaterial({ transparent: true })); badge.scale.set(5.2, 1.3, 1); badge.position.y = 7.5; root.add(badge);
  const ch = { kind: 'human', root, body, hips, upper, legs, arms, head, faceM, faceOpt, props, propsL, hats, badge, baseScale: o.scale || 1 };
  ch.setFace = (e) => { ch.faceM.map = getFace(e, faceOpt); };
  ch.reset = () => {
    root.visible = false; root.rotation.set(0, 0, 0); root.position.set(0, 0, 0); root.scale.setScalar(ch.baseScale); body.rotation.set(0, 0, 0); body.position.set(0, 0, 0);
    upper.rotation.set(0, 0, 0); head.rotation.set(0, 0, 0); hips.position.y = 2; hips.rotation.set(0, 0, 0);
    legs.forEach(l => l.rotation.set(0, 0, 0)); arms.forEach(a => a.rotation.set(0, 0, 0));
    Object.values(hats).forEach(p => p.visible = false); Object.values(props).forEach(p => p.visible = false); Object.values(propsL).forEach(p => p.visible = false); badge.visible = false;
  };
  scene.add(root); ch.reset(); return ch;
}
const CAT_COLORS = [0xf39c3d, 0xf5f5f5, 0x3a3a3a, 0xc9a27e, 0x8a8a8a, 0xf7d9a8, 0xe07b39, 0x5b4636];
function makeCat(i) {
  const c = CAT_COLORS[i % CAT_COLORS.length], c2 = CAT_COLORS[(i + 3) % CAT_COLORS.length];
  const root = new THREE.Group(); const body = new THREE.Group(); root.add(body);
  box(0.9, 0.8, 1.7, c, 0, 0.75, 0, body); if (i % 3 === 1) box(0.92, 0.3, 0.6, c2, 0, 1.0, -0.2, body, false);
  const head = new THREE.Group(); head.position.set(0, 1.35, 0.95); body.add(head);
  const fm = new THREE.MeshLambertMaterial({ map: canvasTex(64, 64, (g) => { g.fillStyle = '#' + c.toString(16).padStart(6, '0'); g.fillRect(0, 0, 64, 64); g.fillStyle = '#1b1b1b'; g.fillRect(14, 22, 9, 12); g.fillRect(41, 22, 9, 12); g.fillStyle = '#ff8fa3'; g.fillRect(28, 38, 8, 5); g.strokeStyle = '#1b1b1b'; g.lineWidth = 2; g.beginPath(); g.moveTo(32, 43); g.lineTo(26, 49); g.moveTo(32, 43); g.lineTo(38, 49); g.stroke(); }) });
  const cm = mat(c); const hm = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.85, 0.85), [cm, cm, cm, cm, fm, cm]); hm.castShadow = true; head.add(hm);
  box(0.25, 0.32, 0.2, c, -0.28, 0.55, 0, head); box(0.25, 0.32, 0.2, c, 0.28, 0.55, 0, head);
  const legs = [[-0.28, 0.6], [0.28, 0.6], [-0.28, -0.6], [0.28, -0.6]].map(([x, z]) => { const p = new THREE.Group(); p.position.set(x, 0.45, z); box(0.25, 0.45, 0.25, c, 0, -0.22, 0, p); body.add(p); return p; });
  const tail = new THREE.Group(); tail.position.set(0, 1.0, -0.85); body.add(tail); box(0.18, 0.18, 1.1, c, 0, 0.3, -0.45, tail); tail.rotation.x = -0.8;
  const badge = new THREE.Sprite(new THREE.SpriteMaterial({ transparent: true })); badge.scale.set(4, 1, 1); badge.position.y = 3.2; root.add(badge);
  const ch = { kind: 'cat', root, body, head, legs, tail, badge, baseScale: 1 };
  ch.setFace = () => {}; ch.props = {}; ch.propsL = {};
  ch.reset = () => { root.visible = false; root.rotation.set(0, 0, 0); root.position.set(0, 0, 0); root.scale.setScalar(1); body.rotation.set(0, 0, 0); body.position.set(0, 0, 0); head.rotation.set(0, 0, 0); legs.forEach(l => l.rotation.set(0, 0, 0)); tail.rotation.set(-0.8, 0, 0); badge.visible = false; };
  scene.add(root); ch.reset(); return ch;
}
function getActor(id0, style) {
  const st = style || id0.split('#')[0]; const id = id0 + '|' + st;
  if (actors.has(id)) return actors.get(id);
  const a = st === 'cat' ? makeCat(parseInt(id0.split('#')[1] || '0', 10)) : makeChar(STYLES[st] || STYLES.crowd0);
  actors.set(id, a); return a;
}

// ---------------- actions ----------------
function act(ch, name, t, sp = 1) {
  const T = t * sp;
  if (ch.kind === 'cat') {
    if (name === 'walk' || name === 'run') { const f = name === 'run' ? 16 : 9; ch.legs.forEach((l, i) => l.rotation.x = Math.sin(T * f + (i % 2 ? 0 : Math.PI) + (i > 1 ? Math.PI : 0)) * 0.7); ch.body.position.y = Math.abs(Math.sin(T * f)) * (name === 'run' ? 0.2 : 0.06); }
    else if (name === 'sit' || name === 'idle') { ch.body.rotation.x = name === 'sit' ? -0.35 : 0; ch.body.position.y = name === 'sit' ? 0.15 : 0; if (name === 'sit') { ch.legs[2].rotation.x = 1.2; ch.legs[3].rotation.x = 1.2; } }
    else if (name === 'sleep') { ch.body.position.y = -0.4; ch.legs.forEach(l => l.rotation.x = 1.4); ch.head.rotation.x = 0.3; }
    else if (name === 'jump') { ch.body.position.y = Math.abs(Math.sin(T * 5)) * 1.2; }
    ch.tail.rotation.z = Math.sin(T * 3) * 0.6; ch.head.rotation.y = Math.sin(T * 1.2) * 0.25; return;
  }
  const { legs, arms, upper, head, hips, body } = ch; const s = Math.sin(T * 8);
  if (name.startsWith('sit+')) { act(ch, name.slice(4), t, sp); legs[0].rotation.x = -1.5; legs[1].rotation.x = -1.5; hips.position.y = 2; return; }
  if (name.startsWith('walk+')) { act(ch, name.slice(5), t, sp); legs[0].rotation.x = s * 0.7; legs[1].rotation.x = -s * 0.7; hips.position.y = 2 + Math.abs(Math.cos(T * 8)) * 0.12; return; }
  if (name.startsWith('floor+')) { act(ch, name.slice(6), t, sp); legs[0].rotation.x = -1.5; legs[1].rotation.x = -1.5; body.position.y = -1.5; return; }
  switch (name) {
    case 'coverears': arms[0].rotation.z = -2.5; arms[1].rotation.z = 2.5; arms[0].rotation.x = -0.4; arms[1].rotation.x = -0.4; upper.rotation.z = Math.sin(T * 18) * 0.05; head.rotation.x = 0.15; break;
    case 'sneeze': { const k = (T % 1.6); const a = k < 0.6 ? ease(k / 0.6) : Math.max(0, 1 - (k - 0.6) / 0.12); upper.rotation.x = -0.35 * a + (k > 0.6 && k < 0.9 ? 0.5 : 0); arms[1].rotation.x = -2.2; arms[1].rotation.z = 0.4; break; }
    case 'facepalm': arms[1].rotation.x = -2.6; arms[1].rotation.z = 0.5; head.rotation.x = 0.3; break;
    case 'thumbs': arms[1].rotation.x = -1.4; arms[1].rotation.z = -0.3; idle(ch, T); break;
    case 'sneak': { const r = Math.sin(T * 5); legs[0].rotation.x = r * 0.5; legs[1].rotation.x = -r * 0.5; arms[0].rotation.x = -1.2; arms[1].rotation.x = -1.2; upper.rotation.x = 0.35; hips.position.y = 1.85; break; }
    case 'float': body.position.y = 0.4 + Math.sin(T * 2) * 0.25; arms[0].rotation.z = -0.6; arms[1].rotation.z = 0.6; break;
    case 'walk': legs[0].rotation.x = s * 0.7; legs[1].rotation.x = -s * 0.7; arms[0].rotation.x = -s * 0.7; arms[1].rotation.x = s * 0.7; hips.position.y = 2 + Math.abs(Math.cos(T * 8)) * 0.12; break;
    case 'run': { const r = Math.sin(T * 14); legs[0].rotation.x = r * 1.0; legs[1].rotation.x = -r * 1.0; arms[0].rotation.x = -r * 1.1; arms[1].rotation.x = r * 1.1; hips.position.y = 2 + Math.abs(Math.cos(T * 14)) * 0.35; upper.rotation.x = 0.2; break; }
    case 'tiptoe': { const r = Math.sin(T * 4); legs[0].rotation.x = Math.max(0, r) * -1.2; legs[1].rotation.x = Math.max(0, -r) * -1.2; arms[0].rotation.z = -1.2; arms[1].rotation.z = 1.2; hips.position.y = 2.3; upper.rotation.x = 0.15; break; }
    case 'wave': arms[1].rotation.z = 2.6 + Math.sin(T * 9) * 0.35; idle(ch, T); break;
    case 'bow': upper.rotation.x = Math.sin(((T % 1.8) / 1.8) * Math.PI) * 0.9; break;
    case 'bowhold': upper.rotation.x = ease(T / 0.8) * 0.85; break;
    case 'bow15': upper.rotation.x = ease(T / 0.6) * 0.26; break;
    case 'bow30': upper.rotation.x = ease(T / 0.7) * 0.52; break;
    case 'bow45': upper.rotation.x = ease(T / 0.8) * 0.79; break;
    case 'jump': { const j = Math.abs(Math.sin(T * 5)); body.position.y = j * 1.6; arms[0].rotation.z = -2.5 * j; arms[1].rotation.z = 2.5 * j; legs[0].rotation.x = -0.4 * j; legs[1].rotation.x = 0.3 * j; break; }
    case 'cheer': { arms[0].rotation.z = -2.6 + Math.sin(T * 12) * 0.25; arms[1].rotation.z = 2.6 - Math.sin(T * 12) * 0.25; body.position.y = Math.abs(Math.sin(T * 6)) * 0.6; break; }
    case 'clap': { arms[0].rotation.x = -1.3; arms[1].rotation.x = -1.3; const k = Math.abs(Math.sin(T * 10)); arms[0].rotation.z = 0.5 * k; arms[1].rotation.z = -0.5 * k; break; }
    case 'dance': { arms[0].rotation.z = -1.5 - Math.sin(T * 6) * 1.0; arms[1].rotation.z = 1.5 - Math.sin(T * 6) * 1.0; hips.rotation.y = Math.sin(T * 6) * 0.3; body.position.y = Math.abs(Math.sin(T * 6)) * 0.3; break; }
    case 'eat': case 'slurp': { const f = name === 'slurp' ? 14 : 6; arms[0].rotation.x = -1.2; arms[0].rotation.z = 0.35; arms[1].rotation.x = -1.6 - (0.5 + 0.5 * Math.sin(T * f)) * 0.7; arms[1].rotation.z = -0.25; head.rotation.x = 0.2 + Math.sin(T * f) * 0.05; break; }
    case 'sing': { arms[1].rotation.x = -2.1; arms[1].rotation.z = -0.55; arms[0].rotation.z = -0.9 - Math.sin(T * 3) * 0.6; upper.rotation.z = Math.sin(T * 3) * 0.08; head.rotation.x = -0.1; body.position.y = Math.abs(Math.sin(T * 4)) * 0.12; break; }
    case 'clean': { arms[0].rotation.x = -0.9; arms[1].rotation.x = -0.9; upper.rotation.y = Math.sin(T * 6) * 0.45; upper.rotation.x = 0.25; break; }
    case 'cry': { head.rotation.x = 0.35; arms[0].rotation.x = -2.5; arms[1].rotation.x = -2.5; arms[0].rotation.z = 0.5; arms[1].rotation.z = -0.5; upper.rotation.z = Math.sin(T * 25) * 0.04; upper.rotation.x = 0.15; break; }
    case 'shock': { const k = ease(T / 0.25); arms[0].rotation.z = -2.3 * k; arms[1].rotation.z = 2.3 * k; upper.rotation.x = -0.25 * k; body.position.y = Math.sin(clamp(T / 0.4) * Math.PI) * 0.8; break; }
    case 'sit': legs[0].rotation.x = -1.5; legs[1].rotation.x = -1.5; idle(ch, T); break;
    case 'sitfloor': legs[0].rotation.x = -1.5; legs[1].rotation.x = -1.5; body.position.y = -1.5; arms[0].rotation.x = -0.6; arms[1].rotation.x = -0.6; break;
    case 'point': arms[1].rotation.x = -1.57; idle(ch, T); break;
    case 'think': arms[1].rotation.x = -2.3; arms[1].rotation.z = 0.7; head.rotation.z = 0.15; break;
    case 'armscross': arms[0].rotation.x = -1.35; arms[1].rotation.x = -1.35; arms[0].rotation.z = 0.75; arms[1].rotation.z = -0.75; idle(ch, T); break;
    case 'fall': { const k = ease(T / 0.45); body.rotation.x = -1.45 * k; body.position.y = 0.5 * k; body.position.z = -1.5 * k; arms[0].rotation.z = -2 * k; arms[1].rotation.z = 2 * k; legs[0].rotation.x = -0.5 * k; break; }
    case 'pose': { arms[0].rotation.x = -1.4; arms[1].rotation.x = -1.4; arms[0].rotation.z = 0.8; arms[1].rotation.z = -0.8; legs[1].rotation.x = -1.3; legs[1].rotation.z = 0.2; body.position.y = Math.sin(T * 2) * 0.08; break; }
    case 'balance': { legs[1].rotation.x = -1.4; arms[0].rotation.z = -1.57 + Math.sin(T * 3) * 0.15; arms[1].rotation.z = 1.57 + Math.sin(T * 3) * 0.15; upper.rotation.z = Math.sin(T * 3) * 0.06; break; }
    case 'punch': { const r = Math.sin(T * 10); arms[0].rotation.x = r > 0 ? -1.57 : -0.3; arms[1].rotation.x = r > 0 ? -0.3 : -1.57; upper.rotation.y = r * 0.2; break; }
    case 'cough': upper.rotation.x = 0.15 + Math.abs(Math.sin(T * 9)) * 0.35; arms[1].rotation.x = -2.2; arms[1].rotation.z = 0.4; break;
    case 'meow': arms[0].rotation.x = -2.6; arms[1].rotation.x = -2.6; arms[0].rotation.z = 0.3; arms[1].rotation.z = -0.3; head.rotation.z = Math.sin(T * 4) * 0.2; break;
    case 'hide': upper.rotation.z = Math.sin(T * 1.5) > 0.3 ? 0.35 : 0; head.rotation.y = 0.4; arms.forEach(a => a.rotation.x = -0.5); break;
    case 'spin': ch.root.rotation.y += T * 12; arms[0].rotation.z = -1.5; arms[1].rotation.z = 1.5; break;
    case 'serve': arms[0].rotation.x = -1.4; arms[1].rotation.x = -1.4; idle(ch, T); break;
    case 'nod': head.rotation.x = Math.max(0, Math.sin(T * 5)) * 0.35; break;
    case 'none': break;
    default: idle(ch, T);
  }
}
function idle(ch, T, k = 0) { ch.upper.rotation.z += Math.sin(T * 2 + k) * 0.03; ch.head.rotation.y = Math.sin(T * 1.3 + k) * 0.15; }

// ---------------- particles ----------------
function instanced(geo, matl, n) { const m = new THREE.InstancedMesh(geo, matl, n); m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); m.frustumCulled = false; scene.add(m); m.visible = false; return m; }
const PET = instanced(new THREE.PlaneGeometry(0.35, 0.25), new THREE.MeshBasicMaterial({ color: 0xffb7d0, side: THREE.DoubleSide }), 220);
const CONF = instanced(new THREE.PlaneGeometry(0.3, 0.5), new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide }), 260);
const SNOW = instanced(new THREE.PlaneGeometry(0.2, 0.2), new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide }), 200);
const RAIN = instanced(new THREE.PlaneGeometry(0.05, 1.1), new THREE.MeshBasicMaterial({ color: 0xcfe4ff, transparent: true, opacity: 0.6, side: THREE.DoubleSide }), 400);
{ const cc = [0xff4d6d, 0xffd60a, 0x4cc9f0, 0x80ed99, 0xc77dff, 0xff9f1c]; const col = new THREE.Color(); for (let i = 0; i < 260; i++) { col.set(cc[i % 6]); CONF.setColorAt(i, col); } }
const dummy = new THREE.Object3D();
function fieldParticles(mesh, t, center, n, opt) {
  mesh.visible = true; mesh.count = n;
  for (let i = 0; i < n; i++) {
    const sx = opt.sx || 30, sy = opt.sy || 16, sz = opt.sz || 30;
    const x = center.x + (((rnd(i) * sx + t * (opt.vx || 0.6) * (0.5 + rnd(i + 3))) % sx) + sx) % sx - sx / 2;
    const y = center.y + sy / 2 - (((rnd(i + 7) * sy + t * opt.fall * (0.6 + rnd(i + 5) * 0.8)) % sy) + sy) % sy;
    const z = center.z + (((rnd(i + 11) * sz) % sz) + sz) % sz - sz / 2 + Math.sin(t + i) * 0.5;
    dummy.position.set(x, y, z); if (opt.norot) dummy.rotation.set(0, 0, 0.12); else dummy.rotation.set(t * (1 + rnd(i)) * 2 + i, t * 1.3 + i, t * 0.7);
    dummy.scale.setScalar(1); dummy.updateMatrix(); mesh.setMatrixAt(i, dummy.matrix);
  }
  mesh.instanceMatrix.needsUpdate = true;
}
const spritePool = [];
function sprite(tex, opacity = 1) {
  let s = spritePool.find(x => !x.userData.used);
  if (!s) { s = new THREE.Sprite(new THREE.SpriteMaterial({ transparent: true, depthWrite: false })); scene.add(s); spritePool.push(s); }
  s.userData.used = true; s.visible = true; s.material.map = tex; s.material.opacity = opacity; s.material.color.set(0xffffff); return s;
}
const NOTE_T = iconTex('♪', '#ffe066'), NOTE2_T = iconTex('♫', '#7df9ff'), HEART_T = iconTex('♥', '#ff4d8d'), SPARK_T = iconTex('✦', '#fff3b0'), Z_T = iconTex('Z', '#c0b0ff');
function puff(at, t, dur = 1.6, color = 0xcfd3da, n = 16, size = 3) {
  if (t < 0 || t > dur) return; const k = t / dur;
  for (let i = 0; i < n; i++) { const a = rnd(i) * Math.PI * 2, r = (0.4 + rnd(i + 9) * 2.2) * ease(k * 1.6);
    const s = sprite(softTex, (1 - k) * 0.95); s.material.color.set(color); s.position.set(at[0] + Math.cos(a) * r, at[1] + rnd(i + 4) * 3 * ease(k * 1.4) + 0.5, at[2] + Math.sin(a) * r); const sc = size * (0.6 + k * 1.2) * (0.7 + rnd(i) * 0.6); s.scale.set(sc, sc, 1); }
}
function risers(tex, at, t, n, spread = 2.5, height = 5, scale = 1.1, speed = 1, op = 1) {
  for (let i = 0; i < n; i++) { const ph = ((t * 0.5 * speed + rnd(i)) % 1); const s = sprite(tex, Math.sin(ph * Math.PI) * op);
    s.position.set(at[0] + (rnd(i + 2) - 0.5) * spread * 2 + Math.sin(t * 2 + i) * 0.4, at[1] + ph * height, at[2] + (rnd(i + 5) - 0.5) * spread); s.scale.set(scale, scale, 1); }
}

// ---------------- sets ----------------
const SETS = {};
function defineSet(name, preset, build, shots = {}, sunPos = null) { const group = new THREE.Group(); group.visible = false; scene.add(group); const anim = build(group) || (() => {}); SETS[name] = { group, preset, anim, shots, sunPos }; }
function groundTiles(g, w, d, col1, col2, rep = [20, 40], z = 0) {
  const tex = canvasTex(256, 256, (c) => { c.fillStyle = col1; c.fillRect(0, 0, 256, 256); c.strokeStyle = col2; c.lineWidth = 4; for (let i = 0; i <= 4; i++) { c.beginPath(); c.moveTo(0, i * 64); c.lineTo(256, i * 64); c.stroke(); }
    for (let r = 0; r < 4; r++) for (let i = 0; i <= 4; i++) { const x = i * 64 + (r % 2) * 32; c.beginPath(); c.moveTo(x, r * 64); c.lineTo(x, r * 64 + 64); c.stroke(); } });
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(rep[0], rep[1]);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshLambertMaterial({ map: tex })); m.rotation.x = -Math.PI / 2; m.position.z = z; m.receiveShadow = true; g.add(m); return m;
}
function lantern(g, x, y, z, color = 0xe8302a, s = 1) { const l = cyl(0.5 * s, 0.5 * s, 1.1 * s, glow(color, 0.7), x, y, z, g, 10, false); cyl(0.3 * s, 0.3 * s, 0.15 * s, 0x111111, x, y + 0.62 * s, z, g, 8, false); cyl(0.3 * s, 0.3 * s, 0.15 * s, 0x111111, x, y - 0.62 * s, z, g, 8, false); return l; }
function cherryTree(g, x, z, s = 1) { box(0.8 * s, 4 * s, 0.8 * s, 0x7a4a2a, x, 2 * s, z, g); [[0, 5, 0, 3.2], [1.2, 5.8, 0.6, 2.2], [-1.1, 5.6, -0.5, 2.4], [0.3, 6.6, -0.4, 2]].forEach(([dx, y, dz, q]) => box(q * s, q * 0.8 * s, q * s, 0xffb3cc, x + dx * s, y * s, z + dz * s, g)); }
function roofHouse(g, x, z, w, h, d, wall, roof = 0x3a3f4b, facing = 1, opt = {}) {
  box(w, h, d, wall, x, h / 2, z, g); box(w + 1.6, 0.7, d + 1.6, roof, x, h + 0.35, z, g); box(w - 1, 0.7, d - 1, roof, x, h + 1.05, z, g);
  const fx = x - facing * (w / 2 + 0.05);
  if (opt.side) { // facade toward z
    const fz = z + (d / 2 + 0.05);
    box(1.8, 3, 0.15, 0x6b4423, x, 1.5, fz, g, false); for (const wx of [-w / 3, w / 3]) box(1.8, 1.6, 0.15, glow(0xffe6a8, 0.5), x + wx, h * 0.55, fz, g, false);
    return;
  }
  box(0.15, 3, 1.8, 0x6b4423, fx, 1.5, z, g, false);
  for (let wy = 0; wy < 2; wy++) for (const wz of [-d / 4, d / 4]) box(0.15, 1.6, 1.6, glow(0xffe6a8, 0.45), fx, 3 + wy * 3, z + wz, g, false);
}
// --- STREET (shotengai) ---
const buildStreet = (g, opt = {}) => {
  groundTiles(g, 120, 260, '#d6d0c6', '#b6ae9f', [30, 65], -60);
  const brick = canvasTex(128, 128, (c) => { c.fillStyle = '#c4553a'; c.fillRect(0, 0, 128, 128); c.strokeStyle = '#a2402b'; c.lineWidth = 4; for (let r = 0; r < 4; r++) { c.beginPath(); c.moveTo(0, r * 32); c.lineTo(128, r * 32); c.stroke(); for (let i = 0; i < 3; i++) { const x = i * 64 + (r % 2) * 32; c.beginPath(); c.moveTo(x, r * 32); c.lineTo(x, r * 32 + 32); c.stroke(); } } });
  brick.wrapS = brick.wrapT = THREE.RepeatWrapping; brick.repeat.set(2, 65); const p = new THREE.Mesh(new THREE.PlaneGeometry(6, 260), new THREE.MeshLambertMaterial({ map: brick })); p.rotation.x = -Math.PI / 2; p.position.set(0, 0.02, -60); p.receiveShadow = true; g.add(p);
  const walls = [0xf7c8d0, 0xbfe3c0, 0xfff1b8, 0xc9dcff, 0xffd8b0, 0xe3d0ff, 0xd8f3ef];
  const signs = [['ラーメン', '#e11d48', '#fff'], ['カラオケ', '#7c3aed', '#fff'], ['寿司', '#0ea5e9', '#fff'], ['居酒屋', '#f59e0b', '#1b1b1b'], ['ゲーム', '#10b981', '#fff'], ['喫茶', '#ec4899', '#fff']];
  const lanterns = [];
  for (const side of [-1, 1]) { let z = 14, i = side === 1 ? 3 : 0;
    while (z > -150) { const w = 9, h = 8 + ((i * 37) % 5), x = side * 15; roofHouse(g, x, z - w / 2, 9, h, w, walls[i % 7], 0x3a3f4b, side);
      box(0.15, 0.9, 2.2, [0x1d4e89, 0xc81e3a, 0x2a7f62][i % 3], x - side * 4.6, 3.3, z - w / 2, g, false);
      const sg = signs[(i + (side > 0 ? 2 : 0)) % signs.length]; const sm = new THREE.Mesh(new THREE.BoxGeometry(0.35, 4.2, 1.3), new THREE.MeshBasicMaterial({ map: vertSign(sg[0], sg[1], sg[2]) })); sm.position.set(x - side * 5.3, 7.2, z - w / 2 + 3); sm.rotation.y = 0; g.add(sm);
      sm.material.map.rotation = 0; sm.material.color.set(0xffffff);
      lanterns.push(lantern(g, x - side * 4.9, 4.7, z - w / 2 - 3.2));
      z -= w + 0.4; i++; } }
  for (let z = 6; z > -140; z -= 12) { box(30, 0.06, 0.06, 0x333333, 0, 12.2, z, g, false); for (let k = 0; k < 9; k++) lanterns.push(lantern(g, -12 + k * 3, 11.4 - Math.sin(k / 8 * Math.PI) * 1.0, z, k % 2 ? 0xffffff : 0xe8302a, 0.7)); }
  if (opt.trees !== false) [[-8.5, 2], [8.5, -16], [-8.5, -34], [8.5, -52]].forEach(([x, z]) => cherryTree(g, x, z));
  // vending machines
  for (const [x, z] of [[8.8, -22], [-8.8, -44]]) { const front = canvasTex(128, 256, (c) => { c.fillStyle = '#d62828'; c.fillRect(0, 0, 128, 256); c.fillStyle = '#eaf6ff'; c.fillRect(10, 15, 108, 140); const cs = ['#2a9d8f', '#e9c46a', '#f4a261', '#264653', '#e76f51', '#8ab17d']; for (let r = 0; r < 3; r++) for (let k = 0; k < 6; k++) { c.fillStyle = cs[(r + k) % 6]; c.fillRect(15 + k * 17, 22 + r * 45, 12, 30); } c.fillStyle = '#222'; c.fillRect(35, 200, 58, 25); });
    const vm = new THREE.Mesh(new THREE.BoxGeometry(2.2, 6, 3), [mat(0xd62828), mat(0xd62828), mat(0xd62828), mat(0xd62828), mat(0xd62828), mat(0xd62828)]); vm.material[x > 0 ? 1 : 0] = new THREE.MeshBasicMaterial({ map: front }); vm.position.set(x, 3, z); vm.castShadow = true; g.add(vm); }
  // poubelles de recyclage à côté du distributeur (bouteilles / canettes)
  for (const [z, col, txt] of [[-24.5, 0x1d6fd6, 'かん'], [-26.6, 0x16a34a, 'びん']]) { box(1.8, 3, 1.8, col, 8.9, 1.5, z, g); box(1.9, 0.25, 1.9, 0xeeeeee, 8.9, 3.1, z, g, false);
    cyl(0.42, 0.42, 0.1, 0x111111, 8.0, 2.7, z, g, 12, false).rotation.z = Math.PI / 2;
    const lab = canvasTex(128, 64, (c) => { c.fillStyle = '#fff'; c.fillRect(0, 0, 128, 64); c.fillStyle = '#111'; c.font = `bold 44px ${JP}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, 64, 34); });
    texPlane(lab, 1.4, 0.7, g, 7.98, 1.7, z, -Math.PI / 2, false); }
  // boîte aux lettres rouge
  { cyl(0.85, 0.85, 3.4, 0xd62828, -8.6, 1.7, 2, g, 16); cyl(0.9, 0.9, 0.3, 0xb01e1e, -8.6, 3.5, 2, g, 16); box(1.0, 0.18, 0.2, 0x111111, -8.6, 2.8, 2.86, g, false);
    const pm = canvasTex(64, 64, (c) => { c.fillStyle = '#fff'; c.fillRect(0, 0, 64, 64); c.fillStyle = '#d62828'; c.font = `bold 50px ${JP}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('〒', 32, 34); });
    texPlane(pm, 0.8, 0.8, g, -8.6, 2.0, 2.87, 0, false); }
  // taxi (scènes "taxi": true ; "taxiDoor": closed | open | opening) : porte arrière gauche automatique, côté caméra
  const TX = new THREE.Group(); TX.visible = false; g.add(TX); const z0 = -4, TC = 0x1f2a44;
  box(14, 2.6, 6, TC, 0, 2.5, z0, TX); box(8, 2.6, 5.6, TC, 1.0, 5.1, z0, TX); box(14.1, 0.25, 6.1, 0xd4af37, 0, 3.0, z0, TX, false);
  box(2.8, 2.0, 0.15, 0x0f172a, -1.4, 5.1, z0 + 2.82, TX, false); box(2.2, 2.0, 0.15, 0x0f172a, 4.0, 5.1, z0 - 2.82, TX, false);
  box(0.15, 2.0, 5.0, 0x0f172a, -2.95, 5.1, z0, TX, false); box(0.6, 0.5, 6.1, glow(0xfff4c2, 0.9), -7.0, 2.8, z0, TX, false);
  for (const wx of [-4.5, 4.5]) for (const wz of [-3, 3]) { const w = cyl(1.25, 1.25, 0.8, 0x111111, wx, 1.25, z0 + wz, TX, 16); w.rotation.x = Math.PI / 2; }
  { const lt = canvasTex(128, 64, (c) => { c.fillStyle = '#ffd60a'; c.fillRect(0, 0, 128, 64); c.fillStyle = '#111'; c.font = 'bold 40px "DejaVu Sans"'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('TAXI', 64, 34); });
    box(2.0, 0.9, 0.7, glow(0xffd60a, 0.6), 1.0, 6.85, z0, TX); texPlane(lt, 1.9, 0.85, TX, 1.0, 6.85, z0 + 0.37, 0, false); }
  const door = new THREE.Group(); door.position.set(1.4, 0, z0 + 3.05); TX.add(door);
  box(3.6, 2.6, 0.2, TC, 1.8, 2.5, 0, door); box(3.4, 2.2, 0.15, 0x0f172a, 1.8, 5.0, 0, door, false); box(3.6, 0.25, 0.22, 0xd4af37, 1.8, 3.0, 0, door, false);
  box(3.6, 0.3, 0.25, TC, 1.8, 6.2, 0, door, false); box(0.6, 0.15, 0.1, 0xcccccc, 3.0, 3.6, 0.15, door, false);
  // escalator de gare ("escalator": true ; "escCity": "tokyo" | "osaka") : monte de z=2 (y=0) à z=-14 (y=8) ; marche à y = (2 - z) / 2 ; voies x=-1.3 (gauche) et x=+1.3 (droite)
  const ESC = new THREE.Group(); ESC.visible = false; g.add(ESC);
  const stepTex = canvasTex(128, 64, (c) => { c.fillStyle = '#9aa3ad'; c.fillRect(0, 0, 128, 64); c.fillStyle = '#6b7380'; for (let k = 0; k < 16; k++) c.fillRect(k * 8, 0, 3, 64); c.fillStyle = '#ffd60a'; c.fillRect(0, 0, 128, 5); c.fillRect(0, 0, 5, 64); c.fillRect(123, 0, 5, 64); });
  stepTex.wrapS = stepTex.wrapT = THREE.RepeatWrapping; stepTex.repeat.set(1, 18);
  const ang = Math.atan2(8, 16), len = Math.hypot(8, 16);
  { const slab = new THREE.Mesh(new THREE.PlaneGeometry(5.2, len), new THREE.MeshLambertMaterial({ map: stepTex })); slab.rotation.x = -Math.PI / 2 + ang; slab.position.set(0, 4.02, -6); slab.receiveShadow = true; ESC.add(slab); }
  for (const sx of [-3.0, 3.0]) { const bal = box(0.6, 2.4, len, 0x2b3240, sx, 4 + 0.7, -6, ESC); bal.rotation.x = ang;
    const glass = box(0.12, 1.6, len, mat(0xbfe6ff, { transparent: true, opacity: 0.45 }), sx, 4 + 2.6, -6, ESC, false); glass.rotation.x = ang;
    const rail = box(0.35, 0.3, len + 0.6, 0x111111, sx, 4 + 3.5, -6, ESC, false); rail.rotation.x = ang; }
  { const side = box(7, 8, 0.6, 0xcfd5dc, 0, 4, 2.6, ESC, false); side.visible = false; }
  box(12, 8, 8, 0xe8ebef, 0, 4, -18.2, ESC); box(12.2, 0.4, 8.2, 0x6b7380, 0, 8.1, -18.2, ESC, false); box(7, 0.3, 3, 0x9aa3ad, 0, 0.15, 3.5, ESC, false);
  box(12, 4, 0.4, 0x2b3240, 0, 15, -14.4, ESC); const escSigns = {};
  for (const [k, jp, fr, col] of [['tokyo', '東京駅', 'TOKYO', '#1d4ed8'], ['osaka', '大阪駅', 'OSAKA', '#c81e3a']]) {
    const t2 = canvasTex(512, 160, (c) => { c.fillStyle = col; c.fillRect(0, 0, 512, 160); c.fillStyle = '#fff'; c.font = `bold 70px ${JP}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(jp, 256, 58); c.font = 'bold 40px "DejaVu Sans"'; c.fillText(fr, 256, 128); });
    escSigns[k] = texPlane(t2, 11.4, 3.6, ESC, 0, 15, -14.15, 0, false); }
  // koban (poste de police de quartier, "koban": true) côté gauche de la rue
  const KB = new THREE.Group(); KB.visible = false; g.add(KB);
  box(6, 6, 6, 0xf1ede4, -9.2, 3, -8, KB); box(6.8, 0.6, 6.8, 0x3a3f4b, -9.2, 6.3, -8, KB);
  box(0.15, 3.6, 2.4, 0x7aa6c2, -6.15, 1.8, -8, KB, false); box(0.15, 1.6, 1.4, glow(0xffe6a8, 0.5), -6.15, 4.2, -9.8, KB, false);
  { const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.6, 12, 10), glow(0xff2a2a, 1.0)); lamp.position.set(-9.2, 7.1, -8); KB.add(lamp);
    const kt = canvasTex(256, 96, (c) => { c.fillStyle = '#1f2a44'; c.fillRect(0, 0, 256, 96); c.fillStyle = '#fff'; c.font = `bold 44px ${JP}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('交番', 128, 34); c.font = 'bold 26px "DejaVu Sans"'; c.fillText('KOBAN', 128, 76); });
    texPlane(kt, 3.4, 1.3, KB, -6.12, 5.1, -8, Math.PI / 2, false); }
  g.userData.toggles = (sc, x = 0) => { TX.visible = !!sc.taxi; const d = sc.taxiDoor; door.rotation.y = d === 'open' ? -1.25 : d === 'opening' ? -1.25 * ease((x - 0.25) / 0.3) : 0;
    ESC.visible = !!sc.escalator; for (const k in escSigns) escSigns[k].visible = (sc.escCity || 'tokyo') === k; KB.visible = !!sc.koban; };
  return (t) => { lanterns.forEach((l, i) => l.rotation.z = Math.sin(t * 1.5 + i) * 0.05); stepTex.offset.y = -t * 0.55; };
};
defineSet('street', 'day', buildStreet, { wide: { from: [0, 8, 32], to: [0, 6.5, 18], look: [0, 4, -10], look2: [0, 4.5, 2] } });

// --- RAMEN SHOP ---
const RAMEN_STOOLS = [-7.5, -4.5, -1.5, 1.5, 4.5, 7.5];
defineSet('ramen_shop', 'indoor', (g) => {
  const wood = canvasTex(256, 256, (c) => { c.fillStyle = '#8b5a2b'; c.fillRect(0, 0, 256, 256); c.strokeStyle = '#6e4420'; c.lineWidth = 3; for (let i = 0; i < 8; i++) { c.beginPath(); c.moveTo(0, i * 32); c.lineTo(256, i * 32); c.stroke(); } });
  wood.wrapS = wood.wrapT = THREE.RepeatWrapping; wood.repeat.set(4, 4);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(30, 26), new THREE.MeshLambertMaterial({ map: wood })); floor.rotation.x = -Math.PI / 2; floor.position.z = 2; floor.receiveShadow = true; g.add(floor);
  box(30, 14, 0.5, 0xe9d8b8, 0, 7, -10, g); box(0.5, 14, 26, 0xd9c4a0, -14, 7, 2, g); box(0.5, 14, 26, 0xd9c4a0, 14, 7, 2, g);
  box(30, 0.4, 26, 0x5a3a22, 0, 13.5, 2, g, false); for (let x = -12; x <= 12; x += 4) box(0.6, 0.8, 26, 0x4a2f1b, x, 13, 2, g, false);
  // counter
  box(20, 3.4, 2.2, 0x6e4420, 0, 1.7, -2, g); box(20.4, 0.3, 2.6, 0xd8b98a, 0, 3.55, -2, g);
  RAMEN_STOOLS.forEach(x => { cyl(0.9, 0.9, 0.35, 0xc81e3a, x, 2.4, 0.6, g, 14); cyl(0.12, 0.12, 2.3, 0x777777, x, 1.15, 0.6, g, 6); });
  // bowls on counter
  const egg = new THREE.SphereGeometry(0.22, 10, 8); const ramenBowls = [];
  RAMEN_STOOLS.forEach(x => { const b = new THREE.Group(); ramenBowls.push(b); b.position.set(x, 3.7, -1.5); g.add(b); cyl(0.85, 0.5, 0.7, 0x111111, 0, 0.35, 0, b, 16); cyl(0.78, 0.78, 0.05, 0xd0903a, 0, 0.68, 0, b, 16, false);
    box(0.9, 0.06, 0.6, 0xf3d36b, 0, 0.72, 0.1, b, false); const e = new THREE.Mesh(egg, mat(0xffffff)); e.scale.set(1, 0.5, 1); e.position.set(0.35, 0.74, -0.2); b.add(e); const y = new THREE.Mesh(egg, mat(0xffb703)); y.scale.set(0.5, 0.3, 0.5); y.position.set(0.35, 0.8, -0.2); b.add(y);
    box(0.5, 0.6, 0.05, 0x1f3d2b, -0.4, 0.95, -0.4, b, false); box(0.07, 0.07, 1.6, 0xb5651d, 0.95, 0.75, 0.2, b, false); });
  // kitchen
  box(14, 3.6, 2.6, 0x9aa3ad, -2, 1.8, -8.4, g); const steamAt = [];
  [-6, -2.5, 1].forEach(x => { cyl(1.1, 1.0, 1.9, 0xb8c0c8, x, 4.55, -8.4, g, 16); cyl(1.05, 1.05, 0.05, 0xe0b070, x, 5.5, -8.4, g, 16, false); steamAt.push([x, 5.7, -8.4]); });
  box(5, 6, 1, 0x7a8590, 8, 3, -8.5, g);
  // menu boards
  ['醤油', '味噌', '豚骨', '塩', '餃子'].forEach((s, i) => { const t = vertSign(s, '#f5e6c8', '#1b1b1b'); texPlane(t, 1.3, 4.2, g, -9 + i * 2.2, 9, -9.7, 0, true); });
  const banner = canvasTex(512, 128, (c) => { c.fillStyle = '#b91c1c'; c.fillRect(0, 0, 512, 128); c.fillStyle = '#fff'; c.font = `bold 92px ${JP}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('ラーメン', 256, 70); });
  texPlane(banner, 8, 2, g, 6, 9.5, -9.7, 0, false);
  // maneki neko on shelf
  box(4, 0.3, 1.2, 0x5a3a22, -10, 6.5, -9.3, g); { const mk = new THREE.Group(); mk.position.set(-10.5, 6.65, -9.1); g.add(mk); box(0.8, 0.9, 0.6, 0xffffff, 0, 0.45, 0, mk); box(0.7, 0.6, 0.6, 0xffffff, 0, 1.2, 0, mk); box(0.25, 0.6, 0.25, 0xffffff, 0.45, 1.3, 0.1, mk); box(0.3, 0.3, 0.1, 0xd4a017, 0, 0.6, 0.32, mk, false); box(0.12, 0.12, 0.05, 0x111111, -0.15, 1.25, 0.31, mk, false); box(0.12, 0.12, 0.05, 0x111111, 0.15, 1.25, 0.31, mk, false); }
  for (let i = 0; i < 6; i++) cyl(0.5, 0.35, 0.5, i % 2 ? 0xffffff : 0x1d4e89, -11.2 + (i % 3) * 0.6 + 2, 6.9 + Math.floor(i / 3) * 0.55, -9.2, g, 10);
  // lamps
  const lamps = [-7.5, -1.5, 4.5].map(x => { cyl(0.05, 0.05, 2.5, 0x222222, x, 11.8, -2, g, 4, false); cyl(0.4, 1.2, 0.9, 0x1b1b1b, x, 10.2, -2, g, 12, false); return cyl(0.45, 0.45, 0.3, glow(0xffd28a, 1.2), x, 9.7, -2, g, 10, false); });
  // noren entrance side
  for (let k = 0; k < 4; k++) box(1.2, 2.5, 0.1, 0x1d3557, 12.5, 9.5, -1 + k * 1.3, g, false);
  // riz + tempura (histoire baguettes) : sc.rice => bols de riz aux places 2 et 3 ; sc.sticks : 'up' (plantées dans le riz de Yuki) | 'rest' (sur le hashioki)
  const riceSets = [2, 3].map(i => { const x = RAMEN_STOOLS[i]; const r = new THREE.Group(); r.position.set(x, 3.7, -1.3); r.visible = false; g.add(r);
    cyl(0.6, 0.38, 0.6, 0xf3efe6, 0, 0.3, 0, r, 16); cyl(0.61, 0.61, 0.12, 0x2b4a8a, 0, 0.5, 0, r, 16, false);
    const dome = new THREE.Mesh(new THREE.SphereGeometry(0.55, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), mat(0xffffff)); dome.scale.y = 0.55; dome.position.y = 0.58; r.add(dome);
    if (i === 2) cyl(0.7, 0.6, 0.1, 0xd9d2c3, -0.95, 0.05, 0.1, r, 14); if (i === 2) { box(0.3, 0.26, 0.7, 0xf2b93b, -0.95, 0.22, 0.05, r, false); box(0.18, 0.16, 0.22, 0xe8552d, -0.95, 0.22, 0.48, r, false); }
    return r; });
  const sticksUp = new THREE.Group(); riceSets[0].add(sticksUp); sticksUp.position.set(0.05, 0.75, 0); box(0.07, 1.9, 0.07, 0xb5651d, -0.09, 0.85, 0, sticksUp); box(0.07, 1.9, 0.07, 0xb5651d, 0.09, 0.85, 0, sticksUp);
  const rest = new THREE.Group(); riceSets[0].add(rest); rest.position.set(0.9, 0.05, 0.55); box(0.18, 0.14, 0.5, 0xc0392b, 0, 0.07, 0, rest); box(1.9, 0.07, 0.07, 0xb5651d, 0, 0.2, -0.06, rest); box(1.9, 0.07, 0.07, 0xb5651d, 0, 0.2, 0.08, rest);
  g.userData.toggles = (sc) => { const r = !!sc.rice; [2, 3].forEach((i, k) => { ramenBowls[i].visible = !r; riceSets[k].visible = r; });
    sticksUp.visible = sc.sticks === 'up'; rest.visible = sc.sticks === 'rest'; };
  return (t) => { steamAt.forEach((p, i) => risers(softTex, p, t + i, 6, 0.8, 4, 1.6, 0.7, 0.45)); };
}, { wide: { from: [0, 8, 17], to: [0, 7, 12.5], look: [0, 4.5, -3], look2: [0, 4.5, -3] } });

// --- SCHOOL YARD ---
defineSet('school_yard', 'day', (g) => {
  const dirt = new THREE.Mesh(new THREE.PlaneGeometry(140, 160), mat(0xd8c49a)); dirt.rotation.x = -Math.PI / 2; dirt.position.z = -20; dirt.receiveShadow = true; g.add(dirt);
  box(56, 16, 10, 0xf2efe6, 0, 8, -34, g); box(57, 0.8, 11, 0x9aa0a6, 0, 16.4, -34, g);
  for (let f = 0; f < 3; f++) for (let k = -6; k <= 6; k++) if (!(f === 0 && Math.abs(k) < 1)) box(2.6, 2.4, 0.15, glow(0x9fd3ff, 0.4), k * 4, 3.2 + f * 4.6, -28.9, g, false);
  box(5, 4.5, 0.2, 0x3a5a7a, 0, 2.25, -28.9, g, false);
  const ck = canvasTex(128, 128, (c) => { c.fillStyle = '#fff'; c.beginPath(); c.arc(64, 64, 60, 0, 7); c.fill(); c.strokeStyle = '#111'; c.lineWidth = 6; c.stroke(); c.beginPath(); c.moveTo(64, 64); c.lineTo(64, 20); c.moveTo(64, 64); c.lineTo(96, 64); c.stroke(); });
  box(5, 5, 1, 0xf2efe6, 0, 18.5, -33, g); texPlane(ck, 4, 4, g, 0, 18.5, -32.4);
  for (let z = 6; z >= -22; z -= 7) { cherryTree(g, -16, z, 1.2); cherryTree(g, 16, z - 3, 1.2); }
  for (const x of [-7, 7]) box(1.5, 6, 1.5, 0x9aa0a6, x, 3, 18, g);
  for (let x = -40; x <= 40; x += 3) box(0.2, 3, 0.2, 0x666666, x, 1.5, 18, g, false); box(80, 0.15, 0.15, 0x666666, 0, 2.8, 18, g, false);
}, { wide: { from: [0, 6, 34], to: [0, 6, 22], look: [0, 7, -20], look2: [0, 5.5, -6] } });

// --- CLASSROOM ---
const DESKS = []; for (const z of [-3, 1.8, 6.6]) for (const x of [-7.5, -2.5, 2.5, 7.5]) DESKS.push([x, z]);
defineSet('classroom', 'indoor', (g) => {
  const planks = canvasTex(256, 256, (c) => { c.fillStyle = '#c99b63'; c.fillRect(0, 0, 256, 256); c.strokeStyle = '#a87c48'; c.lineWidth = 3; for (let i = 0; i < 8; i++) { c.beginPath(); c.moveTo(i * 32, 0); c.lineTo(i * 32, 256); c.stroke(); } });
  planks.wrapS = planks.wrapT = THREE.RepeatWrapping; planks.repeat.set(4, 4);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(28, 28), new THREE.MeshLambertMaterial({ map: planks })); floor.rotation.x = -Math.PI / 2; floor.position.z = 2; floor.receiveShadow = true; g.add(floor);
  g.userData.floor = floor;
  box(28, 12, 0.5, 0xf4efe3, 0, 6, -10, g); box(0.5, 12, 28, 0xf4efe3, 13.5, 6, 2, g);
  box(0.5, 2.5, 28, 0xf4efe3, -13.5, 1.25, 2, g); box(0.5, 2.5, 28, 0xf4efe3, -13.5, 10.75, 2, g);
  for (let z = -8; z <= 12; z += 5) box(0.4, 7, 0.4, 0xbfb8a8, -13.5, 6, z, g, false);
  for (let z = -6; z <= 14; z += 5) { const w = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 7), new THREE.MeshBasicMaterial({ color: 0xcfeaff })); w.position.set(-13.7, 6, z - 2.5); w.rotation.y = Math.PI / 2; g.add(w); }
  for (let z = -8; z <= 12; z += 6) cherryTree(g, -19, z, 1.3);
  box(28, 0.3, 28, 0xfafafa, 0, 12, 2, g, false); for (const x of [-6, 6]) for (const z of [-4, 4]) box(1, 0.2, 5, basic(0xffffff), x, 11.8, z, g, false);
  const bb = canvasTex(1024, 384, (c) => { c.fillStyle = '#1f4d3a'; c.fillRect(0, 0, 1024, 384); c.fillStyle = 'rgba(255,255,255,0.92)'; c.font = `bold 96px ${JP}`; c.fillText('おそうじ', 60, 140); c.font = `bold 60px ${JP}`; c.fillText('掃除当番', 80, 260); c.fillText('月 火 水 木 金', 520, 120);
    c.strokeStyle = 'rgba(255,255,255,0.8)'; c.lineWidth = 6; c.beginPath(); c.arc(820, 260, 60, 0, 7); c.stroke(); c.beginPath(); c.arc(800, 245, 8, 0, 7); c.arc(840, 245, 8, 0, 7); c.fill(); c.beginPath(); c.arc(820, 270, 30, 0.2, Math.PI - 0.2); c.stroke(); });
  box(15, 5.6, 0.3, 0x6b4f2a, 0, 5.6, -9.65, g); texPlane(bb, 14.4, 5.2, g, 0, 5.6, -9.45, 0, true);
  const ck = canvasTex(128, 128, (c) => { c.fillStyle = '#fff'; c.beginPath(); c.arc(64, 64, 60, 0, 7); c.fill(); c.strokeStyle = '#111'; c.lineWidth = 6; c.stroke(); c.beginPath(); c.moveTo(64, 64); c.lineTo(64, 24); c.moveTo(64, 64); c.lineTo(90, 80); c.stroke(); });
  texPlane(ck, 1.6, 1.6, g, 9, 9.6, -9.7, 0, true);
  box(5, 3, 2.2, 0x8b5a2b, 0, 1.5, -7, g); box(5.4, 0.25, 2.6, 0x6e4420, 0, 3.1, -7, g);
  DESKS.forEach(([x, z]) => { box(2.4, 0.2, 1.7, 0xd8b98a, x, 3.0, z, g); for (const dx of [-1, 1]) box(0.15, 2.9, 0.15, 0x888888, x + dx, 1.45, z, g, false); box(2.0, 1.0, 1.4, 0x888888, x, 2.4, z, g, false);
    box(1.8, 0.18, 1.6, 0xc99b63, x, 1.9, z + 1.6, g); box(1.8, 1.8, 0.18, 0xc99b63, x, 2.9, z + 2.35, g); });
  { // kyushoku : tableau 給食当番, table de service, plateaux sur les bureaux (affichés si sc.board === 'kyushoku' / sc.trays)
    const bk = canvasTex(1024, 384, (c) => { c.fillStyle = '#1f4d3a'; c.fillRect(0, 0, 1024, 384); c.fillStyle = 'rgba(255,255,255,0.92)'; c.font = `bold 78px ${JP}`; c.fillText('きゅうしょく', 40, 140); c.font = `bold 60px ${JP}`; c.fillText('給食当番', 80, 260); c.fillText('いただきます', 590, 300);
      c.fillStyle = '#ffd166'; c.font = `bold 56px ${JP}`; c.fillText('ごはん・みそしる', 560, 120); c.fillText('ぎゅうにゅう', 620, 200); });
    const bkp = texPlane(bk, 14.4, 5.2, g, 0, 5.6, -9.44, 0, true); bkp.visible = false; g.userData.boardK = bkp;
    const st = new THREE.Group(); st.visible = false; g.add(st); g.userData.serveTable = st;
    box(6, 0.25, 2.2, 0xe5e7eb, -7, 3.0, -6.6, st); for (const dx of [-2.7, 2.7]) for (const dz of [-0.9, 0.9]) box(0.15, 2.9, 0.15, 0x888888, -7 + dx, 1.45, -6.6 + dz, st, false);
    cyl(0.85, 0.8, 1.2, 0xc0c6cc, -8.8, 3.7, -6.6, st, 14); cyl(0.88, 0.88, 0.1, 0x9aa1a8, -8.8, 4.32, -6.6, st, 14, false);
    cyl(0.85, 0.8, 1.2, 0xc0c6cc, -6.9, 3.7, -6.6, st, 14); box(1.5, 0.7, 1.4, 0x9aa1a8, -5.0, 3.45, -6.6, st);
    for (let k = 0; k < 6; k++) box(0.35, 0.65, 0.35, 0xffffff, -9.4 + k * 0.45, 3.45, -5.7, st, false);
    const tr = new THREE.Group(); tr.visible = false; g.add(tr); g.userData.trays = tr;
    DESKS.forEach(([x, z]) => { box(1.6, 0.08, 1.1, 0x8fb8d8, x, 3.15, z + 0.1, tr, false); cyl(0.3, 0.22, 0.28, 0xffffff, x - 0.4, 3.32, z, tr, 10, false); cyl(0.3, 0.22, 0.28, 0xe8a33d, x + 0.4, 3.32, z, tr, 10, false); box(0.28, 0.5, 0.28, 0xffffff, x + 0.55, 3.45, z + 0.5, tr, false); });
  }
  for (let k = 0; k < 4; k++) box(2.2, 7, 1.8, 0x9aa5b1, 11.8, 3.5, 3 + k * 2.3, g);
  for (let k = 0; k < 4; k++) for (let r = 0; r < 3; r++) box(0.1, 0.6, 0.9, 0x6b7785, 10.65, 1.5 + r * 2.2, 3 + k * 2.3, g, false);
}, { wide: { from: [6, 8.5, 16], to: [4, 7.5, 12], look: [0, 4, -5], look2: [0, 4, -5] } });

// --- ISLAND ---
defineSet('island', 'sunset', (g) => {
  const waveT = canvasTex(256, 256, (c) => { c.fillStyle = '#2f7fbf'; c.fillRect(0, 0, 256, 256); c.strokeStyle = 'rgba(255,255,255,0.35)'; c.lineWidth = 4; for (let i = 0; i < 10; i++) { c.beginPath(); const y = i * 26 + 8; c.moveTo(0, y); for (let x = 0; x <= 256; x += 16) c.lineTo(x, y + Math.sin(x / 20 + i) * 4); c.stroke(); } });
  waveT.wrapS = waveT.wrapT = THREE.RepeatWrapping; waveT.repeat.set(30, 30);
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(600, 400), new THREE.MeshLambertMaterial({ map: waveT })); sea.rotation.x = -Math.PI / 2; sea.position.set(0, -1.2, 200); g.add(sea);
  box(90, 2, 24, 0xb9b2a6, 0, -1, -7, g); groundTiles(g, 90, 24, '#c9c1b2', '#a59c8b', [22, 6], -7).position.y = 0.01;
  box(90, 0.3, 0.6, 0x7a7266, 0, 0.15, 5, g, false);
  box(90, 3.5, 2, 0x8f8a80, 0, 1.75, -19, g); box(90, 0.2, 14, 0xb9b2a6, 0, 3.5, -26, g);
  for (let k = -2; k <= 2; k++) box(4, 0.5, 1.2, 0x8f8a80, 14, 0.25 + (k + 2) * 0.7, -15.5 - (k + 2) * 0.9, g);
  const hw = [0x6b4a32, 0x5a3e2a, 0x7a5a3e]; let i = 0;
  for (let x = -38; x <= 38; x += 11) { if (Math.abs(x - 14) < 4) { x += 4; } roofHouse(g, x, -13, 8, 6, 7, hw[i % 3], 0x4a4f5a, 1, { side: true }); i++; }
  for (let x = -40; x <= 40; x += 12) { const h = new THREE.Group(); h.position.y = 3.5; g.add(h); roofHouse(h, x + 5, -27, 8, 6, 7, hw[(i++) % 3], 0x3d4250, 1, { side: true }); }
  // grocery stand
  box(6, 3, 3, 0x9c6b3c, -12, 1.5, -2.5, g); const aw = canvasTex(256, 64, (c) => { for (let k = 0; k < 8; k++) { c.fillStyle = k % 2 ? '#fff' : '#e63946'; c.fillRect(k * 32, 0, 32, 64); } });
  const awn = new THREE.Mesh(new THREE.BoxGeometry(7, 0.2, 3.5), new THREE.MeshLambertMaterial({ map: aw })); awn.position.set(-12, 5.2, -1.8); awn.rotation.x = 0.2; g.add(awn);
  for (const x of [-15, -9]) box(0.25, 5, 0.25, 0x6b4423, x, 2.5, -0.3, g, false);
  for (let k = 0; k < 5; k++) box(0.8, 0.5, 0.8, [0xff6b35, 0x8ac926, 0xffca3a, 0xff595e, 0x1982c4][k], -14.4 + k * 1.2, 3.25, -2.2, g, false);
  // pier
  box(5, 0.5, 24, 0x8b5a2b, 8, -0.25, 17, g); for (let z = 6; z <= 28; z += 4) for (const dx of [-2.3, 2.3]) box(0.5, 3, 0.5, 0x5a3a22, 8 + dx, -1.3, z, g, false);
  // boats
  const boats = [[-8, 18, 0xffffff], [20, 24, 0x1d4e89], [-22, 34, 0xc81e3a]].map(([x, z, c]) => { const b = new THREE.Group(); b.position.set(x, -1, z); g.add(b); box(3.4, 1.4, 8, c, 0, 0.5, 0, b); box(3.6, 0.3, 8.2, 0x333333, 0, 1.25, 0, b, false); box(2.2, 2.2, 2.6, 0xf2f2f2, 0, 2.3, -1, b); box(0.15, 4, 0.15, 0x555555, 0, 3.5, 2, b, false); return b; });
  // buoys, crates
  for (let k = 0; k < 4; k++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.5, 10, 8), mat(0xff7f11)); s.position.set(-30 + k * 3, 0.5, 3.6); g.add(s); }
  for (let k = 0; k < 3; k++) box(1.6, 1.2, 1.6, 0x9c6b3c, 24 + k * 1.8, 0.6, 2, g);
  // distant islands & lighthouse
  for (let k = 0; k < 4; k++) { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), mat(0x3d6b4f)); m.scale.set(30 + k * 8, 10 + k * 3, 14); m.position.set(-120 + k * 80, -1.2, 170 + k * 15); g.add(m); }
  { const lh = new THREE.Group(); lh.position.set(34, 0, 6); g.add(lh); for (let k = 0; k < 4; k++) cyl(1.2 - k * 0.15, 1.3 - k * 0.15, 2.2, k % 2 ? 0xffffff : 0xd62828, 0, 1.1 + k * 2.2, 0, lh, 12); cyl(0.8, 0.8, 1.2, glow(0xfff2a8, 1.0), 0, 9.6, 0, lh, 10, false); cyl(0.2, 1.0, 0.8, 0x333333, 0, 10.6, 0, lh, 10); }
  return (t) => { waveT.offset.set(t * 0.02, t * 0.05); boats.forEach((b, k) => { b.position.y = -1 + Math.sin(t * 1.4 + k) * 0.18; b.rotation.z = Math.sin(t * 1.1 + k) * 0.05; }); };
}, { wide: { from: [0, 9, 34], to: [0, 7.5, 24], look: [0, 3, -8], look2: [0, 3.5, -6] }, sea: { from: [-6, 5, -4], to: [-4, 4.5, -1], look: [6, 2.5, 30], look2: [6, 2.5, 30] } }, [-30, 16, 120]);

// --- KARAOKE ROOM ---
let kScreenCtx = null, kScreenTex = null, kLyric = { text: '♪ ♪ ♪', p: 0 };
defineSet('karaoke_room', 'club', (g) => {
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(24, 22), mat(0x2a1440)); fl.rotation.x = -Math.PI / 2; fl.position.z = 1; fl.receiveShadow = true; g.add(fl);
  box(24, 12, 0.5, 0x3b1d5e, 0, 6, -9, g); box(0.5, 12, 22, 0x34195a, -11, 6, 1, g); box(0.5, 12, 22, 0x34195a, 11, 6, 1, g); box(24, 0.3, 22, 0x1a0b2e, 0, 12, 1, g, false);
  for (const [x, z, w, d] of [[0, -8.6, 23, 0.2], [-10.6, 1, 0.2, 21], [10.6, 1, 0.2, 21]]) { box(w, 0.25, d, glow(0xff2bd6, 1.2), x, 9.5, z, g, false); box(w, 0.25, d, glow(0x00e5ff, 1.2), x, 0.6, z, g, false); }
  // screen on left wall
  const cv = document.createElement('canvas'); cv.width = 640; cv.height = 360; kScreenCtx = cv.getContext('2d'); kScreenTex = new THREE.CanvasTexture(cv); kScreenTex.colorSpace = THREE.SRGBColorSpace;
  box(0.4, 6.4, 11, 0x111111, -10.6, 6, -1, g); const scr = new THREE.Mesh(new THREE.PlaneGeometry(10.4, 5.85), new THREE.MeshBasicMaterial({ map: kScreenTex })); scr.position.set(-10.35, 6, -1); scr.rotation.y = Math.PI / 2; g.add(scr);
  // couches
  box(16, 1.6, 3, 0xb5179e, 0, 0.8, -7, g); box(16, 3.2, 1, 0x9d0f87, 0, 2.4, -8.3, g); box(3, 1.6, 10, 0xb5179e, 9, 0.8, -1.5, g); box(1, 3.2, 10, 0x9d0f87, 10.3, 2.4, -1.5, g);
  box(6, 1.2, 3, 0x111827, 2, 0.6, -2.5, g); box(6.2, 0.1, 3.2, mat(0x99e0ff, { transparent: true, opacity: 0.6 }), 2, 1.25, -2.5, g, false);
  [[0.5, 0xff6b6b], [1.5, 0xffd93d], [2.8, 0x6bcB77], [3.8, 0x4d96ff]].forEach(([x, c]) => cyl(0.25, 0.25, 0.8, glow(c, 0.5), x, 1.7, -2.5, g, 8, false));
  // disco ball + beams
  const ball = new THREE.Mesh(new THREE.SphereGeometry(0.9, 16, 12), new THREE.MeshLambertMaterial({ color: 0xdddddd, emissive: 0x444444, flatShading: true })); ball.position.set(0, 10.8, -1); g.add(ball);
  const beams = [0xff2bd6, 0x00e5ff, 0xffe600, 0x7cff6b].map((c, k) => { const m = new THREE.Mesh(new THREE.ConeGeometry(0.75, 9, 16, 1, true), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.07, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })); m.position.set(0, 10.8, -1); m.geometry.translate(0, -4.5, 0); g.add(m); return m; }); g.userData.beams = beams;
  return (t) => {
    ball.rotation.y = t * 0.8; beams.forEach((b, k) => { b.rotation.z = Math.sin(t * 0.9 + k * 1.6) * 0.6; b.rotation.x = Math.cos(t * 0.7 + k) * 0.5; });
    const c = kScreenCtx; const gr = c.createLinearGradient(0, 0, 640, 360); gr.addColorStop(0, `hsl(${(t * 30) % 360},70%,30%)`); gr.addColorStop(1, `hsl(${(t * 30 + 120) % 360},70%,20%)`); c.fillStyle = gr; c.fillRect(0, 0, 640, 360);
    for (let k = 0; k < 6; k++) { c.fillStyle = `rgba(255,255,255,${0.08 + 0.05 * Math.sin(t * 2 + k)})`; c.beginPath(); c.arc((k * 140 + t * 40) % 700, 120 + Math.sin(t + k) * 40, 50 + k * 6, 0, 7); c.fill(); }
    c.font = `bold 46px ${JP}`; c.textAlign = 'center'; c.textBaseline = 'middle'; const txt = kLyric.text; const w = c.measureText(txt).width; const x0 = 320 - w / 2;
    c.fillStyle = '#fff'; c.fillText(txt, 320, 280); c.save(); c.beginPath(); c.rect(x0, 240, w * kLyric.p, 80); c.clip(); c.fillStyle = '#ff4dd2'; c.fillText(txt, 320, 280); c.restore();
    kScreenTex.needsUpdate = true;
  };
}, { wide: { from: [6, 7.5, 14], to: [4, 6.5, 10.5], look: [-1, 4.5, -3], look2: [-1, 4.5, -3] } });

// --- NINJA VILLAGE ---
defineSet('ninja_village', 'sunset', (g) => {
  const gr = new THREE.Mesh(new THREE.PlaneGeometry(200, 260), mat(0x9c8a6a)); gr.rotation.x = -Math.PI / 2; gr.position.z = -60; gr.receiveShadow = true; g.add(gr);
  groundTiles(g, 7, 200, '#b8b0a0', '#8f8676', [2, 50], -60).position.y = 0.02;
  const fuji = new THREE.Group(); fuji.position.set(-20, -2, -250); g.add(fuji);
  const fm = new THREE.MeshLambertMaterial({ color: 0x5a6a9a, fog: false }); const f1 = new THREE.Mesh(new THREE.ConeGeometry(110, 85, 40), fm); f1.position.y = 42; fuji.add(f1);
  const f2 = new THREE.Mesh(new THREE.ConeGeometry(36, 28, 40), new THREE.MeshLambertMaterial({ color: 0xf5f5ff, fog: false })); f2.position.y = 71.5; fuji.add(f2);
  // torii
  { const t = new THREE.Group(); t.position.set(0, 0, -14); g.add(t); for (const x of [-4.5, 4.5]) cyl(0.55, 0.65, 11, 0xd62828, x, 5.5, 0, t, 12); box(13, 0.9, 1.4, 0x1b1b1b, 0, 11.3, 0, t); box(12, 0.8, 1.2, 0xd62828, 0, 10.4, 0, t); box(10.5, 0.6, 0.8, 0xd62828, 0, 8.6, 0, t); }
  // pagoda
  { const p = new THREE.Group(); p.position.set(16, 0, -40); g.add(p); let y = 0; for (let k = 0; k < 5; k++) { const s = 7 - k * 1.1; box(s, 3.2, s, k === 0 ? 0xb22222 : 0xc0392b, 0, y + 1.6, 0, p); box(s + 3, 0.5, s + 3, 0x2b2b35, 0, y + 3.4, 0, p); y += 3.6; } cyl(0.2, 0.2, 5, 0xd4a017, 0, y + 2.5, 0, p, 6); g.userData.pagodaTop = [16, y + 0.2, -40]; }
  // houses both sides (rooftops reachable)
  const hc = [0x6b4a32, 0x7a5a3e, 0x5a3e2a]; let i = 0;
  for (const side of [-1, 1]) for (let z = 6; z > -80; z -= 12) { if (side > 0 && z < -30 && z > -50) continue; roofHouse(g, side * 12, z, 8, 7, 9, hc[(i++) % 3], 0x2b2b35, side); lantern(g, side * 7.6, 4.5, z + 3.5, 0xff8c42, 0.9); }
  // bamboo
  for (let k = 0; k < 40; k++) { const x = -22 - rnd(k) * 14, z = 4 - rnd(k + 50) * 60; cyl(0.25, 0.3, 16, 0x6aa84f, x, 8, z, g, 6); box(2.5, 1.2, 2.5, 0x4c8c3a, x + 0.6, 13 + rnd(k) * 3, z, g, false); }
  // stone lanterns
  for (let z = 2; z > -60; z -= 10) for (const x of [-4.5, 4.5]) { box(0.8, 2, 0.8, 0x9a9a9a, x, 1, z, g); box(1.4, 1, 1.4, glow(0xffb86b, 0.8), x, 2.5, z, g, false); box(1.8, 0.4, 1.8, 0x8a8a8a, x, 3.2, z, g); }
  // bakery stall
  box(5, 2.6, 2.4, 0xa0522d, -5.5, 1.3, 9, g); for (let k = 0; k < 4; k++) box(0.9, 0.5, 0.6, 0xd2a15f, -7 + k * 1.1, 2.85, 9, g, false);
  const aw = canvasTex(128, 32, (c) => { for (let k = 0; k < 4; k++) { c.fillStyle = k % 2 ? '#f5f0e1' : '#2a6b8a'; c.fillRect(k * 32, 0, 32, 32); } });
  const awn = new THREE.Mesh(new THREE.BoxGeometry(6, 0.2, 3), new THREE.MeshLambertMaterial({ map: aw })); awn.position.set(-5.5, 5, 9.4); awn.rotation.x = 0.25; g.add(awn); for (const x of [-8, -3]) box(0.2, 5, 0.2, 0x5a3a22, x, 2.5, 10.6, g, false);
}, { wide: { from: [0, 9, 36], to: [0, 7, 24], look: [0, 7, -30], look2: [0, 6, -14] } });

// --- DOJO ---
defineSet('dojo', 'indoor', (g) => {
  const tat = canvasTex(256, 256, (c) => { c.fillStyle = '#c9c48a'; c.fillRect(0, 0, 256, 256); c.fillStyle = '#2d3a2a'; c.fillRect(0, 0, 256, 10); c.fillRect(0, 0, 10, 256); c.fillRect(0, 128, 256, 6); c.strokeStyle = 'rgba(0,0,0,0.08)'; for (let i = 0; i < 256; i += 6) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i, 256); c.stroke(); } });
  tat.wrapS = tat.wrapT = THREE.RepeatWrapping; tat.repeat.set(6, 6);
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(28, 28), new THREE.MeshLambertMaterial({ map: tat })); fl.rotation.x = -Math.PI / 2; fl.position.z = 2; fl.receiveShadow = true; g.add(fl);
  box(28, 13, 0.5, 0x8b5e34, 0, 6.5, -10, g); box(28, 0.4, 28, 0x5a3a22, 0, 13, 2, g, false);
  for (const x of [-13.5, 13.5]) { box(0.5, 13, 28, 0x8b5e34, x, 6.5, 2, g); for (let z = -6; z <= 12; z += 6) { const sh = canvasTex(128, 256, (c) => { c.fillStyle = '#fff6df'; c.fillRect(0, 0, 128, 256); c.strokeStyle = '#5a3a22'; c.lineWidth = 6; c.strokeRect(0, 0, 128, 256); for (let k = 1; k < 4; k++) { c.beginPath(); c.moveTo(k * 32, 0); c.lineTo(k * 32, 256); c.stroke(); } for (let k = 1; k < 6; k++) { c.beginPath(); c.moveTo(0, k * 42); c.lineTo(128, k * 42); c.stroke(); } });
    const p = new THREE.Mesh(new THREE.PlaneGeometry(5, 9), new THREE.MeshBasicMaterial({ map: sh, color: 0xffd9a0 })); p.position.set(x * 0.98, 5.5, z); p.rotation.y = x < 0 ? Math.PI / 2 : -Math.PI / 2; g.add(p); } }
  for (const x of [-12.5, -9, -3, 3, 9, 12.5]) box(0.7, 13, 0.7, 0x4a2f1b, x, 6.5, -9.5, g);
  ['忍', '心', '技'].forEach((k, i) => { const sc = canvasTex(160, 400, (c) => { c.fillStyle = '#f3ead2'; c.fillRect(0, 0, 160, 400); c.fillStyle = '#7a1c1c'; c.fillRect(0, 0, 160, 30); c.fillRect(0, 370, 160, 30); c.fillStyle = '#111'; c.font = `bold 120px ${JP}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(k, 80, 200); });
    texPlane(sc, 2.2, 5.5, g, -6 + i * 6, 7.5, -9.7, 0, true); });
  box(4, 0.3, 4, 0x6a1b9a, 0, 0.15, -6, g);
  { const r = new THREE.Group(); r.position.set(9.5, 0, -8.8); g.add(r); box(4, 0.3, 0.5, 0x4a2f1b, 0, 3, 0, r); box(4, 0.3, 0.5, 0x4a2f1b, 0, 5.5, 0, r); for (let k = 0; k < 4; k++) box(0.18, 5, 0.18, 0x9c6b3c, -1.5 + k, 4.2, 0.35, r, false); }
  { const b = new THREE.Group(); b.position.set(-9.5, 0, -8); g.add(b); box(1.6, 0.9, 1.2, 0x3a5a7a, 0, 0.45, 0, b); box(0.25, 1.4, 0.25, 0x5a3a22, 0, 1.6, 0, b); box(2, 1.2, 1.6, 0x2e7d32, 0, 2.6, 0, b); }
  for (const x of [-9, 9]) lantern(g, x, 10.5, -2, 0xffcf8a, 1.1);
  const rays = []; for (let k = 0; k < 3; k++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(3, 18), new THREE.MeshBasicMaterial({ color: 0xffd28a, transparent: true, opacity: 0.12, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })); m.position.set(-9 + k * 2, 6, -2 + k * 4); m.rotation.set(0, 0.4, 0.7); g.add(m); rays.push(m); }
}, { wide: { from: [0, 7, 15], to: [0, 6.5, 11], look: [0, 3.5, -5], look2: [0, 3.5, -5] } });


// ================= NOUVEAUX DÉCORS (v2.1) =================
const hexs = (n) => '#' + n.toString(16).padStart(6, '0');
const PRODUCT_COLS = [0xe63946, 0xf4a261, 0xe9c46a, 0x2a9d8f, 0x457b9d, 0x8d99ae, 0xffffff, 0xff7aa2, 0x80ed99, 0x9b5de5, 0x06b6d4, 0xfb923c];
function snowCap(g, x, y, z, w, d) { box(w, 0.35, d, 0xf4f8ff, x, y, z, g, false); }
function xmasTree(g, x, z, s = 1, lights = []) {
  box(0.9 * s, 1.4 * s, 0.9 * s, 0x6b4423, x, 0.7 * s, z, g);
  [[5.2, 1.6, 2.2], [4.0, 3.0, 2.0], [2.8, 4.4, 1.8], [1.6, 5.6, 1.6]].forEach(([w, y, h]) => box(w * s, h * s, w * s, 0x1f7a3d, x, (y + 0.7) * s, z, g));
  [[5.2, 2.7], [4.0, 4.1], [2.8, 5.5], [1.6, 6.6]].forEach(([w, y]) => box((w + 0.1) * s, 0.22 * s, (w + 0.1) * s, 0xf4f8ff, x, y * s + 0.2, z, g, false));
  const cols = [0xff3b30, 0xffd60a, 0x4cc9f0, 0xff7aa2, 0xffffff];
  for (let i = 0; i < 26; i++) { const lvl = i % 4, w = [5.2, 4.0, 2.8, 1.6][lvl], y = [2.3, 3.7, 5.1, 6.3][lvl]; const a = i * 2.4; const r = w * 0.5 * s; const m = glow(cols[i % 5], 1.0); lights.push(m);
    box(0.32 * s, 0.32 * s, 0.32 * s, m, x + Math.cos(a) * r, y * s, z + Math.sin(a) * r, g, false); }
  const st = new THREE.Sprite(new THREE.SpriteMaterial({ map: iconTex('★', '#ffd60a'), transparent: true })); st.scale.set(2.2 * s, 2.2 * s, 1); st.position.set(x, 8.0 * s, z); g.add(st);
}
function snowman(g, x, z, s = 1) {
  const w = 0xf8fbff; box(2.6 * s, 2.2 * s, 2.6 * s, w, x, 1.1 * s, z, g); box(1.9 * s, 1.7 * s, 1.9 * s, w, x, 3.05 * s, z, g); box(1.4 * s, 1.4 * s, 1.4 * s, w, x, 4.6 * s, z, g);
  box(0.25 * s, 0.25 * s, 0.9 * s, 0xff7a1a, x, 4.6 * s, z + 1.1 * s, g, false); box(0.2 * s, 0.2 * s, 0.1, 0x111111, x - 0.3 * s, 4.95 * s, z + 0.72 * s, g, false); box(0.2 * s, 0.2 * s, 0.1, 0x111111, x + 0.3 * s, 4.95 * s, z + 0.72 * s, g, false);
  box(1.7 * s, 0.2 * s, 1.7 * s, 0x1b1b1b, x, 5.35 * s, z, g, false); box(1.0 * s, 0.9 * s, 1.0 * s, 0x1b1b1b, x, 5.85 * s, z, g, false); box(2.0 * s, 0.4 * s, 2.0 * s, 0xd62828, x, 3.75 * s, z, g, false);
}
// --- RUE DE NOËL ---
const XMAS_LIGHTS = [];
defineSet('xmas_street', 'night', (g) => {
  const anim = buildStreet(g, { trees: false });
  [[-9, 2], [9, -14], [-9, -30], [9, -48]].forEach(([x, z]) => xmasTree(g, x, z, 0.9, XMAS_LIGHTS));
  xmasTree(g, 0, -62, 2.2, XMAS_LIGHTS);
  snowman(g, 8.6, 6, 1.0); snowman(g, -8.8, -22, 0.9);
  // neige au sol
  const snowM = new THREE.MeshLambertMaterial({ color: 0xf2f7ff, transparent: true, opacity: 0.92 });
  [-1, 1].forEach(s => { const p = new THREE.Mesh(new THREE.PlaneGeometry(40, 270), snowM); p.rotation.x = -Math.PI / 2; p.position.set(s * 23.5, 0.05, -60); p.receiveShadow = true; g.add(p); box(3.2, 0.5, 270, 0xf2f7ff, s * 3.6, 0.25, -60, g, false); });
  for (let k = 0; k < 40; k++) box(0.8 + (k % 3) * 0.5, 0.12, 0.8 + (k % 4) * 0.4, 0xf2f7ff, ((k * 37) % 9 - 4.5) * 0.55, 0.1, 10 - k * 4.1, g, false);
  // guirlandes lumineuses colorées
  const cols = [0xff3b30, 0xffd60a, 0x4cc9f0, 0xff7aa2, 0x7CFC00];
  for (let z = 4; z > -130; z -= 9) for (let k = 0; k < 14; k++) { const x = -13 + k * 2; const m = glow(cols[(((k + Math.round(-z / 9)) % 5) + 5) % 5], 1.1); XMAS_LIGHTS.push(m); box(0.35, 0.35, 0.35, m, x, 10.4 - Math.sin(k / 13 * Math.PI) * 1.4, z, g, false); }
  // bannière メリークリスマス
  const ban = canvasTex(1024, 128, (c) => { c.fillStyle = '#b91c1c'; c.fillRect(0, 0, 1024, 128); c.strokeStyle = '#fde68a'; c.lineWidth = 8; c.strokeRect(6, 6, 1012, 116); c.fillStyle = '#fff'; c.font = `bold 84px ${JP}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('メリークリスマス', 512, 68); });
  texPlane(ban, 18, 2.25, g, 0, 13.2, -22, 0, false);
  // stand à poulet frit (enseigne générique)
  { const sx = -8.2, sz = 12; box(4.2, 3.2, 3, 0xf8f8f8, sx, 1.6, sz, g); box(4.6, 0.5, 3.4, 0xd62828, sx, 3.4, sz, g); for (let k = 0; k < 5; k++) box(0.8, 0.3, 3.5, 0xd62828, sx - 1.8 + k * 0.9, 3.8, sz, g, false);
    const sg = canvasTex(256, 96, (c) => { c.fillStyle = '#d62828'; c.fillRect(0, 0, 256, 96); c.fillStyle = '#fff'; c.font = `bold 60px ${JP}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('チキン', 128, 52); });
    texPlane(sg, 3.6, 1.35, g, sx, 5.1, sz + 1.6, 0, false);
    cyl(0.7, 0.55, 1.1, 0xd62828, sx - 1, 3.95, sz + 0.5, g, 12); cyl(0.7, 0.7, 0.08, 0xffffff, sx - 1, 4.52, sz + 0.5, g, 12, false); }
  return (t) => { anim(t); XMAS_LIGHTS.forEach((m, i) => { m.emissiveIntensity = m.userData.base * curPreset.glow / 0.6 * (0.75 + 0.25 * Math.sin(t * 5 + i * 0.9)); }); };
}, { wide: { from: [0, 8, 32], to: [0, 6.5, 18], look: [0, 4, -10], look2: [0, 4.5, 2] } });

// --- KONBINI ---
defineSet('konbini', 'shop', (g) => {
  groundTiles(g, 30, 26, '#eceef2', '#c9ccd4', [10, 9], 2);
  box(30, 14, 0.5, 0xf1f3f6, 0, 7, -10, g); box(0.5, 14, 26, 0xe8ebf0, -14, 7, 2, g); box(0.5, 14, 26, 0xe8ebf0, 14, 7, 2, g);
  box(30, 0.4, 26, 0xffffff, 0, 14, 2, g, false);
  for (const x of [-9, 0, 9]) for (const z of [-6, 2, 10]) box(5, 0.15, 1.2, glow(0xffffff, 1.4), x, 13.75, z, g, false);
  for (let i = 0; i < 8; i++) { const x = -11.2 + i * 3.2;
    const t = canvasTex(128, 256, (c) => { c.fillStyle = '#d6edf9'; c.fillRect(0, 0, 128, 256); for (let r = 0; r < 4; r++) for (let k = 0; k < 5; k++) { c.fillStyle = hexs(PRODUCT_COLS[(r * 3 + k * 2 + i) % 12]); rr(c, 6 + k * 24, 16 + r * 58, 18, 46, 4); c.fill(); } c.strokeStyle = '#8aa0b0'; c.lineWidth = 6; c.strokeRect(3, 3, 122, 250); });
    box(3.1, 8.4, 0.9, 0x9fb2c0, x, 4.2, -9.3, g); texPlane(t, 2.9, 8, g, x, 4.3, -8.82, 0, false); }
  box(30, 2, 0.3, glow(0x16a34a, 0.8), 0, 10.6, -9.7, g, false);
  const band = canvasTex(1024, 128, (c) => { c.fillStyle = '#16a34a'; c.fillRect(0, 0, 1024, 128); c.fillStyle = '#fff'; c.font = `bold 84px ${JP}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('コンビニ ・ 24時間営業', 512, 68); });
  texPlane(band, 14, 1.75, g, 0, 10.6, -9.5, 0, false);
  const gond = (x, z0, z1) => { const L = z1 - z0, zc = (z0 + z1) / 2; box(2.6, 6.4, L, 0xd9dde4, x, 3.2, zc, g); box(2.8, 0.3, L + 0.2, 0x9aa3ad, x, 6.5, zc, g, false);
    for (let lv = 0; lv < 4; lv++) for (let s = 0; s < Math.floor(L / 0.75); s++) for (const side of [-1, 1]) { const col = PRODUCT_COLS[(lv * 5 + s * 3 + (side > 0 ? 4 : 0)) % 12]; box(0.4, 0.9 + ((s + lv) % 3) * 0.2, 0.5, col, x + side * 1.5, 1.2 + lv * 1.35, z0 + 0.5 + s * 0.75, g, false); }
    return L; };
  gond(-9, -7, 5); gond(3, -7, 1);
  box(2.6, 3.4, 8, 0xf5f5f5, 9.5, 1.7, 9, g); box(2.9, 0.3, 8.4, 0x3a3f4b, 9.5, 3.55, 9, g);
  box(1.4, 0.9, 1.2, 0x222222, 9.5, 4.2, 6.8, g); box(1.0, 0.6, 0.05, glow(0x7dd3fc, 0.9), 9.1, 4.35, 6.8, g, false);
  cyl(1.0, 0.9, 0.9, 0xc0c8d0, 9.5, 4.2, 11, g, 16); cyl(0.95, 0.95, 0.05, 0xd9a05b, 9.5, 4.67, 11, g, 16, false);
  for (let k = 0; k < 5; k++) box(0.9, 0.5, 0.9, 0xffffff, 9.5, 4.1, 8.2 + k * 0.5 - 0.6, g, false);
  box(0.6, 5.5, 8, 0x55606e, 13.6, 6, 9, g, false);
  const poster = (txt, bg, fg) => canvasTex(256, 360, (c) => { c.fillStyle = bg; c.fillRect(0, 0, 256, 360); c.fillStyle = fg; c.font = `bold 70px ${JP}`; c.textAlign = 'center'; c.textBaseline = 'middle'; [...txt].forEach((ch, i) => c.fillText(ch, 128, 60 + i * 80)); });
  texPlane(poster('新発売', '#ffe066', '#c2185b'), 3.6, 5, g, -13.7, 7.4, -3, Math.PI / 2, false); texPlane(poster('おにぎり', '#fff', '#1e3a8a'), 3.6, 5, g, -13.7, 7.4, 3, Math.PI / 2, false);
  texPlane(poster('弁当', '#ff6b6b', '#fff'), 3.6, 5, g, -13.7, 7.4, 9, Math.PI / 2, false);
  // support à housses de parapluie (scènes "kasa": true)
  const KS = new THREE.Group(); KS.visible = false; g.add(KS);
  box(2.4, 0.4, 2.0, 0x9aa3ad, -6, 0.2, 9, KS); box(0.3, 4.2, 0.3, 0x55606e, -6, 2.3, 9, KS); box(2.6, 1.6, 1.6, 0xd9dde4, -6, 4.6, 9, KS);
  cyl(0.55, 0.55, 1.4, new THREE.MeshLambertMaterial({ color: 0xffffff, transparent: true, opacity: 0.6 }), -6, 3.4, 9.9, KS, 12);
  { const t = canvasTex(256, 96, (c) => { c.fillStyle = '#1e3a8a'; c.fillRect(0, 0, 256, 96); c.fillStyle = '#fff'; c.font = `bold 64px ${JP}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('傘袋 ☂', 128, 52); });
    texPlane(t, 2.5, 0.95, KS, -6, 4.7, 9.82, 0, false); }
  g.userData.toggles = (sc) => { KS.visible = !!sc.kasa; };
  const mats = []; const steam = [[9.5, 4.9, 11]];
  return (t) => { steam.forEach((p, i) => risers(softTex, p, t + i, 5, 0.5, 3, 1.4, 0.8, 0.4)); };
}, { wide: { from: [0, 9, 16], to: [0, 8, 12], look: [0, 4.5, -4], look2: [0, 4.5, -4] } });

// --- TRAIN ---
const TRAIN = { tex: [] };
defineSet('train', 'shop', (g) => {
  const flo = canvasTex(256, 256, (c) => { c.fillStyle = '#8a93a3'; c.fillRect(0, 0, 256, 256); c.strokeStyle = '#6b7384'; c.lineWidth = 6; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(0, i * 64); c.lineTo(256, i * 64); c.stroke(); } });
  flo.wrapS = flo.wrapT = THREE.RepeatWrapping; flo.repeat.set(3, 10);
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(12, 46), new THREE.MeshLambertMaterial({ map: flo })); fl.rotation.x = -Math.PI / 2; fl.position.z = 0; fl.receiveShadow = true; g.add(fl);
  box(12.4, 0.4, 46, 0xf5f6f8, 0, 9.2, 0, g, false); box(12, 9.4, 0.5, 0xdfe3ea, 0, 4.7, -23, g); box(12, 9.4, 0.5, 0xdfe3ea, 0, 4.7, 23, g);
  for (const x of [-3, 3]) for (let z = -20; z <= 20; z += 5) box(0.9, 0.12, 3.4, glow(0xffffff, 1.5), x, 9.0, z, g, false);
  // ville défilante derrière les vitres
  const city = canvasTex(1024, 256, (c) => { const gr = c.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#0b1230'); gr.addColorStop(1, '#3a2b66'); c.fillStyle = gr; c.fillRect(0, 0, 1024, 256);
    let x = 0, k = 0; while (x < 1024) { const w = 40 + (k * 53) % 70, h = 60 + (k * 97) % 150; c.fillStyle = '#12182e'; c.fillRect(x, 256 - h, w, h); for (let wy = 256 - h + 8; wy < 248; wy += 14) for (let wx = x + 5; wx < x + w - 8; wx += 12) if (((wx * 7 + wy * 13 + k) % 5) < 3) { c.fillStyle = ((wx + wy) % 3) ? '#ffe9a8' : '#9fd8ff'; c.fillRect(wx, wy, 6, 8); } x += w + 4; k++; }
    for (let i = 0; i < 60; i++) { c.fillStyle = ['#ff5a5a', '#ffd166', '#7dd3fc'][i % 3]; c.fillRect((i * 97) % 1024, 40 + (i * 31) % 100, 3, 3); } });
  city.wrapS = THREE.RepeatWrapping; city.repeat.set(4, 1); TRAIN.tex.push(city);
  for (const side of [-1, 1]) { const x = side * 6;
    box(0.5, 3.6, 46, 0xcfd5de, x, 1.8, 0, g); box(0.5, 2.0, 46, 0xdfe3ea, x, 8.2, 0, g);
    const p = new THREE.Mesh(new THREE.PlaneGeometry(46, 4), new THREE.MeshBasicMaterial({ map: city })); p.position.set(side * 6.4, 5.6, 0); p.rotation.y = -side * Math.PI / 2; g.add(p);
    for (let z = -22.5; z <= 22.5; z += 3.2) box(0.55, 4.2, 0.35, 0xdfe3ea, x, 5.7, z, g, false);
    for (const [z0, z1] of [[-21, -9], [-3.5, 3.5], [9, 21]]) box(1.7, 0.7, z1 - z0, 0x2aa27a, side * 5.0, 1.6, (z0 + z1) / 2, g); 
    for (const [z0, z1] of [[-21, -9], [-3.5, 3.5], [9, 21]]) box(0.5, 1.8, z1 - z0, 0x23896a, side * 5.75, 2.5, (z0 + z1) / 2, g, false);
    for (const z of [-6.3, 6.3]) box(0.6, 7.5, 3, 0xaeb7c4, x, 3.9, z, g); 
    const ad = (s, bg) => canvasTex(256, 96, (c) => { c.fillStyle = bg; c.fillRect(0, 0, 256, 96); c.fillStyle = '#fff'; c.font = `bold 46px ${JP}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, 128, 50); });
    ['セール', '次は渋谷', '禁煙', '春の旅行'].forEach((s, i) => texPlane(ad(s, ['#e11d48', '#2563eb', '#16a34a', '#f59e0b'][i]), 3, 1.1, g, side * 5.72, 8.7, -15 + i * 10, -side * Math.PI / 2, false)); }
  // poignées et barres
  for (const x of [-1.8, 1.8]) box(0.14, 0.14, 40, 0xdfe3ea, x, 8.0, 0, g, false);
  for (const x of [-1.8, 1.8]) for (let z = -19; z <= 19; z += 2.2) { box(0.06, 0.8, 0.06, 0x888888, x, 7.5, z, g, false); const r = box(0.5, 0.6, 0.1, 0xffffff, x, 6.8, z, g, false); r.material = mat(0xf0f0f0); }
  for (const z of [-6, 6]) for (const x of [-4.3, 4.3, 0]) cyl(0.12, 0.12, 9, 0xd0d4da, x, 4.5, z, g, 8, false);
  return (t) => { city.offset.x = (t * 0.25) % 1; g.rotation.z = Math.sin(t * 1.8) * 0.003; };
}, { wide: { from: [0, 6.5, 21], to: [0, 6.0, 15], look: [0, 4.5, -12], look2: [0, 4.5, -12] } });

// --- ONSEN ---
const ONSEN = { water: null };
defineSet('onsen', 'night', (g) => {
  groundTiles(g, 60, 60, '#8b6a43', '#6e4f2d', [12, 12], 0);
  const snowP = new THREE.Mesh(new THREE.PlaneGeometry(220, 160), new THREE.MeshLambertMaterial({ color: 0xe9f0fa })); snowP.rotation.x = -Math.PI / 2; snowP.position.set(0, -0.05, -70); g.add(snowP);
  // bassin en pierre
  const stone = [0x6f7782, 0x7e8691, 0x5f6670];
  [[0, 2.6, -0.9, 21, 1.5], [0, 2.6, -13.4, 21, 1.5]].forEach(([x, h, z, w, d], i) => box(w, h, d, stone[i % 3], x, h / 2, z, g));
  [[-10.2, -7.2], [10.2, -7.2]].forEach(([x, z], i) => box(1.5, 2.6, 13.2, stone[(i + 1) % 3], x, 1.3, z, g));
  for (let k = 0; k < 22; k++) box(1.0 + (k % 3) * 0.5, 0.5, 0.9, stone[k % 3], -10 + k * 0.95, 2.75, -0.9, g, false);
  const wmat = new THREE.MeshLambertMaterial({ color: 0x7fd6e8, emissive: 0x2a8fb0, emissiveIntensity: 0.55, transparent: true, opacity: 0.82 });
  const water = new THREE.Mesh(new THREE.PlaneGeometry(19, 11.6), wmat); water.rotation.x = -Math.PI / 2; water.position.set(0, 2.5, -7.2); g.add(water); ONSEN.water = water;
  box(19, 0.3, 11.6, 0x2a8fb0, 0, 0.1, -7.2, g, false);
  // clôture en bambou
  for (let x = -26; x <= 26; x += 1.3) box(0.7, 10 + ((x * 3) % 2), 0.7, 0xc9b26b, x, 5, -16.5, g);
  box(56, 0.5, 0.6, 0x8a6a2a, 0, 7.5, -16.1, g, false); box(56, 0.5, 0.6, 0x8a6a2a, 0, 3, -16.1, g, false);
  for (let x = -26; x <= 26; x += 1.3) box(0.8, 0.35, 0.8, 0xf4f8ff, x, 10.2 + ((x * 3) % 2), -16.5, g, false);
  // lanternes en pierre
  const lamps = [];
  [[-12.5, 0], [12.5, 0], [-12.5, -14], [12.5, -14]].forEach(([x, z]) => { box(1.2, 1.5, 1.2, 0x7e8691, x, 0.75, z, g); box(0.6, 2.2, 0.6, 0x7e8691, x, 2.6, z, g); const gl = glow(0xffc46b, 1.3); box(1.1, 1.0, 1.1, gl, x, 4.2, z, g, false); lamps.push(gl); box(1.8, 0.4, 1.8, 0x59616b, x, 5.0, z, g); box(1.0, 0.4, 1.0, 0x59616b, x, 5.4, z, g); snowCap(g, x, 5.7, z, 1.8, 1.8); });
  // entrée avec noren 湯
  { box(0.6, 8, 0.6, 0x5a3a1e, -17, 4, 6, g); box(0.6, 8, 0.6, 0x5a3a1e, -9.5, 4, 6, g); box(8.2, 0.7, 0.8, 0x5a3a1e, -13.2, 8, 6, g); snowCap(g, -13.2, 8.5, 6, 8.6, 1.2);
    const nr = canvasTex(128, 192, (c) => { c.fillStyle = '#1d3a8a'; c.fillRect(0, 0, 128, 192); c.fillStyle = '#fff'; c.font = `bold 100px ${JP}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('湯', 64, 90); });
    [-15.6, -13.2, -10.9].forEach(x => texPlane(nr, 2.1, 3.2, g, x, 6.1, 6.1, 0, false)); }
  // seau, serviettes, tabouret
  [[-5, 8], [5, 9]].forEach(([x, z]) => { cyl(0.8, 0.65, 0.9, 0xc99a5b, x, 0.45, z, g, 12); box(1.2, 0.2, 1.4, 0xffffff, x + 1.6, 0.1, z, g, false); });
  // montagnes + lune
  [[-60, 24], [-20, 30], [30, 22], [70, 28]].forEach(([x, h], i) => { box(46, h, 30, 0x2a3350, x, h / 2 - 1, -95 - i * 4, g, false); box(30, h * 0.35, 22, 0xe9f0fa, x, h * 0.85, -95 - i * 4 + 4, g, false); });
  { const moon = new THREE.Mesh(new THREE.SphereGeometry(7, 20, 16), new THREE.MeshBasicMaterial({ color: 0xfff6d2, fog: false })); moon.position.set(40, 70, -150); g.add(moon); }
  // pins enneigés
  [[-24, -10], [25, -8], [-30, 8], [30, 10], [-22, -26], [22, -28]].forEach(([x, z]) => { box(1, 3, 1, 0x5a3a1e, x, 1.5, z, g); [[7, 3, 1.6], [5.4, 5.2, 1.8], [3.6, 7.2, 1.6]].forEach(([w, y, h]) => box(w, h, w, 0x1f6b3d, x, y, z, g)); [[7.2, 4.0], [5.6, 6.2], [3.8, 8.1]].forEach(([w, y]) => box(w, 0.35, w, 0xf4f8ff, x, y, z, g, false)); });
  const steamPts = [[-5, 2.8, -7], [0, 2.8, -4], [5, 2.8, -9], [-7, 2.8, -11], [7, 2.8, -4], [0, 2.8, -10.5]];
  return (t) => { water.position.y = 2.5 + Math.sin(t * 1.6) * 0.03; steamPts.forEach((p, i) => risers(softTex, p, t + i * 0.7, 4, 1.8, 6, 2.6, 0.5, 0.14)); lamps.forEach((m, i) => { m.emissiveIntensity = m.userData.base * curPreset.glow / 0.6 * (0.9 + 0.1 * Math.sin(t * 7 + i)); }); };
}, { wide: { from: [0, 9.5, 21], to: [0, 8.5, 15], look: [0, 3.5, -8], look2: [0, 3.5, -8] } });

// --- MAISON JAPONAISE (genkan, couloir, tatami, toilettes) ---
// genkan (sol pierre y=0) z 6..15 ; plancher surélevé y=0.9 pour z<6 (marche/kamachi en z=6) ;
// couloir bois x -14..1 ; tatami x 1..14 z -12..4 (y=1.05) ; toilettes x -13..-7 z -12..-6 (ouvertes vers +z) ;
// getabako x=-12.5 z 7..13 ; chabudai (7.5,-4) ; toggles : sc.shoesOff (baskets au genkan), sc.slippersOff (chaussons devant le tatami), sc.tslip (chaussons WC présents, défaut true)
function slipperPair(g, x, y, z, col, ry = 0, band = 0xffffff) {
  const p = new THREE.Group(); p.position.set(x, y, z); p.rotation.y = ry; g.add(p);
  for (const dx of [-0.38, 0.38]) { box(0.6, 0.16, 1.3, col, dx, 0.08, 0, p); box(0.64, 0.3, 0.55, band, dx, 0.25, 0.3, p, false); }
  return p;
}
function shoePair(g, x, y, z, col, ry = 0, sole = 0xffffff) {
  const p = new THREE.Group(); p.position.set(x, y, z); p.rotation.y = ry; g.add(p);
  for (const dx of [-0.4, 0.4]) { box(0.62, 0.18, 1.3, sole, dx, 0.09, 0, p); box(0.6, 0.42, 1.2, col, dx, 0.38, -0.05, p); }
  return p;
}
defineSet('house', 'indoor', (g) => {
  const stone = canvasTex(256, 256, (c) => { c.fillStyle = '#9a968e'; c.fillRect(0, 0, 256, 256); c.strokeStyle = '#7d7a73'; c.lineWidth = 5; for (let i = 0; i <= 2; i++) { c.beginPath(); c.moveTo(0, i * 128); c.lineTo(256, i * 128); c.stroke(); c.beginPath(); c.moveTo(i * 128, 0); c.lineTo(i * 128, 256); c.stroke(); } });
  stone.wrapS = stone.wrapT = THREE.RepeatWrapping; stone.repeat.set(7, 3);
  const gk = new THREE.Mesh(new THREE.PlaneGeometry(28, 12), new THREE.MeshLambertMaterial({ map: stone })); gk.rotation.x = -Math.PI / 2; gk.position.set(0, 0, 12); gk.receiveShadow = true; g.add(gk);
  const wood = canvasTex(256, 256, (c) => { c.fillStyle = '#c8975c'; c.fillRect(0, 0, 256, 256); c.strokeStyle = '#a87a45'; c.lineWidth = 3; for (let i = 0; i < 8; i++) { c.beginPath(); c.moveTo(i * 32, 0); c.lineTo(i * 32, 256); c.stroke(); } });
  wood.wrapS = wood.wrapT = THREE.RepeatWrapping; wood.repeat.set(4, 4);
  const woodM = new THREE.MeshLambertMaterial({ map: wood });
  const fl = new THREE.Mesh(BOXG, [mat(0x8a5a2b), mat(0x8a5a2b), woodM, mat(0x8a5a2b), mat(0x6e4420), mat(0x8a5a2b)]); fl.scale.set(28, 0.9, 18); fl.position.set(0, 0.45, -3); fl.receiveShadow = true; g.add(fl);
  box(28, 0.25, 0.5, 0x5a3418, 0, 0.8, 5.8, g, false); // kamachi
  const tat = canvasTex(256, 256, (c) => { c.fillStyle = '#cfc98e'; c.fillRect(0, 0, 256, 256); c.fillStyle = '#2d3a2a'; c.fillRect(0, 0, 256, 10); c.fillRect(0, 0, 10, 256); c.fillRect(0, 128, 256, 6); c.strokeStyle = 'rgba(0,0,0,0.08)'; for (let i = 0; i < 256; i += 6) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i, 256); c.stroke(); } });
  tat.wrapS = tat.wrapT = THREE.RepeatWrapping; tat.repeat.set(3, 4);
  const tm = new THREE.Mesh(new THREE.PlaneGeometry(13, 16), new THREE.MeshLambertMaterial({ map: tat })); tm.rotation.x = -Math.PI / 2; tm.position.set(7.5, 1.06, -4); tm.receiveShadow = true; g.add(tm);
  box(0.4, 0.2, 16, 0x5a3418, 1.0, 1.0, -4, g, false); // seuil du tatami
  // murs
  box(28, 14, 0.5, 0xefe6d2, 0, 7, -12.2, g); for (const x of [-14.2, 14.2]) box(0.5, 14, 28, 0xe6dcc6, x, 7, 1, g);
  box(28, 0.4, 28, 0x5a3a22, 0, 13.6, 1, g, false); for (let x = -12; x <= 12; x += 4) box(0.5, 0.6, 28, 0x4a2f1b, x, 13.2, 1, g, false);
  // shoji au fond du tatami et à droite
  const sh = canvasTex(128, 256, (c) => { c.fillStyle = '#fff6df'; c.fillRect(0, 0, 128, 256); c.strokeStyle = '#5a3a22'; c.lineWidth = 6; c.strokeRect(0, 0, 128, 256); for (let k = 1; k < 4; k++) { c.beginPath(); c.moveTo(k * 32, 0); c.lineTo(k * 32, 256); c.stroke(); } for (let k = 1; k < 8; k++) { c.beginPath(); c.moveTo(0, k * 32); c.lineTo(128, k * 32); c.stroke(); } });
  for (const x of [3.5, 8.5]) texPlane(sh, 4.8, 9, g, x, 5.6, -11.9, 0, true);
  for (const z of [-9, -4, 1]) texPlane(sh, 4.8, 9, g, 13.9, 5.6, z, -Math.PI / 2, true);
  box(0.5, 13.5, 0.5, 0x4a2f1b, 1.0, 6.8, -11.8, g); box(0.5, 0.6, 16, 0x4a2f1b, 1.0, 11, -4, g, false);
  // tokonoma : rouleau
  { const sc = canvasTex(160, 400, (c) => { c.fillStyle = '#f3ead2'; c.fillRect(0, 0, 160, 400); c.fillStyle = '#2a4a6a'; c.fillRect(0, 0, 160, 30); c.fillRect(0, 370, 160, 30); c.fillStyle = '#111'; c.font = `bold 110px ${JP}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('和', 80, 200); }); texPlane(sc, 2.0, 5, g, 11.8, 7.2, -11.85, 0, true); }
  // chabudai + coussins
  cyl(2.4, 2.4, 0.3, 0x7a4a24, 7.5, 2.4, -4, g, 20); for (const [dx, dz] of [[-1.5, -1.5], [1.5, -1.5], [-1.5, 1.5], [1.5, 1.5]]) box(0.3, 1.2, 0.3, 0x5a3418, 7.5 + dx, 1.65, -4 + dz, g);
  cyl(0.35, 0.28, 0.4, 0xffffff, 6.8, 2.75, -4.3, g, 10); cyl(0.35, 0.28, 0.4, 0x5aa36a, 8.2, 2.75, -3.6, g, 10); cyl(0.5, 0.5, 0.15, 0xe9c46a, 7.5, 2.62, -4.6, g, 14);
  for (const [x, z] of [[7.5, -7.4], [4.2, -4], [10.8, -4], [7.5, -0.6]]) box(2.2, 0.35, 2.2, 0xa83246, x, 1.24, z, g);
  // getabako (meuble à chaussures) + plante
  box(2.2, 3.6, 6, 0x8a5a2b, -12.6, 1.8, 10, g); box(2.25, 0.08, 6, 0x5a3418, -12.6, 1.2, 10, g, false); box(2.25, 0.08, 6, 0x5a3418, -12.6, 2.4, 10, g, false);
  box(0.9, 0.9, 0.9, 0xb5651d, -12.6, 4.05, 8.5, g); box(1.4, 1.6, 1.4, 0x2e7d32, -12.6, 5.2, 8.5, g);
  // porte d'entrée (cadre) au premier plan
  for (const x of [-9, 9]) box(0.6, 12, 0.6, 0x4a2f1b, x, 6, 15, g); box(18.6, 0.8, 0.6, 0x4a2f1b, 0, 11.6, 15, g, false);
  // chaussures de la famille, bien rangées pointes vers la porte
  [[-9.5, 0x1f2a44], [-7.6, 0x6b4423], [7.2, 0xc81e3a], [9.1, 0x333333]].forEach(([x, c]) => shoePair(g, x, 0, 8.0, c, 0, 0xeeeeee));
  // chaussons d'invités alignés sur le plancher
  [-5.5, -3.6].forEach(x => slipperPair(g, x, 0.9, 4.4, 0x5b8def, Math.PI));
  // toilettes
  box(0.3, 9, 6, 0xf4f4f4, -7, 4.5, -9, g); box(6.2, 9, 0.3, 0xf4f4f4, -10, 4.5, -11.9, g); box(6.3, 0.6, 6, 0x4a2f1b, -10, 9.2, -9, g, false);
  const wc = canvasTex(256, 256, (c) => { c.fillStyle = '#e8eef2'; c.fillRect(0, 0, 256, 256); c.strokeStyle = '#c4ccd2'; c.lineWidth = 4; for (let i = 0; i <= 4; i++) { c.beginPath(); c.moveTo(0, i * 64); c.lineTo(256, i * 64); c.stroke(); c.beginPath(); c.moveTo(i * 64, 0); c.lineTo(i * 64, 256); c.stroke(); } });
  const wf = new THREE.Mesh(new THREE.PlaneGeometry(6, 6), new THREE.MeshLambertMaterial({ map: wc })); wf.rotation.x = -Math.PI / 2; wf.position.set(-10, 0.93, -9); g.add(wf);
  box(1.6, 1.6, 2.0, 0xffffff, -10, 1.7, -10.4, g); box(1.8, 0.2, 2.2, 0xf0f0f0, -10, 2.6, -10.2, g); box(1.6, 2.2, 0.8, 0xffffff, -10, 3.1, -11.4, g);
  { const s = canvasTex(256, 96, (c) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, 256, 96); c.fillStyle = '#e11d48'; c.font = `bold 60px ${JP}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('トイレ', 128, 50); }); texPlane(s, 3.2, 1.2, g, -10, 10.4, -5.95, 0, true); }
  const tslip = slipperPair(g, -10, 0.95, -7.6, 0xff7ab8, Math.PI, 0xffd6ea);
  { const s = canvasTex(128, 48, (c) => { c.fillStyle = '#ffd6ea'; c.fillRect(0, 0, 128, 48); c.fillStyle = '#c2185b'; c.font = 'bold 30px "DejaVu Sans"'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('WC', 64, 26); }); const m = texPlane(s, 1.2, 0.45, tslip, 0, 0.42, -0.3, Math.PI, true); m.rotation.x = -0.6; }
  // éléments à afficher selon la scène
  const sneakers = shoePair(g, -3.5, 0, 8.6, 0xff3b30, 0, 0xffffff);
  const slipOff = slipperPair(g, 0.0, 0.9, -1.2, 0x5b8def, -Math.PI / 2);
  for (const x of [-8, 0, 8]) lantern(g, x, 11.8, -2, 0xfff1d0, 1.0);
  // washlet (scènes "washlet": true) : panneau de boutons + boîtier Otohime
  const WL = new THREE.Group(); WL.visible = false; g.add(WL);
  box(0.5, 0.5, 1.6, 0xe5e7eb, -8.75, 2.75, -10.3, WL); [[0x3b82f6, -10.8], [0xec4899, -10.45], [0x22c55e, -10.1], [0xf59e0b, -9.75]].forEach(([c, z]) => box(0.3, 0.12, 0.25, glow(c, 0.5), -8.75, 3.06, z, WL, false));
  { const t = canvasTex(160, 200, (c) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, 160, 200); c.fillStyle = '#c2185b'; c.font = `bold 52px ${JP}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('音姫', 80, 60); c.font = 'bold 80px "DejaVu Sans"'; c.fillText('♪', 80, 140); });
    box(1.3, 1.6, 0.25, 0xffffff, -8.2, 5.0, -11.6, WL); texPlane(t, 1.2, 1.5, WL, -8.2, 5.0, -11.46, 0, false); }
  g.userData.toggles = (sc) => { sneakers.visible = !!sc.shoesOff; slipOff.visible = !!sc.slippersOff; tslip.visible = sc.tslip !== false; WL.visible = !!sc.washlet; };
}, { wide: { from: [0, 9, 24], to: [0, 8.5, 20], look: [0, 3.5, -2], look2: [0, 3.5, -3] } });
Object.assign(STYLES, {
  yuki_out: { ...STYLES.yuki, shoes: 0xff3b30 }, yuki_socks: { ...STYLES.yuki, shoes: 0xffffff }, yuki_slip: { ...STYLES.yuki, shoes: 0x5b8def }, yuki_tslip: { ...STYLES.yuki, shoes: 0xff7ab8 },
  hana_h: { ...STYLES.friend_b, shoes: 0x5b8def }, mama_h: { shirt: 0x7fb069, pants: 0x4a4a4a, hair: 0x2a1a14, long: true, apron: 0xf3e3c3, shoes: 0x5b8def },
  papa_h: { shirt: 0x5b7db1, pants: 0x3a3a3a, hair: 0x111111, shoes: 0x5b8def }, grandma_h: { ...STYLES.grandma, shoes: 0xffffff },
});

// ---------------- story runtime ----------------
let STORY = null;
window.setStory = (s) => { STORY = s; return true; };
function resolveTarget(spec, cache) { if (Array.isArray(spec)) return { x: spec[0], y: 0, z: spec[1] }; const a = cache[spec]; return a ? { x: a.root.position.x, y: a.root.position.y, z: a.root.position.z } : { x: 0, y: 0, z: 0 }; }
function V3(a) { return new THREE.Vector3(a[0], a[1], a[2]); }
function placeActors(sc, t, D) {
  const x = t / D; const used = {};
  const list = [];
  (sc.actors || []).forEach(a => {
    if (a.crowd) { const n = a.crowd, [x1, z1, x2, z2] = a.area; const styles = a.styles || CROWD.map((_, i) => 'crowd' + i);
      for (let k = 0; k < n; k++) { const sd = (a.seed || 1) * 31 + k; const st = styles[k % styles.length]; const cols = Math.ceil(Math.sqrt(n * Math.abs((x2 - x1) / (z2 - z1 || 1))));
        const cx = k % cols, cz = Math.floor(k / cols), rows = Math.ceil(n / cols);
        const px = x1 + (cx + 0.5 + (rnd(sd) - 0.5) * 0.6) * (x2 - x1) / cols, pz = z1 + (cz + 0.5 + (rnd(sd + 1) - 0.5) * 0.6) * (z2 - z1) / rows;
        list.push({ ...a, crowd: undefined, id: `${st}#c${k}`, style: st, pos: [px, pz], to: a.to ? [px + a.to[0], pz + a.to[1]] : undefined, ry: (a.ry ?? 0) + (rnd(sd + 2) - 0.5) * (a.jitterRy ?? 30), phase: rnd(sd) * 6 }); } }
    else list.push(a);
  });
  list.forEach(a => {
    const ch = getActor(a.id, a.style); used[a.id] = ch;
    if (a.showFrom !== undefined && x < a.showFrom) return; if (a.hideAt !== undefined && x >= a.hideAt) return;
    ch.root.visible = true;
    let px = a.pos[0], pz = a.pos[1];
    if (a.to) { const [m0, m1] = a.move || [0, 1]; const k = (a.linear ? clamp : ease)((x - m0) / (m1 - m0)); px = lerp(a.pos[0], a.to[0], k); pz = lerp(a.pos[1], a.to[1], k); }
    ch.root.position.set(px, (a.y || 0) + (a.yTo !== undefined ? (a.yTo - (a.y || 0)) * ease((x - (a.yMove || [0, 1])[0]) / ((a.yMove || [0, 1])[1] - (a.yMove || [0, 1])[0])) : 0), pz);
    ch.root.rotation.y = deg(a.ry || 0);
    if (a.ry2 !== undefined) ch.root.rotation.y = deg(lerp(a.ry, a.ry2, ease((x - (a.ryAt || 0.5)) / 0.15)));
    if (a.scale) ch.root.scale.setScalar(a.scale * ch.baseScale);
    const face = (a.face2 && x >= (a.faceAt ?? 0.6)) ? a.face2 : (a.face || 'neutral'); ch.setFace(face);
    const actName = (a.act2 && x >= (a.act2At ?? 0.6)) ? a.act2 : (a.act || 'idle');
    const actT = (a.act2 && x >= (a.act2At ?? 0.6)) ? t - (a.act2At ?? 0.6) * D : t;
    act(ch, actName, actT + (a.phase || 0), a.speed || 1);
    const prop = a.prop; if (prop && ch.props[prop]) ch.props[prop].visible = true; if (a.propL && ch.propsL[a.propL]) ch.propsL[a.propL].visible = true; if (a.hat && ch.hats && ch.hats[a.hat]) ch.hats[a.hat].visible = true;
    const bt = (a.badge2 && x >= (a.badgeAt ?? 0.6)) ? a.badge2 : a.badge; const bc = (a.badge2 && x >= (a.badgeAt ?? 0.6)) ? (a.badgeColor2 || '#22c55e') : (a.badgeColor || '#22c55e');
    if (bt) { ch.badge.visible = true; ch.badge.material.map = badgeTex(bt, bc); ch.badge.material.needsUpdate = true; if (ch.kind === 'human') ch.badge.position.y = 7.5 + Math.sin(t * 3 + (a.phase || 0)) * 0.12; }
    ch._def = a;
  });
  return used;
}
function setCamera(sc, t, D, used, idx) {
  const c = sc.cam || { type: 'shot', name: 'wide' }; const x = ease(t / D);
  const set = SETS[sc.set];
  if (c.type === 'shot') { const s = set.shots[c.name || 'wide']; camera.position.lerpVectors(V3(s.from), V3(s.to), x); camera.lookAt(new THREE.Vector3().lerpVectors(V3(s.look), V3(s.look2 || s.look), x)); }
  else if (c.type === 'free') { camera.position.lerpVectors(V3(c.from), V3(c.to || c.from), x); camera.lookAt(new THREE.Vector3().lerpVectors(V3(c.look), V3(c.look2 || c.look), x)); }
  else { // orbit around target
    const tg = resolveTarget(c.target || 'yuki', used);
    const a = deg(lerp(c.angle?.[0] ?? 20, c.angle?.[1] ?? c.angle?.[0] ?? 20, x)), d = lerp(c.dist?.[0] ?? 11, c.dist?.[1] ?? c.dist?.[0] ?? 11, x), h = lerp(c.height?.[0] ?? 5, c.height?.[1] ?? c.height?.[0] ?? 5, x);
    const ly = c.lookY ?? 4.6;
    camera.position.set(tg.x + Math.sin(a) * d, tg.y + h, tg.z + Math.cos(a) * d);
    camera.lookAt(tg.x + (c.lookX || 0), tg.y + ly, tg.z);
  }
  // punch zoom & shake
  camera.fov = (sc.fov || 50) + (idx > 0 ? 9 * (1 - ease(t / 0.32)) : 0); camera.updateProjectionMatrix();
  const fx = sc.fx || [];
  if (fx.includes('shake')) { const k = 0.18 * Math.max(0.25, 1 - t / D); camera.position.x += Math.sin(t * 47) * k; camera.position.y += Math.cos(t * 39) * k; }
}
function doFx(sc, t, D, used) {
  const fx = sc.fx || []; const fwd = new THREE.Vector3(); camera.getWorldDirection(fwd); const center = camera.position.clone().addScaledVector(fwd, 12);
  PET.visible = CONF.visible = SNOW.visible = RAIN.visible = false;
  for (const f of fx) {
    const ty = typeof f === 'string' ? f : f.type;
    if (ty === 'petals') fieldParticles(PET, t, center, 160, { fall: 1.3, vx: 0.8, sy: 18 });
    else if (ty === 'confetti') { const k = typeof f === 'object' && f.at !== undefined ? f.at : 0; if (t / D >= k) fieldParticles(CONF, t - k * D + 3, center, 240, { fall: 4.5, vx: 0.4, sy: 20, sx: 22, sz: 22 }); }
    else if (ty === 'snow') fieldParticles(SNOW, t, center, 200, { fall: 1.2, vx: 0.3 });
    else if (ty === 'rain') fieldParticles(RAIN, t, center, 400, { fall: 22, vx: 0.05, sy: 20, norot: true });
    else if (ty === 'notes') { const tg = resolveTarget(f.target || 'yuki', used); risers(NOTE_T, [tg.x, tg.y + 5, tg.z], t, 5, 2.5, 6, 1.3); risers(NOTE2_T, [tg.x, tg.y + 5, tg.z], t + 1.3, 4, 3, 6, 1.1); }
    else if (ty === 'hearts') { const tg = resolveTarget(f.target || 'yuki', used); if (t / D >= (f.at || 0)) risers(HEART_T, [tg.x, tg.y + 4.5, tg.z], t, f.n || 6, 2, 5, 1.0); }
    else if (ty === 'sparkle') { const tg = resolveTarget(f.target || 'yuki', used); if (t / D >= (f.at || 0)) for (let i = 0; i < 10; i++) { const ph = (t * 1.2 + rnd(i)) % 1; const s = sprite(SPARK_T, Math.sin(ph * Math.PI)); s.position.set(tg.x + (rnd(i + 1) - 0.5) * 6, tg.y + 1 + rnd(i + 2) * 7, tg.z + (rnd(i + 3) - 0.5) * 3); const sc2 = 0.6 + Math.sin(ph * Math.PI) * 0.9; s.scale.set(sc2, sc2, 1); } }
    else if (ty === 'steam') { const p = f.at; risers(softTex, p, t, f.n || 6, f.spread || 0.5, f.h || 3.2, (f.size || 1.0) * (1), 0.55, 0.32); }
    else if (ty === 'zzz') { const tg = resolveTarget(f.target || 'yuki', used); risers(Z_T, [tg.x + 1, tg.y + 6.5, tg.z], t, 3, 0.6, 3, 0.9, 0.7); }
    else if (ty === 'smoke') { const at = f.at || [0, 0, 0]; const tg = f.target ? resolveTarget(f.target, used) : null; const p = tg ? [tg.x, tg.y, tg.z] : at; puff(p, t - (f.time || 0) * D, f.dur || 1.6, f.color || 0xd8dce2, f.n || 18, f.size || 3); }
  }
}
window.renderAt = (idx, t, D) => {
  spritePool.forEach(s => { s.userData.used = false; s.visible = false; });
  actors.forEach(a => a.reset());
  const sc = STORY.scenes[idx]; const set = SETS[sc.set];
  Object.values(SETS).forEach(s => s.group.visible = false); set.group.visible = true;
  applyPreset(sc.time || set.preset, set.sunPos);
  if (sc.set === 'karaoke_room') { kLyric.text = sc.lyric || '♪ ♪ ♪'; kLyric.p = clamp(t / D); }
  if (set.group.userData.boardK) { const k = sc.board === 'kyushoku'; set.group.userData.boardK.visible = k; set.group.userData.serveTable.visible = k; set.group.userData.trays.visible = !!sc.trays; }
  if (set.group.userData.toggles) set.group.userData.toggles(sc, t / D);
  if (set.group.userData.beams) set.group.userData.beams.forEach(b => b.visible = !sc.nobeams);
  const used = placeActors(sc, t, D);
  setCamera(sc, t, D, used, idx);
  (sc.actors || []).forEach(a => { if (a.lookAtCam && used[a.id]) { const r = used[a.id].root; r.rotation.y = Math.atan2(camera.position.x - r.position.x, camera.position.z - r.position.z) + deg(a.ry || 0); } });
  stars.position.copy(camera.position);
  set.anim(t + idx * 3.1);
  doFx(sc, t, D, used);
  // shadow follows camera target area
  const fwd = new THREE.Vector3(); camera.getWorldDirection(fwd); const c = camera.position.clone().addScaledVector(fwd, 14);
  const sp = set.sunPos || curPreset.sunPos; const L = new THREE.Vector3(sp[0], sp[1], sp[2]).normalize().multiplyScalar(80);
  sun.position.copy(c).add(L); sun.target.position.copy(c);
  if (bloom.strength > 0) composer.render(); else renderer.render(scene, camera);
  return renderer.domElement.toDataURL('image/jpeg', 0.9);
};
window.ready = true;
