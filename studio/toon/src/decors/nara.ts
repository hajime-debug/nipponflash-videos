// Décors de Nara réutilisables (moteur toon). Chaque fonction construit un groupe centré sur x = 0 ; le placer avec group.position.x, le cacher hors plan (visible).
// parc (allée, pagode, torii, stand de biscuits à x = 9, salon de thé en plein air à x = -10), legende, gare, cabinet (avocat), nuit (prairie), trone (grande porte), etang (soir).
import * as THREE from "three";
import { Batch, box, cyl, rod, ctex, mat, glow, instances, M4, rng } from "../moteur/geo";
import { INK, mix, shade } from "../moteur/toon";
type G2 = CanvasRenderingContext2D;
const JP = '"Noto Sans CJK JP","Noto Sans CJK TC",sans-serif';
const m = (c: string) => mat("n" + c, { color: c });
/** image peinte posée debout (non éclairée) */
export const toile = (g: THREE.Object3D, key: string, w: number, h: number, draw: (g: G2, r: () => number) => void, x: number, y: number, z: number, W: number, H: number, o: { ry?: number; alpha?: boolean; k?: number } = {}) => {
  const t = ctex(key, w, h, draw), me = new THREE.Mesh(new THREE.PlaneGeometry(W, H), new THREE.MeshBasicMaterial({ map: t, fog: false, alphaTest: o.alpha ? 0.5 : 0, side: THREE.DoubleSide, color: new THREE.Color(1, 1, 1).multiplyScalar(o.k ?? 1) }));
  me.position.set(x, y, z); me.rotation.y = o.ry ?? 0; if (o.alpha) me.layers.set(3); g.add(me); return me;
};
/** panneau de texte (japonais possible) ; lignes [texte, taille, couleur] */
export const panneau = (g: THREE.Object3D, key: string, lignes: [string, number, string][], bg: string, x: number, y: number, z: number, W: number, H: number, o: { ry?: number; bord?: string; vertical?: boolean; dessin?: (g: G2, w: number, h: number) => void } = {}) => {
  const w = 512, h = Math.round((512 * H) / W); const b = new Batch(); b.add(box(0, -H / 2, 0, W + 0.06, H + 0.06, 0.07), m(o.bord ?? INK)); const gr = new THREE.Group(); b.build(gr);
  toile(gr, "pn" + key, w, h, (c) => { c.fillStyle = bg; c.fillRect(0, 0, w, h); o.dessin?.(c, w, h); c.textAlign = "center"; c.textBaseline = "middle";
    if (o.vertical) { const [t, s, col] = lignes[0], ch = [...t]; c.fillStyle = col; c.font = `900 ${s}px ${JP}`; ch.forEach((a, i) => c.fillText(a, w / 2, (h * (i + 0.5)) / ch.length + s * 0.04)); }
    else lignes.forEach(([t, s, col], i) => { const tot = lignes.reduce((q, l) => q + l[1], 0) * 1.12, y0 = (h - tot) / 2 + lignes.slice(0, i).reduce((q, l) => q + l[1], 0) * 1.12 + s * 0.58; c.fillStyle = col; c.font = `900 ${s}px ${JP}`; c.fillText(t, w / 2, y0, w * 0.94); }); }, 0, 0, 0.05, W, H);
  gr.position.set(x, y, z); gr.rotation.y = o.ry ?? 0; g.add(gr); return gr;
};
const boule = (x: number, y: number, z: number, r: number, sy = 0.85) => { const g = new THREE.IcosahedronGeometry(r, 2); g.scale(1, sy, 1); g.translate(x, y, z); return g; };
export const arbre = (b: Batch, x: number, z: number, s: number, col: string) => {
  b.add(cyl(x, 0, z, 0.2 * s, 2.3 * s, 9, 0.13 * s), m("#6b4530")); b.add(rod([x, 1.5 * s, z], [x + 0.7 * s, 2.5 * s, z + 0.1], 0.07 * s), m("#6b4530"));
  for (const [dx, dy, dz, r] of [[0, 3.2, 0, 1.15], [-0.85, 2.75, 0.2, 0.8], [0.9, 2.8, 0.1, 0.85], [0.2, 3.9, -0.2, 0.8]]) b.add(boule(x + dx * s, dy * s, z + dz * s, r * s), m(dx < 0 ? shade(col, 0.88) : col));
};
export const cedre = (b: Batch, x: number, z: number, s: number, col = "#3f7a4c") => { b.add(cyl(x, 0, z, 0.16 * s, 1.2 * s, 8), m("#5f3d2a")); for (let i = 0; i < 4; i++) b.add(cyl(x, (0.9 + i * 0.95) * s, z, (1.15 - i * 0.22) * s, 1.5 * s, 9, 0.05), m(i % 2 ? shade(col, 0.9) : col)); };
export const lanternePierre = (b: Batch, nc: Batch, x: number, z: number, s = 1, allumee = false) => {
  const p = m("#a9a7a0"), q = m("#8f8e88"); b.add(box(x, 0, z, 0.62 * s, 0.16 * s, 0.62 * s), q); b.add(cyl(x, 0.16 * s, z, 0.14 * s, 0.75 * s, 8), p); b.add(cyl(x, 0.9 * s, z, 0.2 * s, 0.13 * s, 6, 0.32 * s), q); b.add(box(x, 1.03 * s, z, 0.4 * s, 0.34 * s, 0.4 * s), p);
  nc.add(box(x, 1.08 * s, z, 0.24 * s, 0.22 * s, 0.43 * s), allumee ? glow("lpA", "#ffc860", 1.5) : m("#4a4540")); nc.add(box(x, 1.08 * s, z, 0.43 * s, 0.22 * s, 0.24 * s), allumee ? glow("lpA", "#ffc860", 1.5) : m("#4a4540"));
  const t = new THREE.CylinderGeometry(0.1 * s, 0.46 * s, 0.24 * s, 6); t.translate(x, 1.49 * s, z); b.add(t, q); b.add(boule(x, 1.68 * s, z, 0.09 * s, 1.2), p); b.add(boule(x + 0.1 * s, 0.25 * s, z + 0.3 * s, 0.12 * s, 0.5), m("#6f9a4c"));
};
export const torii = (b: Batch, x: number, z: number, s = 1, col = "#e2502e") => {
  for (const d of [-1, 1]) { b.add(cyl(x + d * 1.5 * s, 0, z, 0.17 * s, 3.5 * s, 14, 0.14 * s), m(col)); b.add(cyl(x + d * 1.5 * s, 0, z, 0.22 * s, 0.35 * s, 14), m("#2c2830")); }
  b.add(box(x, 2.75 * s, z, 3.7 * s, 0.2 * s, 0.2 * s), m(col)); b.add(box(x, 3.45 * s, z, 4.3 * s, 0.22 * s, 0.3 * s), m(col)); b.add(box(x, 3.67 * s, z, 4.7 * s, 0.14 * s, 0.4 * s), m("#2c2830")); b.add(box(x, 2.95 * s, z, 0.4 * s, 0.5 * s, 0.12 * s), m("#2c2830"));
};
export const pagode = (b: Batch, x: number, z: number, s = 1, c = { mur: "#f3e3c8", bois: "#a8482e", toit: "#4a4a58" }) => {
  b.add(box(x, 0, z, 5 * s, 0.5 * s, 5 * s), m("#b9b2a4"));
  for (let i = 0; i < 5; i++) { const w = (3.2 - i * 0.36) * s, y = (0.5 + i * 1.75) * s; b.add(box(x, y, z, w, 1.15 * s, w), m(c.mur)); for (const d of [-1, -0.33, 0.33, 1]) b.add(box(x + (d * w) / 2, y, z + w / 2, 0.13 * s, 1.15 * s, 0.13 * s), m(c.bois)); b.add(box(x, y + 0.5 * s, z + w / 2, w, 0.1 * s, 0.08 * s), m(c.bois)); const t = new THREE.CylinderGeometry(w * 0.42, w * 1.02, 0.62 * s, 4); t.rotateY(Math.PI / 4); t.translate(x, y + 1.42 * s, z); b.add(t, m(c.toit)); }
  b.add(cyl(x, 9.1 * s, z, 0.07 * s, 2.2 * s, 8), m("#c99a3e")); for (let i = 0; i < 5; i++) b.add(cyl(x, (9.4 + i * 0.28) * s, z, 0.2 * s, 0.07 * s, 10), m("#c99a3e"));
};
const herbeTex = (k: string, a: string, bb: string, feuilles: string[]) => ctex("herbe" + k, 1024, 1024, (g, r) => { g.fillStyle = a; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 26; i++) { g.fillStyle = mix(a, bb, 0.35); g.beginPath(); g.ellipse(r() * 1024, r() * 1024, 60 + r() * 90, 26 + r() * 40, 0, 0, 7); g.fill(); }
  g.lineCap = "round"; for (let i = 0; i < 420; i++) { const x = r() * 1024, y = r() * 1024; g.strokeStyle = r() < 0.5 ? bb : shade(bb, 0.86); g.lineWidth = 5; g.beginPath(); for (const d of [-7, 0, 7]) { g.moveTo(x, y); g.lineTo(x + d, y - 17); } g.stroke(); }
  for (let i = 0; i < 70 && feuilles.length; i++) { g.fillStyle = feuilles[Math.floor(r() * feuilles.length)]; g.beginPath(); g.ellipse(r() * 1024, r() * 1024, 12, 7, r() * 6, 0, 7); g.fill(); } });
const sol = (g: THREE.Object3D, t: THREE.Texture, w: number, d: number, z: number, tile: number, key: string) => { const nc = new Batch(); nc.add(box(0, -0.2, z, w, 0.2, d, tile), mat(key, { map: t })); nc.build(g, false); };
const touffes = (g: THREE.Object3D, n: number, x0: number, x1: number, z0: number, z1: number, col: string[], evite: (x: number, z: number) => boolean, k: string) => { const r = rng(n + 3), c = new THREE.ConeGeometry(0.05, 0.3, 4); c.translate(0, 0.13, 0); const mx: THREE.Matrix4[] = []; while (mx.length < n) { const x = x0 + r() * (x1 - x0), z = z0 + r() * (z1 - z0); if (evite(x, z)) continue; for (const d of [-0.35, 0, 0.35]) mx.push(M4(x + d * 0.14, 0, z, 0.8 + r() * 0.5, r() * 3, 0, -d)); } instances(c, mat("touffe" + k, { color: "#ffffff" }), mx, g, col); };
/** disque de biscuit shika senbei (2 cm d'épaisseur grossis) */
export const biscuitTex = () => ctex("biscuit", 256, 256, (g, r) => { g.fillStyle = "#d9a45c"; g.fillRect(0, 0, 256, 256); g.strokeStyle = "#a8713a"; g.lineWidth = 7; for (const q of [40, 78, 112]) { g.beginPath(); g.arc(128, 128, q, 0, 7); g.stroke(); } for (let i = 0; i < 40; i++) { g.fillStyle = "#b98347"; g.beginPath(); g.arc(r() * 256, r() * 256, 5, 0, 7); g.fill(); } });
export const pileBiscuits = (g: THREE.Object3D, piles: [number, number, number, number, number?][], ruban = true) => { // x, y, z, n, rayon
  const c = new THREE.CylinderGeometry(1, 1, 1, 22), mx: THREE.Matrix4[] = [], b = new Batch(), r = rng(9); for (const [x, y, z, n, R = 0.15] of piles) { const e = R * 0.24; for (let i = 0; i < n; i++) mx.push(new THREE.Matrix4().compose(new THREE.Vector3(x + (r() - 0.5) * R * 0.16, y + (i + 0.5) * e, z + (r() - 0.5) * R * 0.16), new THREE.Quaternion(), new THREE.Vector3(R, e * 0.92, R))); if (ruban) b.add(cyl(x, y + n * e * 0.42, z, R * 1.06, n * e * 0.16, 22), m("#fbf8f1")); }
  instances(c, mat("bisc", () => ({ map: biscuitTex() })), mx, g, ["#ffffff", "#f6e6cf", "#ffe9c4"]); b.build(g);
};
const collines = (key: string, ciel: string[], cols: string[], extra?: (g: G2, r: () => number) => void) => (g: G2, r: () => number) => { const gr = g.createLinearGradient(0, 0, 0, 1024); ciel.forEach((c, i) => gr.addColorStop(i / (ciel.length - 1), c)); g.fillStyle = gr; g.fillRect(0, 0, 2048, 1024); extra?.(g, r); cols.forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.moveTo(0, 1024); const y0 = 640 + i * 95; for (let x = 0; x <= 2048; x += 16) g.lineTo(x, y0 - 90 * Math.sin(x / (260 - i * 40) + i * 1.8) - 34 * Math.sin(x / 97 + i) - (i === cols.length - 1 ? 16 * Math.abs(Math.sin(x / 22)) : 0)); g.lineTo(2048, 1024); g.fill(); }); };
const nuages = (g: G2, r: () => number, c = "#ffffff", n = 7) => { for (let i = 0; i < n; i++) { const x = r() * 2048, y = 120 + r() * 380, s = 0.7 + r() * 0.9; g.fillStyle = c; for (const [dx, dy, q] of [[0, 0, 60], [70, -26, 74], [150, -6, 62], [215, 10, 44], [-60, 14, 40]]) { g.beginPath(); g.arc(x + dx * s, y + dy * s, q * s, 0, 7); g.fill(); } g.beginPath(); g.roundRect(x - 100 * s, y + 2 * s, 360 * s, 54 * s, 27 * s); g.fill(); } };

export const parc = () => {
  const g = new THREE.Group(), b = new Batch(), nc = new Batch();
  toile(g, "ciel-parc", 2048, 1024, collines("p", ["#58a9e8", "#9ed0f2", "#e8f4f6"], ["#9fc3b8", "#7fb07a", "#b9a94e", "#4f8f52"], (c, r) => nuages(c, r)), 0, 9, -42, 92, 40); { const h = new THREE.Mesh(new THREE.PlaneGeometry(92, 60), new THREE.MeshBasicMaterial({ color: "#58a9e8", fog: false })); h.position.set(0, 58.9, -42); g.add(h); }
  sol(g, herbeTex("p", "#8fbf57", "#5f9a43", ["#d8542e", "#e8a13a", "#c0353a"]), 90, 60, -12, 5, "solparc");
  nc.add(box(0, -0.19, 0.35, 90, 0.2, 2.5, 2.4), mat("allee", () => ({ map: ctex("allee", 512, 512, (c, r) => { c.fillStyle = "#e2cda2"; c.fillRect(0, 0, 512, 512); for (let i = 0; i < 260; i++) { c.fillStyle = r() < 0.5 ? "#cdb383" : "#f0dfba"; c.beginPath(); c.ellipse(r() * 512, r() * 512, 5 + r() * 6, 4, 0, 0, 7); c.fill(); } }) })));
  pagode(b, -3.2, -17, 1.05); torii(b, 3.0, -7.5, 1.05);
  const R = rng(4); for (let i = 0; i < 26; i++) { const x = -34 + i * 2.75 + R(), z = -10 - R() * 7; if (Math.abs(x + 3.2) < 3.6 || Math.abs(x - 3) < 2.2) continue; if (i % 4 === 1) cedre(b, x, z, 1.25); else arbre(b, x, z, 1.1 + R() * 0.4, ["#d8542e", "#5f9a43", "#e39a35", "#6fa84d", "#c93f33"][i % 5]); }
  arbre(b, -2.6, -4.4, 0.9, "#d8542e"); arbre(b, 6.3, -4.2, 1, "#e39a35"); arbre(b, -14, -4.5, 1, "#c93f33"); arbre(b, 13, -4.5, 1.05, "#5f9a43");
  for (let x = -21; x <= 21; x += 3) if (Math.abs(x - 9) > 1.6 && Math.abs(x + 9.5) > 2) lanternePierre(b, nc, x + 0.9, -1.75 - (x % 2 ? 0.25 : 0), 0.92);
  for (let x = -22; x <= 22; x += 1.5) { b.add(box(x, 0, -2.7, 0.1, 0.55, 0.1), m("#8a5a38")); b.add(rod([x, 0.42, -2.7], [x + 1.5, 0.42, -2.7], 0.035), m("#a9744a")); }
  touffes(g, 210, -20, 20, -7, 2.8, ["#5f9a43", "#7fb552", "#4f8a3c"], (x, z) => z > -1 && z < 1.65, "p");
  // panneau d'avertissement jaune
  panneau(g, "attention", [["", 10, INK]], "#ffd23d", -1.15, 1.35, -1.55, 0.62, 0.82, { dessin: (c, w, h) => { c.fillStyle = INK; c.font = `900 96px ${JP}`; c.textAlign = "center"; c.fillText("鹿注意", w / 2, 130); c.strokeStyle = INK; c.lineCap = "round"; c.lineWidth = 46; c.beginPath(); c.moveTo(150, 380); c.lineTo(330, 380); c.stroke(); c.lineWidth = 26; for (const x of [150, 200, 290, 335]) { c.beginPath(); c.moveTo(x, 390); c.lineTo(x, 540); c.stroke(); } c.lineWidth = 34; c.beginPath(); c.moveTo(330, 370); c.lineTo(385, 270); c.lineTo(425, 285); c.stroke(); c.lineWidth = 13; c.beginPath(); c.moveTo(380, 255); c.lineTo(360, 190); c.moveTo(395, 255); c.lineTo(420, 190); c.stroke(); c.font = `900 58px ${JP}`; c.fillText("DEER !", w / 2, 640); } });
  b.add(cyl(-1.15, 0, -1.62, 0.04, 1.0, 8), m("#6b4530"));
  // ---- stand de biscuits (x = 9) ----
  const S = 9; b.add(box(S, 0, -1.7, 2.3, 0.85, 0.8), m("#a9693c")); b.add(box(S, 0.85, -1.7, 2.45, 0.07, 0.95), m("#d49a5c")); for (const d of [-1, 1]) b.add(box(S + d * 1.12, 0, -1.95, 0.09, 2.6, 0.09), m("#6b4530"));
  for (let i = 0; i < 8; i++) { const t = box(S - 1.24 + i * 0.355, 2.5, -1.6, 0.355, 0.07, 1.5); b.add(t, m(i % 2 ? "#fbf3e2" : "#c0353a")); b.add(box(S - 1.24 + i * 0.355, 2.28, -0.87, 0.355, 0.24, 0.05), m(i % 2 ? "#fbf3e2" : "#c0353a")); }
  panneau(g, "stand", [["鹿せんべい", 92, "#fff6e0"]], "#8a4a2c", S, 1.98, -1.3, 1.7, 0.34); panneau(g, "prix", [["200円", 150, "#c0353a"]], "#fff8e6", S + 0.02, 0.45, -1.27, 0.55, 0.3); panneau(g, "nob", [["奈良名物", 190, "#fff6e0"]], "#2e6e8e", S + 1.45, 1.35, -1.2, 0.36, 1.5, { vertical: true }); b.add(rod([S + 1.45, 0, -1.26], [S + 1.45, 2.3, -1.26], 0.03), m("#6b4530"));
  pileBiscuits(g, [[S - 0.85, 0.92, -1.5, 9], [S - 0.5, 0.92, -1.55, 12], [S - 0.15, 0.92, -1.5, 8], [S + 0.2, 0.92, -1.55, 13], [S + 0.55, 0.92, -1.5, 10], [S + 0.9, 0.92, -1.55, 7]]);
  for (const d of [-0.75, 0.75]) { nc.add(boule(S + d, 1.75, -1.0, 0.15, 1.25), glow("lamp", "#ff7a4a", 1.05)); }
  // ---- salon de thé en plein air (x = -10) : ombrelle rouge, estrade, rideaux ----
  const H = -10; b.add(box(H, 0, -0.9, 4.2, 0.16, 2.2), m("#8a5a38")); nc.add(box(H, 0.16, -0.9, 3.9, 0.03, 2.0), m("#cf2f35"));
  b.add(cyl(H - 1.25, 0, -1.7, 0.05, 3.4, 10), m("#5a3322")); { const o = new THREE.ConeGeometry(1.75, 0.6, 16); o.translate(H - 1.25, 3.2, -1.7); b.add(o, m("#d8342f")); const o2 = new THREE.CylinderGeometry(1.76, 1.76, 0.07, 16); o2.translate(H - 1.25, 2.9, -1.7); b.add(o2, m("#a82a28")); }
  b.add(box(H + 0.0, 0.19, -0.75, 1.0, 0.3, 0.62), m("#3a2430")); b.add(box(H + 0.0, 0.49, -0.75, 1.15, 0.05, 0.74), m("#5a3440"));
  for (let i = 0; i < 9; i++) nc.add(box(H - 2.3 + i * 0.58, 0, -2.6, 0.56, 2.1, 0.05), m(i % 2 ? "#fbf3e2" : "#c0353a")); b.add(rod([H - 2.7, 2.12, -2.6], [H + 2.6, 2.12, -2.6], 0.04), m("#5a3322"));
  b.add(box(H - 2.0, 0.16, -1.9, 0.5, 0.5, 0.5), m("#4a4a58")); b.add(boule(H - 2.0, 0.82, -1.9, 0.26, 0.8), m("#2c2830")); b.add(cyl(H + 0.36, 0.54, -0.62, 0.05, 0.08, 14), m("#4f8f7a")); b.add(cyl(H - 0.38, 0.54, -0.62, 0.05, 0.08, 14), m("#4f8f7a"));
  panneau(g, "cha", [["茶", 330, "#fff6e0"]], "#4f7a3c", H + 2.35, 1.3, -0.5, 0.42, 0.95, { vertical: true }); b.add(cyl(H + 2.35, 0, -0.56, 0.035, 0.85, 8), m("#5a3322"));
  b.build(g); nc.build(g, false); return g;
};
export const legende = () => {
  const g = new THREE.Group(), b = new Batch(), nc = new Batch();
  toile(g, "ciel-leg", 2048, 1024, collines("l", ["#1f1548", "#4a2a7c", "#a04a8c", "#f0a06a"], ["#5a3a86", "#3f2a6c", "#2a1f50"], (c, r) => { c.fillStyle = "#ffe9a8"; for (let i = 0; i < 130; i++) c.fillRect(r() * 2048, r() * 560, 5, 5); c.fillStyle = "rgba(255,240,190,0.25)"; c.beginPath(); c.arc(1024, 330, 300, 0, 7); c.fill(); c.fillStyle = "#fff3cf"; c.beginPath(); c.arc(1024, 330, 215, 0, 7); c.fill(); c.fillStyle = "#f3dfae"; for (const [x, y, q] of [[950, 280, 34], [1090, 380, 46], [1060, 240, 22]]) { c.beginPath(); c.arc(x, y, q, 0, 7); c.fill(); } }), 0, 8.6, -30, 52, 26);
  sol(g, herbeTex("l", "#4b4a86", "#6a5aa0", ["#f2c230"]), 50, 40, -10, 5, "solleg"); torii(b, 0, -9, 1.35); for (const [x, z, s] of [[-4.2, -8, 1.5], [4.4, -8.5, 1.6], [-6, -12, 1.9], [6.2, -13, 2], [-2.6, -14, 1.5], [2.9, -14.5, 1.6]]) cedre(b, x, z, s, "#3a5a7c");
  for (const [x, z] of [[-1.7, -3.6], [1.75, -3.8], [-2.3, -6], [2.3, -6.2]]) lanternePierre(b, nc, x, z, 1, true);
  const nu = (key: string, x: number, y: number, z: number, W: number, c1: string, c2: string) => toile(g, key, 1024, 384, (c) => { for (const [col, d] of [[INK, 12], [c1, 0]] as const) { c.fillStyle = col; for (const [px, py, q] of [[170, 250, 90], [330, 190, 130], [540, 170, 140], [730, 210, 115], [870, 265, 75]]) { c.beginPath(); c.arc(px, py, q + d, 0, 7); c.fill(); } c.beginPath(); c.roundRect(60 - d, 240 - d, 900 + 2 * d, 90 + 2 * d, 45); c.fill(); } c.strokeStyle = c2; c.lineWidth = 13; for (const [px, py] of [[330, 200], [540, 180], [730, 220]]) for (const q of [90, 58, 26]) { c.beginPath(); c.arc(px, py, q, 3.3, 6.2); c.stroke(); } }, x, y, z, W, W * 0.375, { alpha: true });
  const N = [nu("nu1", -2.6, 0.75, -4.6, 3.8, "#f6cf6a", "#c98a2e"), nu("nu2", 2.7, 0.6, -5.2, 4.2, "#ffe3a0", "#d9a03c"), nu("nu3", -1.5, 4.9, -8, 4, "#ffd9e0", "#e08aa0"), nu("nu4", 2.6, 6.2, -10, 5, "#f6cf6a", "#c98a2e"), nu("nu5", 0, 0.1, 1.5, 3.2, "#fff3d0", "#e0b45a")];
  g.userData.nuages = N; g.userData.x0 = N.map((n) => n.position.x); b.build(g); nc.build(g, false); return g;
};
export const gare = () => {
  const g = new THREE.Group(), b = new Batch(), nc = new Batch();
  nc.add(box(0, -0.2, 0, 14, 0.2, 18, 2.4), mat("solgare", () => ({ map: ctex("solgare", 512, 512, (c) => { c.fillStyle = "#7f97a8"; c.fillRect(0, 0, 512, 512); for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { c.fillStyle = (x + y) % 2 ? "#b8cbd6" : "#a7bdca"; c.fillRect(x * 128 + 3, y * 128 + 3, 122, 122); } }) }))); nc.add(box(0.45, -0.185, 0.8, 0.5, 0.2, 9), mat("podo", () => ({ map: ctex("podo", 128, 512, (c) => { c.fillStyle = "#ffc928"; c.fillRect(0, 0, 128, 512); c.fillStyle = "#d99a12"; for (let y = 0; y < 16; y++) for (let x = 0; x < 4; x++) { c.beginPath(); c.arc(16 + x * 32, 16 + y * 32, 9, 0, 7); c.fill(); } }) })));
  nc.add(box(0, 0, -6, 14, 5.2, 0.2, 1.2), mat("carreau", () => ({ map: ctex("carreau", 256, 256, (c) => { c.fillStyle = "#1f6f7a"; c.fillRect(0, 0, 256, 256); for (let y = 0; y < 4; y++) for (let x = 0; x < 2; x++) { c.fillStyle = (x + y) % 3 ? "#2f8f98" : "#38a0a6"; c.fillRect(x * 128 + (y % 2 ? 64 : 0) + 4, y * 64 + 4, 120, 56); } }) }))); nc.add(box(0, 4.1, 0, 14, 0.2, 18), m("#3f5a6a")); for (let z = -5; z < 5; z += 2.2) for (const x of [-2.2, 0, 2.2]) nc.add(box(x, 4.0, z, 1.3, 0.09, 0.3), glow("neong", "#fff7e2", 1.25));
  for (const x of [-2.4, 2.5]) { b.add(box(x, 0, -3.2, 0.55, 4.1, 0.55), m("#e8a13a")); b.add(box(x, 0, -3.2, 0.62, 0.3, 0.62), m("#8a5a20")); }
  // portiques
  for (const x of [-1.95, -0.78, 0.78, 1.95]) { b.add(box(x, 0, -1.0, 0.34, 0.98, 1.6), m("#d9e2e8")); b.add(box(x, 0.98, -1.0, 0.36, 0.05, 1.62), m("#3f5a6a")); nc.add(box(x, 1.035, -0.45, 0.22, 0.02, 0.26), glow("ic" + (x > 0 && x < 1 ? "r" : "b"), "#3fa8ff", 1.1)); nc.add(box(x, 0.62, -0.18, 0.2, 0.14, 0.03), glow("gv", "#5cff7a", 1)); b.add(box(x, 0.1, -0.18, 0.28, 0.08, 0.04), m("#e8a13a")); }
  const ailes = [-1, 1].map((s) => { const q = new THREE.Group(), bb = new Batch(); bb.add(box(-s * 0.28, 0.45, 0, 0.56, 0.42, 0.06), m("#e2392f")); bb.build(q); q.position.set(s * 0.6, 0, -0.75); g.add(q); return q; }); g.userData.ailes = ailes;
  panneau(g, "garenara", [["奈良駅", 118, "#ffffff"], ["NARA", 66, "#ffe14a"]], "#1f3f8a", 0, 3.25, -2.6, 2.1, 0.92, { bord: "#e8eef2" }); for (const x of [-0.8, 0.8]) b.add(rod([x, 3.7, -2.6], [x, 4.1, -2.6], 0.025), m("#c4ccd6"));
  g.userData.dep = panneau(g, "dep", [["京都行  14:07", 62, "#ffb02e"], ["大阪行  14:12", 62, "#5cff7a"], ["神戸三宮行 14:20", 62, "#ffb02e"]], "#14181f", -1.45, 2.3, -5.8, 1.9, 0.95); panneau(g, "aff", [["鹿と", 130, "#fff6e0"], ["奈良へ", 130, "#fff6e0"]], "#d8542e", 1.3, 2.35, -5.8, 1.1, 1.5, { bord: "#f1efe6" });
  // distributeur de boissons + plan + horloge + poubelle + plante
  b.add(box(-3.3, 0, -5.2, 1.1, 2.0, 0.8), m("#d8342f")); nc.add(box(-3.3, 0.95, -4.78, 0.95, 0.9, 0.04), glow("dist", "#eaf6ff", 0.95)); for (let y = 0; y < 2; y++) for (let i = 0; i < 6; i++) b.add(cyl(-3.68 + i * 0.152, 1.02 + y * 0.42, -4.74, 0.05, 0.26, 10), m(["#2f8f98", "#f2c230", "#d8342f", "#4f9a3d", "#fbf3e2", "#3f6fb5"][(i + y * 2) % 6]));
  { const c = new THREE.CylinderGeometry(0.36, 0.36, 0.1, 28); c.rotateX(Math.PI / 2); c.translate(2.5, 3.0, -2.85); b.add(c, m("#fbf8f1")); nc.add(rod([2.5, 3.0, -2.78], [2.5, 3.22, -2.78], 0.018), m(INK)); nc.add(rod([2.5, 3.0, -2.78], [2.64, 2.94, -2.78], 0.022), m(INK)); }
  b.add(cyl(3.2, 0, -5, 0.3, 0.7, 14), m("#b5603c")); b.add(boule(3.2, 1.2, -5, 0.55), m("#4f8f52")); b.add(box(-2.4, 0, 0.6, 0.6, 1.1, 0.5), m("#4f8f7a")); panneau(g, "affm", [["紅葉", 170, "#fff6e0"], ["まつり", 120, "#ffe14a"]], "#7b5ac9", -4.6, 2.3, -5.8, 0.95, 1.2, { bord: "#f1efe6" }); g.userData.affs = panneau(g, "affs", [["鹿", 330, "#fff6e0"]], "#2a8f6a", -2.35, 2.35, -5.8, 0.6, 0.8, { bord: "#f1efe6" }); b.add(cyl(-2.45, 0, -5.1, 0.22, 0.55, 14), m("#b5603c")); b.add(boule(-2.45, 1.0, -5.1, 0.42), m("#4f8f52")); panneau(g, "plan", [["観光案内", 96, "#ffffff"]], "#4f9a3d", 2.5, 1.7, -2.9, 0.5, 0.7);
  b.build(g); nc.build(g, false); return g;
};
export const cabinet = () => {
  const g = new THREE.Group(), b = new Batch(), nc = new Batch(), R = rng(31);
  nc.add(box(0, -0.2, 0, 9, 0.2, 10, 1.8), mat("parquet", () => ({ map: ctex("parquet", 512, 512, (c, r) => { for (let y = 0; y < 8; y++) { c.fillStyle = ["#7a4a2c", "#8a5634", "#6f4228"][Math.floor(r() * 3)]; c.fillRect(0, y * 64, 512, 62); c.fillStyle = "#4a2a1a"; c.fillRect(r() * 512, y * 64, 4, 62); } }) }))); nc.add(box(0, -0.17, 0.6, 3.4, 0.2, 3), m("#8f2f34")); nc.add(box(0, -0.165, 0.6, 3.1, 0.2, 2.7), m("#b5413a"));
  nc.add(box(0, 0, -2.6, 9, 4.6, 0.2, 1.0), mat("tapis", () => ({ map: ctex("tapis", 256, 256, (c) => { c.fillStyle = "#1f5a4a"; c.fillRect(0, 0, 256, 256); c.strokeStyle = "#2f7560"; c.lineWidth = 9; for (const [x, y] of [[0, 128], [128, 128], [256, 128], [64, 256], [192, 256], [64, 0], [192, 0]]) for (const q of [58, 36, 14]) { c.beginPath(); c.arc(x, y, q, Math.PI, 6.283); c.stroke(); } }) }))); nc.add(box(0, 0, -2.47, 9, 0.95, 0.06), m("#5a3322")); nc.add(box(0, 0.95, -2.44, 9, 0.07, 0.1), m("#8a5634"));
  // bibliothèque
  for (const X of [-1.75, 1.95]) { b.add(box(X, 0, -2.2, 1.55, 3.3, 0.5), m("#4a2a1a")); for (let y = 0; y < 5; y++) { nc.add(box(X, 0.16 + y * 0.63, -1.98, 1.4, 0.55, 0.08), m("#2c1810")); let x = X - 0.66; while (x < X + 0.6) { const w = 0.06 + R() * 0.07, h = 0.34 + R() * 0.17; b.add(box(x + w / 2, 0.17 + y * 0.63, -1.9, w, h, 0.18), m(["#c0353a", "#2f6b8a", "#d9a441", "#4f8f52", "#7b5ac9", "#e8dcc2", "#b5653f"][Math.floor(R() * 7)])); x += w + 0.008; } } }
  // rouleau 正義 (justice), diplômes
  g.userData.signes = [panneau(g, "justice", [["正義", 250, INK]], "#fff3dc", 0.1, 3.72, -2.4, 1.35, 0.72, { bord: "#8f2f34" }), panneau(g, "dip", [["弁護士", 130, INK], ["鹿野", 120, "#c0353a"]], "#fff8e6", -1.02, 3.74, -2.4, 0.62, 0.7, { bord: "#d9a441" })];
  // bureau
  b.add(box(0, 0, 0.35, 2.3, 0.82, 0.85), m("#6b3a24")); b.add(box(0, 0.82, 0.35, 2.5, 0.08, 1.0), m("#9a5a36")); for (const x of [-0.72, 0.72]) b.add(box(x, 0.12, 0.79, 0.6, 0.55, 0.04), m("#7f4a2e"));
  panneau(g, "plaque", [["MAÎTRE SHIKANO", 58, INK], ["AVOCAT", 86, "#c0353a"]], "#f2c95a", 0, 0.4, 0.84, 1.15, 0.5, { bord: "#5a3322" });
  b.add(cyl(-0.92, 0.9, 0.3, 0.13, 0.04, 18), m("#c99a3e")); b.add(cyl(-0.92, 0.94, 0.3, 0.02, 0.42, 8), m("#c99a3e")); { const l = new THREE.CylinderGeometry(0.1, 0.24, 0.17, 18); l.translate(-0.92, 1.42, 0.3); nc.add(l, glow("lampeb", "#4fd08a", 0.95)); }
  b.add(cyl(0.88, 0.9, 0.3, 0.12, 0.04, 18), m("#c99a3e")); b.add(cyl(0.88, 0.94, 0.3, 0.02, 0.5, 8), m("#c99a3e")); b.add(rod([0.62, 1.42, 0.3], [1.14, 1.42, 0.3], 0.018), m("#c99a3e")); for (const x of [0.62, 1.14]) { b.add(rod([x, 1.42, 0.3], [x, 1.2, 0.3], 0.008), m("#c99a3e")); b.add(cyl(x, 1.17, 0.3, 0.12, 0.03, 18, 0.13), m("#c99a3e")); } pileBiscuits(g, [[1.14, 1.2, 0.3, 4, 0.08], [0.5, 0.9, 0.55, 7, 0.11]]);
  b.add(box(-0.45, 0.9, 0.55, 0.42, 0.07, 0.3), m("#e8dcc2")); b.add(box(-0.45, 0.97, 0.55, 0.4, 0.06, 0.28), m("#2f6b8a"));
  for (const x of [-1.5, 1.5]) nc.add(boule(x, 3.75, -1.2, 0.3, 1.1), glow("lampion", "#ffd9a0", 1.1)); b.build(g); nc.build(g, false); return g;
};
export const nuit = () => {
  const g = new THREE.Group(), b = new Batch(), nc = new Batch();
  toile(g, "ciel-nuit", 2048, 1024, collines("n", ["#0b1440", "#1c2f70", "#3f5fa8"], ["#22386e", "#1a2c58", "#132246"], (c, r) => { for (let i = 0; i < 260; i++) { c.fillStyle = r() < 0.2 ? "#ffe9a8" : "#dfe9ff"; const s = 3 + r() * 5; c.fillRect(r() * 2048, r() * 640, s, s); } c.fillStyle = "rgba(255,246,210,0.18)"; c.beginPath(); c.arc(1180, 250, 175, 0, 7); c.fill(); c.fillStyle = "#fff6d8"; c.beginPath(); c.arc(1180, 250, 112, 0, 7); c.fill(); }), 0, 8, -34, 60, 30);
  sol(g, herbeTex("n", "#4f7f62", "#38684f", ["#c98a4b"]), 50, 40, -8, 5, "solnuit"); pagode(b, 2.6, -15, 0.95, { mur: "#8a86a0", bois: "#6a3a4a", toit: "#2c2f4a" }); for (const [x, z, s] of [[-3, -9, 1.3], [-5.5, -11, 1.5], [5.8, -10, 1.4], [-1, -13, 1.2]]) arbre(b, x, z, s, "#3f6a5c");
  for (const [x, z] of [[-1.9, -2.6], [1.9, -2.9], [-2.6, 0.4], [2.6, 0.2]]) lanternePierre(b, nc, x, z, 0.95, true); touffes(g, 90, -5, 5, -6, 3, ["#5a8f6c", "#48785c"], () => false, "n"); b.build(g); nc.build(g, false); return g;
};
export const trone = () => {
  const g = new THREE.Group(), b = new Batch(), nc = new Batch(), bois = m("#a83a2a"), bois2 = m("#7f2a20");
  nc.add(box(0, -0.2, 0, 16, 0.2, 20, 2.2), mat("dalle", () => ({ map: ctex("dalle", 512, 512, (c, r) => { c.fillStyle = "#5f5560"; c.fillRect(0, 0, 512, 512); for (let y = 0; y < 3; y++) for (let x = 0; x < 3; x++) { c.fillStyle = ["#8f8490", "#857a88", "#998d97"][Math.floor(r() * 3)]; c.fillRect(x * 171 + 4, y * 171 + 4, 163, 163); } }) }))); nc.add(box(0, -0.18, 2, 1.7, 0.2, 9), m("#c0353a")); for (const s of [-1, 1]) nc.add(box(s * 0.78, -0.175, 2, 0.08, 0.2, 9), m("#f2c230"));
  // paravent doré
  toile(g, "byobu", 1536, 768, (c, r) => { c.fillStyle = "#e8b84a"; c.fillRect(0, 0, 1536, 768); for (let i = 0; i < 60; i++) { c.fillStyle = i % 2 ? "#f2cb68" : "#dba83a"; c.fillRect(r() * 1536, r() * 768, 120, 120); } c.strokeStyle = "#4a2a1a"; c.lineWidth = 34; c.beginPath(); c.moveTo(60, 768); c.bezierCurveTo(200, 420, 80, 330, 420, 260); c.moveTo(1480, 768); c.bezierCurveTo(1330, 460, 1460, 330, 1100, 250); c.stroke(); for (const [x, y] of [[180, 350], [330, 240], [470, 270], [90, 470], [1350, 340], [1200, 230], [1060, 270], [1450, 480]]) { c.fillStyle = "#2f6b4a"; for (const d of [-50, 0, 50]) { c.beginPath(); c.ellipse(x + d, y - (d ? 0 : 26), 58, 34, 0, 0, 7); c.fill(); } } c.fillStyle = "#c0353a"; c.beginPath(); c.arc(768, 200, 110, 0, 7); c.fill(); c.fillStyle = INK; for (let i = 0; i <= 6; i++) c.fillRect(i * 256 - 5, 0, 10, 768); }, 0, 2.35, -3.4, 5.6, 3.5);
  for (const s of [-1, 1]) { for (const z of [-2.6, 1.0]) { b.add(cyl(s * 2.45, 0, z, 0.32, 6, 16), bois); b.add(cyl(s * 2.45, 0, z, 0.42, 0.3, 16), m("#8f8490")); b.add(cyl(s * 2.45, 3.4, z, 0.35, 0.14, 16), m("#c99a3e")); } panneau(g, "ban" + s, [["鹿の会", 210, "#fff6e0"]], "#2c2550", s * 1.75, 2.75, -2.2, 0.55, 1.9, { vertical: true, bord: "#f2c230" }); }
  b.add(box(0, 4.55, -2.6, 7, 0.4, 0.4), bois); b.add(box(0, 4.3, 1.0, 7, 0.4, 0.4), bois); b.add(box(0, 5.2, -2.6, 7, 0.3, 0.5), bois2); for (let x = -3; x <= 3; x += 0.75) b.add(box(x, 4.95, -2.4, 0.25, 0.25, 0.7), m("#c99a3e")); nc.add(box(0, 5.6, -1, 8, 0.2, 6), m("#5a2620"));
  for (const s of [-1, 1]) { nc.add(boule(s * 1.35, 3.95, 0.2, 0.36, 1.2), glow("grosl", "#ff6a3a", 1.0)); b.add(cyl(s * 1.35, 4.35, 0.2, 0.17, 0.08, 14), m(INK)); b.add(cyl(s * 1.35, 3.48, 0.2, 0.17, 0.08, 14), m(INK)); }
  // estrade + trône de biscuits
  b.add(box(0, 0, -1.7, 3.6, 0.25, 2.2), m("#5a2620")); b.add(box(0, 0.25, -1.8, 2.8, 0.22, 1.8), m("#7f2a20")); const p: [number, number, number, number, number?][] = [];
  for (const x of [-0.66, 0.66]) p.push([x, 0.47, -1.45, 10, 0.26]); for (const [x, n] of [[-0.62, 21], [-0.21, 27], [0.21, 27], [0.62, 21]]) p.push([x, 0.47, -2.1, n, 0.25]); for (const x of [-0.2, 0.2]) for (const z of [-1.6, -1.35]) p.push([x, 0.47, z, 6, 0.24]);
  for (const s of [-1, 1]) p.push([s * 1.25, 0.47, -1.5, 14, 0.22], [s * 1.62, 0.25, -1.1, 9, 0.24], [s * 1.25, 0.25, -0.85, 5, 0.22]); pileBiscuits(g, p, false); b.build(g); nc.build(g, false); return g;
};
export const etang = () => {
  const g = new THREE.Group(), b = new Batch(), nc = new Batch();
  toile(g, "ciel-soir", 2048, 1024, collines("e", ["#7a4a9a", "#e8728a", "#ffb060", "#ffe0a0"], ["#b56a8a", "#8a5080", "#5f3f6a"], (c, r) => { nuages(c, r, "#ffc890", 6); c.fillStyle = "#fff0c0"; c.beginPath(); c.arc(1000, 520, 96, 0, 7); c.fill(); }), 0, 8.4, -34, 62, 31);
  sol(g, herbeTex("e", "#b08a4a", "#8a7a3c", ["#d8342f", "#f08a2c", "#f2c230"]), 50, 9, 1.8, 5, "solsoir");
  nc.add(box(0, -0.35, -16, 60, 0.2, 28, 7), mat("eau", () => ({ map: ctex("eau", 512, 512, (c, r) => { c.fillStyle = "#c9708a"; c.fillRect(0, 0, 512, 512); c.lineCap = "round"; for (let i = 0; i < 70; i++) { c.strokeStyle = ["#ffc070", "#a85a8a", "#ffdf9a"][Math.floor(r() * 3)]; c.lineWidth = 6; const x = r() * 480, y = r() * 512; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 40 + r() * 60, y); c.stroke(); } }) })));
  // pavillon Ukimidō : hexagone sur pilotis + passerelle
  const X = 0.9, Z = -9; b.add(cyl(X, 0.15, Z, 2.0, 0.22, 6), m("#8a4a34")); for (let i = 0; i < 6; i++) { const a = (i * Math.PI) / 3, x = X + 1.7 * Math.sin(a), z = Z + 1.7 * Math.cos(a), a2 = a + Math.PI / 3; b.add(cyl(x, -0.5, z, 0.09, 3.0, 8), m("#7a3f2c")); b.add(rod([x, 0.85, z], [X + 1.7 * Math.sin(a2), 0.85, Z + 1.7 * Math.cos(a2)], 0.045), m("#a85a3c")); }
  { const t = new THREE.CylinderGeometry(0.25, 2.7, 1.3, 6); t.translate(X, 3.05, Z); b.add(t, m("#6a5a5c")); b.add(boule(X, 3.85, Z, 0.17, 1.4), m("#c99a3e")); } b.add(box(X - 4.2, 0.15, Z, 5, 0.14, 0.9), m("#8a4a34")); for (let x = -6; x < -1; x += 1.2) { b.add(cyl(X + x, -0.5, Z + 0.4, 0.05, 1.4, 8), m("#7a3f2c")); } b.add(rod([X - 6.6, 0.85, Z + 0.4], [X - 1.8, 0.85, Z + 0.4], 0.04), m("#a85a3c"));
  for (const [x, z, s, c] of [[-2.9, -3, 1, "#d8342f"], [3.4, -2.6, 0.95, "#f08a2c"], [-6, -4, 1.2, "#e8542e"], [6.5, -3.5, 1.1, "#c0353a"], [-9, -13, 1.6, "#a83a4a"], [8, -14, 1.7, "#b54a3a"]] as const) arbre(b, x, z, s, c);
  const R = rng(12); for (let i = 0; i < 26; i++) b.add(boule(-9 + i * 0.72, 0, -2.75 + R() * 0.25, 0.2 + R() * 0.16, 0.7), m(i % 2 ? "#8f8088" : "#a3949a")); lanternePierre(b, nc, -1.55, -1.9, 0.95, true); lanternePierre(b, nc, 4.6, -1.8, 0.95, true); lanternePierre(b, nc, -4.7, -1.8, 0.95, true);
  b.add(box(1.75, 0.38, -1.6, 1.3, 0.08, 0.42), m("#a9693c")); for (const d of [-0.5, 0.5]) b.add(box(1.75 + d, 0, -1.6, 0.1, 0.38, 0.36), m("#6b4530")); touffes(g, 90, -8, 8, -2.4, 3, ["#c9a24a", "#a88a3c", "#d9b45a"], () => false, "e"); b.build(g); nc.build(g, false); return g;
};
