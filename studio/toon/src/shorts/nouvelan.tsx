// NipponFlash — « Combien coûte le Nouvel An au Japon ? » (nouvelan) : format PRIX, moteur toon (skill shorts-animes), mode gratuit.
// Voix : studio/stories/nouvelan.py (OmniVoice) ; faits et sources dans ce même fichier .py. Adapté de combien.tsx.
// Trois lieux : SALLE DU NOUVEL AN + osechi (origine), RUE du sanctuaire + torii + tronc à offrandes (x = 40), MARCHÉ aux enchères du thon (x = 80).
import * as THREE from "three";
import { ShortDef, Shot, Stage, FPS, sayer, ss, pop, ramp, mix, Mood } from "../moteur/engine";
import { Batch, box, cyl, rod, ctex, mat, glow } from "../moteur/geo";
import { LIGHTS } from "../moteur/look/lights";
import { YUKI, SALARYMAN, Pen, INK, fxBurst, fxStars, Outfit, SKINS, mix as cmix } from "../moteur/toon";
import { GRADES } from "../moteur/look/grade";
import words from "./nouvelan-words.json";

const say = sayer(words as any);
const F = (t: number) => Math.round(t * FPS);
const T = {
  au: say("Au Japon, un seul"), maison: say("maison"), avant: say("Mais d'abord"), n1: say("Prix numéro un"), sanct: say("sanctuaire"),
  app: say("hatsumode"), piece: say("une pièce"), comb1: say("Alors, combien"), rep1: say("cinq yens"), cent: say("centimes"),
  pq1: say("Pourquoi si peu"), goen: say("veut aussi"), lien: say("lien"),
  n2: say("Prix numéro deux"), boites: say("Des boîtes"), ose: say("l'osechi"), voeu: say("un vœu"), crev: say("Les crevettes"), oeufs: say("Les œufs"),
  dirais: say("Tu dirais"), rep2: say("En moyenne"), env: say("Environ cent"), grimpe: say("grimpe"),
  n3: say("Prix numéro trois"), thon: say("Un thon rouge"), prem: say("Le tout premier"), alors: say("Alors ? Mille"), fait: say("En fait"), marteau: say("marteau"),
  rep3: say("510 millions"), pres: say("Près de trois"), pourq: say("Pourquoi ? C'est"), chaine: say("Et la chaîne"), pub: say("pub géante"),
  moi: say("Moi, je garde"), toi: say("Et toi"), abo: say("Abonne-toi"),
};
const LAST = (words as any[])[(words as any[]).length - 1].b;
const END = F(LAST + 1.4);

// ---------------- personnages ----------------
const PASSANTS: Outfit[] = [
  { jacket: "#3f6fb5", pants: "#3b3f52", boots: "#4a3426", hat: "hair", hair: "#1c1820", skin: SKINS[1] },
  { jacket: "#c25a7a", pants: "#3b3f52", boots: "#4a3426", hat: "hair", hair: "#2a1a14", longHair: "#2a1a14", skin: SKINS[0] },
  { jacket: "#5d7a3a", pants: "#4a4f66", boots: "#2a2230", hat: "cap", cap: "#f0a21e", skin: SKINS[2] },
  { ...SALARYMAN, tie: "#c0353a", hair: "#3a2a20" },
  { jacket: "#7b5ac9", pants: "#3b3f52", boots: "#5a3b2a", hat: "hair", hair: "#5a3b2a", longHair: "#5a3b2a", skin: SKINS[1] },
  { jacket: "#e0e0e0", pants: "#2c3550", boots: INK, hat: "hair", hair: "#d0d0d0", glasses: true, skin: SKINS[0], build: "stout" },
];
const CRIEUR: Outfit = { ...SALARYMAN, jacket: "#f4f1ea", pants: "#3b3f52", hat: "cap", cap: "#2e6e8e", tie: null as any };

// ---------------- ambiances ----------------
const D = LIGHTS.day;
const dedans: Mood = { L: { ...D, lit: [1.5, 1.36, 1.18], shade: [0.46, 0.42, 0.44], lift: [0.07, 0.05, 0.05], sideK: 0.86, fogNear: 50, fogFar: 220, fog: "#e8dcc8", charTint: [1, 0.97, 0.94] }, sat: 1.12 };
const choc: Mood = { L: { ...D, lit: [1.6, 1.3, 0.85], shade: [0.36, 0.24, 0.16], lift: [0.08, 0.05, 0.02], sideK: 0.8, fogNear: 30, fogFar: 140, fog: "#6a4a18", charTint: [1.05, 0.95, 0.8], charShade: 0.8, sideTint: [1.0, 0.9, 0.7] }, sat: 1.2, sky: ["#a87a20", "#8a6018", "#6a4812", "#4a320c", "#2e1f08"], grade: GRADES.golden };
const rue: Mood = { L: { ...D }, sat: 1.12 };

// ---------------- plans ----------------
const RX = 40, KX = 80; // rue du sanctuaire, marché
const shot = (a: number, b: number, s: Omit<Shot, "a" | "b">): Shot => ({ a, b, ...s });
const SHOTS: Shot[] = [
  // intro : rue du sanctuaire
  shot(0, F(T.avant - 0.1), { from: { pos: [RX + 0.3, 1.7, 9.5], look: [RX, 1.5, 2], fov: 46 }, to: { pos: [RX + 0.2, 1.6, 7.4], look: [RX, 1.5, 2], fov: 44 }, blur: 3, focus: [RX, 1.3, 3.2], kicks: [F(T.maison) + 2] }),
  shot(F(T.avant - 0.1), F(T.n1 - 0.1), { from: { pos: [RX + 1.0, 1.6, 6.8], look: [RX, 1.7, 3.2], fov: 42 }, to: { pos: [RX + 0.7, 1.6, 6.2], look: [RX, 1.72, 3.2], fov: 41 }, glide: 14, blur: 6 }),
  // 1. sanctuaire
  shot(F(T.n1 - 0.1), F(T.app - 0.08), { from: { pos: [RX + 0.3, 1.8, 6.2], look: [RX + 0.2, 1.4, -1.0], fov: 50 }, to: { pos: [RX + 0.3, 1.7, 5.0], look: [RX + 0.2, 1.4, -1.0], fov: 48 }, blur: 3 }),
  shot(F(T.app - 0.08), F(T.comb1 - 0.08), { from: { pos: [RX - 1.2, 1.5, 4.2], look: [RX + 0.3, 1.2, -0.6], fov: 46 }, to: { pos: [RX - 0.9, 1.5, 3.7], look: [RX + 0.3, 1.25, -0.6], fov: 44 }, glide: 12, blur: 4, kicks: [F(T.piece) + 8] }),
  shot(F(T.comb1 - 0.08), F(T.pq1 - 0.08), { from: { pos: [RX + 0.3, 1.5, 4.0], look: [RX + 0.2, 1.4, 0], fov: 44 }, to: { pos: [RX + 0.25, 1.5, 3.5], look: [RX + 0.2, 1.42, 0], fov: 42 }, glide: 12, blur: 5, kicks: [F(T.rep1) + 2] }),
  shot(F(T.pq1 - 0.08), F(T.n2 - 0.1), { from: { pos: [RX + 1.3, 1.6, 4.4], look: [RX + 0.1, 1.5, -0.2], fov: 44 }, to: { pos: [RX + 1.0, 1.6, 3.8], look: [RX + 0.1, 1.52, -0.2], fov: 42 }, glide: 14, blur: 4, kicks: [F(T.lien) + 1] }),
  // 2. osechi (origine)
  shot(F(T.n2 - 0.1), F(T.ose - 0.08), { from: { pos: [0.6, 1.8, 6.0], look: [0, 1.1, -1.0], fov: 48 }, to: { pos: [0.4, 1.7, 4.8], look: [0, 1.1, -1.0], fov: 46 }, blur: 3 }),
  shot(F(T.ose - 0.08), F(T.dirais - 0.08), { from: { pos: [-0.4, 1.6, 3.8], look: [0.1, 1.1, -0.5], fov: 46 }, to: { pos: [-0.3, 1.55, 3.2], look: [0.1, 1.12, -0.5], fov: 44 }, glide: 12, blur: 5, kicks: [F(T.crev) + 1, F(T.oeufs) + 1] }),
  shot(F(T.dirais - 0.08), F(T.n3 - 0.1), { from: { pos: [0.5, 1.5, 4.2], look: [0.2, 1.3, -0.5], fov: 44 }, to: { pos: [0.4, 1.5, 3.6], look: [0.2, 1.32, -0.5], fov: 42 }, glide: 14, blur: 4, kicks: [F(T.rep2) + 2] }),
  // 3. marché aux enchères
  shot(F(T.n3 - 0.1), F(T.alors - 0.08), { from: { pos: [KX + 0.35, 1.7, 4.8], look: [KX + 0.3, 1.2, -0.6], fov: 48 }, to: { pos: [KX + 0.3, 1.6, 3.9], look: [KX + 0.3, 1.2, -0.6], fov: 46 }, blur: 3 }),
  shot(F(T.alors - 0.08), F(T.fait - 0.08), { from: { pos: [KX + 1.9, 1.5, 3.4], look: [KX + 0.9, 1.3, 0.3], fov: 44 }, to: { pos: [KX + 1.8, 1.5, 3.0], look: [KX + 0.9, 1.32, 0.3], fov: 42 }, glide: 12, blur: 5 }),
  shot(F(T.fait - 0.08), F(T.rep3 - 0.08), { from: { pos: [KX - 0.3, 1.8, 5.2], look: [KX, 1.3, -0.6], fov: 50 }, to: { pos: [KX - 0.2, 1.75, 4.4], look: [KX, 1.3, -0.6], fov: 48 }, blur: 2, kicks: [F(T.marteau) + 3] }),
  shot(F(T.rep3 - 0.08), F(T.pourq - 0.08), { from: { pos: [KX, 1.4, 2.9], look: [KX, 1.3, -0.6], fov: 42 }, to: { pos: [KX, 1.4, 2.4], look: [KX, 1.32, -0.6], fov: 40 }, glide: 10, blur: 6, kicks: [F(T.rep3) + 1, F(T.pres) + 1] }),
  shot(F(T.pourq - 0.08), F(T.moi - 0.1), { from: { pos: [KX + 1.8, 1.6, 4.4], look: [KX + 0.3, 1.25, -0.3], fov: 46 }, to: { pos: [KX + 1.2, 1.55, 3.8], look: [KX + 0.3, 1.25, -0.3], fov: 44 }, glide: 14, blur: 4 }),
  // fin : rue du sanctuaire
  shot(F(T.moi - 0.1), F(T.toi - 0.08), { from: { pos: [RX + 0.2, 1.7, 7.5], look: [RX, 1.4, 2], fov: 46 }, to: { pos: [RX + 0.1, 1.6, 6.6], look: [RX, 1.4, 2], fov: 44 }, blur: 3 }),
  shot(F(T.toi - 0.08), F(T.abo - 0.1), { from: { pos: [RX + 0.25, 1.6, 6.6], look: [RX, 1.7, 3.2], fov: 42 }, to: { pos: [RX + 0.15, 1.6, 6.1], look: [RX, 1.72, 3.2], fov: 41 }, glide: 14, blur: 6 }),
  shot(F(T.abo - 0.1), END, { from: { pos: [RX + 0.3, 1.6, 7.0], look: [RX, 1.4, 3.0], fov: 44 }, to: { pos: [RX + 0.2, 1.7, 8.0], look: [RX, 1.45, 3.0], fov: 46 }, glide: 12, blur: 3 }),
];

// ---------------- textures ----------------
const sol = (k: string, a: string, b: string) => ctex("sol" + k, 512, 512, (g, r) => { g.fillStyle = b; g.fillRect(0, 0, 512, 512); for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = [a, cmix(a, b, 0.15), cmix(a, "#ffffff", 0.08)][Math.floor(r() * 3)]; g.fillRect(x * 128 + 3, y * 128 + 3, 122, 122); } });
const vertSign = (k: string, txt: string, bg: string) => ctex("vs" + k, 128, 512, (g) => {
  g.fillStyle = INK; g.fillRect(0, 0, 128, 512); g.fillStyle = bg; g.fillRect(8, 8, 112, 496); g.fillStyle = "#fff6e0"; g.textAlign = "center"; g.textBaseline = "middle";
  g.font = '900 84px "Noto Sans CJK JP","Noto Sans CJK TC",sans-serif'; [...txt].forEach((c, i) => g.fillText(c, 64, 70 + i * 112));
});
const banniere = (k: string, txt: string, bg: string, fg = "#fff6e0", w = 1024, h = 256, size = 150) => ctex("ban" + k, w, h, (g) => {
  g.fillStyle = INK; g.fillRect(0, 0, w, h); g.fillStyle = bg; g.fillRect(10, 10, w - 20, h - 20); g.fillStyle = fg; g.textAlign = "center"; g.textBaseline = "middle";
  g.font = `900 ${size}px "Noto Sans CJK JP","Noto Sans CJK TC",sans-serif`; g.fillText(txt, w / 2, h / 2 + 8);
});

// ---------------- dessins 2D ----------------
const question = (col: string) => (p: Pen) => { p.ell(150, 150, 130, 130, col, 12); const g = p.g; g.fillStyle = "#fff"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = '900 200px "Arial Black",sans-serif'; g.fillText("?", 150, 162); };
const etiquette = (l1: string, l2: string, col: string) => (p: Pen) => {
  p.poly([[20, 30], [560, 30], [560, 270], [20, 270]], col, 12);
  const g = p.g; g.fillStyle = "#fff"; g.textAlign = "center"; g.textBaseline = "middle";
  const fit = (txt: string, sz: number) => { g.font = `900 ${sz}px "Arial Black",sans-serif`; const w = g.measureText(txt).width; if (w > 500) g.font = `900 ${Math.floor(sz * 500 / w)}px "Arial Black",sans-serif`; };
  fit(l1, 92); g.fillText(l1, 290, 115); fit(l2, 62); g.fillStyle = "#fff3b0"; g.fillText(l2, 290, 215);
};
const signe = (txt: string, col: string) => (p: Pen) => { const g = p.g; g.fillStyle = col; g.strokeStyle = INK; g.lineWidth = 14; g.textAlign = "center"; g.textBaseline = "middle"; g.font = '900 220px "Arial Black",sans-serif'; g.strokeText(txt, 150, 160); g.fillText(txt, 150, 160); };
const yens = (p: Pen) => { for (let i = 0; i < 3; i++) { const x = 70 + i * 80, y = 60 + i * 50; p.poly([[x, y], [x + 200, y], [x + 200, y + 110], [x, y + 110]], "#e8dcc0", 8); const g = p.g; g.fillStyle = "#5a7a2a"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = '900 64px "Arial Black",sans-serif'; g.fillText("¥", x + 100, y + 58); } };
const piece5 = (p: Pen) => { // pièce de 5 yens : dorée, trouée
  p.ell(150, 150, 125, 125, "#e2b23c", 12); p.ell(150, 150, 98, 98, null, 5); p.ell(150, 150, 34, 34, "#3a2a20", 9);
  const g = p.g; g.fillStyle = "#8a5a10"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = '900 46px "Noto Sans CJK JP",sans-serif'; g.fillText("五円", 150, 230);
  for (let i = 0; i < 8; i++) { const a = -2.8 + i * 0.2; p.line([[150 + 60 * Math.cos(a), 150 + 60 * Math.sin(a)], [150 + 80 * Math.cos(a), 150 + 80 * Math.sin(a)]], "#b0821e", 6); }
};
const lienCard = (p: Pen) => { // deux petites mains reliées par un fil rouge + 縁
  p.ell(60, 170, 46, 40, "#f2c9a8", 9); p.ell(240, 170, 46, 40, "#f2c9a8", 9);
  p.stroke([[90, 170], [120, 120], [150, 175], [180, 120], [210, 170]], 10, "#e0353a");
  const g = p.g; g.fillStyle = "#e0353a"; g.strokeStyle = INK; g.lineWidth = 10; g.textAlign = "center"; g.textBaseline = "middle"; g.font = '900 110px "Noto Sans CJK JP",sans-serif'; g.strokeText("縁", 150, 60); g.fillText("縁", 150, 60);
};
const maison = (p: Pen) => { p.poly([[60, 150], [150, 60], [240, 150]], "#c0353a", 10); p.poly([[80, 150], [220, 150], [220, 270], [80, 270]], "#f2e3c4", 10); p.poly([[130, 200], [170, 200], [170, 270], [130, 270]], "#8b5a2b", 7); p.poly([[180, 170], [205, 170], [205, 195], [180, 195]], "#bfe6ff", 5); };
const thon = (p: Pen) => { // thon rouge de profil
  p.poly([[40, 150], [120, 85], [260, 70], [380, 95], [440, 150], [380, 205], [260, 230], [120, 215]], "#3a4a6a", 11);
  p.poly([[120, 160], [260, 175], [380, 165], [440, 150], [380, 205], [260, 230], [120, 215]], "#c9d2dc", 0);
  p.poly([[40, 150], [120, 85], [260, 70], [380, 95], [440, 150], [380, 205], [260, 230], [120, 215]], null as any, 11);
  p.poly([[440, 150], [490, 85], [480, 150], [490, 215]], "#3a4a6a", 9); // queue
  p.poly([[230, 72], [270, 30], [290, 78]], "#3a4a6a", 8); p.poly([[230, 228], [270, 268], [290, 222]], "#3a4a6a", 8);
  for (let i = 0; i < 6; i++) p.poly([[330 + i * 16, 98 + i * 4], [338 + i * 16, 86 + i * 4], [346 + i * 16, 100 + i * 4]], "#ffd935", 4);
  p.ell(95, 135, 16, 16, "#fff", 6); p.ell(97, 135, 7, 7, INK, 0); p.line([[40, 160], [80, 165]], INK, 6);
};
const osechi = (p: Pen) => { // boîtes laquées empilées, celle du haut ouverte
  p.poly([[40, 190], [460, 190], [460, 290], [40, 290]], "#1d1416", 10); p.line([[40, 240], [460, 240]], "#c0353a", 8);
  p.poly([[60, 60], [440, 60], [440, 190], [60, 190]], "#c0353a", 10);
  const cases: [number, number, string][] = [[80, 75, "#ff8a5a"], [205, 75, "#ffd935"], [330, 75, "#f4f1ea"], [80, 132, "#5cc46a"], [205, 132, "#8b4a2b"], [330, 132, "#ff6a8a"]];
  cases.forEach(([x, y, c]) => { p.poly([[x, y], [x + 100, y], [x + 100, y + 48], [x, y + 48]], "#2a1a14", 5); p.ell(x + 32, y + 24, 22, 15, c, 5); p.ell(x + 68, y + 24, 22, 15, c, 5); });
};
const crevette = (p: Pen) => { p.stroke([[220, 80], [250, 150], [220, 220], [150, 250], [90, 220]], 46, "#ff7a4a"); for (let i = 0; i < 4; i++) p.line([[235 - i * 25, 110 + i * 35], [200 - i * 25, 125 + i * 32]], "#c84a2a", 6); p.line([[210, 75], [120, 30]], "#c84a2a", 5); p.line([[215, 78], [150, 20]], "#c84a2a", 5); p.ell(205, 95, 8, 8, INK, 0); };
const oeufsH = (p: Pen) => { p.poly([[50, 100], [250, 80], [265, 200], [60, 220]], "#ffd23c", 10); for (let i = 0; i < 26; i++) p.ell(75 + (i % 7) * 27, 110 + Math.floor(i / 7) * 26, 9, 9, "#ffe98a", 3); };
const marteauC = (p: Pen) => { p.poly([[60, 60], [200, 60], [200, 130], [60, 130]], "#8b5a2b", 10); p.line([[130, 130], [210, 260]], "#6a4020", 22); };

// ---------------- monde ----------------
const build = (root: THREE.Group) => {
  const b = new Batch(), nc = new Batch();
  // ===== SALLE DU NOUVEL AN (origine) =====
  nc.add(box(0, -0.2, 0, 10, 0.2, 10), mat("tatami", () => ({ map: sol("t", "#cfc68a", "#9c9460") })));
  nc.add(box(0, 0, -2.6, 10, 2.9, 0.2), mat("hmur", { color: "#efe6d2" }));
  nc.add(box(-4.9, 0, 0, 0.2, 2.9, 10), mat("hmur2", { color: "#e6dcc6" }));
  nc.add(box(0, 2.9, 0, 10, 0.15, 10), mat("hplaf", { color: "#d8c8a8" }));
  for (let i = -3; i <= 3; i++) { // shoji
    nc.add(box(i * 1.0, 0.2, -2.48, 0.92, 2.3, 0.02), mat("shoji", { color: "#fbf8f0" }));
    for (let k = 1; k < 4; k++) b.add(box(i * 1.0, 0.2 + k * 0.57, -2.46, 0.92, 0.03, 0.02), mat("bois", { color: "#8b5a2b" }));
    b.add(box(i * 1.0 - 0.46, 0.2, -2.46, 0.04, 2.3, 0.03), mat("bois", { color: "#8b5a2b" }));
  }
  b.add(box(0, 0, -0.6, 1.9, 0.42, 1.0), mat("table", { color: "#5a2a1e" }));
  b.add(box(0, 0.42, -0.6, 2.0, 0.05, 1.1), mat("tablet", { color: "#7a3a26" }));
  b.add(box(-2.6, 0, -2.0, 1.4, 0.5, 0.6), mat("toko", { color: "#8b5a2b" })); // tokonoma
  b.add(cyl(-2.6, 0.5, -2.0, 0.28, 0.14, 16), mat("mochi", { color: "#f6f3ea" })); b.add(cyl(-2.6, 0.64, -2.0, 0.2, 0.12, 16), mat("mochi", { color: "#f6f3ea" })); b.add(cyl(-2.6, 0.76, -2.0, 0.08, 0.08, 12), mat("mikan", { color: "#ff9a3c" }));
  for (let x = -3; x <= 3; x += 2) nc.add(box(x, 2.84, 0.6, 0.8, 0.05, 0.3), glow("neon", "#fff3dc", 1.3));
  // ===== RUE DU SANCTUAIRE (x = 40) =====
  nc.add(box(RX, -0.2, -10, 30, 0.2, 60, 3), mat("pave", () => ({ map: sol("p", "#d9cdb8", "#8f8676") })));
  nc.add(box(RX, -0.18, -10, 3.2, 0.2, 60), mat("route", () => ({ map: sol("r", "#e0d6c2", "#b0a48c") })));
  const murs = ["#f2c6a0", "#bfe0c4", "#fff0b8", "#c9dcff", "#f7c8d0", "#e3d0ff"];
  const signes: [string, string][] = [["甘酒", "#c0353a"], ["寿司", "#1f6fb2"], ["お守り", "#e08a1e"], ["団子", "#2a8f6a"], ["福", "#b5417a"], ["茶", "#3a5fb0"]];
  for (const s of [-1, 1]) for (let i = 0; i < 6; i++) {
    const z = 6 - i * 5.2, h = 4.2 + ((i * 7 + (s > 0 ? 3 : 0)) % 4) * 0.6, x = RX + s * 5.2, c = murs[(i + (s > 0 ? 2 : 0)) % 6];
    b.add(box(x, 0, z, 3.2, h, 4.8), mat("m" + c, { color: c }));
    b.add(box(x, h, z, 3.8, 0.3, 5.3), mat("toit", { color: "#3a3f4b" }));
    nc.add(box(x - s * 1.62, 0.1, z, 0.06, 2.0, 2.2), mat("vitrine", { color: "#7fb3d1" }));
    b.add(box(x - s * 1.7, 2.3, z, 0.5, 0.06, 3.6), mat("auvent" + (i % 2), { color: i % 2 ? "#c0353a" : "#f4f1ea" }));
    const [txt, bg] = signes[(i + (s > 0 ? 3 : 0)) % 6]; const sg = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.8, 0.45), new THREE.MeshBasicMaterial({ map: vertSign(txt, txt, bg), fog: false })); sg.position.set(x - s * 1.9, 3.4, z + 1.6); sg.rotation.y = Math.PI / 2; root.add(sg);
    nc.add(cyl(x - s * 1.85, 2.6, z - 1.6, 0.18, 0.4, 12), glow("lant" + (i % 2), i % 2 ? "#ffefd0" : "#ff6a4a", 1.2));
  }
  // sanctuaire : façade du pavillon, tronc à offrandes, cloche, torii
  b.add(box(RX + 0.3, 0, -2.2, 4.4, 2.9, 0.4), mat("haiden", { color: "#a8552e" }));
  b.add(box(RX + 0.3, 2.9, -2.0, 5.4, 0.35, 1.4), mat("toitS", { color: "#2c3340" }));
  for (const dx of [-1.7, 2.3]) b.add(cyl(RX + dx, 0, -1.7, 0.14, 2.9, 12), mat("pilier", { color: "#d8412f" }));
  b.add(box(RX + 0.3, 0, -1.1, 1.5, 0.75, 0.6), mat("saisen", { color: "#7a4a22" }));
  for (let k = 0; k < 6; k++) nc.add(box(RX - 0.35 + k * 0.26, 0.76, -1.1, 0.1, 0.04, 0.56), mat("grille", { color: "#3a2418" }));
  { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.3), new THREE.MeshBasicMaterial({ map: banniere("ss", "賽銭", "#3a2418", "#ffd935", 512, 170, 110), fog: false })); m.position.set(RX + 0.3, 0.45, -0.79); root.add(m); }
  { const m = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 0.5), new THREE.MeshBasicMaterial({ map: banniere("hs", "謹賀新年", "#c0353a"), fog: false })); m.position.set(RX + 0.3, 2.6, -1.98); root.add(m); }
  b.add(rod([RX + 1.5, 2.9, -1.3], [RX + 1.5, 2.35, -1.3], 0.04), mat("corde", { color: "#d8c8a0" }));
  nc.add(cyl(RX + 1.5, 2.1, -1.3, 0.16, 0.28, 14), glow("cloche", "#f0c040", 1.1));
  b.add(rod([RX + 1.5, 2.1, -1.3], [RX + 1.5, 1.0, -1.25], 0.035), mat("cordeR", { color: "#e0353a" }));
  for (const dx of [-1.9, 1.9]) b.add(cyl(RX + dx, 0, -7.5, 0.2, 4.0, 14), mat("torii", { color: "#e0412f" }));
  b.add(box(RX, 4.0, -7.5, 5.2, 0.3, 0.45), mat("kasagi", { color: "#2a2228" }));
  b.add(box(RX, 3.45, -7.5, 4.4, 0.22, 0.3), mat("torii", { color: "#e0412f" }));
  for (let z = 4; z > -24; z -= 6) nc.add(rod([RX - 3.4, 3.6, z], [RX + 3.4, 3.6, z], 0.01), mat("fil", { color: "#333" }));
  // ===== MARCHÉ (x = 80) =====
  nc.add(box(KX, -0.2, 0, 10, 0.2, 10), mat("ksol", () => ({ map: sol("k", "#a9b0b8", "#7a828c") })));
  nc.add(box(KX, 0, -3.2, 10, 3.4, 0.2), mat("kmur", { color: "#e6e0d2" }));
  nc.add(box(KX - 4.9, 0, 0, 0.2, 3.4, 10), mat("kmur2", { color: "#dcd4c4" }));
  nc.add(box(KX, 3.4, 0, 10, 0.15, 10), mat("kplaf", { color: "#4a4f5a" }));
  { const m = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 0.9), new THREE.MeshBasicMaterial({ map: banniere("ha", "初競り 本マグロ", "#c0353a", "#fff6e0", 1024, 256, 120), fog: false })); m.position.set(KX, 2.5, -3.08); root.add(m); }
  b.add(box(KX, 0, -0.7, 3.2, 0.7, 0.9), mat("estrade", { color: "#7a828c" }));
  b.add(box(KX, 0.7, -0.7, 3.4, 0.06, 1.0), mat("plan", { color: "#c4ccd6" }));
  for (let i = 0; i < 5; i++) b.add(box(KX - 3.5 + i * 0.36, 0, -2.4, 0.3, 0.3, 0.9), mat("thonsol", { color: "#4a5a78" }));
  for (let i = 0; i < 4; i++) nc.add(cyl(KX - 1.5 + i, 3.0, -1.0, 0.25, 0.3, 12), glow("lampm", "#fff1d0", 1.2));
  b.build(root); nc.build(root, false);

  // ---------------- mise en scène ----------------
  return (t: number, f: number, api: Stage, s: Shot) => {
    const between = (a: number, c: number) => t >= a && t < c;
    const devine = (a: number, c: number, x: number, y: number, z: number, col: string) => { if (between(a, c)) { const k = pop(ramp(t, a, a + 0.3)) * (1 + 0.06 * Math.sin(t * 9)); api.card({ key: "q" + col, w: 300, h: 300, draw: question(col), x, y, z, W: 0.4 * k, H: 0.4 * k }); } };
    const prix = (a: number, c: number, l1: string, l2: string, col: string, x: number, y: number, z: number, W = 0.9) => { if (between(a, c)) { const k = pop(ramp(t, a, a + 0.35)); api.card({ key: "e" + l1, w: 580, h: 300, draw: etiquette(l1, l2, col), x, y, z, W: W * k, H: W * 0.517 * k }); } };
    const pop1 = (a: number, c: number, key: string, w: number, h: number, draw: (p: Pen) => void, x: number, y: number, z: number, W: number, H: number) => { if (between(a, c)) { const k = pop(ramp(t, a, a + 0.3)); api.card({ key, w, h, draw, x, y, z, W: W * k, H: H * k }); } };
    // ===== RUE DU SANCTUAIRE =====
    const enRue = t < T.n2 + 0.2 || t >= T.moi - 0.2;
    if (enRue) {
      for (let i = 0; i < 5; i++) { const z = -6 - i * 2.3, x = RX + (i % 2 ? 1.0 : -1.2), w = ((t * 0.55 + i * 0.37) % 1); api.person({ o: PASSANTS[i % 6], okey: "f" + i, x, z: z + (i % 2 ? 1 : -1) * (w * 2 - 1), seed: 30 + i, dir: [0, i % 2 ? 1 : -1], side: { expr: "neutral", mode: "march", phase: t * 1.1 + i, stride: 0.7 }, front: { expr: "neutral", mode: "stroll", phase: t * 1.1 + i } }); }
      if (t < T.n1 + 0.2) { // intro
        const z = mix(0.8, 3.2, ss(ramp(t, 0, T.avant)));
        api.person({ o: YUKI, okey: "yuki", x: RX, z, seed: 2, front: { expr: t < T.au + 1.2 ? "grin" : t < T.avant ? "shock" : "sly", mode: t < T.avant ? "stroll" : "stand", phase: t * 1.2, arms: t > T.avant ? "point" : undefined } });
        if (between(T.au + 0.6, T.avant)) { const k = pop(ramp(t, T.au + 0.6, T.au + 0.95)); api.card({ key: "thon", w: 500, h: 300, draw: thon, x: RX - 0.42, y: 2.25, z: 3.3, W: 0.55 * k, H: 0.33 * k }); api.card({ key: "sup", w: 300, h: 300, draw: signe(">", "#ff4a4a"), x: RX + 0.06, y: 2.25, z: 3.3, W: 0.36 * k, H: 0.36 * k }); }
        pop1(T.maison - 0.1, T.avant, "maison", 300, 300, maison, RX + 0.45, 2.25, 3.3, 0.4, 0.4);
        if (t > T.avant) { const cols = ["#3f6fb5", "#2a8f6a", "#c0353a"]; cols.forEach((c, i) => { const k = pop(ramp(t, T.avant + 0.4 + 0.15 * i, T.avant + 0.7 + 0.15 * i)); api.card({ key: "q" + c, w: 300, h: 300, draw: question(c), x: RX - 0.48 + i * 0.48, y: 2.2, z: 3.0, W: 0.28 * k, H: 0.28 * k }); }); }
      } else if (t < T.n2 + 0.2) { // sanctuaire
        const yx = t < T.app ? mix(RX + 1.4, RX - 0.3, ss(ramp(t, T.n1, T.app))) : RX - 0.3;
        const lance = between(T.piece, T.comb1);
        api.person({ o: YUKI, okey: "yuki", x: yx, z: 0.1, seed: 2, view: t < T.app ? undefined : "front", dir: t < T.app ? [-1, -0.2] : undefined,
          front: { facing: lance ? 1 : 0, look: lance ? 0.8 : 0, expr: t < T.piece ? "grin" : t < T.comb1 ? "smile" : t < T.rep1 ? "sly" : t < T.pq1 ? "laugh" : t < T.lien ? "sly" : "laugh", mode: "stand", arms: lance ? "point" : t >= T.lien ? "cheeks" : t >= T.rep1 && t < T.pq1 ? "hips" : t >= T.comb1 ? "point" : undefined },
          side: { expr: "grin", mode: "march", phase: t * 1.3, stride: 0.7 } });
        if (between(T.piece, T.piece + 0.7)) { const u = ss(ramp(t, T.piece, T.piece + 0.6)); api.card({ key: "p5v", w: 300, h: 300, draw: piece5, x: mix(RX - 0.1, RX + 0.3, u), y: 1.3 + 0.6 * Math.sin(u * Math.PI), z: mix(-0.1, -1.0, u), W: 0.14, H: 0.14, roll: u * 8 }); }
        if (between(T.piece + 0.55, T.piece + 1.05)) api.card({ key: "burst" + Math.floor((t - T.piece - 0.55) * 10), w: 500, h: 500, draw: (p) => fxBurst(p, (t - T.piece - 0.55) / 0.5), x: RX + 0.3, y: 0.95, z: -0.7, W: 0.6, H: 0.6 });
        devine(T.comb1 + 0.1, T.rep1, RX + 0.25, 1.95, 0.3, "#3f6fb5");
        prix(T.rep1 - 0.05, T.pq1, "5 ¥", "≈ 3 CENTIMES", "#2a8f6a", RX + 0.25, 1.95, 0.3);
        pop1(T.pq1, T.goen, "p5", 300, 300, piece5, RX + 0.3, 1.95, 0.3, 0.42, 0.42);
        if (between(T.pq1, T.goen)) api.card({ key: "goenTxt", w: 580, h: 300, draw: etiquette("GO-EN", "= 5 YENS", "#e08a1e"), x: RX + 0.3, y: 1.5, z: 0.6, W: 0.7, H: 0.36 });
        if (between(T.goen, T.n2)) { api.card({ key: "goenTxt2", w: 580, h: 300, draw: etiquette("GO-EN", "= « LIEN »", "#c0353a"), x: RX + 0.45, y: 1.98, z: 0.6, W: 0.8 * pop(ramp(t, T.goen, T.goen + 0.3)), H: 0.41 * pop(ramp(t, T.goen, T.goen + 0.3)) }); }
        pop1(T.lien - 0.05, T.n2, "lien", 300, 300, lienCard, RX - 0.3, 2.0, 0.6, 0.5, 0.5);
      } else { // fin
        api.person({ o: YUKI, okey: "yuki", x: RX, z: 3.2, seed: 2, front: { expr: t < T.toi ? "laugh" : t < T.abo ? "grin" : "laugh", mode: "stand", arms: t >= T.abo ? "up" : t >= T.toi ? "point" : "hips", wave: t >= T.abo ? t * 3 : undefined } });
        if (between(T.moi, T.toi)) { const k = pop(ramp(t, T.moi + 0.3, T.moi + 0.6)); api.card({ key: "p5f", w: 300, h: 300, draw: piece5, x: RX - 0.4, y: 2.2, z: 3.0, W: 0.42 * k, H: 0.42 * k }); api.card({ key: "lienf", w: 300, h: 300, draw: lienCard, x: RX + 0.4, y: 2.2, z: 3.0, W: 0.42 * k, H: 0.42 * k }); }
        if (between(T.toi, T.abo)) ([[piece5, "1", 300], [osechi, "2", 500], [thon, "3", 500]] as const).forEach(([d, n, w], i) => { const kk = pop(ramp(t, T.toi + 0.15 * i, T.toi + 0.15 * i + 0.3)); api.card({ key: "c" + n, w, h: 300, draw: d as any, x: RX - 0.5 + i * 0.5, y: 2.15, z: 3.0, W: (i === 0 ? 0.24 : 0.4) * kk, H: (i === 0 ? 0.24 : 0.24) * kk }); });
      }
    }
    // ===== SALLE DU NOUVEL AN =====
    if (between(T.n2 - 0.2, T.n3 + 0.2)) {
      const yx = t < T.boites ? mix(1.8, 0.75, ss(ramp(t, T.n2, T.boites))) : 0.75;
      api.person({ o: YUKI, okey: "yuki", x: yx, z: -0.2, seed: 2, view: t < T.boites ? undefined : "front", dir: t < T.boites ? [-1, 0.1] : undefined,
        front: { facing: between(T.boites, T.dirais) ? -1 : 0, look: between(T.boites, T.dirais) ? -0.7 : 0, expr: t < T.crev ? "grin" : t < T.dirais ? "laugh" : t < T.rep2 ? "sly" : t < T.grimpe ? "proud" : "shock", mode: "stand", arms: t >= T.grimpe ? "cheeks" : t >= T.rep2 ? "hips" : t >= T.boites ? "point" : undefined },
        side: { expr: "grin", mode: "march", phase: t * 1.3, stride: 0.7 } });
      api.card({ key: "osechiT", w: 500, h: 300, draw: osechi, x: -0.15, y: 0.82, z: -0.45, W: 1.2, H: 0.72 });
      if (between(T.voeu, T.crev)) for (let i = 0; i < 3; i++) api.card({ key: "st" + i + Math.floor(t * 8), w: 500, h: 500, draw: (p) => fxStars(p, ((t - T.voeu) * 0.8 + i * 0.3) % 1), x: -0.5 + i * 0.4, y: 1.35, z: -0.4, W: 0.5, H: 0.5, soft: true });
      pop1(T.crev - 0.05, T.dirais, "crev", 300, 300, crevette, -0.55, 1.75, -0.2, 0.42, 0.42);
      if (between(T.crev + 0.4, T.dirais)) api.card({ key: "vieux", w: 580, h: 300, draw: etiquette("LONGUE VIE", "", "#c0353a"), x: -0.55, y: 1.42, z: -0.15, W: 0.42, H: 0.22 });
      pop1(T.oeufs - 0.05, T.dirais, "oeufs", 300, 300, oeufsH, 0.25, 1.75, -0.2, 0.42, 0.42);
      if (between(T.oeufs + 0.4, T.dirais)) api.card({ key: "enf", w: 580, h: 300, draw: etiquette("ENFANTS", "", "#3f6fb5"), x: 0.25, y: 1.42, z: -0.15, W: 0.42, H: 0.22 });
      devine(T.dirais + 0.1, T.rep2, 0.3, 2.0, 0.2, "#2a8f6a");
      prix(T.rep2 - 0.05, T.n3, "≈ 30 000 ¥", "≈ 160 € !", "#2a8f6a", 0.3, 2.0, 0.2);
      if (between(T.grimpe, T.n3)) api.card({ key: "fl" + Math.floor(t * 4) % 2, w: 300, h: 300, draw: signe("↑", "#ff4a4a"), x: 0.92, y: 2.0 + 0.04 * Math.sin(t * 10), z: 0.25, W: 0.26, H: 0.26 });
    }
    // ===== MARCHÉ AUX ENCHÈRES =====
    if (between(T.n3 - 0.2, T.moi + 0.1)) {
      const hausse = between(T.marteau, T.pourq);
      api.person({ o: CRIEUR, okey: "crieur", x: KX - 0.9, z: -1.6, seed: 61, view: "front", front: { expr: hausse ? "laugh" : "grin", mode: "stand", arms: hausse ? "up" : "point", wave: hausse ? t * 4 : undefined } });
      [[-2.2, 0, 0.6], [-1.5, 3, 1.0], [1.6, 5, 0.9], [2.3, 1, 0.5]].forEach(([dx, v, z], i) => api.person({ o: PASSANTS[v], okey: "a" + i, x: KX + dx, z, seed: 80 + i, view: "front", front: { facing: dx > 0 ? -1 : 1, look: dx > 0 ? -0.7 : 0.7, expr: hausse ? (i % 2 ? "shock" : "grin") : "neutral", mode: "stand", arms: hausse && (Math.floor(t * 2 + i) % 2 === 0) ? "up" : undefined } }));
      const yx = KX + 0.75;
      api.person({ o: YUKI, okey: "yuki", x: yx, z: 0.6, seed: 2, view: "front", front: { facing: t < T.alors ? -1 : 0, look: t < T.alors ? -0.8 : 0, expr: t < T.alors ? "smile" : t < T.fait ? "sly" : t < T.rep3 ? "nervous" : t < T.pourq ? "shock" : "smile", mode: "stand", arms: between(T.rep3, T.pourq) ? "cheeks" : t >= T.alors && t < T.fait ? "point" : undefined } });
      api.card({ key: "thonM", w: 500, h: 300, draw: thon, x: KX - 0.1, y: 0.98, z: -0.6, W: 1.2, H: 0.72 });
      pop1(T.prem, T.alors, "un", 300, 300, signe("N°1", "#ffd935"), KX + 0.45, 1.95, -0.2, 0.4, 0.4);
      if (between(T.alors, T.fait)) { const k = pop(ramp(t, T.alors, T.alors + 0.3)); api.card({ key: "mille", w: 580, h: 300, draw: etiquette("1 000 € ?", "10 000 € ?", "#3f6fb5"), x: KX + 0.9, y: 1.98, z: 0.6, W: 0.6 * k, H: 0.31 * k }); }
      if (between(T.marteau - 0.1, T.rep3)) { const u = ss(ramp(t, T.marteau - 0.1, T.marteau + 0.15)); api.card({ key: "mart", w: 300, h: 300, draw: marteauC, x: KX + 0.5, y: 1.9, z: -0.2, W: 0.4, H: 0.4, roll: -40 + 60 * u }); }
      if (between(T.fait + 0.5, T.rep3)) api.card({ key: "yens" + (Math.floor(t * 6) % 2), w: 400, h: 330, draw: yens, x: KX - 0.4, y: 2.0 + 0.04 * Math.sin(t * 12), z: -0.3, W: 0.5, H: 0.42 });
      prix(T.rep3 - 0.05, T.pourq, "510 000 000 ¥", "≈ 2,8 MILLIONS € !", "#c0353a", KX, 1.72, -0.3, 1.1);
      if (between(T.rep3, T.rep3 + 1.0)) api.card({ key: "st" + Math.floor((t - T.rep3) * 10), w: 500, h: 500, draw: (p) => fxStars(p, (t - T.rep3) / 1.0), x: KX, y: 1.95, z: -0.25, W: 1.2, H: 1.2, soft: true });
      if (between(T.pourq + 0.3, T.chaine)) { const k = pop(ramp(t, T.pourq + 0.3, T.pourq + 0.6)); api.card({ key: "bonheur", w: 580, h: 300, draw: etiquette("1ER THON", "PORTE-BONHEUR", "#2a8f6a"), x: KX - 0.1, y: 1.98, z: -0.2, W: 0.7 * k, H: 0.36 * k }); }
      if (between(T.chaine, T.moi)) { const k = pop(ramp(t, T.pub - 0.2, T.pub + 0.1)); api.card({ key: "tv", w: 580, h: 300, draw: etiquette("À LA TÉLÉ", "PUB GÉANTE !", "#e08a1e"), x: KX - 0.1, y: 1.98, z: -0.2, W: 0.7 * k, H: 0.36 * k }); }
    }
  };
};

export const NOUVELAN: ShortDef = {
  id: "Nouvelan", frames: END, shots: SHOTS, words: words as any, audio: "nouvelan/mix.wav",
  moods: { rue, dedans, choc }, sun: [0.5, 0.8, 0.5], build,
  light: [
    { f: 0, mood: "rue" }, { f: F(T.n2 - 0.1), mood: "dedans" }, { f: F(T.n3 - 0.1), mood: "dedans" },
    { f: F(T.fait), mood: "choc", dur: 8 }, { f: F(T.pourq), mood: "dedans", dur: 10 }, { f: F(T.moi - 0.1), mood: "rue" },
  ],
  titles: [
    { a: 0, b: F(T.avant), txt: "COMBIEN COÛTE LE\nNOUVEL AN AU JAPON ?", size: 88 },
    { a: F(T.n1), b: F(T.n1 + 2.4), txt: "N°1 : L'OFFRANDE", size: 84 },
    { a: F(T.comb1), b: F(T.rep1), txt: "DEVINE LE PRIX !", size: 84 },
    { a: F(T.rep1), b: F(T.pq1), txt: "RÉPONSE", col: "vert" },
    { a: F(T.pq1), b: F(T.n2 - 0.1), txt: "UN JEU DE MOTS", col: "vert", size: 80 },
    { a: F(T.n2), b: F(T.n2 + 2.4), txt: "N°2 : L'OSECHI", size: 84 },
    { a: F(T.dirais), b: F(T.rep2), txt: "DEVINE LE PRIX !", size: 84 },
    { a: F(T.rep2), b: F(T.n3 - 0.1), txt: "RÉPONSE", col: "vert" },
    { a: F(T.n3), b: F(T.n3 + 2.4), txt: "N°3 : UN SEUL THON", size: 84 },
    { a: F(T.alors), b: F(T.fait), txt: "DEVINE LE PRIX !", size: 84 },
    { a: F(T.rep3), b: F(T.pourq), txt: "RECORD !", col: "rouge" },
    { a: F(T.pourq), b: F(T.moi), txt: "1RE VENTE DE L'ANNÉE", col: "vert", size: 76 },
    { a: F(T.toi), b: F(T.abo), txt: "TU AVAIS DEVINÉ ?", size: 84 },
    { a: F(T.abo), b: END, txt: "ABONNE-TOI !", col: "rouge" },
  ],
};
