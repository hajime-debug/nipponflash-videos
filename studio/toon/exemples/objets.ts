// Objets du supermarché, tous construits en code (aucune image, aucun modèle téléchargé).
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { Batch, box, cyl, rod, ctex, mat, V, rng } from "../moteur/geo";

const sph = (r: number, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1, seg = 20) => { const g = new THREE.SphereGeometry(r, seg, Math.round(seg * 0.7)); g.scale(sx, sy, sz); g.translate(x, y, z); return g; };
/** boule froissée (salade, chou) */
const ruffle = (r: number, seed: number, amp = 0.16) => {
  const g = new THREE.SphereGeometry(r, 64, 40), p = g.attributes.position, v = new THREE.Vector3(), a = seed * 1.7;
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i).normalize();
    const th = Math.atan2(v.z, v.x), side = Math.sqrt(Math.max(0, 1 - v.y * v.y)), top = Math.max(0, v.y);
    // grosses feuilles qui se chevauchent, puis le bord frisé, surtout en haut
    const leaf = Math.abs(Math.sin(th * 3.5 + a + v.y * 2.2)) * 0.9 - 0.45, frill = Math.sin(th * 17 + a * 2 + v.y * 11) * 0.22 * (0.3 + top);
    const n = Math.sin(th * 7 + a + v.y * 3) * (0.35 + 0.65 * side) * 0.6 + 0.3 * Math.sin(th * 3 - a + v.y * 6) + 0.9 * leaf * side + frill;
    v.multiplyScalar(r * (1 + amp * n)); p.setXYZ(i, v.x, v.y * 0.86, v.z);
  }
  g.computeVertexNormals(); return g;
};
/** banane : courbe en croissant dans le plan XY, la queue à l'origine */
const bananaCurve = (L: number) => (u: number) => new THREE.Vector3(L * u, 0.06 + 0.11 * (u - 0.45) ** 2 - 0.022 - 0.06 * u * (1 - u), 0);
/** un doigt de banane : section à cinq pans, effilé aux deux bouts */
const bananaFinger = (L: number, R: number) => {
  const P = bananaCurve(L), N = 22, M = 5, pos: number[] = [], idx: number[] = [], B = new THREE.Vector3(0, 0, 1);
  const rad = (u: number) => R * (0.28 + 0.72 * Math.pow(Math.sin(Math.PI * Math.min(1, Math.max(0, 0.04 + 0.92 * u))), 0.55));
  for (let i = 0; i <= N; i++) {
    const u = i / N, c = P(u), T = P(Math.min(1, u + 0.01)).sub(P(Math.max(0, u - 0.01))).normalize(), Nn = new THREE.Vector3().crossVectors(B, T).normalize();
    for (let j = 0; j < M; j++) { const a = (j / M) * Math.PI * 2 + 0.3, o = Nn.clone().multiplyScalar(Math.cos(a)).add(B.clone().multiplyScalar(Math.sin(a))).multiplyScalar(rad(u)); pos.push(c.x + o.x, c.y + o.y, c.z + o.z); }
  }
  for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { const a = i * M + j, b = i * M + ((j + 1) % M), c2 = (i + 1) * M + j, d = (i + 1) * M + ((j + 1) % M); idx.push(a, c2, b, b, c2, d); }
  const s0 = pos.length / 3, e0 = P(0); pos.push(e0.x, e0.y, e0.z); const s1 = s0 + 1, e1 = P(1); pos.push(e1.x, e1.y, e1.z);
  for (let j = 0; j < M; j++) { idx.push(s0, j, (j + 1) % M); idx.push(s1, N * M + ((j + 1) % M), N * M + j); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g.toNonIndexed();
};
export const GEO = {
  apple: () => { const g = sph(0.1, 0, 0.09, 0, 1, 0.92, 1); return g; },
  ball: (r = 0.1, sy = 0.95) => sph(r, 0, r * sy, 0, 1, sy, 1),
  salad: (s = 1) => { const g = ruffle(0.19, s); g.translate(0, 0.15, 0); return g; },
  /** carotte couchée le long de X : épaule arrondie à -X (côté fanes), pointe effilée à +X */
  carrot: () => {
    const L = 0.42, R = 0.055, N = 18, pts: THREE.Vector2[] = [new THREE.Vector2(0.0001, -L / 2)];
    for (let i = 1; i <= N; i++) { const u = i / N, body = 0.1 + 0.9 * Math.pow(u, 0.7), cap = u > 0.86 ? Math.sqrt(Math.max(0, 1 - ((u - 0.86) / 0.14) ** 2)) : 1; pts.push(new THREE.Vector2(Math.max(0.0001, R * body * (u > 0.86 ? 0.35 + 0.65 * cap : 1)), -L / 2 + L * u)); }
    pts.push(new THREE.Vector2(0.0001, L / 2));
    const g = new THREE.LatheGeometry(pts, 12); g.rotateZ(Math.PI / 2); g.translate(0, 0.055, 0); return g;
  },
  /** fanes de la carotte (à poser avec les mêmes matrices que GEO.carrot) */
  carrotTop: () => {
    const parts: THREE.BufferGeometry[] = [];
    for (const [a, b, l] of [[0, 0.5, 0.17], [0.55, 0.35, 0.14], [-0.55, 0.4, 0.15], [0.25, -0.2, 0.12], [-0.3, -0.15, 0.12]] as const) {
      const g = new THREE.ConeGeometry(0.018, l, 5); g.translate(0, l / 2, 0); g.rotateZ(Math.PI / 2 - 0.35 * b); g.rotateY(a * 0.6); g.translate(-0.2, 0.055, 0); parts.push(g);
    }
    return mergeGeometries(parts.map((g) => g.toNonIndexed()), false)!;
  },
  /** régime de quatre bananes en éventail, la queue au centre (x = 0), courbées vers le haut */
  banana: () => {
    const fingers: THREE.BufferGeometry[] = [];
    for (let k = 0; k < 4; k++) { const g = bananaFinger(0.3, 0.036); g.rotateX(-0.12 + 0.08 * k); g.rotateY((k - 1.5) * 0.3); g.translate(0, 0.012 * k, 0); fingers.push(g); }
    const m = mergeGeometries(fingers, false)!; m.translate(-0.13, 0.04, 0); return m;
  },
  /** bouts bruns des bananes et la queue commune (mêmes matrices que GEO.banana) */
  bananaTips: () => {
    const parts: THREE.BufferGeometry[] = [];
    for (let k = 0; k < 4; k++) { const ang = (k - 1.5) * 0.3, c = bananaCurve(0.3)(1); const g = sph(0.013, c.x, c.y, c.z, 1, 1, 1, 8); g.rotateX(-0.12 + 0.08 * k); g.rotateY(ang); g.translate(0, 0.012 * k, 0); parts.push(g); }
    const st = new THREE.CylinderGeometry(0.016, 0.022, 0.06, 7); st.rotateZ(Math.PI / 2); st.translate(-0.025, 0.09, 0); parts.push(st);
    const m = mergeGeometries(parts.map((g) => (g.index ? g.toNonIndexed() : g)), false)!; m.translate(-0.13, 0.04, 0); return m;
  },
};
/** feuilles de salade : bords de feuilles festonnés et nervures, en gris clair (la couleur vient de l'objet) */
export const leafTex = () => ctex("leafveins", 1024, 512, (g) => {
  g.fillStyle = "#e6e6e6"; g.fillRect(0, 0, 1024, 512);
  g.strokeStyle = "#ffffff"; g.lineWidth = 7; g.lineCap = "round";
  for (let i = 0; i < 21; i++) { const x = (i + 0.5) * 1024 / 21; g.beginPath(); g.moveTo(x, 512); g.quadraticCurveTo(x + 18, 300, x - 6, 70); g.stroke(); }
  g.strokeStyle = "#8f8f8f"; g.lineWidth = 9;
  [[70, 0], [150, 0.5], [235, 0.25], [320, 0.75]].forEach(([y, o]) => { const n = 7, w = 1024 / n; g.beginPath(); for (let i = -1; i <= n; i++) { const x0 = (i + o) * w; g.moveTo(x0, y + 26); g.quadraticCurveTo(x0 + w / 2, y - 34, x0 + w, y + 26); } g.stroke(); });
});
const CLIP = (g: CanvasRenderingContext2D, x: number, y: number, r: number, col: string) => { g.fillStyle = col; g.beginPath(); g.ellipse(x, y, r, r * 0.72, 0.4, 0, 7); g.fill(); };
/** face d'un paquet de chips (dessin sans marque) */
export const chipsTex = (k: number) => ctex("chips" + k, 256, 340, (g) => {
  const [a, b, c] = [["#d8342f", "#ffd23d", "#fff2c9"], ["#f0a21e", "#c2341f", "#fff2c9"], ["#2f7fc4", "#ffd23d", "#eaf6ff"], ["#4f9a3d", "#ffe36b", "#f7ffe0"], ["#8a3fa6", "#ffc23d", "#fbe6ff"]][k % 5];
  g.fillStyle = a; g.fillRect(0, 0, 256, 340);
  g.fillStyle = b; g.beginPath(); g.moveTo(0, 120); for (let i = 0; i <= 8; i++) g.lineTo(i * 32, 120 + (i % 2 ? 22 : -8)); g.lineTo(256, 250); for (let i = 8; i >= 0; i--) g.lineTo(i * 32, 250 + (i % 2 ? 22 : -8)); g.fill();
  g.strokeStyle = "#241726"; g.lineWidth = 6;
  for (const [x, y, r] of [[92, 175, 44], [160, 195, 48], [128, 150, 40]] as const) { CLIP(g, x, y, r, "#f3c65a"); g.beginPath(); g.ellipse(x, y, r, r * 0.72, 0.4, 0, 7); g.stroke(); CLIP(g, x - 8, y - 6, r * 0.45, "#ffe9a8"); }
  g.fillStyle = c; for (let i = 0; i < 9; i++) { g.fillRect(i * 30, 0, 15, 22); g.fillRect(i * 30, 318, 15, 22); }
});
export const bagGeo = () => {
  const g = new THREE.PlaneGeometry(0.3, 0.4, 10, 12), p = g.attributes.position;
  const bulge = (x: number, y: number) => 0.075 * Math.pow(Math.max(0, 1 - (x / 0.15) ** 2), 0.6) * Math.pow(Math.max(0, 1 - (y / 0.2) ** 4), 0.7);
  for (let i = 0; i < p.count; i++) p.setZ(i, bulge(p.getX(i), p.getY(i)));
  g.computeVertexNormals();
  const b = g.clone(); b.rotateY(Math.PI);
  const m = mergeGeometries([g, b], false)!; m.translate(0, 0.2, 0); return m;
};
const group = (f: (b: Batch) => void) => { const g = new THREE.Group(), b = new Batch(); f(b); b.build(g); return g; };
export const ITEM: Record<string, () => THREE.Group> = {
  apple: () => group((b) => { b.add(GEO.apple(), mat("red", { color: "#d3302f" })); b.add(cyl(0, 0.17, 0, 0.012, 0.07, 6), mat("bark", { color: "#6b4426" })); }),
  tomato: () => group((b) => { b.add(sph(0.11, 0, 0.09, 0, 1, 0.82, 1), mat("tomato", { color: "#e5452b" })); for (let i = 0; i < 5; i++) { const g = new THREE.ConeGeometry(0.022, 0.09, 5); g.rotateZ(Math.PI / 2); g.translate(0.045, 0, 0); g.rotateY((i * 6.283) / 5); g.translate(0, 0.178, 0); b.add(g, mat("leaf", { color: "#3f8f3a" })); } }),
  salad: () => group((b) => { b.add(GEO.salad(2), mat("salad", () => ({ color: "#86c445", map: leafTex() }))); }),
  broccoli: () => group((b) => { b.add(cyl(0, 0, 0, 0.05, 0.16, 12, 0.07), mat("stem", { color: "#a9cf6f" })); for (const [x, y, z, r] of [[0, 0.24, 0, 0.1], [0.09, 0.2, 0.02, 0.085], [-0.09, 0.2, 0.01, 0.085], [0.02, 0.2, 0.09, 0.085], [-0.02, 0.2, -0.09, 0.085], [0.05, 0.27, 0.05, 0.07], [-0.05, 0.27, -0.04, 0.07]] as const) b.add(sph(r, x, y, z, 1, 0.9, 1, 14), mat("broc", { color: "#3f8a3c" })); }),
  carrot: () => group((b) => { b.add(GEO.carrot(), mat("carrot", { color: "#ee7a1c" })); b.add(GEO.carrotTop(), mat("leaf", { color: "#3f8f3a" })); }),
  chips: () => { const g = new THREE.Group(), m = new THREE.Mesh(bagGeo(), mat("bag0", () => ({ map: chipsTex(0) }))); m.castShadow = m.receiveShadow = true; g.add(m); return g; },
  chips2: () => { const g = new THREE.Group(), m = new THREE.Mesh(bagGeo(), mat("bag2", () => ({ map: chipsTex(2) }))); m.castShadow = m.receiveShadow = true; g.add(m); return g; },
  donut: () => group((b) => { const g = new THREE.TorusGeometry(0.12, 0.065, 14, 26); g.rotateX(Math.PI / 2); g.translate(0, 0.065, 0); b.add(g, mat("dough", { color: "#d79a52" })); const h = new THREE.TorusGeometry(0.12, 0.062, 14, 26); h.rotateX(Math.PI / 2); h.scale(1, 0.75, 1); h.translate(0, 0.088, 0); b.add(h, mat("pinkice", { color: "#f07fae" })); }),
  cake: () => group((b) => { b.add(cyl(0, 0, 0, 0.3, 0.16, 32), mat("sponge", { color: "#e8c07a" })); b.add(cyl(0, 0.16, 0, 0.31, 0.05, 32), mat("cream", { color: "#fff4e2" })); b.add(cyl(0, 0.21, 0, 0.3, 0.15, 32), mat("sponge", { color: "#e8c07a" })); b.add(cyl(0, 0.36, 0, 0.32, 0.08, 32), mat("pinkice", { color: "#f07fae" })); for (let i = 0; i < 8; i++) b.add(sph(0.045, Math.cos(i * 0.785) * 0.24, 0.47, Math.sin(i * 0.785) * 0.24), mat("red", { color: "#d3302f" })); }),
  choco: () => group((b) => { b.add(cyl(0, 0, 0, 0.3, 0.3, 32), mat("choc", { color: "#6b3a23" })); b.add(cyl(0, 0.3, 0, 0.32, 0.07, 32), mat("chocd", { color: "#4a2517" })); for (let i = 0; i < 7; i++) b.add(sph(0.05, Math.cos(i * 0.9) * 0.23, 0.4, Math.sin(i * 0.9) * 0.23), mat("cream", { color: "#fff4e2" })); }),
  cupcake: () => group((b) => { b.add(cyl(0, 0, 0, 0.075, 0.12, 14, 0.1), mat("cup", { color: "#57a3c9" })); b.add(sph(0.115, 0, 0.14, 0, 1, 0.65, 1), mat("cream", { color: "#fff4e2" })); b.add(sph(0.075, 0, 0.22, 0, 1, 0.7, 1), mat("cream", { color: "#fff4e2" })); b.add(sph(0.035, 0, 0.29, 0), mat("red", { color: "#d3302f" })); }),
  saucisson: () => group((b) => { const g = new THREE.CapsuleGeometry(0.075, 0.42, 8, 18); g.translate(0, 0.285, 0); b.add(g, mat("sauc", () => ({ map: ctex("sauc", 256, 256, (c, r) => { c.fillStyle = "#9c5440"; c.fillRect(0, 0, 256, 256); for (let i = 0; i < 420; i++) { c.fillStyle = r() < 0.6 ? "rgba(244,232,220,0.55)" : "rgba(98,40,32,0.5)"; c.beginPath(); c.ellipse(r() * 256, r() * 256, 3 + r() * 9, 2 + r() * 5, r() * 3, 0, 7); c.fill(); } }) }))); for (const y of [0.1, 0.2, 0.3, 0.4]) { const t = new THREE.TorusGeometry(0.078, 0.009, 6, 20); t.rotateX(Math.PI / 2); t.translate(0, y + 0.03, 0); b.add(t, mat("string", { color: "#f3e7cf" })); } }),
  milk: () => group((b) => {
    const w = 0.11, h = 0.3, m = mat("milkside", () => ({ map: ctex("milkside", 256, 512, (g) => { g.fillStyle = "#fbfdff"; g.fillRect(0, 0, 256, 512); g.fillStyle = "#3b82d6"; g.beginPath(); g.moveTo(0, 360); g.bezierCurveTo(70, 310, 180, 420, 256, 350); g.lineTo(256, 512); g.lineTo(0, 512); g.fill(); g.fillStyle = "#1f4f97"; g.font = '900 96px "Titre","Arial Black"'; g.textAlign = "center"; g.fillText("LAIT", 128, 190); }) }));
    b.add(box(0, 0, 0, w * 2, h, w * 2), m);
    const roof = new THREE.BufferGeometry(); // toit en pignon
    const A = V(-w, h, w), B = V(w, h, w), C = V(w, h, -w), D = V(-w, h, -w), E = V(-w, h + 0.12, 0), F = V(w, h + 0.12, 0);
    const pts = [A, B, F, A, F, E, C, D, E, C, E, F, B, C, F, D, A, E]; roof.setAttribute("position", new THREE.Float32BufferAttribute(pts.flatMap((p) => [p.x, p.y, p.z]), 3)); roof.computeVertexNormals();
    b.add(roof, mat("milkroof", { color: "#3b82d6", side: THREE.DoubleSide })); b.add(box(0, h + 0.11, 0, w * 2, 0.06, 0.03), mat("milkroof", { color: "#3b82d6", side: THREE.DoubleSide }));
  }),
};
/** caddie : avance vers +z local, poignée en z = 0, origine au sol sous la poignée */
export const caddie = () => {
  const g = new THREE.Group(), b = new Batch(), chrome = mat("chrome", { color: "#b9c3cf" }), red = mat("handle", { color: "#d8342f" }), dark = mat("rubber", { color: "#39333f" });
  const L = 1.0, W0 = 0.27, W1 = 0.24, y0 = 0.5, y1 = 0.98;
  const bar = (a: [number, number, number], c: [number, number, number], r = 0.013) => b.add(rod(a, c, r, 8), chrome);
  for (const s of [-1, 1]) {
    bar([s * W0, y1, 0.06], [s * W1, y1 - 0.04, L]); bar([s * W0 * 0.9, y0, 0.12], [s * W1 * 0.9, y0 + 0.03, L - 0.06]);
    for (let i = 0; i <= 8; i++) { const u = i / 8; bar([s * (W0 + (W1 - W0) * u), y1 - 0.04 * u, 0.06 + (L - 0.06) * u], [s * 0.9 * (W0 + (W1 - W0) * u), y0 + 0.03 * u, 0.12 + (L - 0.18) * u], 0.008); }
    for (const k of [0.33, 0.66]) bar([s * (W0 - 0.027 * k), y0 + (y1 - y0) * k, 0.09], [s * (W1 - 0.024 * k), y0 + (y1 - y0) * k, L - 0.03], 0.008);
    bar([s * W0, y1, 0.06], [s * 0.25, 1.02, 0]); bar([s * 0.25, 0.18, 0.1], [s * W0, y0, 0.14], 0.018); bar([s * 0.25, 0.18, 0.1], [s * 0.23, 0.18, 0.92], 0.018); bar([s * 0.23, 0.18, 0.92], [s * 0.22, y0 + 0.02, 0.9], 0.016);
    for (const z of [0.12, 0.9]) { const w = new THREE.CylinderGeometry(0.075, 0.075, 0.045, 18); w.rotateZ(Math.PI / 2); w.translate(s * 0.24, 0.08, z); b.add(w, dark); }
  }
  for (let i = 0; i <= 6; i++) { const x = -W1 + (2 * W1 * i) / 6; bar([x, y1 - 0.04, L], [x * 0.9, y0 + 0.03, L - 0.06], 0.008); bar([x * 0.95, y0, 0.12], [x * 0.9, y0 + 0.03, L - 0.06], 0.008); }
  for (const k of [0, 0.33, 0.66]) { const y = y0 + 0.03 + (y1 - y0 - 0.07) * k; bar([-W1 * (0.9 + 0.1 * k), y, L - 0.06 * (1 - k)], [W1 * (0.9 + 0.1 * k), y, L - 0.06 * (1 - k)], 0.008); }
  bar([-W1, y1 - 0.04, L], [W1, y1 - 0.04, L]); for (const z of [0.35, 0.6]) bar([-W0 * 0.9, y0 + 0.01, z], [W0 * 0.9, y0 + 0.01, z], 0.008);
  b.add(rod([-0.27, 1.03, 0], [0.27, 1.03, 0], 0.028, 12), red);
  b.build(g); return g;
};
