// NipponFlash — « Si tu veux un gâteau de Noël au Japon » : format TUTO ABSURDE en 3 étapes, moteur toon, mode gratuit.
// Voix : studio/stories/gateaunoel.py (OmniVoice) ; fait réel et sources dans ce même .py. Lieux : SALON (origine), PÂTISSERIE (x = 20), RUE (x = 40).
import * as THREE from "three";
import { ShortDef, Shot, Stage, FPS, sayer, ss, pop, ramp, mix, Mood } from "../moteur/engine";
import { Batch, box, ctex, mat, glow } from "../moteur/geo";
import { LIGHTS } from "../moteur/look/lights";
import { YUKI, SALARYMAN, CHEF, Pen, INK, fxBurst, Outfit, SKINS, mix as cmix } from "../moteur/toon";
import { GRADES } from "../moteur/look/grade";
import words from "./gateaunoel-words.json";

const say = sayer(words as any);
const F = (t: number) => Math.round(t * FPS);
const T = {
  si: say("Si tu"), plup: say("la plupart"), err: say("Mais c'est une"), japon: say("Au Japon, le"), gen: say("Une genoise"), blanc: say("Blanc et rouge"),
  soir: say("On le mange"), fam: say("En famille"), amour: say("en amoureux"), res: say("Et il faut"), vit: say("Le 24 au"), etapes: say("Donc, il y a"),
  e1: say("Premierement"), oct: say("En octobre"), juil: say("En juillet"), ticket: say("La patissiere"), oreil: say("Tu dors"),
  e2: say("Deuxiemement"), f1: say("Une fraise"), f10: say("Dix fraises"), f1000: say("Mille fraises"), cuis: say("Ton gateau est"), vois: say("Tes voisins"),
  e3: say("Troisiemement"), creme: say("La creme recouvre"), fuji: say("Le mont Fuji"), cuil: say("Le 24 decembre"), miette: say("Trois secondes"),
  toi: say("Toi, tu"), abo: say("Abonne-toi"), surtout: say("Et surtout"),
};
const LAST = (words as any[])[(words as any[]).length - 1].b;
const END = F(LAST + 1.2);

// ---------------- personnages ----------------
const MERE: Outfit = { jacket: "#c25a7a", pants: "#3b3f52", boots: "#4a3426", hat: "hair", hair: "#2a1a14", longHair: "#2a1a14", skin: SKINS[0] } as Outfit;
const PAPA: Outfit = { ...SALARYMAN, tie: "#c0353a" } as Outfit;
const AMOUREUX: Outfit = { jacket: "#3f6fb5", pants: "#3b3f52", boots: "#4a3426", hat: "hair", hair: "#1c1820", skin: SKINS[1] } as Outfit;
const PATISSIERE: Outfit = { ...CHEF, build: undefined, hat: "cap", cap: "#ffffff", longHair: "#3a2a20" } as Outfit;
const VOISIN: Outfit = { ...SALARYMAN, jacket: "#5d7a3a", tie: "#f0a21e", hair: "#3a2a20" } as Outfit;
const PASSANTS: Outfit[] = [
  { jacket: "#3f6fb5", pants: "#3b3f52", boots: "#4a3426", hat: "hair", hair: "#1c1820", skin: SKINS[1] },
  { jacket: "#5d7a3a", pants: "#4a4f66", boots: "#2a2230", hat: "cap", cap: "#f0a21e", skin: SKINS[2] },
  { jacket: "#7b5ac9", pants: "#3b3f52", boots: "#5a3b2a", hat: "hair", hair: "#5a3b2a", longHair: "#5a3b2a", skin: SKINS[1] },
  { jacket: "#e0e0e0", pants: "#2c3550", boots: INK, hat: "hair", hair: "#d0d0d0", glasses: true, skin: SKINS[0], build: "stout" },
] as Outfit[];

// ---------------- ambiances ----------------
const D = LIGHTS.day;
const jour: Mood = { L: { ...D }, sat: 1.12 };
const interdit: Mood = { L: { ...D, lit: [1.45, 0.82, 0.78], shade: [0.34, 0.16, 0.2], lift: [0.08, 0.03, 0.05], sideK: 0.8, fogNear: 30, fogFar: 120, fog: "#5a1e28", charTint: [1.0, 0.8, 0.78], charShade: 0.8, sideTint: [1.0, 0.75, 0.75] }, sat: 1.15, sky: ["#7a2030", "#6a1c2a", "#561624", "#44121e", "#300c16"], grade: GRADES.golden };
const soir: Mood = { L: { ...D, lit: [1.5, 1.15, 0.9], shade: [0.4, 0.3, 0.42], lift: [0.07, 0.04, 0.08], fog: "#f0b890", fogNear: 40, fogFar: 160 }, sat: 1.2, sky: ["#ffb070", "#ff9a6a", "#e07a7a", "#9a5a8a", "#4a3a6a"], grade: GRADES.golden };

// ---------------- plans ----------------
const PX = 20, RX = 40;
const shot = (a: number, b: number, s: Omit<Shot, "a" | "b">): Shot => ({ a, b, ...s });
const large = { pos: [0, 1.5, 5.6] as [number, number, number], look: [0, 1.25, -0.5] as [number, number, number], fov: 46 };
const yukiP = (x: number) => ({ pos: [x, 1.4, 3.2] as [number, number, number], look: [x, 1.25, 0] as [number, number, number], fov: 44 });
const patP = { pos: [PX, 1.5, 5.6] as [number, number, number], look: [PX, 1.3, -0.5] as [number, number, number], fov: 46 };
const rueP = { pos: [RX, 1.8, 8.0] as [number, number, number], look: [RX, 1.9, -1] as [number, number, number], fov: 50 };
const SHOTS: Shot[] = [
  // intro : Yuki et sa bûche
  shot(0, F(T.err - 0.08), { from: { ...large, pos: [0.1, 1.5, 6.0] }, to: { ...large, pos: [0.05, 1.45, 5.0], fov: 45 }, blur: 3, focus: [0, 1.2, 0.6] }),
  shot(F(T.err - 0.08), F(T.japon - 0.08), { from: yukiP(0.15), to: { ...yukiP(0.15), pos: [0.15, 1.4, 2.8], fov: 43 }, glide: 10, blur: 5, kicks: [F(T.err) + 3] }),
  // la vraie règle
  shot(F(T.japon - 0.08), F(T.soir - 0.08), { from: { ...large, pos: [0.3, 1.55, 5.6] }, to: { ...large, pos: [0.2, 1.5, 4.9] }, glide: 14, blur: 3 }),
  shot(F(T.soir - 0.08), F(T.res - 0.08), { from: large, to: { ...large, pos: [0, 1.5, 4.9] }, glide: 12, blur: 3 }),
  // réserver : la vitrine de la pâtisserie
  shot(F(T.res - 0.08), F(T.etapes - 0.08), { from: patP, to: { ...patP, pos: [PX, 1.5, 4.8] }, glide: 12, blur: 3, kicks: [F(T.vit) + 4] }),
  shot(F(T.etapes - 0.08), F(T.e1 - 0.08), { from: large, to: { ...large, pos: [0, 1.5, 4.9] }, glide: 12, blur: 3 }),
  // étape 1 : réserver en juillet
  shot(F(T.e1 - 0.08), F(T.oreil - 0.08), { from: { ...patP, pos: [PX, 1.55, 5.2] }, to: { ...patP, pos: [PX, 1.5, 4.5] }, glide: 12, blur: 4, kicks: [F(T.juil) + 3] }),
  shot(F(T.oreil - 0.08), F(T.e2 - 0.08), { from: { ...yukiP(PX - 0.3), pos: [PX - 0.3, 1.4, 3.4] }, to: { ...yukiP(PX - 0.3), pos: [PX - 0.3, 1.4, 3.0] }, glide: 10, blur: 5 }),
  // étape 2 : les fraises, le gâteau géant
  shot(F(T.e2 - 0.08), F(T.cuis - 0.08), { from: { ...large, pos: [0, 1.55, 5.0] }, to: { ...large, pos: [0, 1.5, 4.4] }, glide: 12, blur: 4 }),
  shot(F(T.cuis - 0.08), F(T.e3 - 0.08), { from: { ...large, pos: [0.2, 1.7, 6.4], fov: 50 }, to: { ...large, pos: [0.1, 1.65, 5.8], fov: 49 }, glide: 12, blur: 3, kicks: [F(T.cuis) + 4] }),
  // étape 3 : tout le Japon
  shot(F(T.e3 - 0.08), F(T.fuji - 0.08), { from: rueP, to: { ...rueP, pos: [RX, 1.75, 7.0] }, blur: 2 }),
  shot(F(T.fuji - 0.08), F(T.cuil - 0.08), { from: { pos: [RX, 2.4, 9.6], look: [RX, 3.2, -1], fov: 52 }, to: { pos: [RX, 2.3, 8.6], look: [RX, 3.0, -1], fov: 50 }, glide: 12, blur: 2 }),
  shot(F(T.cuil - 0.08), F(T.toi - 0.08), { from: { pos: [RX, 2.2, 9.6], look: [RX, 2.2, -1], fov: 50 }, to: { pos: [RX, 2.0, 8.2], look: [RX, 2.0, -1], fov: 48 }, blur: 2, kicks: [F(T.miette) + 6] }),
  // fin
  shot(F(T.toi - 0.08), F(T.surtout - 0.08), { from: { pos: [RX + 0.25, 1.55, 6.6], look: [RX, 1.6, 3.2], fov: 42 }, to: { pos: [RX + 0.15, 1.55, 6.1], look: [RX, 1.62, 3.2], fov: 40 }, glide: 12, blur: 5 }),
  shot(F(T.surtout - 0.08), END, { from: { ...large, pos: [0.05, 1.45, 5.0], fov: 45 }, to: { ...large, pos: [0.1, 1.5, 6.0], fov: 46 }, glide: 12, blur: 3, focus: [0, 1.2, 0.6] }),
];

// ---------------- textures ----------------
const sol = (k: string, a: string, b: string) => ctex("sol" + k, 512, 512, (g, r) => { g.fillStyle = b; g.fillRect(0, 0, 512, 512); for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = [a, cmix(a, b, 0.15), cmix(a, "#ffffff", 0.08)][Math.floor(r() * 3)]; g.fillRect(x * 128 + 3, y * 128 + 3, 122, 122); } });
const tatami = () => ctex("tatami", 512, 512, (g, r) => { g.fillStyle = "#c9c27a"; g.fillRect(0, 0, 512, 512); for (let y = 0; y < 64; y++) { g.fillStyle = r() < 0.5 ? "#bdb56c" : "#d2cb88"; g.fillRect(0, y * 8, 512, 4); } g.fillStyle = "#3a4a2a"; g.fillRect(0, 0, 512, 10); g.fillRect(0, 254, 512, 10); });
const damier = () => ctex("damier", 512, 512, (g) => { for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { g.fillStyle = (x + y) % 2 ? "#f4e6e0" : "#e0a0a8"; g.fillRect(x * 64, y * 64, 64, 64); } });
const vertSign = (k: string, txt: string, bg: string) => ctex("vs" + k, 128, 512, (g) => {
  g.fillStyle = INK; g.fillRect(0, 0, 128, 512); g.fillStyle = bg; g.fillRect(8, 8, 112, 496); g.fillStyle = "#fff6e0"; g.textAlign = "center"; g.textBaseline = "middle";
  g.font = '900 84px "Noto Sans CJK JP","Noto Sans CJK TC",sans-serif'; [...txt].forEach((c, i) => g.fillText(c, 64, 70 + i * 112));
});

// ---------------- dessins 2D ----------------
const JP = '"Noto Sans CJK JP",sans-serif';
const txt = (p: Pen, s: string, x: number, y: number, size: number, col = "#fff", font = '"Arial Black",sans-serif') => { const g = p.g; g.fillStyle = col; g.textAlign = "center"; g.textBaseline = "middle"; g.font = `900 ${size}px ${font}`; g.fillText(s, x, y); };
const rond = (n: string, col: string) => (p: Pen) => { p.ell(150, 150, 130, 130, col, 12); txt(p, n, 150, 160, 170); };
const croix = (p: Pen) => { p.line([[40, 40], [260, 260]], "#ff4a4a", 40); p.line([[260, 40], [40, 260]], "#ff4a4a", 40); };
// calendrier — toile 240 x 280
const cal = (j: string, m: string, col: string) => (p: Pen) => { p.poly([[14, 30], [226, 30], [226, 266], [14, 266]], "#fffaf0", 8); p.poly([[14, 30], [226, 30], [226, 96], [14, 96]], col, 0); for (const x of [70, 170]) p.ell(x, 30, 10, 18, "#888", 4); txt(p, m, 120, 64, m.length > 5 ? 30 : 40); txt(p, j, 120, 182, j.length > 2 ? 70 : 110, INK); };
// étiquette — toile 360 x 140
const etiq = (s: string, col: string) => (p: Pen) => { p.poly([[10, 14], [350, 14], [350, 126], [10, 126]], col, 8); txt(p, s, 180, 74, s.length > 8 ? 40 : 52); };
const bulle = (s: string) => (p: Pen) => { p.ell(150, 130, 135, 100, "#ffffff", 10); p.poly([[120, 215], [90, 285], [170, 222]], "#ffffff", 0); txt(p, s, 150, 138, s.length > 3 ? 64 : 110, INK); };
const etin = (p: Pen) => { const pts: [number, number][] = []; for (let k = 0; k < 8; k++) { const r = k % 2 ? 12 : 54, b = k * 0.785 - 1.57; pts.push([60 + r * Math.cos(b), 60 + r * Math.sin(b)]); } p.poly(pts, "#fff3b0", 5); };
// fraise — toile 120 x 140
const fraise = (p: Pen) => { p.poly([[14, 40], [106, 40], [90, 100], [60, 132], [30, 100]], "#e8323c", 7); p.poly([[30, 40], [44, 16], [60, 34], [76, 16], [90, 40]], "#3a9a4a", 5); for (let i = 0; i < 6; i++) p.ell(36 + (i % 3) * 24, 62 + Math.floor(i / 3) * 26, 3, 4, "#ffe08a", 0); };
// bûche au chocolat — toile 400 x 220
const buche = (p: Pen) => { p.poly([[20, 60], [340, 60], [340, 190], [20, 190]], "#6b3a22", 9); for (let i = 0; i < 5; i++) p.stroke([[40, 80 + i * 22], [320, 84 + i * 22]], 4, "#4a2414"); p.ell(345, 125, 45, 66, "#8a5030", 8); p.ell(345, 125, 24, 36, "#6b3a22", 4); p.poly([[150, 30], [170, 60], [130, 60]], "#3a9a4a", 4); };
// shortcake de Noël — toile 400 x 320 ; n = fraises en plus (étape 2)
const shortcake = (p: Pen) => {
  p.poly([[30, 120], [370, 120], [370, 300], [30, 300]], "#fffaf4", 9);
  p.poly([[30, 186], [370, 186], [370, 214], [30, 214]], "#f6d98a", 0); p.poly([[30, 252], [370, 252], [370, 280], [30, 280]], "#f6d98a", 0);
  for (let i = 0; i < 6; i++) p.ell(58 + i * 57, 200, 20, 14, "#e8323c", 4);
  for (let i = 0; i < 7; i++) p.ell(50 + i * 50, 118, 26, 20, "#ffffff", 6);
  for (let i = 0; i < 5; i++) { p.ell(80 + i * 60, 84, 26, 30, "#e8323c", 6); p.poly([[64 + i * 60, 60], [80 + i * 60, 48], [96 + i * 60, 60]], "#3a9a4a", 3); }
  p.poly([[176, 20], [224, 20], [224, 52], [176, 52]], "#ffffff", 5); txt(p, "Merry", 200, 37, 18, "#c0353a");
};
// part de gâteau — toile 240 x 200
const part = (p: Pen) => { p.poly([[20, 70], [220, 40], [220, 170], [20, 180]], "#fffaf4", 8); p.poly([[20, 120], [220, 100], [220, 118], [20, 138]], "#e8323c", 0); p.ell(150, 36, 28, 30, "#e8323c", 6); };
// père Noël (visage) — toile 260 x 300
const pereNoel = (p: Pen) => { p.poly([[50, 110], [130, 10], [210, 110]], "#e8323c", 8); p.ell(130, 116, 92, 22, "#ffffff", 7); p.ell(130, 165, 64, 52, "#ffd8b8", 7); p.ell(110, 158, 7, 9, INK, 0); p.ell(150, 158, 7, 9, INK, 0); p.ell(130, 236, 86, 64, "#ffffff", 8); p.ell(130, 190, 14, 12, "#ff9a9a", 3); p.ell(130, 14, 18, 18, "#ffffff", 5); };
// cœur — toile 200 x 200
const coeur = (p: Pen) => { p.poly([[100, 182], [18, 96], [18, 50], [58, 22], [100, 52], [142, 22], [182, 50], [182, 96]], "#ff5a7a", 8); };
// ticket — toile 300 x 180
const ticket = (p: Pen) => { p.poly([[10, 10], [290, 10], [290, 170], [10, 170]], "#fff3b0", 8); p.stroke([[70, 14], [70, 166]], 4, "#c9a35a"); txt(p, "N°1", 180, 96, 82, "#c0353a"); txt(p, "予約", 40, 90, 32, INK, JP); };
// oreiller — toile 400 x 200
const oreiller = (p: Pen) => { p.ell(200, 110, 180, 74, "#ffffff", 9); p.stroke([[60, 110], [340, 110]], 3, "#e0e0e0"); };
const zzz = (p: Pen) => { txt(p, "Z", 60, 160, 90, "#6ab0e8"); txt(p, "Z", 130, 100, 70, "#6ab0e8"); txt(p, "Z", 190, 50, 52, "#6ab0e8"); };
// cuillère — toile 100 x 300
const cuillere = (p: Pen) => { p.ell(50, 60, 34, 50, "#d8dde6", 7); p.stroke([[50, 108], [50, 290]], 14, "#d8dde6"); };
// assiette vide — toile 300 x 200
const assiette = (p: Pen) => { p.ell(150, 110, 140, 70, "#ffffff", 9); p.ell(150, 110, 90, 42, "#f0f0f4", 4); p.ell(130, 108, 4, 4, "#f6d98a", 0); };
// vitrine pleine / vide — toile 600 x 300
const vitrine = (vide: boolean) => (p: Pen) => {
  p.poly([[10, 10], [590, 10], [590, 290], [10, 290]], "#cfe8f6", 9); p.stroke([[14, 150], [586, 150]], 6, "#9ab8c8");
  if (!vide) for (let r = 0; r < 2; r++) for (let i = 0; i < 4; i++) { const x = 90 + i * 140, y = 110 + r * 140; p.poly([[x - 50, y - 50], [x + 50, y - 50], [x + 50, y + 20], [x - 50, y + 20]], "#fffaf4", 5); p.ell(x, y - 56, 16, 18, "#e8323c", 4); }
  else { txt(p, "完売", 300, 150, 120, "#c0353a", JP); }
};
// mont Fuji avec fraise — toile 800 x 600
const fujiD = (p: Pen) => { p.poly([[20, 580], [300, 190], [500, 190], [780, 580]], "#5a78b8", 10); p.poly([[300, 190], [500, 190], [560, 270], [500, 250], [450, 285], [400, 250], [340, 285], [290, 250], [240, 270]], "#ffffff", 8); p.poly([[310, 110], [490, 110], [450, 190], [400, 210], [350, 190]], "#e8323c", 8); p.poly([[340, 110], [370, 70], [400, 100], [430, 70], [460, 110]], "#3a9a4a", 6); };
// flocon de crème — toile 120 x 100
const flocon = (p: Pen) => { p.ell(60, 55, 48, 36, "#fffaf4", 5); p.ell(60, 26, 22, 20, "#fffaf4", 4); };

// ---------------- monde ----------------
const build = (root: THREE.Group) => {
  const b = new Batch(), nc = new Batch();
  // ===== SALON DE YUKI (origine) =====
  nc.add(box(0, -0.2, -2, 12, 0.2, 16), mat("tatami", () => ({ map: tatami() })));
  b.add(box(0, 0, -2.6, 12, 4.2, 0.2), mat("murC", { color: "#f3e3c6" }));
  b.add(box(0, 0, -2.45, 12, 0.9, 0.1), mat("plinthe", { color: "#c9a77a" }));
  b.add(box(-1.9, 1.3, -2.48, 1.7, 1.4, 0.06), mat("cadre", { color: "#ffffff" }));
  nc.add(box(-1.9, 1.38, -2.42, 1.5, 1.24, 0.03), glow("vitre", "#bfe3ff", 0.9));
  b.add(box(2.2, 0, -2.2, 1.4, 0.95, 0.6), mat("meuble", { color: "#9bc4d6" }));
  b.add(box(3.4, 0, -2.2, 0.8, 1.9, 0.6), mat("frigo", { color: "#f8f8f8" }));
  b.add(box(0, 0, -1.2, 1.6, 0.45, 0.9), mat("table", { color: "#a8743e" }));
  // sapin de Noël
  b.add(box(-3.6, 0, -2.0, 0.9, 0.9, 0.9), mat("sapin", { color: "#2a7a4a" }));
  b.add(box(-3.6, 0.9, -2.0, 0.65, 0.7, 0.65), mat("sapin", { color: "#2a7a4a" }));
  b.add(box(-3.6, 1.6, -2.0, 0.38, 0.5, 0.38), mat("sapin", { color: "#2a7a4a" }));
  nc.add(box(-3.6, 2.1, -2.0, 0.2, 0.2, 0.2), glow("etoile", "#ffd84a", 1.4));
  // ===== PÂTISSERIE (x = 20) =====
  nc.add(box(PX, -0.2, -2, 12, 0.2, 16), mat("damier", () => ({ map: damier() })));
  b.add(box(PX, 0, -2.6, 12, 4.2, 0.2), mat("murP", { color: "#ffe0e6" }));
  b.add(box(PX, 0, -1.6, 4.0, 1.0, 0.8), mat("comptoir", { color: "#ffffff" }));
  b.add(box(PX, 1.0, -1.6, 4.0, 0.06, 0.8), mat("dessus", { color: "#e0a0a8" }));
  b.add(box(PX, 2.9, -2.45, 3.0, 0.6, 0.1), mat("enseigne", { color: "#c0353a" }));
  // ===== RUE (x = 40) =====
  nc.add(box(RX, -0.2, -10, 30, 0.2, 60, 3), mat("pave", () => ({ map: sol("p", "#d9cdb8", "#8f8676") })));
  nc.add(box(RX, -0.18, -10, 3.2, 0.2, 60), mat("route", () => ({ map: sol("r", "#8a8f98", "#5a5f68") })));
  const murs = ["#f2c6a0", "#bfe0c4", "#fff0b8", "#c9dcff", "#f7c8d0", "#e3d0ff"];
  const signes: [string, string][] = [["洋菓子", "#c0353a"], ["本屋", "#2a8f6a"], ["喫茶", "#b5417a"], ["ケーキ", "#e08a1e"], ["薬局", "#3a5fb0"], ["花屋", "#c0353a"]];
  for (const s of [-1, 1]) for (let i = 0; i < 6; i++) {
    const z = 6 - i * 5.2, h = 4.2 + ((i * 7 + (s > 0 ? 3 : 0)) % 4) * 0.6, x = RX + s * 5.2, c = murs[(i + (s > 0 ? 2 : 0)) % 6];
    b.add(box(x, 0, z, 3.2, h, 4.8), mat("m" + c, { color: c }));
    b.add(box(x, h, z, 3.8, 0.3, 5.3), mat("toitr", { color: "#f4f4f8" }));
    nc.add(box(x - s * 1.62, 0.1, z, 0.06, 2.0, 2.2), mat("vitrine", { color: "#7fb3d1" }));
    b.add(box(x - s * 1.7, 2.3, z, 0.5, 0.06, 3.6), mat("auvent" + (i % 2), { color: i % 2 ? "#c0353a" : "#2e6e8e" }));
    const [t, bg] = signes[(i + (s > 0 ? 3 : 0)) % 6]; const sn = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.8, 0.45), new THREE.MeshBasicMaterial({ map: vertSign(t + i + s, t, bg), fog: false })); sn.position.set(x - s * 1.9, 3.4, z + 1.6); sn.rotation.y = Math.PI / 2; root.add(sn);
  }
  b.build(root); nc.build(root, false);

  // ---------------- mise en scène ----------------
  return (t: number, f: number, api: Stage, s: Shot) => {
    const between = (a: number, c: number) => t >= a && t < c;
    const P = (o: Outfit, key: string, x: number, z: number, seed: number, front: any, y = 0) => api.person({ o, okey: key, x, y, z, seed, view: "front", front });
    const card = (key: string, draw: (p: Pen) => void, x: number, y: number, z: number, W: number, H: number, t0: number, w = 300, h = 300, roll = 0) => {
      const k = pop(ramp(t, t0, t0 + 0.3)) * (w === 360 && h === 140 ? 1.5 : 1); if (k > 0) api.card({ key, w, h, draw, x, y, z, W: W * k, H: H * k, roll });
    };
    const brille = (x0: number, y0: number, z: number, n: number, sx: number, sy: number, sc = 0.18) => { for (let i = 0; i < n; i++) { const u = (t * 1.6 + i * 0.37) % 1, k = Math.sin(u * Math.PI); api.card({ key: "etin", w: 120, h: 120, draw: etin, x: x0 + ((i * 0.618) % 1 - 0.5) * sx, y: y0 + ((i * 0.381) % 1) * sy, z, W: sc * k, H: sc * k }); } };

    // ===== SALON : intro, vraie règle, 3 étapes, étape 2, dernier plan =====
    const salon = t < T.res - 0.1 || between(T.etapes - 0.1, T.e1 - 0.1) || between(T.e2 - 0.1, T.e3 - 0.1) || t >= T.surtout - 0.1;
    if (salon) {
      const fin = t >= T.surtout - 0.1;
      const yExpr = fin ? "smile" : t < T.err ? "smile" : t < T.japon ? "shock" : t < T.soir ? "wow" : t < T.amour ? "smile" : t < T.res ? "smile_closed"
        : t < T.e1 ? "proud" : t < T.f1000 ? "grin" : t < T.cuis ? "wow" : t < T.vois ? "laugh" : "proud";
      const e2 = !fin && between(T.e2 - 0.1, T.e3 - 0.1);
      P(YUKI, "yuki", e2 ? -0.6 : 0, e2 ? 0.6 : 0.2, 2, { expr: yExpr, mode: "stand", facing: e2 ? 1 : 0, arms: e2 ? "up" : t < T.err || fin ? "hold" : t < T.japon ? "cheeks" : "hold" });
      // la bûche (intro et dernier plan)
      if (fin || t < T.japon) card("buche", buche, 0.5, 1.25, 0.6, 0.6, 0.33, fin ? T.surtout - 0.1 : 0, 400, 220);
      if (!fin && between(T.plup, T.err)) card("bulB", bulle("MIAM"), -0.55, 2.0, 0.6, 0.4, 0.3, T.plup + 0.5);
      if (!fin && between(T.err, T.japon)) card("croix", croix, 0.5, 1.25, 0.7, 0.42, 0.42, T.err + 0.1);
      // la vraie règle : le shortcake
      if (!fin && between(T.japon, T.soir)) {
        card("cake", shortcake, 0, 2.05, 0.6, 0.75, 0.6, T.japon + 0.3, 400, 320);
        if (t >= T.gen && t < T.blanc) { card("egen", etiq("GÉNOISE", "#e08a1e"), -0.6, 1.55, 0.7, 0.4, 0.16, T.gen, 360, 140); card("ecre", etiq("CRÈME", "#3f6fb5"), 0.6, 1.4, 0.7, 0.36, 0.14, T.gen + 0.6, 360, 140); card("efra", etiq("FRAISES", "#c0353a"), -0.55, 1.15, 0.7, 0.4, 0.16, T.gen + 1.2, 360, 140); }
        if (t >= T.blanc) card("pn", pereNoel, 0.8, 1.35, 0.7, 0.4, 0.46, T.blanc + 0.3, 260, 300);
      }
      if (!fin && between(T.soir, T.res)) {
        card("cal24", cal("24", "DÉC", "#c0353a"), 0, 2.1, 0.6, 0.36, 0.42, T.soir + 0.2, 240, 280);
        card("cakeT", shortcake, -0.75, 0.75, 0.1, 0.55, 0.44, T.soir, 400, 320);
        if (t >= T.fam && t < T.amour) { P(MERE, "mere", -1.1, -0.3, 11, { expr: "smile", mode: "stand", facing: 1, arms: "hold" }); P(PAPA, "papa", 1.1, -0.3, 12, { expr: "grin", mode: "stand", facing: -1, arms: "hold" }); }
        if (t >= T.amour) { P(AMOUREUX, "amou", 0.9, -0.1, 13, { expr: "smile_closed", mode: "stand", facing: -1, arms: "hold" }); card("coeur", coeur, 0.45, 2.55, 0.5, 0.3, 0.3, T.amour); }
      }
      if (!fin && between(T.etapes, T.e1)) [["1", "#3f6fb5"], ["2", "#2a8f6a"], ["3", "#c0353a"]].forEach(([n, c], i) => card("num" + n, rond(n, c), -0.5 + i * 0.5, 2.0, 0.6, 0.3, 0.3, T.etapes + 0.15 * i));
      // étape 2 : les fraises, le gâteau qui grandit
      if (e2) {
        const g = t < T.f1 ? 0.5 : t < T.f10 ? 0.6 : t < T.f1000 ? 0.8 : t < T.cuis ? 1.1 : mix(1.1, 2.6, ss(ramp(t, T.cuis, T.cuis + 1.2)));
        api.card({ key: "cakeG", w: 400, h: 320, draw: shortcake, x: 0.5, y: 0.1 + g * 0.4, z: -0.6, W: g * 1.0, H: g * 0.8 });
        const nf = t < T.f1 ? 0 : t < T.f10 ? 1 : t < T.f1000 ? 10 : 30;
        for (let i = 0; i < nf; i++) { const k = ss(ramp(t, (i < 1 ? T.f1 : i < 10 ? T.f10 : T.f1000) + (i % 10) * 0.05, (i < 1 ? T.f1 : i < 10 ? T.f10 : T.f1000) + 0.5 + (i % 10) * 0.05)); api.card({ key: "fr", w: 120, h: 140, draw: fraise, x: 0.5 + ((i * 0.618) % 1 - 0.5) * g * 0.9, y: mix(3.2, 0.25 + g * 0.8 + ((i * 0.37) % 1) * 0.15, k), z: -0.3, W: 0.14, H: 0.16 }); }
        if (t >= T.f1 && t < T.cuis) card("compte", etiq(t < T.f10 ? "×1" : t < T.f1000 ? "×10" : "×1000", "#c0353a"), -0.1, 2.5, 0.8, 0.36, 0.14, T.f1, 360, 140);
        if (t >= T.vois) { P(VOISIN, "voisin", -1.5, -1.9, 21, { expr: "laugh", mode: "stand", facing: 1, arms: "up" }); card("cuilV", cuillere, -1.1, 1.7, -1.7, 0.16, 0.48, T.vois + 0.3, 100, 300, -0.4); card("miam", bulle("MIAM"), -1.4, 2.4, -1.6, 0.45, 0.34, T.vois + 0.6); }
      }
    }
    // ===== PÂTISSERIE : réserver, vitrines vides, étape 1 =====
    if (between(T.res - 0.1, T.etapes - 0.1) || between(T.e1 - 0.1, T.e2 - 0.1)) {
      const e1 = t >= T.e1 - 0.1;
      if (!e1) {
        P(YUKI, "yuki", PX - 0.8, 0.4, 2, { expr: t < T.vit ? "smile" : "shock", mode: "stand", facing: 1, arms: t < T.vit ? "hold" : "cheeks" });
        api.card({ key: t < T.vit ? "vitP" : "vitV", w: 600, h: 300, draw: vitrine(t >= T.vit), x: PX + 0.3, y: 1.55, z: -1.15, W: 1.9, H: 0.95 });
        if (t < T.vit) card("cres", etiq("RÉSERVÉ", "#c0353a"), PX + 0.3, 2.3, -1.0, 0.44, 0.16, T.res + 0.4, 360, 140);
        else card("ccomp", etiq("COMPLET", "#c0353a"), PX + 0.3, 2.3, -1.0, 0.44, 0.16, T.vit + 0.3, 360, 140);
      } else {
        P(PATISSIERE, "pat", PX + 0.8, -0.9, 31, { expr: t < T.juil ? "smile" : t < T.ticket ? "shock" : "grin", mode: "stand", facing: -1, arms: t >= T.ticket ? "point" : "hold" });
        const dort = t >= T.oreil;
        P(YUKI, "yuki", PX - 0.3, 0.3, 2, { expr: dort ? "smile_closed" : t < T.juil ? "proud" : "grin", mode: "stand", facing: dort ? 0 : 1, arms: dort ? "hold" : t < T.ticket ? "point" : "up" });
        if (between(T.oct, T.ticket)) { card("calO", cal(t < T.juil ? "1" : "1", t < T.juil ? "OCTOBRE" : "JUILLET", t < T.juil ? "#e08a1e" : "#2a8f6a"), PX - 0.9, 2.1, 0.6, 0.36, 0.42, T.oct, 240, 280); if (t >= T.juil - 0.5 && t < T.juil) card("crO", croix, PX - 0.9, 2.1, 0.65, 0.36, 0.36, T.juil - 0.5); }
        if (t >= T.ticket) card("tick", ticket, dort ? PX - 0.3 : PX + 0.25, dort ? 1.0 : 1.85, 0.6, dort ? 0.36 : 0.45, dort ? 0.22 : 0.27, T.ticket + 0.3, 300, 180);
        if (dort) { card("oreil", oreiller, PX - 0.3, 1.5, 0.05, 0.75, 0.37, T.oreil, 400, 200); card("zzz", zzz, PX + 0.15, 1.95, 0.6, 0.4, 0.4, T.oreil + 0.4, 260, 220); }
      }
    }
    // ===== RUE : étape 3 =====
    if (between(T.e3 - 0.1, T.toi)) {
      const yExpr = t < T.fuji ? "proud" : t < T.cuil ? "grin" : t < T.miette ? "wow" : "laugh";
      P(YUKI, "yuki", RX - 0.5, 0.6, 2, { expr: yExpr, mode: "stand", facing: 1, arms: "up", wave: t * 3 });
      if (t >= T.creme) for (let i = 0; i < 18; i++) { const u = ((t - T.creme) * 0.35 + i / 18) % 1; api.card({ key: "floc", w: 120, h: 100, draw: flocon, x: RX - 4 + ((i * 0.618) % 1) * 8, y: 5.5 - u * 5.5, z: -2 + ((i * 0.37) % 1) * 3, W: 0.22, H: 0.18 }); }
      if (t >= T.creme && t < T.cuil) [[RX - 3.3, -1], [RX + 3.3, -1], [RX - 3.3, -6], [RX + 3.3, -6]].forEach(([x, z], i) => api.card({ key: "nappe", w: 400, h: 320, draw: shortcake, x, y: 4.6 + (i % 2) * 0.3, z, W: 2.4 * ss(ramp(t, T.creme + i * 0.2, T.creme + 0.6 + i * 0.2)), H: 0.9 }));
      if (t >= T.fuji) card("fuji", fujiD, RX, 3.8, -6, 9.0, 6.75, T.fuji - 0.1, 800, 600);
      if (t >= T.fuji && t < T.cuil) brille(RX, 5.5, -4, 8, 3, 2, 0.4);
      if (t >= T.cuil) {
        if (t < T.miette) card("geant", shortcake, RX + 0.6, 1.6, -1.5, 3.0, 2.4, T.cuil, 400, 320);
        else card("vide", assiette, RX + 0.6, 0.9, -1.5, 3.0, 2.0, T.miette, 300, 200);
        [[RX + 2.2, -1.6], [RX - 2.0, -1.8], [RX + 2.6, -3.0], [RX - 1.6, -4.2]].forEach(([x, z], i) => {
          P(PASSANTS[i], "r" + i, x, z, 40 + i, { expr: t >= T.miette ? "laugh" : "wow", mode: "stand", facing: x > RX ? -1 : 1, arms: "up", wave: t * 3 + i });
          card("cu" + i, cuillere, x + (x > RX ? -0.35 : 0.35), 2.0, z + 0.2, 0.16, 0.48, T.cuil + 0.2 * i, 100, 300, x > RX ? 0.4 : -0.4);
        });
        card("cuY", cuillere, RX - 0.15, 1.9, 0.8, 0.14, 0.42, T.cuil, 100, 300, -0.4);
        if (t >= T.miette) { const ts = (t - T.miette) % 1.2; api.card({ key: "burst" + Math.floor(ts * 10), w: 500, h: 500, draw: (p) => fxBurst(p, ts / 1.2), x: RX + 0.6, y: 1.2, z: -1.6, W: 3.0, H: 3.0 }); }
      }
    }
    // ===== FIN =====
    if (between(T.toi, T.surtout - 0.1)) {
      P(YUKI, "yuki", RX, 3.2, 2, { expr: t < T.abo ? "grin" : "laugh", mode: "stand", arms: t >= T.abo ? "up" : "point", wave: t >= T.abo ? t * 3 : undefined });
      if (t < T.abo) card("partF", part, RX, 2.12, 3.0, 0.4, 0.33, T.toi + 0.3, 240, 200);
    }
  };
};

export const GATEAUNOEL: ShortDef = {
  id: "Gateaunoel", frames: END, shots: SHOTS, words: words as any, audio: "gateaunoel/mix.wav",
  moods: { jour, interdit, soir }, sun: [0.5, 0.8, 0.5], build,
  light: [
    { f: 0, mood: "jour" }, { f: F(T.err), mood: "interdit", dur: 5 }, { f: F(T.japon), mood: "jour", dur: 10 },
    { f: F(T.cuil - 0.08), mood: "soir" }, { f: F(T.toi - 0.08), mood: "jour", dur: 10 },
  ],
  titles: [
    { a: 0, b: F(T.err), txt: "LE GÂTEAU DE NOËL\nAU JAPON", size: 88 },
    { a: F(T.err), b: F(T.japon - 0.1), txt: "ERREUR !", col: "rouge" },
    { a: F(T.japon), b: F(T.res - 0.1), txt: "LA VRAIE RÈGLE", col: "vert" },
    { a: F(T.vit), b: F(T.etapes - 0.1), txt: "COMPLET !", col: "rouge" },
    { a: F(T.etapes), b: F(T.e1), txt: "3 ÉTAPES" },
    { a: F(T.e1), b: F(T.e1 + 2.2), txt: "ÉTAPE 1" },
    { a: F(T.e2), b: F(T.e2 + 2.2), txt: "ÉTAPE 2" },
    { a: F(T.e3), b: F(T.e3 + 2.2), txt: "ÉTAPE 3" },
    { a: F(T.fuji), b: F(T.cuil), txt: "LE FUJI\nÀ LA FRAISE", size: 92 },
    { a: F(T.miette), b: F(T.toi - 0.1), txt: "PLUS UNE MIETTE !", col: "rouge", size: 84 },
    { a: F(T.toi), b: F(T.abo), txt: "COMBIEN DE PARTS ?", size: 84 },
    { a: F(T.abo), b: F(T.surtout), txt: "ABONNE-TOI !", col: "rouge" },
  ],
};
