// VILLAGE SOUS LA NEIGE (Oga, nuit du 31 décembre) : rue bordée de maisons de bois, maison de mamie au fond (façade à z = X0Z), montagnes, sapins,
// lanternes, kadomatsu, shimenawa, radis qui sèchent, jizō, bonhomme de neige. La rue va de z = 14 à z = -5 ; tout est décalé de X en x.
import * as THREE from "three";
import { Batch, box, cyl, rod, ctex, mat, glow, rng, M4 } from "../moteur/geo";
import { JP, txt, sph, plan, vert, toit, pignon, sapin, neigeTombe, boisTex } from "./commun";
export const FACADE = -5;
const shojiTex = () => ctex("vshoji", 256, 256, (g) => { g.fillStyle = "#ffd894"; g.fillRect(0, 0, 256, 256); g.fillStyle = "rgba(255,255,255,0.35)"; g.fillRect(30, 30, 196, 120); g.fillStyle = "#4a3024"; for (let i = 0; i <= 4; i++) { g.fillRect(i * 62, 0, 9, 256); g.fillRect(0, i * 62, 256, 9); } });
const neigeSol = () => ctex("nsol", 1024, 1024, (g, r) => { g.fillStyle = "#e8f0fc"; g.fillRect(0, 0, 1024, 1024); for (let i = 0; i < 90; i++) { g.fillStyle = r() < 0.5 ? "rgba(255,255,255,0.8)" : "rgba(176,198,232,0.35)"; g.beginPath(); g.ellipse(r() * 1024, r() * 1024, 30 + r() * 90, 8 + r() * 20, r() * 0.6 - 0.3, 0, 7); g.fill(); } });
const chemin = () => ctex("chemin", 512, 1024, (g, r) => { g.fillStyle = "#c3d2ea"; g.fillRect(0, 0, 512, 1024); for (let i = 0; i < 70; i++) { g.fillStyle = "rgba(120,142,186,0.55)"; const x = 90 + r() * 330, y = r() * 1024; g.beginPath(); g.ellipse(x, y, 13, 24, 0.2, 0, 7); g.fill(); } g.fillStyle = "rgba(255,255,255,0.6)"; for (let i = 0; i < 26; i++) { g.beginPath(); g.ellipse(r() * 512, r() * 1024, 40, 9, 0, 0, 7); g.fill(); } });
const mursB = () => boisTex("facade", "#7a5238", "#3f2618");
export const village = (root: THREE.Group, X = 0) => {
  const b = new Batch(), nc = new Batch(), r = rng(12);
  const neige = mat("neige", { color: "#f4f8ff" }), bois = mat("boisf", { color: "#4a3024" }), mur = mat("murf", () => ({ map: mursB() })), platre = mat("platre", { color: "#efe6d2" });
  nc.add(box(X, -0.2, 2, 60, 0.2, 60, 5), mat("nsol", () => ({ map: neigeSol() })));
  nc.add(box(X, -0.185, 4.6, 3.0, 0.2, 19.4), mat("chemin", () => ({ map: chemin() })));
  const talus = (x: number, z: number, w: number, h: number, d: number) => b.add(sph(1, x, 0, z, w, h, d, 16), neige);
  // montagnes tout autour + forêt
  for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2, R = 42 + r() * 6, h = 11 + r() * 9; const g = new THREE.ConeGeometry(11 + r() * 5, h, 7); g.translate(X + Math.cos(a) * R, h / 2 - 1, 2 + Math.sin(a) * R); nc.add(g, mat("mont" + (i % 2), { color: i % 2 ? "#6f86bd" : "#7f97cc" })); const g2 = new THREE.ConeGeometry(4.6, h * 0.36, 7); g2.translate(X + Math.cos(a) * R, h * 0.84 - 0.7, 2 + Math.sin(a) * R); nc.add(g2, neige); }
  for (let i = 0; i < 40; i++) { const a = r() * 6.283, R = 20 + r() * 9; sapin(b, X + Math.cos(a) * R, -0.1, 2 + Math.sin(a) * R, 1.3 + r() * 0.9); }
  // ---- maison : façade vers +z (o = 0) ou vers la rue
  const maison = (cx: number, z: number, s: number, i: number) => { // maisons latérales, façade vers le centre
    const w = 4.0, d = 4.6, h = 2.5, c = i % 2 ? mur : platre;
    b.add(box(cx, 0, z, w, h, d, 2), c); b.add(box(cx, 0, z, w + 0.06, 0.55, d + 0.06, 2), mur);
    for (const zz of [-1, 1]) b.add(box(cx - s * w / 2, 0, z + zz * d / 2, 0.16, h, 0.16), bois);
    const parts = toit(cx, h, z, w + 1.3, 1.7, d + 1.4, 0.16); parts.forEach((g) => b.add(g, mat("tuile", { color: "#39435e" })));
    toit(cx, h + 0.16, z, w + 1.2, 1.7, d + 1.3, 0.34).forEach((g) => b.add(g, neige));
    for (const q of [-1, 1]) b.add(pignon(cx + q * (w / 2), h, z, 1.6, d, q), c);
    for (const zz of [-1.15, 1.0]) { nc.add(box(cx - s * (w / 2 + 0.03), 0.75, z + zz, 0.06, 1.15, 1.3), glow("shojiv", "#ffffff", 1.0, shojiTex())); b.add(box(cx - s * (w / 2 + 0.05), 0.66, z + zz, 0.16, 0.09, 1.5), bois); b.add(box(cx - s * (w / 2 + 0.1), 1.95, z + zz, 0.5, 0.07, 1.6), bois); b.add(box(cx - s * (w / 2 + 0.1), 2.02, z + zz, 0.5, 0.1, 1.6), neige); }
    for (let k = 0; k < 9; k++) b.add(cyl(cx - s * (w / 2 + 0.62), h - 0.25 - (k % 3) * 0.07, z - d / 2 + 0.3 + k * 0.5, 0.004, 0.3 + (k % 3) * 0.07, 6, 0.035), mat("glace", { color: "#cfe6ff" }));
    talus(cx - s * (w / 2 + 0.5), z - 0.2, 0.55, 0.42, 2.3);
  };
  [[9.2, 0], [3.4, 1], [-2.2, 2]].forEach(([z, i]) => { maison(X - 4.9, z, -1, i); maison(X + 4.9, z + 0.4, 1, i + 1); });
  // enseignes et lanternes des maisons
  plan(root, vert("sake", "地酒", "#2a5f7c"), X - 2.72, 1.9, 6.7, 0.42, 1.2, Math.PI / 2, { double: true }); plan(root, vert("sakana", "魚屋", "#c0353a"), X + 2.72, 1.9, 7.1, 0.42, 1.2, -Math.PI / 2, { double: true });
  // poteaux électriques et fils
  for (const z of [6.4, -0.6]) { b.add(cyl(X + 2.45, 0, z, 0.09, 5.4, 10, 0.07), mat("poteau", { color: "#6b6470" })); b.add(box(X + 2.45, 4.9, z, 1.3, 0.09, 0.09), bois); nc.add(sph(0.16, X + 2.1, 3.55, z), glow("lampad", "#fff0c4", 1.5)); b.add(cyl(X + 2.1, 3.62, z, 0.32, 0.18, 14, 0.06), mat("abat", { color: "#3a6f6a" })); }
  for (const dx of [-0.5, 0, 0.5]) nc.add(rod([X + 2.45 + dx, 5.0, 14], [X + 2.45 + dx, 5.0, -5], 0.012), mat("fil", { color: "#2b2b36" }));
  // ---- maison de mamie, façade à z = FACADE, porte coulissante au centre (largeur 1.9)
  const Z = FACADE, W = 7.6, H = 2.75;
  for (const s of [-1, 1]) { b.add(box(X + s * (0.95 + (W / 2 - 0.95) / 2), 0, Z - 0.1, W / 2 - 0.95, H, 0.2, 2), platre); b.add(box(X + s * (0.95 + (W / 2 - 0.95) / 2), 0, Z + 0.02, W / 2 - 0.95, 0.75, 0.06, 2), mur); for (const xx of [1.0, W / 2]) b.add(box(X + s * xx, 0, Z + 0.03, 0.17, H, 0.17), bois); }
  b.add(box(X, 2.25, Z - 0.02, W, 0.18, 0.2), bois); b.add(box(X, 2.43, Z - 0.1, 1.9, 0.34, 0.2), platre); b.add(box(X, 0, Z - 3.2, W, H, 0.2), platre); for (const s of [-1, 1]) { b.add(box(X + s * W / 2, 0, Z - 1.6, 0.2, H, 3.2, 2), platre); b.add(pignon(X + s * W / 2, H, Z - 1.6, 2.2, 3.6, s), platre); }
  toit(X, H, Z - 1.3, W + 1.6, 2.5, 6.0, 0.22).forEach((g) => b.add(g, mat("chaume", { color: "#8a6b48" })));
  toit(X, H + 0.2, Z - 1.3, W + 1.5, 2.5, 5.9, 0.42).forEach((g) => b.add(g, neige));
  for (let k = 0; k < 17; k++) b.add(cyl(X - 4 + k * 0.5, H - 0.22 - (k % 4) * 0.07, Z + 1.66, 0.004, 0.24 + (k % 4) * 0.07, 6, 0.035), mat("glace", { color: "#cfe6ff" }));
  nc.add(box(X - 2.35, 0.95, Z + 0.06, 1.5, 1.15, 0.05), glow("shojiv", "#ffffff", 1.0, shojiTex())); nc.add(box(X + 2.35, 0.95, Z + 0.06, 1.5, 1.15, 0.05), glow("shojiv", "#ffffff", 1.0, shojiTex()));
  for (const s of [-1, 1]) { b.add(box(X + s * 2.35, 0.86, Z + 0.1, 1.7, 0.09, 0.2), bois); b.add(box(X + s * 2.35, 2.1, Z + 0.1, 1.7, 0.09, 0.2), bois); }
  // intérieur visible quand la porte s'ouvre : lumière chaude
  plan(root, ctex("dedanst", 768, 640, (g) => { const d = g.createRadialGradient(384, 200, 40, 384, 300, 520); d.addColorStop(0, "#ffd894"); d.addColorStop(1, "#d98a48"); g.fillStyle = d; g.fillRect(0, 0, 768, 640); g.fillStyle = "#7a4a2c"; g.fillRect(0, 60, 768, 34); for (const x of [40, 236, 500, 700]) g.fillRect(x, 0, 26, 640); g.fillStyle = "#fff1cf"; g.fillRect(268, 150, 226, 400); g.fillStyle = "#9a6a42"; for (let i = 0; i <= 3; i++) g.fillRect(264 + i * 75, 150, 9, 400); for (let i = 0; i <= 5; i++) g.fillRect(264, 150 + i * 79, 232, 9); // shoji du couloir
    g.fillStyle = "#5a7a8c"; g.fillRect(560, 170, 90, 190); g.fillStyle = "#c0353a"; g.fillRect(590, 190, 80, 200); g.fillStyle = "#3a2a22"; g.fillRect(540, 158, 150, 14); // manteaux
    g.fillStyle = "#fbf4e2"; g.fillRect(96, 150, 104, 250); txt(g, "福", 148, 270, 92, "#c0281f"); g.fillStyle = "#fff6d8"; g.beginPath(); g.ellipse(384, 62, 60, 40, 0, 0, 7); g.fill(); }), X, 1.38, Z - 2.85, 3.4, 2.75); nc.add(box(X, 0.005, Z - 1.5, 1.9, 0.05, 3), mat("parquet", { color: "#b07a4a" }));
  b.add(box(X - 0.75, 0, Z - 2.7, 0.8, 1.0, 0.35), mat("getabako", { color: "#8b5a2b" })); b.add(sph(0.16, X - 0.75, 1.14, Z - 2.7), mat("vase", { color: "#2e6e8e" }));
  // portes coulissantes
  const porteTex = ctex("portev", 256, 512, (g) => { g.fillStyle = "#6b4630"; g.fillRect(0, 0, 256, 512); g.fillStyle = "#ffdf9f"; for (let y = 0; y < 5; y++) for (let x = 0; x < 3; x++) g.fillRect(20 + x * 76, 20 + y * 66, 64, 54); g.fillStyle = "#4a3024"; g.fillRect(16, 360, 224, 132); g.fillStyle = "#5a3b28"; for (let i = 0; i < 5; i++) g.fillRect(24 + i * 44, 368, 34, 116); });
  const portes = [-1, 1].map((s) => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.98, 2.25, 0.07), mat("portev", () => ({ map: porteTex }))); m.position.set(X + s * 0.48, 1.125, Z - 0.02 - (s > 0 ? 0.08 : 0)); m.receiveShadow = true; root.add(m); return { m, s }; });
  // shimenawa au-dessus de la porte, plaque, kadomatsu, lanternes
  for (let i = 0; i < 14; i++) b.add(sph(0.1, X - 0.95 + i * 0.146, 2.42 - 0.12 * Math.sin((i / 13) * Math.PI), Z + 0.2, 1, 0.9 + 0.35 * Math.sin((i / 13) * Math.PI), 0.9, 10), mat("corde", { color: "#d9b25a" }));
  const shide = ctex("shide", 64, 128, (g) => { g.fillStyle = "#ffffff"; g.beginPath(); g.moveTo(16, 0); g.lineTo(44, 0); g.lineTo(44, 40); g.lineTo(60, 40); g.lineTo(60, 84); g.lineTo(40, 84); g.lineTo(40, 128); g.lineTo(10, 128); g.lineTo(10, 78); g.lineTo(28, 78); g.lineTo(28, 44); g.lineTo(16, 44); g.fill(); });
  for (const x of [-0.6, -0.2, 0.2, 0.6]) { const m = plan(root, shide, X + x, 2.06, Z + 0.24, 0.15, 0.32, 0, { double: true }); (m.material as THREE.MeshBasicMaterial).alphaTest = 0.5; }
  for (const s of [-1, 1]) {
    const kx = X + s * 1.42, kz = Z + 0.55; b.add(cyl(kx, 0, kz, 0.24, 0.42, 16), mat("osier", { color: "#c08a4a" })); b.add(cyl(kx, 0.16, kz, 0.25, 0.05, 16), mat("corde", { color: "#d9b25a" }));
    [[0, 1.15], [-0.11, 0.9], [0.11, 0.8]].forEach(([dx, h], i) => { b.add(cyl(kx + dx, 0.3, kz + (i ? 0.08 : -0.03), 0.065, h, 12), mat("bambou", { color: "#7fb04a" })); b.add(cyl(kx + dx, 0.3 + h, kz + (i ? 0.08 : -0.03), 0.055, 0.02, 12), mat("bambou2", { color: "#e8edb8" })); });
    for (let i = 0; i < 7; i++) b.add(sph(0.12, kx + 0.2 * Math.cos(i * 0.9), 0.5 + (i % 3) * 0.1, kz + 0.2 * Math.sin(i * 0.9), 1, 0.7, 1, 8), mat("pin", { color: "#2f7a4a" })); b.add(sph(0.05, kx, 0.55, kz + 0.27), mat("rougeb", { color: "#d8322c" }));
    b.add(sph(0.2, X + s * 1.32, 1.85, Z + 0.32, 1, 1.25, 1), glow("lantr" + (s > 0), s > 0 ? "#ff8a4a" : "#ff8a4a", 1.25)); for (const y of [1.58, 2.08]) b.add(cyl(X + s * 1.32, y, Z + 0.32, 0.12, 0.05, 14), bois);
  }
  plan(root, ctex("plaque", 256, 96, (g) => { g.fillStyle = "#c79a62"; g.fillRect(0, 0, 256, 96); g.strokeStyle = "#4a3024"; g.lineWidth = 8; g.strokeRect(4, 4, 248, 88); txt(g, "佐藤", 128, 50, 66); }), X + 1.17, 1.32, Z + 0.13, 0.32, 0.13);
  // radis qui sèchent sur une perche, tas de bois, pelle, luge
  b.add(rod([X - 3.5, 2.0, Z + 1.0], [X - 1.8, 2.0, Z + 1.0], 0.035), bois); for (const x of [-3.45, -1.85]) b.add(cyl(X + x, 0, Z + 1.0, 0.045, 2.1, 8), bois);
  for (let i = 0; i < 8; i++) { const x = X - 3.3 + i * 0.19; b.add(cyl(x, 1.35, Z + 1.0, 0.02, 0.55, 10, 0.055), mat("daikon", { color: "#f3ecd2" })); b.add(cyl(x, 1.88, Z + 1.0, 0.03, 0.14, 6, 0.07), mat("fane", { color: "#6f9a3f" })); }
  for (let j = 0; j < 4; j++) for (let i = 0; i < 6 - (j % 2); i++) { const g = new THREE.CylinderGeometry(0.1, 0.1, 0.6, 9); g.rotateX(Math.PI / 2); g.translate(X + 2.0 + i * 0.21 + (j % 2) * 0.1, 0.12 + j * 0.18, Z + 0.5); b.add(g, mat("buche" + ((i + j) % 2), { color: (i + j) % 2 ? "#a97848" : "#8f6238" })); } b.add(box(X + 2.52, 0.82, Z + 0.5, 1.5, 0.1, 0.7), neige);
  b.add(rod([X + 3.5, 0.1, Z + 0.9], [X + 3.35, 1.5, Z + 0.4], 0.025), bois); b.add(box(X + 3.5, 0, Z + 0.95, 0.4, 0.5, 0.05), mat("pelle", { color: "#d8322c" }));
  // jizō avec bonnet et neige, bonhomme de neige, boîte aux lettres
  for (const [x, z] of [[-2.15, 1.1], [-2.15, 0.6]] as const) { b.add(cyl(X + x, 0, z, 0.2, 0.62, 14, 0.15), mat("pierre", { color: "#8f94a4" })); b.add(sph(0.17, X + x, 0.77, z), mat("pierre", { color: "#8f94a4" })); b.add(sph(0.18, X + x, 0.84, z, 1, 0.62, 1), mat("rougeb", { color: "#d8322c" })); b.add(sph(0.15, X + x, 0.95, z, 1, 0.5, 1), neige); b.add(cyl(X + x, 0.42, z, 0.21, 0.16, 14, 0.17), mat("rougeb", { color: "#d8322c" })); }
  { const x = X + 2.1, z = 2.4; b.add(sph(0.42, x, 0.34, z), neige); b.add(sph(0.3, x, 0.92, z), neige); for (const s of [-1, 1]) b.add(sph(0.035, x + s * 0.1, 0.98, z + 0.28), mat("noir", { color: "#241726" })); const g = new THREE.ConeGeometry(0.045, 0.24, 8); g.rotateX(Math.PI / 2); g.translate(x, 0.9, z + 0.4); b.add(g, mat("carotte", { color: "#f07f2a" })); b.add(cyl(x, 1.16, z, 0.2, 0.2, 14, 0.16), mat("seau", { color: "#3f6fb5" })); }
  b.add(cyl(X - 2.2, 0, 4.3, 0.2, 1.1, 18), mat("poste", { color: "#d8322c" })); b.add(sph(0.23, X - 2.2, 1.1, 4.3, 1, 0.5, 1), mat("poste", { color: "#d8322c" })); b.add(sph(0.23, X - 2.2, 1.2, 4.3, 1, 0.35, 1), neige); b.add(box(X - 2.2, 0.82, 4.49, 0.22, 0.05, 0.05), mat("noir", { color: "#241726" }));
  for (const [x, z, w, h, d] of [[-2.6, 6.6, 0.7, 0.5, 1.2], [2.5, 9.5, 0.7, 0.6, 1.4], [-2.4, -2.6, 0.7, 0.55, 1.0], [2.5, -2.4, 0.6, 0.5, 1.0], [-3.6, Z + 0.7, 0.8, 0.5, 0.6], [3.9, Z + 1.2, 0.9, 0.6, 0.8], [-1.9, 12, 0.9, 0.5, 1.2]]) talus(X + x, z, w, h, d);
  // lune
  nc.add(sph(3.2, X - 15, 27, -46), glow("lune", "#fff3cf", 1.05));
  b.build(root); nc.build(root, false);
  const flocons = neigeTombe(root, 420, [X - 6, X + 6, 0, 7, -5, 15]);
  void M4; void JP;
  return { portes, flocons, ouvre: (k: number) => portes.forEach(({ m, s }) => (m.position.x = X + s * (0.48 + 0.9 * k))) };
};
