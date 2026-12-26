// Petites pièces communes aux décors NipponFlash : texte japonais, plans, sphères, neige qui tombe, toits enneigés, sapins.
import * as THREE from "three";
import { Batch, box, cyl, rod, ctex, mat, glow, instances, M4, V, rng, quad } from "../moteur/geo";
import { NOINK } from "../moteur/look/ink";
export const JP = '"Noto Sans CJK JP","Noto Sans CJK TC",sans-serif';
export const txt = (g: CanvasRenderingContext2D, s: string, x: number, y: number, size: number, col = "#241726", font = JP, align: CanvasTextAlign = "center", w = 900) => { g.fillStyle = col; g.textAlign = align; g.textBaseline = "middle"; g.font = `${w} ${size}px ${font}`; g.fillText(s, x, y); };
export const sph = (r: number, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1, seg = 18) => { const g = new THREE.SphereGeometry(r, seg, Math.round(seg * 0.7)); g.scale(sx, sy, sz); g.translate(x, y, z); return g; };
/** panneau plat (image) posé dans le décor, face à +z puis tourné de ry ; éclairé (lit) ou lumineux */
export const plan = (root: THREE.Object3D, map: THREE.Texture | null, x: number, y: number, z: number, w: number, h: number, ry = 0, o: { lit?: boolean; k?: number; color?: string; double?: boolean } = {}) => {
  const col = new THREE.Color(o.color ?? "#ffffff").multiplyScalar(o.k ?? 1);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), o.lit ? mat("pl" + (map?.uuid ?? o.color) + (o.k ?? 1), { map, color: col, side: o.double ? THREE.DoubleSide : THREE.FrontSide }) : new THREE.MeshBasicMaterial({ map, color: col, fog: false, side: o.double ? THREE.DoubleSide : THREE.FrontSide }));
  m.position.set(x, y, z); m.rotation.y = ry; m.receiveShadow = !!o.lit; root.add(m); return m;
};
export const vert = (key: string, s: string, bg: string, fg = "#fff6e0", w = 128, h = 512) => ctex("vt" + key, w, h, (g) => { g.fillStyle = "#241726"; g.fillRect(0, 0, w, h); g.fillStyle = bg; g.fillRect(8, 8, w - 16, h - 16); const n = [...s].length, st = (h - 30) / n; [...s].forEach((c, i) => txt(g, c, w / 2, 15 + st * (i + 0.5), Math.min(w * 0.72, st * 0.92), fg)); });
/** toit à deux pentes, faîte le long de x, épaisseur e */
export const toit = (x: number, y: number, z: number, w: number, h: number, d: number, e = 0.25) => {
  const x0 = x - w / 2, x1 = x + w / 2, a = z + d / 2, c = z - d / 2, g: THREE.BufferGeometry[] = [];
  const B = new Batch(); void B;
  const P = (u: number, v: number, t: number) => V(u ? x1 : x0, v === 0 ? y + t : v === 1 ? y + h + t : y + t, v === 0 ? a : v === 1 ? z : c);
  const f = (p: THREE.Vector3, q: THREE.Vector3, r: THREE.Vector3, s: THREE.Vector3) => g.push(quad(p, q, r, s, w / 2, d / 3));
  f(P(0, 0, e), P(1, 0, e), P(1, 1, e), P(0, 1, e)); f(P(1, 2, e), P(0, 2, e), P(0, 1, e), P(1, 1, e));
  f(P(0, 0, 0), P(1, 0, 0), P(1, 0, e), P(0, 0, e)); f(P(1, 2, 0), P(0, 2, 0), P(0, 2, e), P(1, 2, e));
  f(P(1, 0, 0), P(1, 1, 0), P(1, 1, e), P(1, 0, e)); f(P(1, 1, 0), P(1, 2, 0), P(1, 2, e), P(1, 1, e));
  f(P(0, 1, 0), P(0, 0, 0), P(0, 0, e), P(0, 1, e)); f(P(0, 2, 0), P(0, 1, 0), P(0, 1, e), P(0, 2, e));
  f(P(1, 0, 0), P(0, 0, 0), P(0, 1, 0), P(1, 1, 0)); f(P(0, 2, 0), P(1, 2, 0), P(1, 1, 0), P(0, 1, 0));
  return g;
};
/** pignon triangulaire sous le toit, dans le plan x = cst */
export const pignon = (x: number, y: number, z: number, h: number, d: number, s: number) => { const a = V(x, y, z + d / 2), b = V(x, y, z - d / 2), c = V(x, y + h, z); return s > 0 ? quad(a, b, c, c) : quad(b, a, c, c); };
/** sapin (cèdre) chargé de neige */
export const sapin = (b: Batch, x: number, y: number, z: number, k = 1, neige = true) => {
  b.add(cyl(x, y, z, 0.16 * k, 0.8 * k, 8), mat("tronc", { color: "#5a4032" }));
  for (let i = 0; i < 4; i++) { const r = (1.15 - i * 0.25) * k, yy = y + (0.55 + i * 0.75) * k; b.add(cyl(x, yy, z, r, 1.15 * k, 11, 0.04), mat("aiguille" + (i % 2), { color: i % 2 ? "#2f6a58" : "#275a4c" })); if (neige) b.add(cyl(x, yy + 0.42 * k, z, r * 0.64, 0.78 * k, 11, 0.03), mat("neige", { color: "#f4f8ff" })); }
};
/** neige qui tombe dans une boîte autour de (cx, cz) ; rappeler move(t) à chaque image */
export const neigeTombe = (root: THREE.Object3D, n: number, box3: [number, number, number, number, number, number], r = 0.021) => {
  const R = rng(91), S = Array.from({ length: n }, () => [R(), R(), R(), R(), R()]);
  const im = instances(new THREE.SphereGeometry(r, 6, 5), glow("flocon", "#ffffff", 0.98), S.map(() => M4(0, 0, 0)), root);
  im.castShadow = im.receiveShadow = false; im.layers.set(NOINK);
  const [x0, x1, y0, y1, z0, z1] = box3, m = new THREE.Matrix4();
  return { im, move: (t: number, vent = 0.35) => { S.forEach(([a, b, c, d, e], i) => { const v = 0.75 + d * 0.8, h = y1 - y0; const y = y1 - ((b * h + t * v) % h); const x = x0 + ((((a * (x1 - x0) + vent * t * (0.6 + e) + 0.25 * Math.sin(t * 1.4 + i)) % (x1 - x0)) + (x1 - x0)) % (x1 - x0)); const s = 0.6 + e; m.makeScale(s, s, s); m.setPosition(x, y, z0 + c * (z1 - z0)); im.setMatrixAt(i, m); }); im.instanceMatrix.needsUpdate = true; } };
};
export const boisTex = (k: string, a: string, c: string) => ctex("bx" + k, 512, 512, (g, r) => { g.fillStyle = a; g.fillRect(0, 0, 512, 512); for (let y = 0; y < 4; y++) { for (let i = 0; i < 16; i++) { g.strokeStyle = c; g.globalAlpha = 0.16 + r() * 0.24; g.lineWidth = 1.5 + r() * 2.5; const yy = y * 128 + 8 + r() * 112; g.beginPath(); g.moveTo(0, yy); g.bezierCurveTo(150, yy + r() * 10 - 5, 340, yy + r() * 10 - 5, 512, yy); g.stroke(); } g.globalAlpha = 1; g.fillStyle = "#2c1c14"; g.fillRect(0, y * 128, 512, 5); } });
export { box, cyl, rod };
