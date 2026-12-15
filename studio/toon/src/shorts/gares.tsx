// NipponFlash — « 3 choses des gares japonaises qui devraient exister partout » (gares) : moteur toon, mode gratuit.
// Voix : studio/stories/gares.py (OmniVoice) ; faits et sources dans ce même fichier .py.
// Deux lieux : TRAIN (origine, repris de troiserreurs) et QUAI DE GARE (x = 40 : stand d'ekiben, table à tampon, portiques au fond).
import * as THREE from "three";
import { ShortDef, Shot, Stage, FPS, sayer, ss, pop, ramp, mix, Mood } from "../moteur/engine";
import { Batch, box, cyl, rod, ctex, mat, glow } from "../moteur/geo";
import { LIGHTS } from "../moteur/look/lights";
import { YUKI, SALARYMAN, CHEF, Pen, INK, fxBurst, Outfit, SKINS, mix as cmix } from "../moteur/toon";
import { GRADES } from "../moteur/look/grade";
import words from "./gares-words.json";

const say = sayer(words as any);
const F = (t: number) => Math.round(t * FPS);
const T = {
  papier: say("papier officiel"), etce: say("Et ce n'est"), voici: say("Voici"),
  n1: say("Numéro un"), dix: say("dix minutes"), sortie: say("À la sortie"), certif: say("C'est un certificat"), gratuit: say("Gratuit"),
  montre: say("Je le montre"), punie: say("punie"), chez: say("Chez"), cinq: say("cinq minutes"),
  n2: say("Numéro deux"), faim: say("J'ai faim"), sand: say("Pas de sandwich"), quai: say("Le quai"), region: say("Chaque région"),
  boeuf: say("Bœuf"), crabe: say("crabe"), poulpe: say("poulpe"), mange: say("On les mange"), premier: say("Le premier"),
  n3: say("Numéro trois"), tampon: say("gros tampon"), estla: say("Il est là"), tamp: say("Je tamponne"), unique: say("unique"),
  fait: say("En fait"), voy: say("Et des voyageurs"), coll: say("collectionner"), moi: say("Moi, j'en"), cent: say("centaines"),
  alors: say("Alors, laquelle"), comm: say("commentaire"), abo: say("Abonne-toi"),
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
const AGENT: Outfit = { jacket: "#1f3a6a", pants: "#1f2a44", boots: INK, hat: "cap", cap: "#1f3a6a", tie: "#c0353a", skin: SKINS[1] };
const PROF: Outfit = { jacket: "#6a5a4a", pants: "#3b3f52", boots: "#4a3426", hat: "hair", hair: "#9a9a9a", glasses: true, tie: "#2e6e8e", skin: SKINS[0] };
const VENDEUSE: Outfit = { ...CHEF, jacket: "#f2f2f2", hat: "cap", cap: "#c0353a", longHair: "#2a1a14", skin: SKINS[0] };

// ---------------- ambiances ----------------
const D = LIGHTS.day;
const dedans: Mood = { L: { ...D, lit: [1.5, 1.42, 1.3], shade: [0.46, 0.44, 0.5], lift: [0.05, 0.05, 0.09], sideK: 0.86, fogNear: 60, fogFar: 260, fog: "#e8e0d0", charTint: [1, 0.97, 0.94] }, sat: 1.1 };
const interdit: Mood = { L: { ...D, lit: [1.45, 0.82, 0.78], shade: [0.34, 0.16, 0.2], lift: [0.08, 0.03, 0.05], sideK: 0.8, fogNear: 30, fogFar: 120, fog: "#5a1e28", charTint: [1.0, 0.8, 0.78], charShade: 0.8, sideTint: [1.0, 0.75, 0.75] }, sat: 1.15, sky: ["#7a2030", "#6a1c2a", "#561624", "#44121e", "#300c16"], grade: GRADES.golden };
const quai: Mood = { L: { ...D }, sat: 1.12 };

// ---------------- plans ----------------
const RX = 40, GZ = -9; // quai ; portiques au fond du quai
const shot = (a: number, b: number, s: Omit<Shot, "a" | "b">): Shot => ({ a, b, ...s });
const SHOTS: Shot[] = [
  // intro : quai
  shot(0, F(T.voici - 0.1), { from: { pos: [RX + 0.3, 1.7, 9.5], look: [RX, 1.5, 2], fov: 46 }, to: { pos: [RX + 0.2, 1.65, 7.4], look: [RX, 1.5, 2], fov: 44 }, blur: 3 }),
  shot(F(T.voici - 0.1), F(T.n1 - 0.1), { from: { pos: [RX + 0.9, 1.65, 7.0], look: [RX, 1.75, 2.5], fov: 44 }, to: { pos: [RX + 0.6, 1.65, 6.4], look: [RX, 1.75, 2.5], fov: 42 }, glide: 14, blur: 4 }),
  // 1. train en retard
  shot(F(T.n1 - 0.1), F(T.sortie - 0.08), { from: { pos: [0.1, 1.5, 4.6], look: [-0.6, 1.1, -1], fov: 48 }, to: { pos: [0.1, 1.45, 3.6], look: [-0.7, 1.1, -1], fov: 46 }, blur: 3 }),
  // portiques : agent qui distribue
  shot(F(T.sortie - 0.08), F(T.montre - 0.08), { from: { pos: [RX + 0.2, 1.55, GZ + 5.2], look: [RX + 0.2, 1.35, GZ + 1], fov: 44 }, to: { pos: [RX + 0.2, 1.5, GZ + 4.3], look: [RX + 0.2, 1.4, GZ + 1], fov: 42 }, blur: 3, kicks: [F(T.gratuit) + 1] }),
  // le professeur
  shot(F(T.montre - 0.08), F(T.chez - 0.08), { from: { pos: [RX - 1.6, 1.5, GZ + 4.6], look: [RX + 0.2, 1.35, GZ + 1], fov: 42 }, to: { pos: [RX - 1.3, 1.5, GZ + 4.1], look: [RX + 0.2, 1.35, GZ + 1], fov: 40 }, blur: 4 }),
  shot(F(T.chez - 0.08), F(T.n2 - 0.1), { from: { pos: [RX + 0.2, 1.6, GZ + 5.0], look: [RX + 0.2, 1.55, GZ + 1], fov: 46 }, to: { pos: [RX + 0.2, 1.6, GZ + 4.4], look: [RX + 0.2, 1.55, GZ + 1], fov: 44 }, glide: 14, blur: 3 }),
  // 2. ekiben : stand sur le quai
  shot(F(T.n2 - 0.1), F(T.quai - 0.08), { from: { pos: [RX + 0.4, 1.55, 4.8], look: [RX + 0.7, 1.3, 0.4], fov: 42 }, to: { pos: [RX + 0.45, 1.55, 4.2], look: [RX + 0.7, 1.35, 0.4], fov: 40 }, blur: 4, kicks: [F(T.sand) + 2] }),
  shot(F(T.quai - 0.08), F(T.mange - 0.08), { from: { pos: [RX - 0.4, 1.6, 4.8], look: [RX + 1.2, 1.3, -0.4], fov: 46 }, to: { pos: [RX - 0.2, 1.6, 4.2], look: [RX + 1.2, 1.35, -0.4], fov: 44 }, glide: 14, blur: 3 }),
  // dans le train avec son bento
  shot(F(T.mange - 0.08), F(T.n3 - 0.1), { from: { pos: [0.6, 1.35, 2.8], look: [-1.1, 1.05, 0], fov: 44 }, to: { pos: [0.5, 1.3, 2.3], look: [-1.1, 1.1, 0], fov: 42 }, blur: 4, kicks: [F(T.premier) + 3] }),
  // 3. tampon
  shot(F(T.n3 - 0.1), F(T.tamp - 0.08), { from: { pos: [RX - 0.3, 1.55, 4.6], look: [RX - 1.0, 1.25, -0.2], fov: 44 }, to: { pos: [RX - 0.4, 1.5, 3.9], look: [RX - 1.0, 1.25, -0.2], fov: 42 }, blur: 4 }),
  shot(F(T.tamp - 0.08), F(T.fait - 0.08), { from: { pos: [RX - 0.6, 1.45, 3.4], look: [RX - 1.1, 1.2, -0.2], fov: 42 }, to: { pos: [RX - 0.65, 1.45, 3.0], look: [RX - 1.1, 1.25, -0.2], fov: 40 }, glide: 12, blur: 5, kicks: [F(T.tamp) + 6] }),
  shot(F(T.fait - 0.08), F(T.moi - 0.08), { from: { pos: [RX + 0.9, 1.7, 6.0], look: [RX - 0.6, 1.4, -0.5], fov: 48 }, to: { pos: [RX + 0.6, 1.7, 5.3], look: [RX - 0.6, 1.4, -0.5], fov: 46 }, glide: 14, blur: 3 }),
  shot(F(T.moi - 0.08), F(T.alors - 0.1), { from: { pos: [RX - 0.5, 1.55, 3.6], look: [RX - 0.8, 1.45, 0.6], fov: 42 }, to: { pos: [RX - 0.55, 1.55, 3.2], look: [RX - 0.8, 1.5, 0.6], fov: 40 }, glide: 12, blur: 5 }),
  // fin
  shot(F(T.alors - 0.1), F(T.abo - 0.1), { from: { pos: [RX + 0.25, 1.6, 7.2], look: [RX, 1.7, 2.5], fov: 44 }, to: { pos: [RX + 0.15, 1.6, 6.5], look: [RX, 1.72, 2.5], fov: 42 }, blur: 4 }),
  shot(F(T.abo - 0.1), END, { from: { pos: [RX + 0.3, 1.6, 7.0], look: [RX, 1.5, 2.5], fov: 44 }, to: { pos: [RX + 0.2, 1.7, 8.0], look: [RX, 1.5, 2.5], fov: 46 }, glide: 12, blur: 3 }),
];

// ---------------- textures ----------------
const sol = (k: string, a: string, b: string) => ctex("sol" + k, 512, 512, (g, r) => { g.fillStyle = b; g.fillRect(0, 0, 512, 512); for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = [a, cmix(a, b, 0.15), cmix(a, "#ffffff", 0.08)][Math.floor(r() * 3)]; g.fillRect(x * 128 + 3, y * 128 + 3, 122, 122); } });
const paysage = () => ctex("paysage", 2048, 256, (g, r) => {
  g.fillStyle = "#a9d4f2"; g.fillRect(0, 0, 2048, 256); g.fillStyle = "#d7ecfa"; g.fillRect(0, 150, 2048, 106);
  for (let i = 0; i < 18; i++) { const x = r() * 2048, w = 160 + r() * 260, h = 60 + r() * 90; g.fillStyle = ["#8fb07a", "#7a9f6a", "#a3bd8a"][Math.floor(r() * 3)]; g.beginPath(); g.moveTo(x, 256); g.lineTo(x + w / 2, 256 - h); g.lineTo(x + w, 256); g.fill(); }
  for (let i = 0; i < 16; i++) { const x = r() * 2048; g.fillStyle = "#e9dcc6"; g.fillRect(x, 200, 40, 30); g.fillStyle = "#6a3a2a"; g.fillRect(x - 5, 192, 50, 10); }
  g.fillStyle = "#6f9a5a"; g.fillRect(0, 236, 2048, 20);
});
const panneau = () => ctex("panneau", 512, 192, (g) => {
  g.fillStyle = INK; g.fillRect(0, 0, 512, 192); g.fillStyle = "#fbfbf6"; g.fillRect(8, 8, 496, 176); g.fillStyle = "#2a8f6a"; g.fillRect(8, 140, 496, 18);
  g.fillStyle = INK; g.textAlign = "center"; g.textBaseline = "middle"; g.font = '900 84px "Noto Sans CJK JP","Noto Sans CJK TC",sans-serif'; g.fillText("ゆきの駅", 256, 72);
  g.font = '700 26px sans-serif'; g.fillText("YUKINO", 256, 122);
});
const vertSign = (k: string, txt: string, bg: string) => ctex("vs" + k, 128, 512, (g) => {
  g.fillStyle = INK; g.fillRect(0, 0, 128, 512); g.fillStyle = bg; g.fillRect(8, 8, 112, 496); g.fillStyle = "#fff6e0"; g.textAlign = "center"; g.textBaseline = "middle";
  g.font = '900 84px "Noto Sans CJK JP","Noto Sans CJK TC",sans-serif'; [...txt].forEach((c, i) => g.fillText(c, 64, 70 + i * 112));
});

// ---------------- dessins 2D ----------------
const txt = (p: Pen, s: string, x: number, y: number, size: number, col = INK, w = 900) => { const g = p.g; g.fillStyle = col; g.textAlign = "center"; g.textBaseline = "middle"; g.font = `${w} ${size}px "Arial Black","Noto Sans CJK JP",sans-serif`; g.fillText(s, x, y); };
const horloge = (p: Pen) => {
  p.ell(150, 140, 110, 110, "#ffffff", 10); p.line([[150, 140], [150, 62]], INK, 12); p.line([[150, 140], [210, 160]], INK, 10); p.dot(150, 140, 12);
  p.poly([[40, 250], [260, 250], [260, 300], [40, 300]], "#ff4a4a", 8); txt(p, "+10 MIN", 150, 276, 44, "#ffffff");
};
const certificat = (p: Pen) => {
  p.poly([[30, 20], [270, 20], [270, 380], [30, 380]], "#fffaf0", 10);
  txt(p, "遅延証明書", 150, 70, 42); txt(p, "CERTIFICAT DE RETARD", 150, 112, 17, "#555", 700);
  for (let i = 0; i < 4; i++) p.line([[60, 160 + i * 40], [240, 160 + i * 40]], "#c9c9d6", 6);
  txt(p, "10分", 110, 330, 44, "#c0353a"); p.ell(210, 320, 38, 38, null, 7); txt(p, "駅", 210, 322, 40, "#c0353a");
};
const sandwich = (p: Pen) => {
  p.poly([[40, 230], [260, 230], [150, 60]], "#f2dcae", 9); p.poly([[50, 220], [250, 220], [240, 200], [60, 200]], "#9ac46a", 0);
  p.dot(120, 170, 8); p.dot(180, 170, 8); p.arc(150, 210, 26, 14, 200, 340, 6);
  p.line([[30, 30], [270, 270]], "#ff4a4a", 26); p.line([[270, 30], [30, 270]], "#ff4a4a", 26);
};
const bento = (p: Pen) => {
  p.poly([[20, 60], [380, 60], [380, 260], [20, 260]], "#8b3a2a", 10); p.poly([[36, 76], [364, 76], [364, 244], [36, 244]], "#f6ecd8", 6);
  p.line([[200, 76], [200, 244]], "#8b3a2a", 8); p.line([[200, 160], [364, 160]], "#8b3a2a", 8);
  p.poly([[40, 80], [196, 80], [196, 240], [40, 240]], "#ffffff", 0); for (let i = 0; i < 9; i++) p.dot(60 + (i % 3) * 50, 110 + Math.floor(i / 3) * 50, 5, "#e8e0cc");
  p.ell(118, 160, 22, 22, "#c0353a", 5);
  p.ell(240, 118, 26, 20, "#f0c040", 5); p.ell(320, 118, 26, 20, "#e07a3a", 5); p.ell(240, 202, 26, 20, "#6aa84a", 5); p.ell(320, 202, 26, 20, "#c25a7a", 5);
};
const boeuf = (p: Pen) => { p.ell(150, 170, 120, 70, "#ffffff", 9); for (let i = 0; i < 3; i++) p.ell(100 + i * 50, 150 + (i % 2) * 20, 50, 22, "#8a4a2a", 6); txt(p, "BŒUF", 150, 270, 40); };
const crabe = (p: Pen) => {
  for (const s of [-1, 1]) { for (let k = 0; k < 3; k++) p.line([[150 + s * 70, 160 + k * 18], [150 + s * 125, 190 + k * 28]], "#d83a2a", 12); p.line([[150 + s * 60, 130], [150 + s * 105, 70]], "#d83a2a", 14); p.ell(150 + s * 110, 58, 26, 20, "#e24a3a", 7); }
  p.ell(150, 160, 80, 55, "#e24a3a", 9); p.dot(130, 140, 8); p.dot(170, 140, 8); txt(p, "CRABE", 150, 270, 40);
};
const poulpe = (p: Pen) => {
  for (let k = 0; k < 5; k++) { const x = 80 + k * 35; p.stroke([[x, 150], [x - 10, 200], [x + 8, 235]], 16, "#e889a8"); }
  p.ell(150, 110, 80, 70, "#f29ab6", 9); p.dot(125, 110, 9); p.dot(175, 110, 9); p.ell(150, 140, 12, 9, "#c25a7a", 4); txt(p, "POULPE", 150, 275, 40);
};
const annee = (p: Pen) => { p.poly([[10, 40], [390, 40], [390, 210], [10, 210]], "#ffd935", 10); txt(p, "1885", 200, 130, 120); };
const cinqMin = (p: Pen) => { p.ell(150, 150, 130, 130, "#2a8f6a", 12); txt(p, "5", 150, 130, 140, "#ffffff"); txt(p, "MIN", 150, 225, 44, "#ffffff"); };
const tamponObj = (p: Pen) => { p.ell(150, 70, 50, 40, "#8b5a2b", 8); p.poly([[130, 100], [170, 100], [170, 180], [130, 180]], "#8b5a2b", 8); p.poly([[60, 180], [240, 180], [240, 240], [60, 240]], "#3a3f4b", 9); p.poly([[60, 240], [240, 240], [240, 262], [60, 262]], "#c0353a", 6); };
const empreinte = (k: number, col = "#c0353a") => (p: Pen) => {
  p.ell(150, 150, 130, 130, "#fffaf0", 10); p.ell(150, 150, 112, 112, null, 8); const g = p.g; g.strokeStyle = col; g.lineWidth = 9;
  g.beginPath(); g.arc(150, 150, 112, 0, Math.PI * 2); g.stroke();
  if (k === 0) { g.fillStyle = col; g.fillRect(80, 130, 140, 50); g.fillRect(95, 112, 110, 20); g.beginPath(); g.arc(105, 190, 14, 0, 7); g.arc(195, 190, 14, 0, 7); g.fill(); }
  if (k === 1) { g.fillStyle = col; g.beginPath(); g.moveTo(60, 200); g.lineTo(150, 80); g.lineTo(240, 200); g.fill(); g.fillStyle = "#fffaf0"; g.beginPath(); g.moveTo(125, 113); g.lineTo(150, 80); g.lineTo(175, 113); g.fill(); }
  if (k === 2) { g.fillStyle = col; g.beginPath(); g.arc(150, 140, 50, 0, 7); g.fill(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; g.fillRect(150 + 70 * Math.cos(a) - 8, 140 + 70 * Math.sin(a) - 8, 16, 16); } }
  g.fillStyle = col; g.textAlign = "center"; g.textBaseline = "middle"; g.font = '900 34px "Noto Sans CJK JP",sans-serif'; g.fillText("駅", 150, 232);
};
const carnet = (n: number) => (p: Pen) => {
  p.poly([[20, 20], [380, 20], [380, 280], [20, 280]], "#2e6e8e", 10); p.poly([[40, 40], [360, 40], [360, 260], [40, 260]], "#fffaf0", 6); p.line([[200, 40], [200, 260]], "#c9c9d6", 5);
  const cols = ["#c0353a", "#1f6fb2", "#2a8f6a"]; for (let i = 0; i < n; i++) { const g = p.g; g.strokeStyle = cols[i]; g.lineWidth = 7; g.beginPath(); g.arc([110, 290, 110][i], [100, 100, 200][i], 46, 0, 7); g.stroke(); g.fillStyle = cols[i]; g.font = '900 40px "Noto Sans CJK JP",sans-serif'; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("駅", [110, 290, 110][i], [102, 102, 202][i]); }
  p.g.fillStyle = "#999"; p.g.font = '900 60px sans-serif'; p.g.textAlign = "center"; p.g.fillText("?", 290, 205);
};
const coeur = (p: Pen) => { p.poly([[150, 260], [40, 140], [60, 70], [120, 60], [150, 100], [180, 60], [240, 70], [260, 140]], "#ff5a7a", 9); };
const numero = (n: string, col: string) => (p: Pen) => { p.ell(150, 150, 130, 130, col, 12); txt(p, n, 150, 160, 170, "#fff"); };

// ---------------- monde ----------------
let vitreTex: THREE.Texture | null = null;
const build = (root: THREE.Group) => {
  const b = new Batch(), nc = new Batch();
  // ===== TRAIN (origine), voiture le long de z =====
  const tSol = mat("tsol", () => ({ map: sol("t", "#8d8f9a", "#6a6c78") }));
  nc.add(box(0, -0.2, 0, 3.4, 0.2, 24), tSol);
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
  // ===== QUAI (x = 40) =====
  nc.add(box(RX + 0.7, -0.2, -6, 7.2, 0.2, 34, 3), mat("qsol", () => ({ map: sol("q", "#cfd2d8", "#9a9ea8") })));
  nc.add(box(RX - 2.5, -0.17, -6, 0.32, 0.2, 34), mat("podo", { color: "#f2c230" }));
  // train à quai (côté gauche)
  nc.add(box(RX - 4.4, -0.6, -6, 2.8, 3.6, 34), mat("tcaisse", { color: "#d9dde3" }));
  nc.add(box(RX - 3.0, 0.55, -6, 0.04, 0.16, 34), mat("tbande", { color: "#2a8f6a" }));
  for (let z = 8; z > -22; z -= 2.6) nc.add(box(RX - 2.99, 1.0, z, 0.04, 0.8, 1.5), mat("tvitre", { color: "#5a7f9e" }));
  // toit, piliers, mur droit
  nc.add(box(RX + 0.7, 3.6, -6, 7.4, 0.15, 34), mat("qtoit", { color: "#e8e4dc" }));
  for (let z = 6; z > -22; z -= 5) b.add(cyl(RX + 3.0, 0, z, 0.14, 3.6, 12), mat("pilier", { color: "#6a7a8a" }));
  nc.add(box(RX + 4.35, 0, -6, 0.2, 3.6, 34), mat("qmur", { color: "#f1e4c8" }));
  for (let z = 5; z > -20; z -= 4) nc.add(box(RX + 4.22, 0.9, z, 0.04, 1.4, 2.6), mat("pub" + ((z + 40) % 3), { color: ["#f7c8d0", "#c9dcff", "#fff0b8"][(z + 40) % 3] }));
  for (let z = 4; z > -20; z -= 3) nc.add(box(RX + 0.7, 3.5, z, 0.3, 0.06, 1.6), glow("qneon", "#fff8e8", 1.3));
  { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.6), new THREE.MeshBasicMaterial({ map: panneau(), fog: false })); m.position.set(RX + 0.4, 2.95, -3.5); root.add(m); }
  // stand d'ekiben (droite)
  b.add(box(RX + 1.8, 0, -0.7, 1.7, 1.0, 0.8), mat("stand", { color: "#8b3a2a" }));
  b.add(box(RX + 1.8, 1.0, -0.7, 1.8, 0.06, 0.9), mat("standplan", { color: "#e8d2a8" }));
  const couleurs = ["#c0353a", "#2e6e8e", "#f0a21e", "#2a8f6a", "#7b5ac9"];
  for (let i = 0; i < 5; i++) { b.add(box(RX + 1.15 + i * 0.32, 1.06, -0.55, 0.26, 0.08, 0.2), mat("bt" + i, { color: couleurs[i] })); b.add(box(RX + 1.15 + i * 0.32, 1.06, -0.85, 0.26, 0.08, 0.2), mat("bt" + ((i + 2) % 5), { color: couleurs[(i + 2) % 5] })); }
  b.add(box(RX + 1.8, 2.2, -0.7, 2.0, 0.12, 1.0), mat("standtoit", { color: "#c0353a" }));
  for (const dx of [-0.9, 0.9]) b.add(cyl(RX + 1.8 + dx, 0, -0.3, 0.04, 2.2, 8), mat("inox", { color: "#c4ccd6" }));
  { const sg = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.36, 0.06), new THREE.MeshBasicMaterial({ map: ctex("ekiben", 512, 154, (g) => { g.fillStyle = "#fff6e0"; g.fillRect(0, 0, 512, 154); g.fillStyle = "#c0353a"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = '900 96px "Noto Sans CJK JP",sans-serif'; g.fillText("駅弁", 256, 80); }), fog: false })); sg.position.set(RX + 1.8, 2.5, -0.2); root.add(sg); }
  // table à tampon (gauche)
  b.add(box(RX - 1.4, 0, -0.7, 0.8, 0.9, 0.5), mat("table", { color: "#c9a77a" }));
  b.add(cyl(RX - 1.4, 0.9, -0.7, 0.09, 0.12, 14), mat("tampbase", { color: "#3a3f4b" }));
  b.add(cyl(RX - 1.4, 1.02, -0.7, 0.03, 0.1, 10), mat("tampmanche", { color: "#8b5a2b" }));
  { const sg = new THREE.Mesh(new THREE.BoxGeometry(0.3, 1.2, 0.06), new THREE.MeshBasicMaterial({ map: vertSign("st", "スタンプ", "#1f6fb2"), fog: false })); sg.position.set(RX - 1.4, 1.75, -0.95); root.add(sg); }
  // portiques (fond)
  for (let i = 0; i < 4; i++) { const x = RX - 1.1 + i * 0.9; b.add(box(x, 0, GZ, 0.26, 1.0, 1.4), mat("portique", { color: "#b8c0ca" })); nc.add(box(x, 1.0, GZ - 0.4, 0.2, 0.04, 0.3), glow("ecran", "#7dd3fc", 1.2)); }
  nc.add(box(RX + 0.7, 2.2, GZ - 1.2, 5.0, 0.5, 0.1), glow("sortie", "#ffd935", 1.0));
  b.build(root); nc.build(root, false);

  // ---------------- mise en scène ----------------
  return (t: number, f: number, api: Stage, s: Shot) => {
    if (vitreTex) vitreTex.offset.x = (t * 0.35) % 1;
    const between = (a: number, c: number) => t >= a && t < c;
    const cardPop = (key: string, a: number, c: number, draw: (p: Pen) => void, x: number, y: number, z: number, W: number, H: number, w = 300, h = 300) => {
      if (!between(a, c)) return; const k = pop(ramp(t, a, a + 0.35)); api.card({ key, w, h, draw, x, y, z, W: W * k, H: H * k });
    };
    // ===== TRAIN =====
    const enTrain = between(T.n1 - 0.2, T.sortie + 0.1) || between(T.mange - 0.2, T.n3 + 0.1);
    if (enTrain) {
      const sp = [[-1.15, -2.2, 0], [1.15, -0.6, 2], [1.15, 1.7, 3], [1.15, -3.4, 4], [-1.15, -4.6, 5]] as const;
      sp.forEach(([x, z, v], i) => api.person({ o: PASSANTS[v], okey: "p" + i, x, z, seed: 10 + i, view: "front", front: { expr: i % 3 ? "neutral" : "dazed", mode: "sit", blink: (f + i * 17) % 90 < 4 } }));
      if (t < T.sortie + 0.1) { // retard
        api.person({ o: YUKI, okey: "yuki", x: -1.15, z: 0, seed: 2, view: "front", front: { expr: t > T.dix ? "nervous" : "smile", mode: "sit", look: t > T.dix ? 0.5 : 0 } });
        cardPop("horloge", T.dix - 0.1, T.sortie + 0.1, horloge, -0.75, 1.8, 0.3, 0.5, 0.5, 300, 320);
      } else { // ekiben dans le train
        api.person({ o: YUKI, okey: "yuki", x: -1.15, z: 0, seed: 2, view: "front", front: { expr: t > T.premier ? "wow" : (Math.floor(t * 3) % 2 ? "lick" : "laugh"), mode: "sit", arms: "hold", look: 0.3 } });
        api.card({ key: "bentoyuki", w: 400, h: 300, draw: bento, x: -1.0, y: 0.82, z: 0.3, W: 0.32, H: 0.24 });
        cardPop("annee", T.premier - 0.05, T.n3 + 0.1, annee, -0.45, 1.55, 0.6, 0.45, 0.21, 400, 250);
      }
    }
    // ===== QUAI =====
    if (!enTrain) {
      // passants au fond
      for (let i = 0; i < 4; i++) { const z = -4 - i * 2.6, x = RX + (i % 2 ? 1.6 : -1.6), w = ((t * 0.5 + i * 0.37) % 1); api.person({ o: PASSANTS[i % 6], okey: "f" + i, x: x + (i % 2 ? 1 : -1) * (w * 2 - 1) * 0.4, z, seed: 30 + i, dir: [i % 2 ? -1 : 1, 0], side: { expr: "neutral", mode: "march", phase: t * 1.1 + i, stride: 0.7 }, front: { expr: "neutral", mode: "stroll", phase: t * 1.1 + i } }); }
      if (t < T.n1) { // intro
        const z = mix(0.5, 2.5, ss(ramp(t, 0, T.papier)));
        api.person({ o: YUKI, okey: "yuki", x: RX, z, seed: 2, front: { expr: t < T.papier ? "grin" : t < T.voici ? "wow" : "sly", mode: t < T.papier ? "stroll" : "stand", phase: t * 1.2, arms: between(T.papier, T.voici) ? "up" : t >= T.voici ? "hips" : undefined } });
        cardPop("certif0", T.papier - 0.05, T.voici - 0.1, certificat, RX, 2.25, 2.7, 0.36, 0.48, 300, 400);
        if (t > T.voici) { const k = pop(ramp(t, T.voici + 0.3, T.voici + 0.6)); [["1", "#3f6fb5"], ["2", "#2a8f6a"], ["3", "#c0353a"]].forEach(([n, c], i) => api.card({ key: "num" + n, w: 300, h: 300, draw: numero(n, c), x: RX - 0.48 + i * 0.48, y: 2.15, z: 2.7, W: 0.28 * k, H: 0.3 * k })); }
      } else if (t < T.n2 + 0.1) { // portiques
        const prof = t >= T.montre - 0.08;
        api.person({ o: prof ? PROF : AGENT, okey: prof ? "prof" : "agent", x: RX + 0.75, z: GZ + 1.0, seed: prof ? 8 : 7, view: "front", front: { facing: -1, look: -0.7, expr: prof ? (t > T.punie ? "smile" : "stern") : "smile", mode: "stand", arms: prof ? (t > T.punie ? undefined : "hips") : "hold", tilt: !prof && t > T.certif ? 10 : prof && t > T.punie && t < T.chez ? 8 : 0 } });
        api.person({ o: YUKI, okey: "yuki", x: RX - 0.35, z: GZ + 1.3, seed: 2, view: "front", front: { facing: t > T.chez ? 0 : 1, look: t > T.chez ? 0 : 0.7, expr: t < T.certif ? "smile" : t < T.punie ? (prof ? "nervous" : "wow") : "laugh", mode: "stand", arms: t > T.montre ? "hold" : t > T.chez ? "up" : undefined } });
        if (!prof && t < T.certif) api.card({ key: "papiers", w: 300, h: 400, draw: certificat, x: RX + 0.5, y: 1.05, z: GZ + 1.25, W: 0.16, H: 0.21 });
        cardPop("certifG", T.certif - 0.05, T.montre - 0.1, certificat, RX + 0.2, 1.95, GZ + 1.5, 0.3, 0.4, 300, 400);
        if (prof && t < T.chez) api.card({ key: "certifY", w: 300, h: 400, draw: certificat, x: RX - 0.1, y: 1.15, z: GZ + 1.5, W: 0.2, H: 0.27 });
        cardPop("cinq", T.cinq - 0.15, T.n2 + 0.1, cinqMin, RX + 0.2, 1.95, GZ + 1.5, 0.32, 0.32);
      } else if (t < T.n3) { // ekiben
        api.person({ o: VENDEUSE, okey: "vend", x: RX + 1.9, z: -1.4, seed: 9, view: "front", front: { facing: -1, look: -0.5, expr: t > T.quai ? "grin" : "smile", mode: "stand", arms: t > T.quai && t < T.region ? "up" : undefined } });
        const faim = t < T.quai;
        api.person({ o: YUKI, okey: "yuki", x: RX + 0.55, z: 0.8, seed: 2, view: "front", front: { facing: faim ? 0 : 1, look: faim ? 0 : 0.6, expr: faim ? (t > T.sand ? "pained" : "sad") : t > T.region ? "wow" : "grin", mode: "stand", arms: faim ? "rub" : t > T.region ? "cheeks" : "point", armK: t * 3 } });
        cardPop("sand", T.sand - 0.05, T.quai - 0.05, sandwich, RX + 0.75, 1.95, 1.3, 0.36, 0.36);
        cardPop("bento", T.quai + 0.4, T.region - 0.05, bento, RX + 1.0, 1.95, 0.9, 0.5, 0.37, 400, 300);
        ([[T.boeuf, boeuf, -0.55], [T.crabe, crabe, 0], [T.poulpe, poulpe, 0.55]] as const).forEach(([a, d, dx], i) => cardPop("reg" + i, a - 0.1, T.mange, d, RX + 0.95 + dx * 0.9, 1.95, 0.9, 0.36, 0.36));
      } else if (t < T.alors) { // tampon
        const fait = t >= T.fait;
        api.person({ o: YUKI, okey: "yuki", x: fait ? mix(RX - 0.8, RX - 0.3, ss(ramp(t, T.fait, T.fait + 0.8))) : RX - 0.8, z: 0.55, seed: 2, view: "front", front: { facing: fait ? 0 : -1, look: fait ? 0 : -0.6, expr: t < T.estla ? "wow" : t < T.tamp ? "grin" : t < T.fait ? "laugh" : t < T.moi ? "proud" : t > T.cent ? "nervous" : "laugh", mode: "stand", arms: between(T.tamp - 0.2, T.fait) ? "point" : t >= T.moi ? "hold" : t >= T.fait ? "hips" : undefined } });
        cardPop("tobj", T.estla - 0.1, T.tamp - 0.1, tamponObj, RX - 1.15, 2.0, 0.3, 0.4, 0.4);
        if (between(T.tamp, T.tamp + 0.5)) api.card({ key: "burst" + Math.floor((t - T.tamp) * 10), w: 500, h: 500, draw: (p) => fxBurst(p, (t - T.tamp) / 0.5), x: RX - 1.3, y: 1.0, z: -0.4, W: 0.6, H: 0.6 });
        cardPop("emp", T.tamp + 0.3, T.fait - 0.05, empreinte(0), RX - 1.0, 2.0, 0.3, 0.55, 0.55);
        if (between(T.fait + 0.3, T.moi)) [0, 1, 2].forEach((k) => cardPop("e" + k, T.fait + 0.3 + 0.25 * k, T.moi, empreinte(k, ["#c0353a", "#1f6fb2", "#2a8f6a"][k]), RX - 1.0 + k * 0.55, 2.35, 0.2, 0.45, 0.45));
        if (between(T.voy, T.moi)) for (let i = 0; i < 3; i++) { const x = RX + 2.6 - ((t - T.voy) * 1.2 + i * 0.9); api.person({ o: PASSANTS[i + 2], okey: "v" + i, x, z: 1.6 + (i % 2) * 0.6, seed: 70 + i, dir: [-1, 0], side: { expr: "grin", mode: "march", phase: t * 1.4 + i, stride: 0.8 }, front: { expr: "grin", mode: "stroll", phase: t * 1.4 + i } }); }
        cardPop("carnet", T.moi + 0.1, T.alors, carnet(3), RX - 0.75, 2.2, 0.8, 0.5, 0.36, 400, 300);
      } else { // fin
        api.person({ o: YUKI, okey: "yuki", x: RX, z: 2.5, seed: 2, front: { expr: t < T.abo ? "grin" : "laugh", mode: "stand", arms: t >= T.abo ? "up" : "point", wave: t >= T.abo ? t * 3 : undefined } });
        if (between(T.alors, T.abo)) ([[certificat, 300, 400], [bento, 400, 300], [empreinte(0), 300, 300]] as const).forEach(([d, w, h], i) => { const kk = pop(ramp(t, T.alors + 0.15 * i, T.alors + 0.15 * i + 0.3)); api.card({ key: "fn" + i, w: 300, h: 300, draw: numero(String(i + 1), ["#3f6fb5", "#2a8f6a", "#c0353a"][i]), x: RX - 0.5 + i * 0.5, y: 2.42, z: 2.7, W: 0.2 * kk, H: 0.22 * kk }); api.card({ key: "fc" + i, w, h, draw: d as any, x: RX - 0.5 + i * 0.5, y: 2.12, z: 2.7, W: (w / 1000) * kk, H: (h / 1000) * kk }); });
        if (t >= T.abo) cardPop("coeur", T.abo + 0.2, END / FPS + 1, coeur, RX + 0.45, 2.15, 2.7, 0.3, 0.3);
      }
    }
  };
};

export const GARES: ShortDef = {
  id: "Gares", frames: END, shots: SHOTS, words: words as any, audio: "gares/mix.wav",
  moods: { quai, dedans, interdit }, sun: [0.5, 0.8, 0.5], build,
  light: [
    { f: 0, mood: "quai" }, { f: F(T.n1 - 0.1), mood: "dedans" }, { f: F(T.sortie - 0.08), mood: "quai" },
    { f: F(T.sand - 0.05), mood: "interdit", dur: 6 }, { f: F(T.quai - 0.08), mood: "quai", dur: 10 },
    { f: F(T.mange - 0.08), mood: "dedans" }, { f: F(T.n3 - 0.1), mood: "quai" },
  ],
  titles: [
    { a: 0, b: F(T.voici - 0.1), txt: "UN PAPIER\nPOUR UN RETARD ?", size: 100 },
    { a: F(T.voici), b: F(T.n1 - 0.1), txt: "3 CHOSES DES GARES\nJAPONAISES", size: 92 },
    { a: F(T.n1), b: F(T.n1 + 2.2), txt: "N°1 : LE RETARD" },
    { a: F(T.certif), b: F(T.montre - 0.1), txt: "CERTIFICAT DE RETARD", col: "vert" },
    { a: F(T.chez), b: F(T.n2 - 0.1), txt: "DÈS 5 MIN DE RETARD", col: "vert" },
    { a: F(T.n2), b: F(T.n2 + 2.2), txt: "N°2 : L'EKIBEN" },
    { a: F(T.premier), b: F(T.n3 - 0.1), txt: "DEPUIS 1885", col: "vert" },
    { a: F(T.n3), b: F(T.n3 + 2.2), txt: "N°3 : LE TAMPON" },
    { a: F(T.fait), b: F(T.moi - 0.1), txt: "UN TAMPON PAR GARE", col: "vert" },
    { a: F(T.alors), b: F(T.abo), txt: "1, 2 OU 3 ?" },
    { a: F(T.abo), b: END, txt: "ABONNE-TOI !", col: "rouge" },
  ],
};
