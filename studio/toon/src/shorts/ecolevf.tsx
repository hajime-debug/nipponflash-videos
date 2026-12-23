// NipponFlash — « VRAI OU FAUX ? L'école au Japon » (ecolevf) : moteur toon, mode gratuit.
// Voix : studio/stories/ecolevf.py (faits et sources). Lieux : TRAIN (x = 0), RUE de jour (x = 40), SALLE DE CLASSE (x = 80), COUR aux cerisiers (x = 120).
import * as THREE from "three";
import { ShortDef, Shot, Stage, FPS, sayer, ss, pop, ramp, mix, Mood } from "../moteur/engine";
import { Batch, box, cyl, rod, ctex, mat, glow } from "../moteur/geo";
import { LIGHTS } from "../moteur/look/lights";
import { YUKI, SALARYMAN, Pen, INK, fxBurst, Outfit, SKINS, mix as cmix } from "../moteur/toon";
import { GRADES } from "../moteur/look/grade";
import words from "./ecolevf-words.json";

const W = words as any[];
const say = sayer(W);
const F = (t: number) => Math.round(t * FPS);
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9' ]/g, "");
// compte à rebours n°k : [trois, deux, un, fin de « un », mot suivant]
const CD = (k: number): number[] => {
  let n = 0;
  for (let i = 0; i + 3 < W.length; i++) if (norm(W[i].w).includes("trois") && norm(W[i + 1].w).includes("deux") && norm(W[i + 2].w) === "un" && ++n === k) return [W[i].a, W[i + 1].a, W[i + 2].a, W[i + 2].b, W[i + 3].a];
  throw new Error("compte à rebours introuvable " + k);
};
const C1 = CD(1), C2 = CD(2), C3 = CD(3);
const T = {
  menage: say("ménage"), brille: say("brille"), qui: say("Qui nettoie"), vf: say("Vrai ou faux"), aff: say("affirmations"), moi: say("Moi, Yuki"), trom: say("trompée"),
  n1: say("Numéro un"), nett: say("nettoient"), q1: say("Vrai ou faux", 2), vrai1: C1[4], appelle: say("appelle"),
  balai: say("Balai"), serp: say("serpillière"), chif: say("chiffon"), met: say("s'y met"), classes: say("Les classes"), coul: say("couloirs"), toil: say("toilettes"),
  n2: say("Numéro deux"), sept: say("septembre"), q2: say("Vrai ou faux", 3), faux2: C2[4], avril: say("avril"),
  ceris: say("cerisiers"), photo: say("photo"), roses: say("roses"), classiq: say("classique"), vac: say("vacances"), quar: say("quarante"),
  n3: say("Numéro trois"), six: say("six ans"), parents: say("parents"), q3: say("Vrai ou faux", 4), vrai3: C3[4], pied: say("À pied"), cart: say("cartable"),
  souvent: say("Souvent en"), quart: say("quartier"), certains: say("Certains"), train: say("train"),
  fait: say("En fait"), debr: say("débrouiller"), moi2: say("Moi, à"), plier: say("plier"), pull: say("pull"),
  toi2: say("Et toi", 2), comm: say("commentaire"), abo: say("Abonne-toi"),
};
const LAST = W[W.length - 1].b;
const END = F(LAST + 1.4);

// ---------------- personnages ----------------
const ELEVES: Outfit[] = [
  { jacket: "#2c3a66", pants: "#2c3a66", boots: "#f4f1ea", hat: "hair", hair: "#1c1820", shirt: "#ffffff", build: "kid", skin: SKINS[0] },
  { jacket: "#2c3a66", pants: "#2c3a66", boots: "#f4f1ea", hat: "hair", hair: "#2a1a14", longHair: "#2a1a14", shirt: "#ffffff", tie: "#c0353a", build: "kid", skin: SKINS[1] },
  { jacket: "#3a3f4b", pants: "#3a3f4b", boots: "#f4f1ea", hat: "hair", hair: "#3a2a20", shirt: "#ffffff", build: "kid", skin: SKINS[2] },
  { jacket: "#2c3a66", pants: "#2c3a66", boots: "#f4f1ea", hat: "hair", hair: "#1c1820", longHair: "#1c1820", shirt: "#ffffff", tie: "#2a9d8f", build: "kid", skin: SKINS[0] },
  { jacket: "#3a3f4b", pants: "#3a3f4b", boots: "#f4f1ea", hat: "cap", cap: "#f0c020", build: "kid", skin: SKINS[1] },
  { jacket: "#2c3a66", pants: "#2c3a66", boots: "#f4f1ea", hat: "hair", hair: "#2a1a14", longHair: "#2a1a14", shirt: "#ffffff", build: "kid", skin: SKINS[3] },
];
const PROF: Outfit = { ...SALARYMAN, jacket: "#5a4a3a", pants: "#3a3530", glasses: true, tie: "#2a6fb5" };
const PASSANTS: Outfit[] = [
  SALARYMAN, { ...SALARYMAN, tie: "#c0353a" }, { jacket: "#c25a7a", pants: "#3b3f52", boots: "#4a3426", hat: "hair", hair: "#2a1a14", longHair: "#2a1a14", skin: SKINS[0] },
  { jacket: "#e0e0e0", pants: "#2c3550", boots: INK, hat: "hair", hair: "#d0d0d0", glasses: true, skin: SKINS[0], build: "stout" },
];

// ---------------- ambiances ----------------
const D = LIGHTS.day;
const jour: Mood = { L: { ...D }, sat: 1.12 };
const dedans: Mood = { L: { ...D, lit: [1.5, 1.42, 1.3], shade: [0.46, 0.44, 0.5], lift: [0.05, 0.05, 0.09], sideK: 0.86, fogNear: 60, fogFar: 260, fog: "#e8e0d0", charTint: [1, 0.97, 0.94] }, sat: 1.1 };
const interdit: Mood = { L: { ...D, lit: [1.45, 0.82, 0.78], shade: [0.34, 0.16, 0.2], lift: [0.08, 0.03, 0.05], sideK: 0.8, fogNear: 30, fogFar: 120, fog: "#5a1e28", charTint: [1.0, 0.8, 0.78], charShade: 0.8, sideTint: [1.0, 0.75, 0.75] }, sat: 1.15, sky: ["#7a2030", "#6a1c2a", "#561624", "#44121e", "#300c16"], grade: GRADES.golden };
const vrai: Mood = { L: { ...D, lit: [1.2, 1.4, 1.15], shade: [0.26, 0.36, 0.3], lift: [0.05, 0.08, 0.06], sideK: 0.84, fogNear: 30, fogFar: 150, fog: "#1e3a30", charTint: [0.95, 1.0, 0.95] }, sat: 1.15, sky: ["#1a4038", "#16362e", "#122c26", "#0e221e", "#0a1814"] };

// ---------------- lieux ----------------
const RX = 40, CX = 80, YX = 120; // rue, classe, cour
const YZ = 2.5; // Yuki dans la classe
const ROWS = [-3.2, -1.8, -0.4], COLS = [-2.6, -0.9, 0.9, 2.6];
const shot = (a: number, b: number, s: Omit<Shot, "a" | "b">): Shot => ({ a, b, ...s });
const face = (a: number, b: number, x: number, z: number, glide = 0, d = 0): Shot =>
  shot(a, b, { from: { pos: [x + 0.3 - d, 1.6, z + 4.0], look: [x, 1.55, z], fov: 42 }, to: { pos: [x + 0.2 - d, 1.6, z + 3.3], look: [x, 1.6, z], fov: 40 }, glide, blur: 5, capY: 1500 });
const SHOTS: Shot[] = [
  // A : la classe qui brille
  shot(0, F(T.vf - 0.1), { from: { pos: [CX + 1.4, 2.0, 8.4], look: [CX, 1.3, 0], fov: 48 }, to: { pos: [CX + 0.9, 1.85, 6.8], look: [CX, 1.35, 0.5], fov: 46 }, blur: 3, kicks: [F(T.qui) + 1] }),
  // B : Yuki face caméra
  face(F(T.vf - 0.1), F(T.n1 - 0.1), CX, YZ, 14),
  // C : n°1 + compte à rebours
  face(F(T.n1 - 0.1), F(C1[0] - 0.05), CX, YZ, 14, 0.5),
  shot(F(C1[0] - 0.05), F(T.vrai1 - 0.08), { from: { pos: [CX + 0.1, 1.6, YZ + 3.2], look: [CX, 1.6, YZ], fov: 40 }, to: { pos: [CX + 0.1, 1.6, YZ + 2.5], look: [CX, 1.62, YZ], fov: 38 }, glide: 10, blur: 6, capY: 1500 }),
  // D : les élèves font le ménage
  shot(F(T.vrai1 - 0.08), F(T.balai - 0.08), { from: { pos: [CX + 0.6, 2.1, 6.2], look: [CX, 1.0, -1.2], fov: 50 }, to: { pos: [CX + 0.4, 2.0, 5.2], look: [CX, 1.0, -1.2], fov: 48 }, blur: 3, kicks: [F(T.vrai1) + 1] }),
  shot(F(T.balai - 0.08), F(T.classes - 0.08), { from: { pos: [CX - 0.3, 1.45, 3.9], look: [CX - 1.3, 0.95, 0.2], fov: 46 }, to: { pos: [CX - 0.4, 1.4, 3.4], look: [CX - 1.3, 0.98, 0.2], fov: 44 }, glide: 14, blur: 4 }),
  shot(F(T.classes - 0.08), F(T.n2 - 0.1), { from: { pos: [CX + 1.2, 2.2, 6.4], look: [CX, 1.1, -1.5], fov: 50 }, to: { pos: [CX + 0.9, 2.1, 5.6], look: [CX, 1.1, -1.5], fov: 48 }, glide: 14, blur: 3, kicks: [F(T.toil) + 1] }),
  // E : n°2
  face(F(T.n2 - 0.1), F(C2[0] - 0.05), CX, YZ, 0),
  shot(F(C2[0] - 0.05), F(T.faux2 - 0.08), { from: { pos: [CX + 0.1, 1.6, YZ + 3.2], look: [CX, 1.6, YZ], fov: 40 }, to: { pos: [CX + 0.1, 1.6, YZ + 2.5], look: [CX, 1.62, YZ], fov: 38 }, glide: 10, blur: 6, capY: 1500 }),
  // F : la rentrée d'avril, sous les cerisiers
  shot(F(T.faux2 - 0.08), F(T.ceris - 0.08), { from: { pos: [YX + 0.6, 1.9, 9.0], look: [YX, 1.6, 0], fov: 50 }, to: { pos: [YX + 0.4, 1.8, 7.8], look: [YX, 1.6, 0], fov: 48 }, blur: 3, kicks: [F(T.faux2) + 1] }),
  shot(F(T.ceris - 0.08), F(T.photo - 0.08), { from: { pos: [YX - 2.0, 1.3, 5.0], look: [YX - 3.2, 2.6, -2.5], fov: 52 }, to: { pos: [YX - 2.1, 1.35, 4.5], look: [YX - 3.2, 2.9, -2.5], fov: 50 }, glide: 14, blur: 3 }),
  shot(F(T.photo - 0.08), F(T.vac - 0.08), { from: { pos: [YX, 1.45, 6.4], look: [YX, 1.15, 1.0], fov: 46 }, to: { pos: [YX, 1.42, 5.8], look: [YX, 1.18, 1.0], fov: 44 }, glide: 14, blur: 4, kicks: [F(T.classiq) + 1] }),
  face(F(T.vac - 0.08), F(T.n3 - 0.1), YX + 1.6, 3.0, 12),
  // G : n°3 dans la rue
  face(F(T.n3 - 0.1), F(C3[0] - 0.05), RX, 3.2, 0),
  shot(F(C3[0] - 0.05), F(T.vrai3 - 0.08), { from: { pos: [RX + 0.1, 1.6, 6.4], look: [RX, 1.6, 3.2], fov: 40 }, to: { pos: [RX + 0.1, 1.6, 5.7], look: [RX, 1.62, 3.2], fov: 38 }, glide: 10, blur: 6, capY: 1500 }),
  // H : les enfants vont à l'école à pied
  shot(F(T.vrai3 - 0.08), F(T.souvent - 0.08), { from: { pos: [RX + 0.7, 1.3, 7.5], look: [RX, 0.95, -2], fov: 46 }, to: { pos: [RX + 0.6, 1.25, 6.6], look: [RX, 0.95, -2], fov: 44 }, blur: 3, kicks: [F(T.vrai3) + 1] }),
  shot(F(T.souvent - 0.08), F(T.certains - 0.08), { from: { pos: [RX + 2.0, 1.6, 6.5], look: [RX - 0.2, 0.9, -1], fov: 48 }, to: { pos: [RX + 1.7, 1.55, 5.8], look: [RX - 0.2, 0.9, -1], fov: 46 }, glide: 14, blur: 3 }),
  // I : dans le train, seul
  shot(F(T.certains - 0.08), F(T.fait - 0.08), { from: { pos: [0.7, 1.3, 2.7], look: [-1.1, 0.95, 0], fov: 44 }, to: { pos: [0.55, 1.25, 2.3], look: [-1.1, 0.97, 0], fov: 42 }, blur: 4, kicks: [F(T.train) + 1] }),
  // J : bascule, dans la classe
  face(F(T.fait - 0.08), F(T.toi2 - 0.08), CX, YZ, 0),
  // K : fin dans la rue
  shot(F(T.toi2 - 0.08), F(T.abo - 0.1), { from: { pos: [RX + 0.25, 1.55, 6.6], look: [RX, 1.6, 3.2], fov: 42 }, to: { pos: [RX + 0.15, 1.55, 6.1], look: [RX, 1.62, 3.2], fov: 40 }, blur: 6, capY: 1500 }),
  shot(F(T.abo - 0.1), END, { from: { pos: [RX + 0.3, 1.6, 7.0], look: [RX, 1.4, 3.0], fov: 44 }, to: { pos: [RX + 0.2, 1.7, 8.2], look: [RX, 1.45, 3.0], fov: 46 }, glide: 12, blur: 3, capY: 1500 }),
];

// ---------------- textures ----------------
const sol = (k: string, a: string, b: string) => ctex("sol" + k, 512, 512, (g, r) => { g.fillStyle = b; g.fillRect(0, 0, 512, 512); for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = [a, cmix(a, b, 0.15), cmix(a, "#ffffff", 0.08)][Math.floor(r() * 3)]; g.fillRect(x * 128 + 3, y * 128 + 3, 122, 122); } });
const parquet = () => ctex("parquet", 512, 512, (g, r) => { for (let i = 0; i < 8; i++) { g.fillStyle = ["#d9a866", "#cf9b58", "#e0b274"][Math.floor(r() * 3)]; g.fillRect(0, i * 64, 512, 64); g.fillStyle = "rgba(90,50,20,0.35)"; g.fillRect(0, i * 64, 512, 3); g.fillRect(((i * 197) % 400) + 40, i * 64, 3, 64); } });
const paysage = () => ctex("paysage", 2048, 256, (g, r) => {
  g.fillStyle = "#a9d4f2"; g.fillRect(0, 0, 2048, 256); g.fillStyle = "#d7ecfa"; g.fillRect(0, 150, 2048, 106);
  for (let i = 0; i < 40; i++) { const x = r() * 2048, w = 40 + r() * 90, h = 50 + r() * 140; g.fillStyle = ["#e9dcc6", "#c9d3dc", "#f2e6d8", "#b9c6d4"][Math.floor(r() * 4)]; g.fillRect(x, 256 - h, w, h); g.fillStyle = "rgba(36,23,38,0.25)"; for (let y = 256 - h + 10; y < 240; y += 22) g.fillRect(x + 8, y, w - 16, 6); }
  g.fillStyle = "#6f9a5a"; g.fillRect(0, 236, 2048, 20);
});
const tableau = () => ctex("tableau", 1024, 320, (g) => {
  g.fillStyle = "#2f5a44"; g.fillRect(0, 0, 1024, 320); g.strokeStyle = "#8a6a3a"; g.lineWidth = 24; g.strokeRect(0, 0, 1024, 320);
  g.fillStyle = "#f4f1ea"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = '700 96px "Noto Sans CJK JP","Noto Sans CJK TC",sans-serif'; g.fillText("きょうの とうばん", 512, 120);
  g.font = '700 64px "Noto Sans CJK JP","Noto Sans CJK TC",sans-serif'; g.fillText("そうじ ・ きゅうしょく", 512, 230);
});
const vertSign = (k: string, txt: string, bg: string) => ctex("vs" + k, 128, 512, (g) => {
  g.fillStyle = INK; g.fillRect(0, 0, 128, 512); g.fillStyle = bg; g.fillRect(8, 8, 112, 496); g.fillStyle = "#fff6e0"; g.textAlign = "center"; g.textBaseline = "middle";
  g.font = '900 84px "Noto Sans CJK JP","Noto Sans CJK TC",sans-serif'; [...txt].forEach((c, i) => g.fillText(c, 64, 70 + i * 112));
});
const txt = (p: Pen, s: string, x: number, y: number, size: number, col = INK, font = '"Arial Black",sans-serif') => { const g = p.g; g.fillStyle = col; g.textAlign = "center"; g.textBaseline = "middle"; g.font = `900 ${size}px ${font}`; g.fillText(s, x, y); };

// ---------------- dessins 2D (toiles 300 x 300 sauf mention) ----------------
const panneau = (s: string, col: string) => (p: Pen) => { p.poly([[14, 14], [386, 14], [386, 186], [14, 186]], col, 12); txt(p, s, 200, 104, 96, "#ffffff"); };
const numero = (n: string, col: string) => (p: Pen) => { p.ell(150, 150, 130, 130, col, 12); txt(p, n, 150, 160, 170, "#ffffff"); };
const gros = (s: string, col: string, size = 150) => (p: Pen) => { p.ell(150, 150, 135, 135, col, 12); txt(p, s, 150, 160, size, "#ffffff"); };
const croix = (p: Pen) => { p.line([[40, 40], [260, 260]], "#ff4a4a", 34); p.line([[260, 40], [40, 260]], "#ff4a4a", 34); };
const balai = (p: Pen) => { p.stroke([[150, 20], [150, 190]], 14, "#a8743e"); p.poly([[95, 190], [205, 190], [235, 285], [65, 285]], "#e8c45a", 9); for (let i = 0; i < 6; i++) p.stroke([[95 + i * 22, 215], [80 + i * 28, 280]], 4, "#b8943a"); };
const femmeMenage = (p: Pen) => { balai(p); croix(p); };
const seau = (p: Pen) => { p.poly([[60, 100], [240, 100], [215, 280], [85, 280]], "#3f8fd0", 10); p.ell(150, 100, 90, 22, "#7dd3fc", 8); p.line([[62, 100], [150, 30], [238, 100]], INK, 8, false); };
const chiffon = (p: Pen) => { p.poly([[40, 90], [250, 60], [270, 220], [60, 250]], "#f4f1ea", 10); for (let i = 0; i < 3; i++) p.line([[70 + i * 60, 80], [90 + i * 60, 240]], "#9ac8e8", 6, false); };
const serpi = (p: Pen) => { p.stroke([[150, 20], [150, 180]], 14, "#a8743e"); for (let i = 0; i < 9; i++) p.stroke([[110 + i * 10, 180], [95 + i * 14, 285]], 9, "#e6e2d8"); };
const cartable = (p: Pen) => { p.poly([[60, 40], [240, 40], [250, 270], [50, 270]], "#d8322a", 10); p.poly([[60, 40], [240, 40], [250, 150], [50, 150]], "#b82822", 9); p.ell(150, 140, 18, 14, "#e8c45a", 5); };
const pull = (p: Pen) => { p.poly([[90, 40], [210, 40], [280, 100], [250, 140], [220, 120], [220, 270], [80, 270], [80, 120], [50, 140], [20, 100]], "#5aa0d8", 10); p.line([[110, 40], [150, 75], [190, 40]], INK, 7, false); for (let i = 0; i < 3; i++) p.line([[90, 150 + i * 36], [210, 130 + i * 40]], "#2a6fb5", 6, false); txt(p, "?", 240, 220, 90, "#ff4a4a"); };
const calendrier = (mois: string, barre = false) => (p: Pen) => {
  p.poly([[30, 40], [270, 40], [270, 290], [30, 290]], "#fffaf0", 10); p.poly([[30, 40], [270, 40], [270, 110], [30, 110]], "#c0353a", 10);
  for (const x of [90, 210]) p.ell(x, 40, 12, 22, "#cfd3da", 7);
  txt(p, "1er", 150, 78, 44, "#ffffff"); txt(p, mois, 150, 205, mois.length > 4 ? 64 : 80);
  if (barre) p.line([[40, 280], [260, 50]], "#ff4a4a", 30);
};
const sakura = (p: Pen) => { for (let i = 0; i < 5; i++) { const a = i / 5 * 6.283 - 1.57; p.ell(150 + Math.cos(a) * 66, 150 + Math.sin(a) * 66, 52, 52, "#ffc0d4", 7); } p.ell(150, 150, 28, 28, "#ff7aa0", 6); };
const photoD = (p: Pen) => { p.poly([[10, 40], [290, 40], [290, 260], [10, 260]], "#ffffff", 10); p.poly([[30, 60], [270, 60], [270, 200], [30, 200]], "#ffd0dc", 6); for (let i = 0; i < 5; i++) { p.ell(60 + i * 45, 150, 16, 16, SKINS[i % 4], 4); p.poly([[45 + i * 45, 168], [75 + i * 45, 168], [80 + i * 45, 200], [40 + i * 45, 200]], "#2c3a66", 4); } txt(p, "入学式", 150, 232, 36, INK, '"Noto Sans CJK JP",sans-serif'); };
const soleil = (p: Pen) => { for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; p.line([[150 + Math.cos(a) * 90, 150 + Math.sin(a) * 90], [150 + Math.cos(a) * 135, 150 + Math.sin(a) * 135]], "#f0a21e", 12, false); } p.ell(150, 150, 80, 80, "#ffd84a", 10); txt(p, "40 j", 150, 158, 54, INK); };
const trainD = (p: Pen) => { p.poly([[10, 60], [260, 60], [290, 110], [290, 220], [10, 220]], "#f4f1ea", 10); p.poly([[10, 170], [290, 170], [290, 190], [10, 190]], "#2a8f6a", 0); for (let i = 0; i < 3; i++) p.poly([[30 + i * 80, 86], [90 + i * 80, 86], [90 + i * 80, 140], [30 + i * 80, 140]], "#7dd3fc", 5); };

// ---------------- monde ----------------
let vitreTex: THREE.Texture | null = null;
const build = (root: THREE.Group) => {
  const b = new Batch(), nc = new Batch();
  // ===== TRAIN (origine) =====
  nc.add(box(0, -0.2, 0, 3.4, 0.2, 24), mat("tsol", () => ({ map: sol("t", "#8d8f9a", "#6a6c78") })));
  nc.add(box(0, 2.45, 0, 3.4, 0.15, 24), mat("tplaf", { color: "#eef0f2" }));
  for (const s of [-1, 1]) {
    nc.add(box(s * 1.65, 0, 0, 0.1, 0.95, 24), mat("tmurb", { color: "#c9ccd4" }));
    nc.add(box(s * 1.65, 1.95, 0, 0.1, 0.5, 24), mat("tmurh", { color: "#e4e6ea" }));
    b.add(box(s * 1.32, 0, 0, 0.6, 0.45, 20), mat("banc", { color: "#2e6e8e" }));
    b.add(box(s * 1.56, 0.45, 0, 0.12, 0.5, 20), mat("dossier", { color: "#2a5f7c" }));
    for (let z = -9; z <= 9; z += 3) b.add(cyl(s * 0.95, 0, z + 1.5, 0.03, 2.45, 10), mat("inox", { color: "#c4ccd6" }));
    b.add(rod([s * 0.75, 2.1, -11], [s * 0.75, 2.1, 11], 0.025), mat("inox", { color: "#c4ccd6" }));
    for (let z = -10; z <= 10; z += 0.9) { b.add(rod([s * 0.75, 2.1, z], [s * 0.75, 1.85, z], 0.012), mat("sangle", { color: "#e8e8e8" })); b.add(cyl(s * 0.75, 1.72, z, 0.07, 0.13, 10), mat("poignee", { color: "#f2c230" })); }
    for (const z of [-6, 6]) nc.add(box(s * 1.6, 0, z, 0.08, 2.0, 1.3), mat("porte", { color: "#a8b0bc" }));
  }
  for (let z = -10; z <= 10; z += 2.5) nc.add(box(0, 2.38, z, 0.6, 0.06, 1.6), glow("neon", "#fff8e8", 1.4));
  vitreTex = paysage(); vitreTex.wrapS = THREE.RepeatWrapping; vitreTex.repeat.set(1.5, 1);
  for (const s of [-1, 1]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(22, 1.0), new THREE.MeshBasicMaterial({ map: vitreTex, fog: false })); m.position.set(s * 1.59, 1.45, 0); m.rotation.y = -s * Math.PI / 2; root.add(m); }
  // ===== RUE (x = 40), de jour =====
  nc.add(box(RX, -0.2, -10, 30, 0.2, 60, 3), mat("pave", () => ({ map: sol("p", "#d8cfc0", "#9a92a0") })));
  nc.add(box(RX, -0.18, -10, 3.2, 0.2, 60), mat("route", () => ({ map: sol("r", "#8a8f9a", "#6a6e78") })));
  for (let z = 4; z > -30; z -= 2.2) nc.add(box(RX, -0.07, z, 0.12, 0.02, 1.1), mat("ligne", { color: "#f4f1ea" }));
  const murs = ["#f2c6a0", "#bfe0c4", "#fff0b8", "#c9dcff", "#f7c8d0", "#e3d0ff"];
  const signes: [string, string][] = [["文具", "#c0353a"], ["寿司", "#1f6fb2"], ["本屋", "#e08a1e"], ["花屋", "#2a8f6a"], ["喫茶", "#b5417a"], ["薬", "#3a5fb0"]];
  for (const s of [-1, 1]) for (let i = 0; i < 6; i++) {
    const z = 6 - i * 5.2, h = 4.2 + ((i * 7 + (s > 0 ? 3 : 0)) % 4) * 0.6, x = RX + s * 5.2, c = murs[(i + (s > 0 ? 2 : 0)) % 6];
    b.add(box(x, 0, z, 3.2, h, 4.8), mat("m" + c, { color: c }));
    b.add(box(x, h, z, 3.8, 0.3, 5.3), mat("toit", { color: "#3a3f4b" }));
    nc.add(box(x - s * 1.62, 0.1, z, 0.06, 2.0, 2.2), mat("vitre", { color: "#bfe4f7" }));
    b.add(box(x - s * 1.7, 2.3, z, 0.5, 0.06, 3.6), mat("auvent" + (i % 2), { color: i % 2 ? "#c0353a" : "#2e6e8e" }));
    const [tx, bg] = signes[(i + (s > 0 ? 3 : 0)) % 6]; const sg = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.8, 0.45), new THREE.MeshBasicMaterial({ map: vertSign(tx, tx, bg), fog: false })); sg.position.set(x - s * 1.9, 3.4, z + 1.6); sg.rotation.y = Math.PI / 2; root.add(sg);
  }
  // ===== SALLE DE CLASSE (x = 80) =====
  nc.add(box(CX, -0.2, -0.5, 10, 0.2, 13), mat("parquet", () => ({ map: parquet() })));
  nc.add(box(CX, 3.4, -0.5, 10, 0.15, 13), mat("cplaf", { color: "#f4f1ea" }));
  nc.add(box(CX, 0, -5.3, 10, 3.5, 0.2), mat("cmur", { color: "#f2ead8" }));
  nc.add(box(CX + 5.0, 0, -0.5, 0.2, 3.5, 13), mat("cmur", { color: "#f2ead8" }));
  nc.add(box(CX - 5.0, 0, -0.5, 0.2, 0.9, 13), mat("cmur", { color: "#f2ead8" }));
  nc.add(box(CX - 5.0, 2.7, -0.5, 0.2, 0.8, 13), mat("cmur", { color: "#f2ead8" }));
  for (let z = -4.2; z <= 4; z += 2.0) nc.add(box(CX - 4.95, 0.9, z, 0.06, 1.8, 1.8), glow("fenetre", "#d8f0ff", 1.2));
  for (let z = -4.2; z <= 4; z += 2.0) nc.add(box(CX - 4.9, 0.9, z + 0.95, 0.1, 1.8, 0.1), mat("cadre", { color: "#c4ccd6" }));
  { const m = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 1.44), new THREE.MeshBasicMaterial({ map: tableau(), fog: false })); m.position.set(CX, 1.75, -5.18); root.add(m); }
  nc.add(box(CX, 0.95, -5.12, 4.6, 0.06, 0.15), mat("rebord", { color: "#8a6a3a" }));
  for (let x = -3; x <= 3; x += 3) for (let z = -3.5; z <= 3; z += 3) nc.add(box(CX + x, 3.3, z, 0.4, 0.06, 1.8), glow("cneon", "#fffaf0", 1.3));
  // horloge
  nc.add(cyl(CX + 3.2, 2.5, -5.15, 0.3, 0.05, 24), mat("horl", { color: "#ffffff" }));
  // pupitres
  for (const z of ROWS) for (const x of COLS) {
    b.add(box(CX + x, 0.66, z, 0.72, 0.05, 0.5), mat("pupitre", { color: "#e0b274" }));
    b.add(box(CX + x, 0, z + 0.22, 0.6, 0.66, 0.04), mat("pied", { color: "#7a828e" }));
  }
  b.add(box(CX, 0, -4.2, 1.6, 0.82, 0.6), mat("bureau", { color: "#b5824a" }));
  // ===== COUR AUX CERISIERS (x = 120) =====
  nc.add(box(YX, -0.2, -2, 24, 0.2, 26), mat("terre", () => ({ map: sol("y", "#d8c8a8", "#b8a888") })));
  b.add(box(YX, 0, -7.5, 14, 4.2, 3), mat("ecoleB", { color: "#f2ead8" }));
  b.add(box(YX, 4.2, -7.5, 14.4, 0.25, 3.4), mat("toitE", { color: "#8a9098" }));
  for (const y of [0.9, 2.6]) for (let i = 0; i < 7; i++) nc.add(box(YX - 6 + i * 2, y, -5.98, 1.3, 1.0, 0.05), mat("vitreE", { color: "#9ac8e8" }));
  nc.add(cyl(YX, 3.2, -5.95, 0.45, 0.06, 24), mat("horl", { color: "#ffffff" }));
  for (const [x, z] of [[-3.2, -2.5], [3.2, -2.5], [-5.5, 1.0], [5.5, 1.0], [-2.6, -5.0], [2.6, -5.0]] as [number, number][]) {
    b.add(cyl(YX + x, 0, z, 0.18, 2.0, 10, 0.12), mat("troncS", { color: "#6a4026" }));
    for (const [dx, dy, dz, r] of [[0, 2.6, 0, 1.2], [-0.8, 2.2, 0.3, 0.8], [0.8, 2.3, -0.2, 0.85], [0.1, 3.2, 0.2, 0.8]]) { const g = new THREE.SphereGeometry(r, 14, 10); g.translate(YX + x + dx, dy, z + dz); b.add(g, mat("fleurs", { color: "#ffc0d4" })); }
  }
  b.build(root); nc.build(root, false);

  // ---------------- mise en scène ----------------
  return (t: number, f: number, api: Stage, s: Shot) => {
    if (vitreTex) vitreTex.offset.x = (t * 0.35) % 1;
    const between = (a: number, c: number) => t >= a && t < c;
    const pc = (key: string, draw: (p: Pen) => void, x: number, y: number, z: number, w: number, a: number, roll = 0, cw = 300, ch = 300) => {
      const k = pop(ramp(t, a - 0.12, a + 0.2)); if (k > 0) api.card({ key, w: cw, h: ch, draw, x, y, z, W: w * k, H: w * (ch / cw) * k, roll });
    };
    const vfCards = (C: number[], q: number, x: number, y: number, z: number, w = 0.28) => {
      if (!between(q + 0.2, C[3] + 0.1)) return; const k = pop(ramp(t, q + 0.2, q + 0.5));
      api.card({ key: "pv", w: 400, h: 200, draw: panneau("VRAI", "#2a9d5a"), x: x - w * 0.62, y, z, W: w * k, H: w * 0.5 * k, roll: 0.08 });
      api.card({ key: "pf", w: 400, h: 200, draw: panneau("FAUX", "#d0343a"), x: x + w * 0.62, y, z, W: w * k, H: w * 0.5 * k, roll: -0.08 });
    };
    const burst = (a: number, x: number, y: number, z: number, col: string, w = 0.9) => { if (between(a, a + 0.5)) api.card({ key: "b" + Math.floor((t - a) * 10), w: 500, h: 500, draw: (p) => fxBurst(p, (t - a) / 0.5, col), x, y, z, W: w, H: w, soft: true }); };
    const yukiFace = (x: number, z: number, ex: string, arms?: any, wave?: number) => api.person({ o: YUKI, okey: "yuki", x, z, seed: 2, front: { expr: ex as any, mode: "stand", arms, wave, armK: 0.6 } });

    // ===== CLASSE =====
    const enClasse = t < T.faux2 - 0.2 || between(T.fait - 0.2, T.toi2);
    if (enClasse) {
      const menage = between(T.vrai1 - 0.2, T.n2 - 0.05);
      if (menage) {
        // élèves au ménage : chiffon sur les pupitres, balai, serpillière
        const pos: [number, number, number][] = [[COLS[0], ROWS[1] + 0.45, 0], [COLS[1] - 0.4, 0.4, 1], [COLS[2], ROWS[0] + 0.45, 2], [COLS[3], ROWS[2] + 0.45, 3], [COLS[1] + 0.5, ROWS[1] + 0.45, 5], [COLS[2] + 0.3, 1.2, 4]];
        pos.forEach(([x, z, v], i) => api.person({ o: ELEVES[v], okey: "m" + i, x: CX + x, z, seed: 30 + i, view: "front", front: { expr: i % 2 ? "grin" : "smile", mode: "stand", arms: i % 3 === 2 ? "hold" : "rub", phase: t * 1.5 + i, blink: (f + i * 17) % 90 < 4 } }));
        // outils tenus
        api.card({ key: "balai1", w: 300, h: 300, draw: balai, x: CX + COLS[1] - 0.25, y: 0.75, z: 0.55, W: 0.55, H: 0.55, roll: 0.25 * Math.sin(t * 6) });
        api.card({ key: "serp1", w: 300, h: 300, draw: serpi, x: CX + COLS[2] + 0.5, y: 0.75, z: 1.35, W: 0.55, H: 0.55, roll: 0.3 * Math.sin(t * 5 + 1) });
        if (t >= T.balai - 0.3) { pc("ib", balai, CX - 2.1, 1.85, 0.6, 0.38, T.balai, -0.1); pc("is", serpi, CX - 1.6, 1.85, 0.6, 0.38, T.serp, 0.05); pc("ic", chiffon, CX - 1.1, 1.85, 0.6, 0.38, T.chif, 0.1); }
        if (t >= T.classes) { pc("seau", seau, CX + 1.2, 1.9, 0.2, 0.5, T.toil, 0.08); }
        burst(T.vrai1, CX, 1.4, 1.4, "#9aff8a", 1.2);
        for (let i = 0; i < 3; i++) burst(T.met + i * 0.25, CX - 2 + i * 1.8, 1.0, -1 + i * 0.4, "#ffffff", 0.6);
      } else {
        // Yuki face caméra
        const ex = t < T.vf ? (t < T.brille ? "grin" : t < T.qui ? "wow" : "sly")
          : t < T.n1 ? (t < T.trom + 0.2 && t > T.moi ? "nervous" : "grin")
          : between(C1[0], C1[3]) || between(C2[0], C2[3]) ? "nervous"
          : t < T.n2 ? "smile" : t < T.faux2 ? "smile"
          : t < T.moi2 ? "proud" : t < T.pull ? "nervous" : "laugh";
        const arms = t < T.vf ? (t < T.qui ? "hips" : "point") : between(T.trom + 0.3, T.n1) ? "point" : t >= T.moi2 && t < T.pull + 0.5 ? "cheeks" : between(T.fait, T.moi2) ? "hips" : undefined;
        yukiFace(CX, YZ, ex, arms);
        if (t < T.vf) {
          pc("menage", femmeMenage, CX + 0.05, 2.15, YZ + 0.2, 0.42, T.menage);
          if (t >= T.brille) for (let i = 0; i < 4; i++) burst(T.brille + i * 0.18, CX - 2 + i * 1.3, 0.3 + (i % 2) * 0.8, -1 - i * 0.6, "#ffffff", 0.8);
          if (t >= T.qui - 0.1) pc("q", gros("?", "#3f6fb5", 190), CX + 0.6, 2.25, YZ + 0.1, 0.3, T.qui, 0.1);
        } else if (t < T.n1) {
          if (between(T.aff, T.moi)) { const k = pop(ramp(t, T.aff, T.aff + 0.3)); [["1", "#3f6fb5"], ["2", "#2a8f6a"], ["3", "#c0353a"]].forEach(([n, c], i) => api.card({ key: "num" + n, w: 300, h: 300, draw: numero(n, c), x: CX - 0.42 + i * 0.42, y: 2.05, z: YZ + 0.2, W: 0.25 * k, H: 0.27 * k })); }
        } else if (t < T.vrai1) {
          if (between(T.nett - 0.2, T.q1 + 0.1)) pc("bal", balai, CX + 0.02, 2.15, YZ + 0.2, 0.36, T.nett);
          vfCards(C1, T.q1, CX, 2.1, YZ + 0.2, 0.26);
        } else if (t < T.faux2) {
          if (between(T.sept - 0.2, T.q2 + 0.1)) pc("cal9", calendrier("SEPT."), CX + 0.02, 2.15, YZ + 0.2, 0.38, T.sept);
          vfCards(C2, T.q2, CX, 2.1, YZ + 0.2, 0.26);
        } else {
          // J : bascule
          [[-1.0, 1.2, 0], [1.0, 1.3, 1], [-1.7, 0.4, 3], [1.7, 0.5, 5]].forEach(([dx, z, v], i) => api.person({ o: ELEVES[v], okey: "j" + i, x: CX + dx, z, seed: 70 + i, view: "front", front: { expr: "grin", mode: "stand", arms: t < T.moi2 ? "hips" : "rub", phase: t * 1.5 + i } }));
          if (between(T.debr - 0.2, T.moi2)) burst(T.debr, CX, 1.7, YZ, "#9aff8a", 1.1);
          if (t >= T.plier - 0.2) pc("pull", pull, CX + 0.05, 2.2, YZ + 0.2, 0.42, T.plier, 0.1 * Math.sin(t * 5));
        }
      }
    }
    // ===== COUR : rentrée d'avril =====
    if (between(T.faux2 - 0.2, T.n3 + 0.1)) {
      const rang = [-1.5, -0.9, -0.3, 0.3, 0.9, 1.5];
      rang.forEach((dx, i) => api.person({ o: ELEVES[i], okey: "r" + i, x: YX + dx, z: 1.0 - (i % 2) * 0.25, seed: 90 + i, view: "front", front: { expr: t > T.photo && t < T.vac ? (i % 2 ? "laugh" : "grin") : "smile", mode: "stand", arms: t > T.classiq && t < T.vac && i % 3 === 0 ? "up" : undefined, blink: (f + i * 19) % 100 < 4 } }));
      api.person({ o: PROF, okey: "profY", x: YX + 2.2, z: 0.8, seed: 61, view: "front", front: { expr: "smile", mode: "stand", arms: "hips" } });
      api.person({ o: YUKI, okey: "yuki", x: YX + 1.6, z: 3.0, seed: 2, view: t >= T.vac - 0.2 ? "front" : undefined, dir: [-1, -0.5], front: { expr: t < T.vac ? "wow" : t < T.quar ? "sly" : "shock", mode: "stand", arms: t >= T.quar ? "cheeks" : undefined, armK: 0.5 }, side: { expr: "wow", mode: "stand" } });
      for (let i = 0; i < 14; i++) { const ph = (t * 0.22 + i * 0.137) % 1; api.card({ key: "pt" + i, w: 300, h: 300, draw: sakura, x: YX - 4 + ((i * 2.9) % 8) + 0.3 * Math.sin(t * 2 + i), y: 4.2 - ph * 4.2, z: -1.5 + ((i * 1.7) % 5), W: 0.12, H: 0.12, roll: t * 2 + i }); }
      burst(T.faux2, YX, 1.6, 2.0, "#ff6a6a", 1.3);
      if (between(T.faux2 - 0.1, T.ceris)) { pc("cal4", calendrier("AVRIL"), YX + 0.35, 2.3, 2.0, 0.55, T.avril, 0.06); pc("cal9x", calendrier("SEPT.", true), YX - 0.45, 2.2, 1.9, 0.42, T.faux2 - 0.1, -0.08); }
      if (between(T.photo - 0.2, T.vac)) { pc("photo", photoD, YX - 0.05, 2.15, 1.6, 0.6, T.photo, -0.04); if (between(T.classiq, T.classiq + 0.25)) api.card({ key: "flash", w: 300, h: 300, draw: (p) => p.ell(150, 150, 150, 150, "#ffffff", 0), x: YX, y: 1.3, z: 2.5, W: 2.2, H: 2.2, soft: true, opacity: 0.55 * (1 - (t - T.classiq) / 0.25) }); }
      if (between(T.vac - 0.2, T.n3)) pc("soleil", soleil, YX + 1.62, 2.2, 3.2, 0.36, T.quar);
    }
    // ===== RUE =====
    const enRue = between(T.n3 - 0.2, T.certains + 0.1) || t >= T.toi2 - 0.2;
    if (enRue) {
      if (t < T.vrai3) {
        const ex = between(C3[0], C3[3]) ? "nervous" : "smile";
        yukiFace(RX, 3.2, ex);
        if (between(T.six - 0.2, T.q3 + 0.1)) pc("six", gros("6 ANS", "#e08a1e", 80), RX + 0.02, 2.15, 3.4, 0.36, T.six);
        vfCards(C3, T.q3, RX, 2.1, 3.4, 0.26);
      } else if (t < T.certains + 0.1) {
        // groupe d'enfants qui marche vers l'école (vers la caméra), Yuki sur le trottoir
        const k = ss(ramp(t, T.vrai3 - 0.2, T.certains));
        const grp = t < T.souvent ? 2 : 5;
        for (let i = 0; i < grp; i++) {
          const z = mix(-7, 2.2, k) - Math.floor(i / 2) * 1.0 - (i === 4 ? 0.5 : 0), x = RX + (i % 2 ? 0.35 : -0.35);
          api.person({ o: ELEVES[i % 6], okey: "w" + i, x, z, seed: 80 + i, view: "front", front: { expr: i % 2 ? "laugh" : "grin", mode: "stroll", phase: t * 1.4 + i * 0.3 } });
          api.card({ key: "rd" + i, w: 300, h: 300, draw: cartable, x: x + (i % 2 ? 0.2 : -0.2), y: 0.85, z: z - 0.15, W: 0.26, H: 0.26 });
        }
        api.person({ o: YUKI, okey: "yuki", x: RX + 1.7, z: 1.8, seed: 2, dir: [-1, -0.4], front: { expr: "wow", mode: "stand" }, side: { expr: "wow", mode: "stand" } });
        burst(T.vrai3, RX, 1.3, 0.5, "#9aff8a", 1.2);
        if (between(T.cart - 0.2, T.souvent)) pc("cartB", cartable, RX + 0.6, 1.9, 0, 0.5, T.cart, 0.1);
        if (between(T.quart - 0.2, T.certains)) burst(T.quart, RX, 1.2, mix(-7, 2.2, k), "#fff3b0", 1.0);
      } else {
        // K : fin
        yukiFace(RX, 3.2, t < T.abo ? "grin" : "laugh", t >= T.abo ? "up" : "point", t >= T.abo ? t * 3 : undefined);
        if (t < T.abo) [["1", "#3f6fb5"], ["2", "#2a8f6a"], ["3", "#c0353a"]].forEach(([n, c], i) => { const kk = pop(ramp(t, T.toi2 + 0.15 * i, T.toi2 + 0.15 * i + 0.3)); api.card({ key: "f" + n, w: 300, h: 300, draw: numero(n, c), x: RX - 0.42 + i * 0.42, y: 2.08, z: 3.4, W: 0.25 * kk, H: 0.27 * kk }); });
      }
    }
    // ===== TRAIN : un petit écolier, seul =====
    if (between(T.certains - 0.2, T.fait + 0.1)) {
      [[-1.15, -1.6, 0], [-1.15, 1.7, 1], [1.15, -0.6, 3], [1.15, 1.4, 2]].forEach(([x, z, v], i) => api.person({ o: PASSANTS[v], okey: "tp" + i, x, z, seed: 10 + i, view: "front", front: { expr: i % 2 ? "flat" : "smile", mode: "sit", blink: (f + i * 17) % 90 < 4 } }));
      api.person({ o: ELEVES[1], okey: "kid", x: -1.15, z: 0, seed: 85, view: "front", front: { expr: "proud", mode: "sit", blink: (f + 9) % 80 < 4 } });
      api.card({ key: "rdT", w: 300, h: 300, draw: cartable, x: -0.82, y: 0.6, z: 0.05, W: 0.3, H: 0.3 });
      api.person({ o: YUKI, okey: "yuki", x: 0.15, z: -1.1, seed: 2, view: "front", front: { expr: t < T.train + 0.3 ? "wow" : "shock", mode: "stand", arms: "cheeks", armK: 0.5 } });
      pc("trainI", trainD, -0.45, 1.75, 0.2, 0.36, T.train);
      burst(T.train, -1.15, 1.0, 0.1, "#fff3b0", 0.8);
    }
  };
};

const cdTitles = (C: number[], q: number) => [
  { a: F(q), b: F(C[0]), txt: "VRAI OU FAUX ?" },
  { a: F(C[0]), b: F(C[1]), txt: "3", size: 300, y: 170, col: "blanc" },
  { a: F(C[1]), b: F(C[2]), txt: "2", size: 300, y: 170, col: "blanc" },
  { a: F(C[2]), b: F(C[3] + 0.35), txt: "1", size: 300, y: 170, col: "blanc" },
];

export const ECOLEVF: ShortDef = {
  id: "Ecolevf", frames: END, shots: SHOTS, words: words as any, audio: "ecolevf/mix.wav",
  moods: { jour, dedans, interdit, vrai }, sun: [0.5, 0.8, 0.5], build,
  light: [
    { f: 0, mood: "dedans" }, { f: F(C1[0]), mood: "interdit", dur: 8 }, { f: F(T.vrai1 - 0.08), mood: "vrai" }, { f: F(T.balai - 0.08), mood: "dedans", dur: 12 },
    { f: F(C2[0]), mood: "interdit", dur: 8 }, { f: F(T.avril - 0.08), mood: "jour", dur: 12 },
    { f: F(T.n3 - 0.1), mood: "jour" }, { f: F(C3[0]), mood: "interdit", dur: 8 }, { f: F(T.vrai3 - 0.08), mood: "vrai" }, { f: F(T.souvent - 0.08), mood: "jour", dur: 12 },
    { f: F(T.certains - 0.08), mood: "dedans" }, { f: F(T.toi2 - 0.08), mood: "jour" },
  ],
  titles: [
    { a: 0, b: F(T.moi), txt: "VRAI OU FAUX ?\nL'ÉCOLE AU JAPON", size: 96 },
    { a: F(T.n1), b: F(T.q1), txt: "N°1 : LE MÉNAGE" },
    ...cdTitles(C1, T.q1),
    { a: F(T.vrai1), b: F(T.balai), txt: "VRAI !", col: "vert", size: 170 },
    { a: F(T.appelle), b: F(T.balai), txt: "O-SÔJI", size: 110, y: 420 },
    { a: F(T.classes), b: F(T.n2), txt: "MÊME LES\nTOILETTES !", size: 100 },
    { a: F(T.n2), b: F(T.q2), txt: "N°2 : LA RENTRÉE" },
    ...cdTitles(C2, T.q2),
    { a: F(T.faux2), b: F(T.avril), txt: "FAUX !", col: "rouge", size: 170 },
    { a: F(T.avril), b: F(T.photo), txt: "RENTRÉE\nEN AVRIL", size: 110 },
    { a: F(T.vac), b: F(T.n3), txt: "VACANCES D'ÉTÉ :\n≈ 40 JOURS", size: 96 },
    { a: F(T.n3), b: F(T.q3), txt: "N°3 : SEULS À 6 ANS" },
    ...cdTitles(C3, T.q3),
    { a: F(T.vrai3), b: F(T.souvent), txt: "VRAI !", col: "vert", size: 170 },
    { a: F(T.certains), b: F(T.fait), txt: "MÊME EN\nTRAIN !", size: 110 },
    { a: F(T.fait), b: F(T.toi2), txt: "L'ÉCOLE APPREND\nÀ SE DÉBROUILLER", col: "vert", size: 84 },
    { a: F(T.toi2), b: F(T.abo), txt: "TU AVAIS TROUVÉ ?" },
    { a: F(T.abo), b: END, txt: "ABONNE-TOI !", col: "rouge" },
  ],
};
