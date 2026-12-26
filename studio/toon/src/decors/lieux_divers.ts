// AUTRES LIEUX NipponFlash : intérieur d'un placard, chambre la nuit, sanctuaire dans la montagne, salle d'examen.
import * as THREE from "three";
import { Batch, box, cyl, rod, ctex, mat, glow, rng } from "../moteur/geo";
import { txt, sph, plan, vert, toit, sapin, neigeTombe, boisTex } from "./commun";

/** placard oshiire vu de l'intérieur : caméra au fond (z = -1.7) tournée vers +z, portes à z = 0.55 */
export const placard = (root: THREE.Group, X = 80) => {
  const b = new Batch(), nc = new Batch(), bois = mat("plbois", () => ({ map: boisTex("pl", "#8a6242", "#4a2f1e") }));
  nc.add(box(X, -0.1, -0.6, 2.4, 0.1, 2.6, 1), bois); nc.add(box(X, 1.95, -0.6, 2.4, 0.1, 2.6, 1), bois); for (const s of [-1, 1]) nc.add(box(X + s * 1.15, 0, -0.6, 0.1, 2, 2.6, 1), bois);
  const C = ["#c25a7a", "#3f6fb5", "#e8d9a8", "#5d8a5a", "#d98a4a"];
  for (const s of [-1, 1]) for (let i = 0; i < 6; i++) { const g = new THREE.CapsuleGeometry(0.115, 0.42, 6, 12); g.rotateX(Math.PI / 2); g.scale(1.75, 1, 1); g.translate(X + s * (0.86 - (i % 2) * 0.03), 0.12 + i * 0.225, 0.12); b.add(g, mat("fut" + (i + (s > 0 ? 2 : 0)) % 5, { color: C[(i + (s > 0 ? 2 : 0)) % 5] })); }
  for (const s of [-1, 1]) b.add(box(X + s * 0.8, 1.52, 0.1, 0.55, 0.3, 0.5), mat("carton", { color: "#b98a54" })); b.add(rod([X - 1.1, 1.86, 0.2], [X + 1.1, 1.86, 0.2], 0.02), bois);
  const ft = ctex("fusdos", 256, 512, (g) => { g.fillStyle = "#6f6488"; g.fillRect(0, 0, 256, 512); g.strokeStyle = "#3a2a3e"; g.lineWidth = 22; g.strokeRect(0, 0, 256, 512); g.lineWidth = 9; for (const y of [130, 256, 382]) { g.beginPath(); g.moveTo(0, y); g.lineTo(256, y); g.stroke(); } });
  const portes = [-1, 1].map((s) => plan(root, ft, X + s * 0.57, 0.97, 0.55, 1.14, 1.95, Math.PI, { lit: true, double: true }));
  const fente = plan(root, null, X + 0.02, 0.97, 0.56, 0.05, 1.95, Math.PI, { color: "#ffc070", k: 1.6, double: true });
  // la pièce chaude derrière
  plan(root, ctex("derr", 512, 512, (g) => { const d = g.createRadialGradient(256, 200, 30, 256, 256, 380); d.addColorStop(0, "#ffcf86"); d.addColorStop(1, "#8a4526"); g.fillStyle = d; g.fillRect(0, 0, 512, 512); g.fillStyle = "#4a2c1c"; g.fillRect(0, 70, 512, 26); g.fillRect(60, 0, 24, 512); g.fillRect(430, 0, 24, 512); g.fillStyle = "#fff0c4"; g.beginPath(); g.ellipse(160, 180, 34, 50, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(360, 180, 34, 50, 0, 0, 7); g.fill(); }), X, 1.3, 3.4, 5.4, 4.4, Math.PI);
  b.build(root); nc.build(root, false);
  return { ouvre: (k: number) => { portes.forEach((m, i) => (m.position.x = X + (i ? 1 : -1) * (0.57 + 0.62 * k))); fente.visible = k < 0.05; } };
};

/** chambre d'ado, 3 h du matin : couette au centre (X, 0), fenêtre au fond ; se filme de haut */
export const chambreNuit = (root: THREE.Group, X = 120) => {
  const b = new Batch(), nc = new Batch(), r = rng(8);
  nc.add(box(X, -0.1, 0, 4.6, 0.1, 5, 1.2), mat("parqc", () => ({ map: boisTex("ch", "#b98a5a", "#7a5230") }))); nc.add(box(X, 0, -1.9, 4.6, 3, 0.1), mat("murc", { color: "#8fa8d8" })); for (const s of [-1, 1]) nc.add(box(X + s * 2.1, 0, 0, 0.1, 3, 5), mat("murc2", { color: "#7f98cc" }));
  nc.add(box(X, 0, 0.1, 2.2, 0.02, 2.8), mat("tapis", { color: "#d98aa8" }));
  const quilt = ctex("quilt", 512, 512, (g) => { const c = ["#ff9f5a", "#ffd86a", "#7ac4e8", "#f58aa6"]; for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = c[(x + y * 2 + (y >> 1)) % 4]; g.fillRect(x * 128, y * 128, 128, 128); g.fillStyle = "rgba(255,255,255,0.85)"; g.beginPath(); g.arc(x * 128 + 64, y * 128 + 64, 20, 0, 7); g.fill(); } g.strokeStyle = "rgba(255,255,255,0.7)"; g.lineWidth = 6; for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * 128, 0); g.lineTo(i * 128, 512); g.moveTo(0, i * 128); g.lineTo(512, i * 128); g.stroke(); } });
  b.add(box(X, 0, 0.15, 1.3, 0.16, 2.3), mat("matelas", { color: "#f3efe6" })); { const g = new THREE.SphereGeometry(1, 26, 14, 0, 7, 0, Math.PI / 2); g.scale(0.76, 0.27, 0.8); g.translate(X, 0.14, 0.55); b.add(g, mat("quilt", () => ({ map: quilt }))); } b.add(sph(0.36, X, 0.24, -0.78, 1.25, 0.42, 0.62), mat("oreiller", { color: "#ffffff" }));
  // fenêtre et lune, étagère de mangas, bureau, affiches, consoles et miettes
  plan(root, ctex("fenlune", 384, 384, (g, q) => { g.fillStyle = "#26397c"; g.fillRect(0, 0, 384, 384); g.fillStyle = "#fff3c4"; g.beginPath(); g.arc(270, 110, 48, 0, 7); g.fill(); g.fillStyle = "#ffffff"; for (let i = 0; i < 40; i++) g.fillRect(q() * 384, q() * 384, 4, 4); g.fillStyle = "#1a2454"; for (let i = 0; i < 7; i++) g.fillRect(i * 58, 250 + q() * 60, 50, 140); g.fillStyle = "#7a5238"; g.fillRect(184, 0, 16, 384); g.fillRect(0, 184, 384, 16); g.lineWidth = 26; g.strokeStyle = "#7a5238"; g.strokeRect(0, 0, 384, 384); }), X - 0.95, 1.75, -1.84, 1.3, 1.3);
  b.add(box(X + 1.35, 0, -1.6, 1.2, 1.5, 0.4, 1), mat("etag", { color: "#a8764a" })); for (let y = 0; y < 3; y++) { b.add(box(X + 1.35, 0.1 + y * 0.48, -1.42, 1.08, 0.38, 0.1), mat("etag2", { color: "#4a3024" })); for (let i = 0; i < 11; i++) b.add(box(X + 0.88 + i * 0.094, 0.1 + y * 0.48, -1.38, 0.08, 0.26 + r() * 0.1, 0.12), mat("liv" + (i * 3 + y) % 6, { color: ["#d8322c", "#3f6fb5", "#ffd23d", "#2a8f6a", "#f3efe6", "#e88aa0"][(i * 3 + y) % 6] })); }
  b.add(sph(0.17, X + 1.1, 1.66, -1.6), mat("peluche", { color: "#c08a5a" })); b.add(sph(0.12, X + 1.1, 1.88, -1.58), mat("peluche", { color: "#c08a5a" })); for (const s of [-1, 1]) b.add(sph(0.045, X + 1.1 + s * 0.09, 1.98, -1.58), mat("peluche", { color: "#c08a5a" }));
  plan(root, vert("aff1", "祭", "#d8322c", "#ffe9b0", 256, 340), X + 0.25, 1.95, -1.84, 0.62, 0.82); 
  for (const [x, z, c] of [[-1.25, 0.5, "#d8322c"], [-1.1, 0.95, "#ffd23d"], [1.2, 0.7, "#2a8f6a"], [1.35, 1.2, "#3f6fb5"]] as const) b.add(box(X + x, 0, z, 0.3, 0.06, 0.22), mat("jeu" + c, { color: c })); b.add(cyl(X + 1.05, 0, 0.2, 0.09, 0.2, 14), mat("canette", { color: "#e0e6ee" })); b.add(cyl(X - 1.2, 0, -0.2, 0.2, 0.1, 16, 0.26), mat("bolb", { color: "#2e6e8e" })); for (let i = 0; i < 9; i++) b.add(sph(0.05, X - 1.2 + (r() - 0.5) * 0.26, 0.12, -0.2 + (r() - 0.5) * 0.26), mat("senbei", { color: "#e0a24a" })); { const g = new THREE.TorusGeometry(0.16, 0.06, 8, 16); g.rotateX(Math.PI / 2); g.translate(X - 1.45, 0.06, 1.35); b.add(g, mat("chauss", { color: "#f58aa6" })); }
  b.build(root); nc.build(root, false);
};

/** sanctuaire de la montagne : escalier de pierre qui monte vers -z, torii, lanternes, cèdres */
export const MARCHE = { n: 22, h: 0.2, d: 0.42 };
export const montagne = (root: THREE.Group, X = 160) => {
  const b = new Batch(), nc = new Batch(), r = rng(44), neige = mat("neige", { color: "#f4f8ff" }), pierre = mat("pierrem", { color: "#9aa0b4" }), verm = mat("vermillon", { color: "#e2452c" }), noir = mat("noir", { color: "#241726" });
  nc.add(box(X, -0.2, 5, 40, 0.2, 14), neige);
  for (let i = 0; i < MARCHE.n; i++) { const y = i * MARCHE.h, z = -i * MARCHE.d; b.add(box(X, 0, z, 3.0, y + MARCHE.h, MARCHE.d), i % 2 ? pierre : mat("pierrem2", { color: "#8a90a6" })); for (const s of [-1, 1]) { b.add(sph(1, X + s * 2.9, y - 0.35, z, 1.45, 0.75, 0.6, 12), neige); b.add(box(X + s * 1.32, y + MARCHE.h, z, 0.36, 0.05, MARCHE.d), neige); } }
  const T = MARCHE.n * MARCHE.h, ZT = -MARCHE.n * MARCHE.d; nc.add(box(X, T - 0.2, ZT - 5, 30, 0.2, 10.4), neige);
  const torii = (y: number, z: number, k: number) => { for (const s of [-1, 1]) { b.add(cyl(X + s * 1.55 * k, y, z, 0.16 * k, 3.4 * k, 16, 0.14 * k), verm); b.add(cyl(X + s * 1.55 * k, y, z, 0.2 * k, 0.34 * k, 16), noir); } b.add(box(X, y + 2.6 * k, z, 3.9 * k, 0.2 * k, 0.18 * k), verm); b.add(box(X, y + 3.35 * k, z, 4.6 * k, 0.24 * k, 0.32 * k), verm); b.add(box(X, y + 3.59 * k, z, 4.9 * k, 0.12 * k, 0.42 * k), noir); b.add(box(X, y + 3.71 * k, z, 4.8 * k, 0.14 * k, 0.44 * k), neige); if (y > 0) b.add(box(X, y + 2.8 * k, z + 0.02, 0.42 * k, 0.55 * k, 0.16 * k), noir); if (y > 0) for (let i = 0; i < 15; i++) b.add(sph(0.1 * k, X + (-1.4 + i * 0.2) * k, y + (2.42 - 0.3 * Math.sin((i / 14) * Math.PI)) * k, z + 0.05, 1, 1, 1, 9), mat("corde", { color: "#d9b25a" })); };
  torii(0, 1.4, 1.0); torii(T, ZT - 0.5, 1.15);
  for (const [i0, s0] of [[-2, 0], [5, 0], [11, 0], [17, 0]] as const) for (const s of [-1, 1]) { void s0; const y = i0 < 0 ? 0 : i0 * MARCHE.h, z = i0 < 0 ? 0.9 : -i0 * MARCHE.d, x = X + s * 2.0; b.add(cyl(x, y, z, 0.17, 0.85, 10, 0.12), pierre); b.add(box(x, y + 0.85, z, 0.42, 0.08, 0.42), pierre); nc.add(box(x, y + 0.93, z, 0.27, 0.27, 0.27), glow("toro", "#ffc562", 1.5)); b.add(cyl(x, y + 1.2, z, 0.36, 0.2, 6, 0.06), pierre); b.add(sph(0.3, x, y + 1.33, z, 1, 0.42, 1, 10), neige); }
  // le sanctuaire tout en haut
  b.add(box(X, T, ZT - 5, 4.2, 2.2, 2.6), mat("salle", { color: "#a5462f" })); b.add(box(X, T + 0.1, ZT - 3.66, 1.6, 1.7, 0.06), mat("sporte", { color: "#ffcf7a" })); toit(X, T + 2.2, ZT - 5, 6, 1.9, 4.6, 0.2).forEach((g) => b.add(g, mat("tuile", { color: "#39435e" }))); toit(X, T + 2.4, ZT - 5, 5.9, 1.9, 4.5, 0.3).forEach((g) => b.add(g, neige));
  for (let i = 0; i < 40; i++) { const s = i % 2 ? 1 : -1, z = 5 - r() * 20, x = X + s * (4.3 + r() * 8), y = z < 0 ? Math.min(T, -z / MARCHE.d * MARCHE.h) - 0.6 : -0.1; sapin(b, x, y, z, 1.35 + r() * 1.1); }
  for (let i = 0; i < 7; i++) { const g = new THREE.ConeGeometry(12, 15 + r() * 8, 7); g.translate(X - 36 + i * 12, 4, -42 - r() * 6); nc.add(g, mat("mont" + (i % 2), { color: i % 2 ? "#6f86bd" : "#7f97cc" })); }
  b.build(root); nc.build(root, false);
  return { flocons: neigeTombe(root, 260, [X - 5, X + 5, 0, 8, -8, 6], 0.026) };
};

/** salle d'examen : tableau au fond (z = -3.6), pupitres face au tableau, mur du fond de classe à z = 5 */
export const salleExamen = (root: THREE.Group, X = 200) => {
  const b = new Batch(), nc = new Batch(), bois = mat("pup", () => ({ map: boisTex("pup", "#d3a468", "#9a6a3a") })), alu = mat("alu", { color: "#9fb0c0" });
  nc.add(box(X, -0.2, 0.7, 7, 0.2, 9, 1.4), mat("solcl", () => ({ map: boisTex("cl", "#c8955c", "#8a5e36") }))); nc.add(box(X, 0, -3.7, 7, 3.3, 0.2), mat("murcl", { color: "#f3ead2" })); nc.add(box(X, 0, 5.1, 7, 3.3, 0.2), mat("murcl", { color: "#f3ead2" })); for (const s of [-1, 1]) { nc.add(box(X + s * 3.4, 0, 0.7, 0.2, 3.3, 9), mat("murcl2", { color: "#e6dcc0" })); } nc.add(box(X, 3.3, 0.7, 7, 0.1, 9), mat("plafcl", { color: "#eef0ea" }));
  for (const z of [-1.6, 1.6]) for (const x of [-1.4, 1.4]) nc.add(box(X + x, 3.22, z, 0.4, 0.07, 1.7), glow("neon", "#fff8e8", 1.35)); for (const z of [-3.58, 4.98]) nc.add(box(X, 0, z, 6.7, 0.85, 0.05), mat("lambris", { color: "#7fa08c" }));
  // tableau
  b.add(box(X, 0.95, -3.55, 4.3, 1.75, 0.08), mat("cadret", { color: "#a8764a" })); plan(root, ctex("tableau", 1280, 512, (g, r) => { g.fillStyle = "#2c6650"; g.fillRect(0, 0, 1280, 512); for (let i = 0; i < 24; i++) { g.fillStyle = "rgba(255,255,255,0.045)"; g.beginPath(); g.ellipse(r() * 1280, r() * 512, 150, 30, r() * 0.6, 0, 7); g.fill(); }
    txt(g, "ナマハゲ伝導士", 640, 74, 104, "#ffe27a"); txt(g, "認定試験", 640, 180, 92, "#ffffff"); g.strokeStyle = "#ffffff"; g.lineWidth = 8; g.lineCap = "round"; g.beginPath(); g.ellipse(640, 366, 74, 88, 0, 0, 7); g.moveTo(590, 292); g.lineTo(562, 228); g.lineTo(622, 280); g.moveTo(690, 292); g.lineTo(718, 228); g.lineTo(658, 280); g.moveTo(596, 340); g.lineTo(630, 354); g.moveTo(684, 340); g.lineTo(650, 354); g.moveTo(600, 400); g.lineTo(680, 400); g.lineTo(664, 430); g.lineTo(616, 430); g.closePath(); g.stroke(); g.lineWidth = 6; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(640 + s * 84, 350); g.lineTo(640 + s * 190, 320); g.stroke(); } txt(g, "角", 860, 318, 74, "#ffb0b0"); txt(g, "牙", 418, 318, 74, "#ffb0b0"); txt(g, "60分", 1110, 400, 100, "#ffe27a"); txt(g, "静かに", 180, 400, 82, "#ffffff"); }), X, 1.82, -3.49, 4.1, 1.62);
  b.add(box(X - 1.95, 0, -2.75, 0.8, 1.0, 0.5, 1), bois);
  // mur opposé : masques accrochés, casiers, fenêtres
  for (const s of [-1, 1]) { plan(root, ctex("fenneige", 384, 384, (g, r) => { g.fillStyle = "#a8c8f0"; g.fillRect(0, 0, 384, 384); g.fillStyle = "#7f97cc"; g.beginPath(); g.moveTo(0, 270); g.lineTo(120, 120); g.lineTo(230, 250); g.lineTo(320, 150); g.lineTo(384, 240); g.lineTo(384, 384); g.lineTo(0, 384); g.fill(); g.fillStyle = "#f4f8ff"; g.fillRect(0, 300, 384, 84); for (let i = 0; i < 60; i++) { g.beginPath(); g.arc(r() * 384, r() * 384, 3 + r() * 4, 0, 7); g.fill(); } g.lineWidth = 24; g.strokeStyle = "#e8e4d6"; g.strokeRect(0, 0, 384, 384); g.fillStyle = "#e8e4d6"; g.fillRect(182, 0, 20, 384); }), X + s * 3.28, 1.85, 1.0, 2.2, 1.5, -s * Math.PI / 2); }
  b.add(box(X, 0, 4.75, 4.6, 0.95, 0.45, 1), bois); for (let i = 0; i < 8; i++) for (const y of [0.08, 0.52]) { b.add(box(X - 2.0 + i * 0.57, y, 4.51, 0.48, 0.36, 0.05), mat("casier" + (i % 3), { color: ["#d98a4a", "#5d9a8a", "#d9b25a"][i % 3] })); }
  // pupitres (3 rangs de 3)
  const P: [number, number][] = []; for (const z of [-0.9, 0.6, 2.1]) for (const x of [-1.15, 0, 1.15]) P.push([X + x, z]);
  for (const [x, z] of P) { b.add(box(x, 0.66, z - 0.42, 0.78, 0.05, 0.5, 1), bois); b.add(box(x, 0.5, z - 0.42, 0.7, 0.13, 0.42), alu); for (const sx of [-1, 1]) for (const sz of [-1, 1]) b.add(cyl(x + sx * 0.34, 0, z - 0.42 + sz * 0.2, 0.018, 0.66, 6), alu); b.add(box(x, 0.4, z + 0.12, 0.42, 0.04, 0.4, 1), bois); for (const sx of [-1, 1]) b.add(cyl(x + sx * 0.18, 0, z + 0.12, 0.018, 0.42, 6), alu); b.add(box(x, 0.712, z - 0.42, 0.34, 0.006, 0.26), mat("copie", { color: "#ffffff" })); }
  b.build(root); nc.build(root, false);
  return { P };
};
