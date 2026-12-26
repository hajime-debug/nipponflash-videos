// Cerfs sika de Nara, dessinés en code (réutilisables) : cerfProfil (marche, galop, révérence, mâche) et cerfFace (gros plan, costume d'avocat, lunettes).
import { Pen, INK, mix, shade } from "../moteur/toon";
type P2 = [number, number];
const R = Math.PI / 180;
export type CerfOpts = {
  col?: string; bois?: boolean; phase?: number; galop?: boolean; /** 0 = tête haute, 1 = tête au sol */ tete?: number; /** ouverture de la bouche 0-1 */ bouche?: number;
  /** paupière 0 (grands yeux) à 1 (fermés) */ lid?: number; colere?: boolean; shades?: boolean; objet?: (p: Pen) => void; couche?: boolean; teinte?: string; oreille?: number; regard?: number; cavalier?: (p: Pen) => void;
};
/** voile de couleur posé sur tout le dessin (nuit, colère, contre-jour) */
export const teinter = (p: Pen, c?: string) => { if (!c) return; const g = p.g; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = "source-atop"; g.fillStyle = c; g.fillRect(0, 0, 4000, 4000); g.restore(); };
const ell = (cx: number, cy: number, rx: number, ry: number, rot = 0): P2[] => Array.from({ length: 48 }, (_, i) => { const a = (i / 48) * 6.2832, x = rx * Math.cos(a), y = ry * Math.sin(a), c = Math.cos(rot * R), s = Math.sin(rot * R); return [cx + x * c - y * s, cy + x * s + y * c]; });
const ramure = (p: Pen, at: (x: number, y: number) => P2, s: number, w: number) => {
  const c = "#e8d3ac", o = p.ol; p.ol = 8;
  p.line([at(s * 14, -46), at(s * 58, -62)], c, w * 0.8); p.line([at(s * 26, -104), at(s * -6, -140)], c, w * 0.72);
  p.line([at(0, 0), at(s * 10, -40), at(s * 26, -104), at(s * 62, -168)], c, w); p.stroke([at(s * 14, -46), at(s * 56, -61)], w * 0.8, c); p.stroke([at(s * 26, -104), at(s * -5, -138)], w * 0.72, c); p.ol = o;
};
/** profil vers la droite, toile 900 x 900, sol à y = 880 */
export const cerfProfil = (o: CerfOpts) => (p: Pen) => {
  const col = o.col ?? "#c98a4b", clair = "#fff1d8", fonce = mix(col, INK, 0.45), t = o.tete ?? 0, ph = (o.phase ?? 0) * 6.2832, gal = !!o.galop, ph0 = o.phase !== undefined;
  const dy = o.couche ? 190 : gal ? -34 * Math.abs(Math.sin(ph)) : ph0 ? -7 * Math.abs(Math.sin(ph)) : 0, gy = 880;
  const patte = (hx: number, hy: number, k: number, loin: boolean, av: boolean) => {
    const a = o.couche ? 0 : gal ? 0.85 * Math.sin(ph + k) : ph0 ? 0.36 * Math.sin(ph + k) : 0.03 * (av ? 1 : -1), c = loin ? mix(col, INK, 0.38) : col, L = (gy - 18 - hy) / 2;
    if (o.couche) { p.ol = 9; p.line([[hx, hy + 40], [hx + (av ? 90 : 70), gy - 26], [hx + (av ? 10 : -20), gy - 24]], c, 26); return; }
    const kx = hx + L * Math.sin(a), ky = hy + dy + L * Math.cos(a), b = a - (gal || ph0 ? Math.max(0, Math.sin(ph + k + 1.4)) * (gal ? 1.1 : 0.5) * (av ? -0.9 : 1) : 0), fx = kx + L * Math.sin(b), fy = Math.min(gy - 14, ky + L * Math.cos(b));
    p.ol = 9; p.line([[hx, hy + dy], [kx, ky], [fx, fy]], c, 27); p.line([[fx - 3, fy], [fx + 12, fy + 3]], "#4a3426", 22);
  };
  patte(290, 610, 2.6, true, false); patte(560, 610, gal ? 0.4 : 5.6, true, true);
  // cou + tête
  const n0: P2 = [560, 520 + dy], hd: P2 = [690 + 60 * Math.sin(t * 3.14) + 30 * t, 270 + dy + 440 * t], ang = 8 + 52 * t;
  const body = ell(425, 555 + dy, 205, 118, -4), rump = ell(290, 545 + dy, 104, 112);
  p.ol = 10;
  // contour uni : encre d'abord, couleurs ensuite
  p.stroke([[215, 500 + dy], [172, 540 + dy]], 56, INK);
  for (const b of [body, rump]) p.poly(b, INK, 24);
  p.stroke([n0, [(n0[0] + hd[0]) / 2 + 12, (n0[1] + hd[1]) / 2 + 22 * (1 - t)], hd], 118, INK);
  for (const b of [body, rump]) p.poly(b, col, 0);
  p.stroke([n0, [(n0[0] + hd[0]) / 2 + 12, (n0[1] + hd[1]) / 2 + 22 * (1 - t)], hd], 94, col);
  p.clip(body, () => { p.ell(440, 700 + dy, 210, 72, clair, 0); }); p.clip(rump, () => p.ell(198, 560 + dy, 46, 88, clair, 0)); p.stroke([[212, 502 + dy], [174, 540 + dy]], 34, clair);
  for (const [x, y, r] of [[300, 490, 13], [350, 470, 12], [402, 480, 13], [455, 466, 12], [508, 482, 12], [325, 535, 12], [378, 528, 13], [430, 530, 12], [486, 528, 12], [352, 580, 11], [410, 578, 11]] as const) p.ell(x, y + dy, r, r * 0.85, "#ffe6bd", 0);
  o.cavalier?.(p);
  patte(310, 620, 5.7, false, false); patte(585, 615, gal ? 3.6 : 2.5, false, true);
  // tête
  const at = (x: number, y: number): P2 => { const c = Math.cos(ang * R), s = Math.sin(ang * R); return [hd[0] + x * c - y * s, hd[1] + x * s + y * c]; }, E = (x: number, y: number, rx: number, ry: number, rot = 0) => ell(...at(x, y), rx, ry, ang + rot);
  const or = (o.oreille ?? 0) * 18;
  p.ol = 9; p.poly(E(-72, -52, 60, 27, 28 + or), mix(col, INK, 0.2), 10); if (o.bois) { ramure(p, (x, y) => at(-22 + x, -62 + y), -1, 17); }
  const jaw = 34 * (o.bouche ?? 0);
  if (jaw > 2) p.poly(E(72, 40 + jaw, 52, 24, 14), shade(col, 0.86), 10);
  if (jaw > 6) p.poly(E(84, 30 + jaw * 0.5, 44, 10 + jaw * 0.4, 6), "#5a1e28", 0);
  const h1 = E(0, 0, 88, 70), h2 = E(76, 18, 62, 42, 8);
  p.poly(h1, INK, 22); p.poly(h2, INK, 22); p.poly(h1, col, 0); p.poly(h2, mix(col, clair, 0.62), 0); p.poly(E(116, 0, 24, 19), INK, 0);
  p.stroke([at(66, 40), at(94, 44), at(122, 34)], 7);
  p.poly(E(-52, -58, 62, 27, 38 + or), col, 10); p.poly(E(-54, -60, 40, 14, 38 + or), "#f6cfae", 0); if (o.bois) ramure(p, (x, y) => at(2 + x, -62 + y), 1, 19);
  const L = o.lid ?? 0.35;
  if (o.shades) { p.poly([at(-8, -30), at(62, -26), at(54, 12), at(4, 12)], "#17141c", 6); p.stroke([at(-8, -26), at(-72, -36)], 9); p.stroke([at(8, -18), at(26, -17)], 7, "#8fa4c8"); }
  else if (L >= 0.95) p.arc(...at(26, -14), 20, 10, 20, 160, 9);
  else { p.poly(E(26, -14, 25, 27), "#ffffff", 7); p.poly(E(31 + 7 * (o.regard ?? 0), -10, 12, 14), INK, 0); if (L > 0) { p.clip(E(26, -14, 25, 27), () => p.poly([at(-10, -50), at(66, -50), at(66, -41 + 54 * L), at(-10, -41 + 54 * L)], shade(col, 0.86), 6)); p.poly(E(26, -14, 25, 27), null, 7); } }
  if (o.colere) p.stroke([at(-4, -56), at(52, -36)], 13);
  if (o.objet) { const g = p.g, [mx, my] = at(116, 44 + jaw * 0.5); g.save(); g.translate(mx, my); o.objet(p); g.restore(); }
  teinter(p, o.teinte);
};
export type CerfFaceOpts = { col?: string; bois?: boolean; lid?: number; regard?: [number, number]; bouche?: "ligne" | "sourire" | "O" | "mache"; k?: number; colere?: boolean; shades?: boolean; lunettes?: boolean;
  corps?: "cerf" | "costume" | "aucun"; cravate?: string; objet?: (p: Pen) => void; penche?: number; bras?: "hold" | "croises" | "haut"; medaille?: boolean; teinte?: string; bandana?: string };
/** de face, toile 800 x 1150, sol à y = 1130 (corps « costume » : debout sur deux pattes) */
export const cerfFace = (o: CerfFaceOpts) => (p: Pen) => {
  const col = o.col ?? "#c98a4b", clair = "#fff1d8", hx = 400, hy = 350; p.ol = 10;
  if ((o.corps ?? "cerf") === "cerf") {
    for (const s of [-1, 1]) { p.line([[400 + s * 96, 800], [400 + s * 100, 1100]], mix(col, INK, 0.35), 40); }
    p.poly(ell(400, 740, 178, 190), col, 13); p.clip(ell(400, 740, 178, 190), () => { p.ell(400, 700, 96, 190, clair, 0); }); 
    for (const s of [-1, 1]) { p.line([[400 + s * 62, 860], [400 + s * 60, 1095]], col, 44); p.line([[400 + s * 60, 1104], [400 + s * 61, 1110]], "#4a3426", 42); }
    p.poly([[318, 440], [482, 440], [500, 640], [300, 640]], col, 0); p.stroke([[318, 440], [292, 640]], 13); p.stroke([[482, 440], [508, 640]], 13); p.poly([[350, 440], [450, 440], [470, 690], [330, 690]], clair, 0);
  } else if (o.corps === "costume") {
    for (const s of [-1, 1]) { p.line([[400 + s * 52, 880], [400 + s * 56, 1090]], "#20263a", 50); p.line([[400 + s * 50, 1108], [400 + s * 74, 1110]], INK, 32); }
    const bras = o.bras ?? "hold", c = "#2c3550", mains: P2[] = bras === "haut" ? [[170, 420], [630, 420]] : bras === "croises" ? [[330, 700], [470, 735]] : [[300, 800], [500, 800]];
    const T: P2[] = [[290, 520], [510, 520], [560, 580], [556, 920], [244, 920], [240, 580]];
    p.poly(T, c, 14); p.poly([[330, 516], [470, 516], [400, 740]], "#fbf8f1", 8); p.poly([[380, 540], [420, 540], [414, 570], [434, 690], [400, 730], [366, 690], [386, 570]], o.cravate ?? "#c0353a", 7);
    p.poly([[330, 516], [292, 522], [340, 720], [400, 770]], shade(c, 1.25), 8); p.poly([[470, 516], [508, 522], [460, 720], [400, 770]], shade(c, 1.25), 8); p.ell(486, 640, 17, 17, "#f2c230", 6);
    ([-1, 1] as const).forEach((s, i) => { const S: P2 = [400 + s * 140, 590], M = mains[i]; p.line([S, [400 + s * 215, (S[1] + M[1]) / 2 + 30], M], shade(c, 1.12), 48); p.line([M, [M[0] - s * 8, M[1] - 4]], "#4a3426", 44); });
  }
  if (o.medaille) { p.stroke([[330, 560], [400, 690], [470, 560]], 22, "#c0353a"); p.ell(400, 740, 62, 62, "#f2c230", 11); const g = p.g; g.fillStyle = INK; g.textAlign = "center"; g.textBaseline = "middle"; g.font = '900 84px "Noto Sans CJK JP",sans-serif'; g.fillText("★", 400, 740); }
  p.rot = o.penche ? [o.penche * R, hx, hy + 130] : null;
  for (const s of [-1, 1]) { const e = ell(hx + s * 178, hy - 62, 92, 40, s * -24); p.poly(e, col, 11); p.poly(ell(hx + s * 182, hy - 62, 62, 20, s * -24), "#f6cfae", 0); if (o.bois) ramure(p, (x, y) => [hx + s * 52 + x, hy - 112 + y], s, 24); }
  const crane = ell(hx, hy - 20, 142, 132), mus = ell(hx, hy + 96, 98, 80);
  p.poly(crane, INK, 24); p.poly(mus, INK, 24); p.poly(crane, col, 0); p.poly([[hx - 116, hy + 30], [hx + 116, hy + 30], [hx + 92, hy + 100], [hx - 92, hy + 100]], col, 0); p.poly(mus, mix(col, clair, 0.66), 0);
  for (const [x, y] of [[-26, -118], [26, -118], [0, -92], [-52, -96], [52, -96]] as const) p.ell(hx + x, hy + y, 11, 9, "#ffe6bd", 0);
  if (o.bandana) p.poly([[hx - 146, hy - 70], [hx + 146, hy - 70], [hx + 142, hy - 30], [hx - 142, hy - 30]], o.bandana, 9);
  p.ell(hx, hy + 56, 40, 27, INK, 0); p.ell(hx - 12, hy + 47, 11, 6, "#8d7a86", 0);
  const L = o.lid ?? 0.35, [rx, ry] = o.regard ?? [0, 0];
  for (const s of [-1, 1]) {
    const ex = hx + s * 74, ey = hy - 18, E = ell(ex, ey, 40, 44);
    if (o.shades) { p.poly([[ex - 56, ey - 34], [ex + 56, ey - 34], [ex + 44, ey + 32], [ex - 40, ey + 36]], "#17141c", 9); p.stroke([[ex - 34, ey - 16], [ex - 6, ey - 16]], 9, "#8fa4c8"); continue; }
    if (L >= 0.95) p.arc(ex, ey, 34, 18, 20, 160, 12);
    else { p.poly(E, "#ffffff", 9); p.ell(ex + rx * 18, ey + 6 + ry * 18, 19, 22, INK, 0); if (L > 0) { p.clip(E, () => p.poly([[ex - 60, ey - 70], [ex + 60, ey - 70], [ex + 60, ey - 44 + 88 * L + (o.colere ? -s * 16 : 0)], [ex - 60, ey - 44 + 88 * L + (o.colere ? s * 16 : 0)]], shade(col, 0.86), 9)); p.poly(E, null, 9); } }
    if (o.colere) p.stroke([[ex - s * 40, ey - 40], [ex + s * 44, ey - 66]], 17);
    if (o.lunettes) p.ell(ex, ey, 58, 56, null, 9);
  }
  if (o.shades) p.stroke([[hx - 130, hy - 52], [hx + 130, hy - 52]], 12); if (o.lunettes) p.stroke([[hx - 18, hy - 22], [hx + 18, hy - 22]], 9);
  const b = o.bouche ?? "ligne", k = o.k ?? 0, my = hy + 116;
  p.stroke([[hx, hy + 80], [hx, my]], 7);
  if (b === "ligne") p.stroke([[hx - 40, my + 6], [hx, my], [hx + 40, my + 6]], 9); else if (b === "sourire") p.arc(hx, my - 14, 52, 26, 15, 165, 10);
  else if (b === "O") p.ell(hx, my + 18, 30, 30, "#5a1e28", 9); else { const j = Math.sin(k * 6.2832); p.ell(hx + 16 * j, my + 12, 38, 12 + 10 * Math.abs(j), "#5a1e28", 9); }
  if (o.objet) { const g = p.g; g.save(); g.translate(hx, my + 12); o.objet(p); g.restore(); }
  p.rot = null; teinter(p, o.teinte);
};
