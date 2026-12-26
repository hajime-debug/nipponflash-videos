// RÉVÉRENCE VUE DE FACE (ojigi vers la caméra) : personnage dessiné sur mesure pour api.person({ custom, ckey }).
// k = 0 debout, 1 = 45-60° (on voit le dessus de la tête), jusqu'à 1.6 = la tête touche presque les genoux.
import { Pen, INK, mul, mix, Outfit, SKIN } from "../moteur/toon";
import { lisse } from "./namahage";
type P2 = [number, number];
export type SalutOpts = { o: Outfit; k: number; charlotte?: boolean; casque?: boolean; tablier?: string };
export const salutFace = (q: SalutOpts) => (p: Pen, light = -2) => {
  const { o } = q, k = Math.max(0, Math.min(1.7, q.k)), cx = 300, skin = o.skin ?? SKIN, st = o.build === "stout" ? 1.14 : 1;
  const legC = mix(o.pants, INK, 0.55), arm = o.sleeve ?? mix(o.jacket, INK, 0.5), hy = 660, hipB = 26 * Math.min(k, 1);
  for (const s of [-1, 1]) { p.stroke([[cx + s * 35, hy - hipB], [cx + s * 46, 970]], 14, legC); p.stroke([[cx + s * 40, 970], [cx + s * 78, 971]], 18, INK); p.stroke([[cx + s * 40, 970], [cx + s * 78, 971]], 14, o.boots); }
  const top = 372 + 205 * k, ty = Math.min(top, hy - 95 - 0), w = 88 * st;
  const T = lisse([[cx - w * 0.7, ty + 10], [cx, ty - 8], [cx + w * 0.7, ty + 10], [cx + w * 1.03, (ty + hy) / 2 + 20], [cx + w * 0.86, hy - 14 - hipB * 0.4], [cx, hy + 4 - hipB * 0.4], [cx - w * 0.86, hy - 14 - hipB * 0.4], [cx - w * 1.03, (ty + hy) / 2 + 20]] as P2[]);
  // bras le long du corps, mains sur les cuisses quand on s'incline
  for (const s of [-1, 1]) { const S: P2 = [cx + s * w * 0.86, ty + 50], H: P2 = [cx + s * (w * 1.12 - 22 * Math.min(1, k)), 650 + 70 * Math.min(1.2, k)]; p.stroke([S, [cx + s * (w * 1.18), (S[1] + H[1]) / 2], H], 13, arm); p.dot(H[0], H[1], 13); }
  p.gradFill(T, o.jacket, mul(o.jacket, [0.64, 0.66, 0.74]), light);
  p.clip(T, () => { if (o.shirt) p.poly([[cx - 36, ty - 10], [cx + 36, ty - 10], [cx, ty + 105 - 40 * k]], o.shirt, 5); if (o.tie) p.poly([[cx - 9, ty], [cx + 9, ty], [cx + 13, ty + 86 - 40 * k], [cx, ty + 108 - 40 * k], [cx - 13, ty + 86 - 40 * k]], o.tie, 4); if (q.tablier) p.poly([[cx - 60, ty + 70], [cx + 60, ty + 70], [cx + 74, hy + 10], [cx - 74, hy + 10]], q.tablier, 6); if (!o.tie) for (let i = 0; i < 3; i++) p.dot(cx, ty + 60 + i * 52, 7, o.buttons ?? "#c9ccd6"); });
  p.poly(T, null, 11);
  // tête : descend devant le torse, on voit de plus en plus le crâne
  const hcy = 306 + 238 * k, a = 116, b = 108 - 10 * Math.min(1, k); const E = lisse([[cx - a * 0.72, hcy - b * 0.74], [cx, hcy - b], [cx + a * 0.72, hcy - b * 0.74], [cx + a, hcy], [cx + a * 0.7, hcy + b * 0.76], [cx, hcy + b], [cx - a * 0.7, hcy + b * 0.76], [cx - a, hcy]] as P2[], 8);
  if (o.longHair) for (const s of [-1, 1]) p.poly(lisse([[cx + s * 60, hcy - 60], [cx + s * 128, hcy - 20], [cx + s * 134, hcy + 120 + 50 * k], [cx + s * 84, hcy + 134 + 50 * k]] as P2[]), o.longHair, 10);
  p.shadedFill(E, skin, mul(skin, [0.96, 0.86, 0.84]), light, a);
  const fy = hcy + 96 * k; p.clip(E, () => {
    if (fy < hcy + b * 0.95) { for (const s of [-1, 1]) { p.arc(cx + s * 32, fy + 6, 17, 12, 20, 160, 9); p.stroke([[cx + s * 18, fy - 24], [cx + s * 50, fy - 30 + 8]], 9); if (o.glasses) p.ell(cx + s * 33, fy, 30, 27, null, 6); } p.stroke([[cx - 15, fy + 46], [cx + 15, fy + 46]], 9); if (o.moustache) p.stroke([[cx - 34, fy + 34], [cx, fy + 26], [cx + 34, fy + 34]], 12, o.moustache); }
    const cut = hcy - 26 + 112 * Math.min(1.1, k); const hair = q.charlotte ? "#eef6ff" : q.casque ? "#ffd23d" : o.hair ?? "#1c1820";
    const H: P2[] = [[cx - a - 20, hcy - b - 20], [cx + a + 20, hcy - b - 20], [cx + a + 20, cut]]; for (let i = 1; i < 8; i++) H.push([cx + a + 20 - (2 * (a + 20) * i) / 8, cut + (i % 2 ? 11 : 0)]); H.push([cx - a - 20, cut]);
    p.shadedFill(H, hair, mul(hair, [0.7, 0.7, 0.78]), light, a); p.poly(H, null, 8);
    if (o.sideHair) p.ell(cx, hcy - 34 + 60 * k, 62, 40, skin, 6); // crâne dégarni du président
    else if (k > 0.35 && !q.charlotte && !q.casque) for (let i = -2; i <= 2; i++) p.stroke([[cx + i * 5, hcy - 40 + 24 * k], [cx + i * 34, cut - 14]], 4, "#5a5264"); // raie des cheveux
    if (q.charlotte) for (let i = -3; i <= 3; i++) p.stroke([[cx + i * 30, cut - 4], [cx + i * 26, cut - 24]], 5, "#a9c3dc");
  });
  p.poly(E, null, 11);
};
const K = (v: number) => Math.round(v * 14) / 14;
export const salut = (q: SalutOpts, id: string) => { const k = K(q.k); return { okey: "sal", ckey: id + k, custom: salutFace({ ...q, k }), o: q.o, view: "front" as const }; };
