// NAMAHAGE (dieux visiteurs d'Oga, Akita) : personnage dessiné sur mesure pour api.person({ custom, ckey }), et ses objets.
// Toile 600 x 1000, pieds à y = 975. Masque à cornes, crinière, manteau de paille (kede), bottes de paille.
import { Pen, INK, mul, SKIN } from "../moteur/toon";
import { rng } from "../moteur/geo";
type P2 = [number, number];
export type NamBras = "repos" | "couteau" | "cogne" | "carnet" | "coupe" | "salut" | "masque" | "pointe" | "crayon" | "baguette";
export type NamOpts = {
  c?: "rouge" | "bleu" | "vert"; expr?: "fier" | "crie" | "rit" | "doux"; bouche?: number; bras?: NamBras; k?: number;
  /** balancement de la paille -1..1 */ sway?: number; /** marche 0..1 */ pas?: number; dos?: boolean; look?: number; cligne?: boolean;
  /** masque relevé 0..1 : on voit le voisin dessous */ leve?: number; lunettes?: boolean; tilt?: number; assis?: boolean;
};
const MASK = { rouge: ["#d8322c", "#9c1f22", "#ffcf3d"], bleu: ["#2f6fc0", "#1f4a8c", "#ffcf3d"], vert: ["#2f9a5f", "#1f6b45", "#ffcf3d"] } as const;
const PAILLE = "#e3b75c", PAILLE2 = "#b98534", PAILLE3 = "#f6dc93";
/** courbe fermée lisse passant par les points */
export const lisse = (P: P2[], n = 6): P2[] => { const o: P2[] = [], N = P.length; for (let i = 0; i < N; i++) { const a = P[(i + N - 1) % N], b = P[i], c = P[(i + 1) % N], d = P[(i + 2) % N]; for (let k = 0; k < n; k++) { const t = k / n, t2 = t * t, t3 = t2 * t; const f = (j: 0 | 1) => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t2 + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t3); o.push([f(0), f(1)]); } } return o; };
/** une couche de paille : haut (y0, demi-largeur w0) vers bas (y1, w1), bord effiloché */
const couche = (p: Pen, cx: number, y0: number, w0: number, y1: number, w1: number, sway: number, seed: number, light: number, n = 15) => {
  const r = rng(seed), bas: P2[] = [];
  for (let i = 0; i <= n * 2; i++) { const u = i / (n * 2), x = cx + w1 * (1 - 2 * u) + sway * 16; bas.push([x, y1 + (i % 2 ? 26 : -16) + r() * 14]); }
  const pts: P2[] = [[cx - w0, y0 + 14], [cx - w0 * 0.6, y0], [cx + w0 * 0.6, y0], [cx + w0, y0 + 14], ...bas];
  p.gradFill(pts, PAILLE, mul(PAILLE, [0.66, 0.62, 0.62]), light);
  p.clip(pts, () => { for (let i = 0; i < n * 3; i++) { const u = r() * 2 - 1, a = y0 + r() * (y1 - y0) * 0.5, b2 = a + (y1 - y0) * (0.35 + 0.5 * r()); const X = (y: number) => cx + u * (w0 + ((w1 - w0) * (y - y0)) / (y1 - y0)) + sway * 16 * ((y - y0) / (y1 - y0)); p.stroke([[X(a), a], [X(b2) + (r() - 0.5) * 8, b2]], 4 + r() * 3, r() < 0.6 ? PAILLE2 : PAILLE3); } });
  p.poly(pts, null, 10);
};
const corne = (p: Pen, s: number, cx: number, y: number, k = 1) => {
  const f = (x: number, yy: number): P2 => [cx + s * x * k, y + yy * k];
  p.poly(lisse([f(42, 12), f(66, -22), f(74, -66), f(64, -112), f(98, -62), f(104, -14), f(92, 22)]), "#ffe9b0", 10);
  for (const t of [0, 1, 2]) p.stroke([f(60 + t * 3, -8 - t * 26), f(96 - t * 3, -10 - t * 26)], 5, "#c99a45");
};
/** masque seul, centré sur (cx, cy) ; k = taille */
export const masque = (p: Pen, cx: number, cy: number, k: number, o: NamOpts, light = -2) => {
  const [c, d, or] = MASK[o.c ?? "rouge"], f = (x: number, y: number): P2 => [cx + x * k, cy + y * k], L = (o.look ?? 0) * 9 * k;
  const face = lisse([f(-112, -70), f(-60, -112), f(60, -112), f(112, -70), f(124, 10), f(100, 90), f(52, 138), f(0, 150), f(-52, 138), f(-100, 90), f(-124, 10)]);
  for (const s of [-1, 1]) corne(p, s, cx, cy - 92 * k, k);
  p.shadedFill(face, c, d, light, 130 * k); p.poly(face, null, 12 * k);
  const ouv = o.bouche ?? 0.2, rit = o.expr === "rit" || o.expr === "doux";
  // rides
  for (const s of [-1, 1]) { p.stroke([f(s * 62, 34), f(s * 88, 52), f(s * 84, 86)], 7 * k, d); p.stroke([f(s * 30, -78), f(s * 14, -92)], 7 * k, d); }
  // yeux
  for (const s of [-1, 1]) {
    if (o.cligne || rit) p.arc(...f(s * 52, -18), 32 * k, 22 * k, 200, 340, 13 * k);
    else { p.ell(...f(s * 52, -22), 37 * k, 33 * k, or, 9 * k); p.dot(cx + s * 52 * k + L, cy - 18 * k, 13 * k); p.dot(cx + s * 52 * k + L - 4 * k, cy - 23 * k, 4 * k, "#ffffff"); }
    const b0 = rit ? -58 : -46, b1 = rit ? -74 : -88;
    p.poly(lisse([f(s * 12, b0 + 12), f(s * 20, b0 - 14), f(s * 60, b1 - 6), f(s * 106, b1 + 6), f(s * 92, b1 + 26), f(s * 50, b1 + 24)]), "#f7f3ea", 7 * k);
  }
  // nez
  p.poly(lisse([f(0, -22), f(24, 16), f(42, 34), f(26, 52), f(0, 48), f(-26, 52), f(-42, 34), f(-24, 16)]), d, 8 * k); for (const s of [-1, 1]) p.dot(...f(s * 15, 40), 6 * k);
  // bouche et crocs
  const h = 20 + 46 * ouv, y = 74, bw = rit ? 78 : 70;
  const bou = lisse([f(-bw, y - (rit ? 14 : 4)), f(0, y - 6), f(bw, y - (rit ? 14 : 4)), f(bw * 0.8, y + h * 0.7), f(0, y + h), f(-bw * 0.8, y + h * 0.7)]);
  p.poly(bou, "#4a1218", 9 * k);
  p.clip(bou, () => { for (let i = -3; i <= 3; i++) p.poly([f(i * 21 - 10, y - 16), f(i * 21 + 10, y - 16), f(i * 21 + 9, y + 10), f(i * 21 - 9, y + 10)], "#fff8e8", 3 * k); if (ouv > 0.4) p.ell(...f(0, y + h), 34 * k, 18 * k, "#e86e78", 0); });
  for (const s of [-1, 1]) { p.poly([f(s * 38, y - 4), f(s * 62, y - 6), f(s * 52, y + 34)], "#ffe9b0", 6 * k); p.poly([f(s * 26, y + h * 0.86), f(s * 46, y + h * 0.7), f(s * 40, y + h * 0.7 - 34)], "#ffe9b0", 6 * k); }
  if (o.lunettes) { for (const s of [-1, 1]) p.ell(...f(s * 54, -18), 50 * k, 44 * k, null, 11 * k); p.stroke([f(-6, -22), f(6, -22)], 11 * k); }
};
export const criniere = (p: Pen, cx: number, cy: number, k: number, sway: number, dos: boolean) => {
  const pts: P2[] = [], n = 26; for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2, bas = Math.max(0, Math.sin(a)); const r = (i % 2 ? 208 : 166) + bas * 46; pts.push([cx + Math.cos(a) * r * 0.92 * k + sway * 10 * bas, cy + Math.sin(a) * r * 0.98 * k]); }
  p.poly(pts, "#2b2230", 11);
  for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2 + 0.2, r0 = dos ? 20 : 130; p.stroke([[cx + Math.cos(a) * r0 * k, cy + Math.sin(a) * r0 * k], [cx + Math.cos(a) * 170 * k, cy + Math.sin(a) * 176 * k]], 6, "#54465e"); }
};
const voisin = (p: Pen, cx: number, cy: number, light: number, cl: boolean) => { // le visage du voisin sous le masque
  const f = lisse([[cx - 96, cy - 50], [cx, cy - 104], [cx + 96, cy - 50], [cx + 104, cy + 20], [cx + 60, cy + 92], [cx, cy + 106], [cx - 60, cy + 92], [cx - 104, cy + 20]]);
  p.shadedFill(f, "#f5c9a0", "#dba982", light, 108); p.poly(f, null, 11);
  for (const s of [-1, 1]) { if (cl) p.arc(cx + s * 40, cy + 4, 18, 13, 200, 340, 9); else p.ell(cx + s * 40, cy, 10, 14, INK, 0); p.stroke([[cx + s * 22, cy - 36], [cx + s * 60, cy - 42]], 12); p.ell(cx + s * 66, cy + 32, 18, 12, "#f0a08a", 0); }
  p.poly(lisse([[cx - 46, cy + 34], [cx, cy + 40], [cx + 46, cy + 34], [cx + 26, cy + 72], [cx - 26, cy + 72]]), "#5a1e28", 8); p.stroke([[cx - 34, cy + 42], [cx + 34, cy + 42]], 9, "#ffffff");
  p.ell(cx, cy + 16, 15, 11, "#eab48c", 6); for (let i = -3; i < 4; i++) p.dot(cx + i * 11, cy + 88 - Math.abs(i) * 5, 2.6, "#7a5a4a");
};
export const couteauDessin = (p: Pen, x: number, y: number, ang: number, k: number, reflet = false) => {
  const c = Math.cos(ang), s = Math.sin(ang), f = (a: number, b: number): P2 => [x + (a * c - b * s) * k, y + (a * s + b * c) * k];
  p.poly([f(-15, 60), f(15, 60), f(15, -34), f(-15, -34)], "#8a5a34", 9 * k); for (const yy of [-10, 30]) p.dot(...f(0, yy), 5 * k, "#e8c45a");
  p.poly([f(-22, -34), f(-22, -250), f(8, -218), f(58, -120), f(66, -34)], "#dfe7ee", 10 * k); p.poly([f(-14, -44), f(-14, -226), f(0, -210), f(8, -44)], "#aebac6", 0);
  p.stroke([f(40, -132), f(54, -60)], 7 * k, "#ffffff"); if (reflet) p.stroke([f(20, -190), f(30, -166)], 6 * k, "#ffffff");
};
export const carnetDessin = (p: Pen, x: number, y: number, k: number) => {
  for (const s of [-1, 1]) { p.poly([[x, y - 60 * k], [x + s * 104 * k, y - 78 * k], [x + s * 104 * k, y + 62 * k], [x, y + 80 * k]], "#5b3a68", 10 * k); }
  p.poly([[x - 8 * k, y - 78 * k], [x + 8 * k, y - 78 * k], [x + 8 * k, y + 80 * k], [x - 8 * k, y + 80 * k]], "#3d2647", 4 * k);
  p.poly([[x + 28 * k, y - 48 * k], [x + 78 * k, y - 56 * k], [x + 78 * k, y + 34 * k], [x + 28 * k, y + 44 * k]], "#fff3d6", 5 * k);
  p.g.fillStyle = INK; p.g.textAlign = "center"; p.g.textBaseline = "middle"; p.g.font = `900 ${52 * k}px "Noto Sans CJK JP",sans-serif`; p.g.fillText("帳", x + 53 * k, y - 6 * k);
};
/** le personnage entier */
export const namahage = (o: NamOpts) => (p: Pen, light = -2) => {
  const sw = o.sway ?? 0, cx = 300, k = o.k ?? 0, ph = o.pas, L = (i: number) => (ph === undefined ? 0 : Math.max(0, Math.sin((ph + i * 0.5) * Math.PI * 2)) * 44), bob = ph === undefined ? 0 : 8 * Math.cos(ph * 4 * Math.PI);
  if (!o.assis) for (const [i, s] of [[0, -1], [1, 1]] as const) { const y = 975 - L(i), x = cx + s * 66; // jambières et bottes de paille
    p.poly([[x - 40, 800], [x + 40, 800], [x + 44, y - 40], [x - 44, y - 40]], "#2c3550", 10);
    p.poly(lisse([[x - 46, y - 96], [x + 46, y - 96], [x + 52, y - 40], [x + s * 22 + 56, y - 14], [x + s * 22 + 44, y - 2], [x + s * 22 - 48, y - 2], [x - 54, y - 40]]), PAILLE, 10); for (let j = 0; j < 4; j++) p.stroke([[x - 40, y - 84 + j * 20], [x + 42, y - 88 + j * 20]], 6, PAILLE2); }
  const g = p.g; g.save(); g.translate(0, bob); if (o.tilt) { g.translate(cx, 850); g.rotate((o.tilt * Math.PI) / 180); g.translate(-cx, -850); }
  const B = o.bras ?? "repos", dos = !!o.dos, manche = "#28324e", main = "#f0bd92";
  const bras = (s: number, e: P2, h: P2, poing = 25) => { const S: P2 = [cx + s * 128, 480]; p.line([S, e, h], manche, 44); p.ell(h[0], h[1], poing, poing * 0.95, main, 9); };
  const derriere = () => { // bras levés : passent derrière la crinière
    if (B === "couteau") { bras(1, [cx + 205, 430], [cx + 214, 330]); }
    if (B === "salut") bras(1, [cx + 212, 420], [cx + 222 + 20 * Math.sin(k * 6.283), 300]);
    if (B === "masque") for (const s of [-1, 1]) bras(s, [cx + s * 220, 420], [cx + s * 158, 170]);
  };
  // corps
  couche(p, cx, 640, 150, 850, 212, sw, 5, light); couche(p, cx, 520, 150, 720, 205, sw * 0.8, 9, light);
  derriere();
  p.poly([[cx - 158, 632], [cx + 158, 632], [cx + 160, 668], [cx - 160, 668]], "#c9973c", 9); for (let i = -7; i < 8; i++) p.stroke([[cx + i * 21 - 8, 664], [cx + i * 21 + 8, 636]], 6, PAILLE2);
  if (B === "repos") for (const s of [-1, 1]) bras(s, [cx + s * 212, 600], [cx + s * 200, 716]);
  if (B === "couteau" || B === "salut") bras(-1, [cx - 212, 600], [cx - 196, 716]);
  couche(p, cx, 402, 118, 592, 196, sw * 0.6, 3, light, 13);
  if (B === "couteau") { couteauDessin(p, cx + 226, 300, 0.12 + 0.1 * Math.sin(k * 6.283), 0.92, true); p.ell(cx + 214, 330, 26, 24, main, 9); }
  if (B === "carnet") { carnetDessin(p, cx, 612, 1.05); for (const s of [-1, 1]) { p.line([[cx + s * 168, 520], [cx + s * 176, 600], [cx + s * 112, 640]], manche, 42); p.ell(cx + s * 108, 640, 25, 23, main, 9); } }
  if (B === "coupe") { p.line([[cx + 150, 520], [cx + 196, 610], [cx + 96, 606]], manche, 42); p.poly(lisse([[cx + 26, 548], [cx + 122, 548], [cx + 104, 590], [cx + 44, 590]]), "#d8322c", 9); p.ell(cx + 74, 550, 48, 12, "#fff6dc", 7); p.ell(cx + 74, 604, 26, 22, main, 9); p.line([[cx - 160, 530], [cx - 206, 640], [cx - 190, 716]], manche, 42); p.ell(cx - 190, 720, 25, 24, main, 9); }
  if (B === "pointe") { p.line([[cx - 160, 530], [cx - 206, 640], [cx - 190, 716]], manche, 42); p.ell(cx - 190, 720, 25, 24, main, 9); const e = 1 + 0.12 * Math.sin(k * 6.283); p.line([[cx + 150, 520], [cx + 170, 600], [cx + 96, 560]], manche, 46); p.ell(cx + 92, 560, 44 * e, 42 * e, main, 10); p.ell(cx + 84, 556, 19 * e, 21 * e, "#ffd9b4", 8); }
  if (B === "crayon") { for (const s of [-1, 1]) p.line([[cx + s * 160, 520], [cx + s * 200, 640], [cx + s * 84, 690]], manche, 42); const m = 8 * Math.sin(k * 6.283); p.line([[cx + 60 + m, 706], [cx + 112 + m, 600]], "#ffb52e", 13); for (const s of [-1, 1]) p.ell(cx + s * 82 + (s > 0 ? m : 0), 690, 25, 23, main, 9); }
  if (B === "baguette") { p.line([[cx - 160, 530], [cx - 206, 640], [cx - 190, 716]], manche, 42); p.ell(cx - 190, 720, 25, 24, main, 9); p.line([[cx + 206, 470], [cx + 276, 250]], "#b07a3c", 10); bras(1, [cx + 226, 580], [cx + 206, 470]); }
  // tête
  const cy = 268;
  criniere(p, cx, cy + 6, 0.98, sw, dos);
  if (!dos) {
    const lv = o.leve ?? 0;
    if (lv > 0.02) voisin(p, cx, cy + 12, light, !!o.cligne);
    masque(p, cx, cy - 146 * lv, 1 - 0.34 * lv, o, light);
  } else for (const s of [-1, 1]) corne(p, s, cx, cy - 92);
  if (B === "masque") for (const s of [-1, 1]) p.ell(cx + s * 96, cy - 118 + 20 * (1 - (o.leve ?? 1)), 27, 25, main, 9);
  if (B === "cogne") { // poing qui cogne vers la caméra (k = 0 levé, 1 contre la porte)
    const r = 34 + 62 * k, x = cx + 150 - 60 * k, y = 380 + 130 * k; p.line([[cx + 150, 520], [cx + 236, 500 - 60 * (1 - k)], [x, y]], manche, 48 + 26 * k); p.ell(x, y, r, r * 0.92, main, 11);
    for (let i = -1; i < 3; i++) p.stroke([[x - r * 0.72 + (i + 1) * r * 0.42, y - r * 0.35], [x - r * 0.72 + (i + 1) * r * 0.42, y + r * 0.25]], 8, "#b9835c");
    p.line([[cx - 160, 530], [cx - 206, 640], [cx - 190, 716]], manche, 42); p.ell(cx - 190, 720, 25, 24, main, 9);
  }
  g.restore();
};
/** clé de cache d'un dessin (arrondie) */
export const namKey = (o: NamOpts) => JSON.stringify(o, (_k, v) => (typeof v === "number" ? Math.round(v * 12) / 12 : v));
/** arguments prêts pour api.person */
export const nam = (o: NamOpts) => { const q = JSON.parse(namKey(o)) as NamOpts; return { okey: "nam", ckey: namKey(o), custom: namahage(q), o: { jacket: "#000000", pants: "#000000", boots: "#000000", skin: SKIN }, view: "front" as const }; };
