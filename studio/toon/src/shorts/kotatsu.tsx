// NipponFlash — « Sous la table » (kotatsu) : format HISTOIRE, moteur toon (skill shorts-animes), mode gratuit.
// Voix : studio/stories/kotatsu.py (OmniVoice) ; faits et sources dans ce même fichier .py.
// Un seul lieu : le salon japonais de la famille d'accueil, kotatsu à l'origine (table x/z = ±0.55, couverture ±0.78).
import * as THREE from "three";
import { ShortDef, Shot, Stage, FPS, sayer, ss, pop, ramp, mix, Mood } from "../moteur/engine";
import { Batch, box, cyl, ctex, mat, glow } from "../moteur/geo";
import { LIGHTS } from "../moteur/look/lights";
import { YUKI, Pen, INK, fxBurst, fxPuff, Outfit, SKINS, mix as cmix } from "../moteur/toon";
import { GRADES } from "../moteur/look/grade";
import words from "./kotatsu-words.json";

const say = sayer(words as any);
const F = (t: number) => Math.round(t * FPS);
const T = {
  sauf: say("sauf"), prem: say("Premier"), deg: say("degrés"), cherche: say("Je cherche"), pasy: say("Il n'y"),
  beau: say("Beaucoup"), piece: say("pièce"), parfois: say("parfois"),
  e1: say("Essai numéro un"), pulls: say("pulls"), chaus: say("chaussettes"), bonh: say("bonhomme"), froid: say("froid"),
  e2: say("Essai numéro deux"), the: say("thé"), saut: say("sautillant"),
  fam: say("Ma famille me"), jambes: say("Leurs jambes"), mamie: say("Mamie"), viens: say("viens"),
  fait: say("En fait"), kota: say("kotatsu"), dessous: say("Dessous"), couv: say("La couverture"), idee: say("L'idée"), charbon: say("charbon"),
  glisse: say("Je glisse"), paradis: say("paradis"), heure: say("Une heure"), impo: say("impossible"),
  mange: say("On mange"), joue: say("joue"), tele: say("télé"),
  japs: say("Les Japonais"), rhume: say("rhume"), evid: say("Évidemment"), endors: say("m'endors"),
  chanson: say("Une chanson"), yuki: say("Yuki"), elle: say("Elle dit"), boule: say("boule"), soir: say("Ce soir-là"), etait: say("c'était"),
  toi: say("Et toi"), comm: say("commentaire"), abo: say("Abonne-toi"),
};
const LAST = (words as any[])[(words as any[]).length - 1].b;
const END = F(LAST + 1.4);

// ---------------- personnages ----------------
const PAPA: Outfit = { jacket: "#5d7a3a", pants: "#3b3f52", boots: INK, hat: "hair", hair: "#1c1820", glasses: true, skin: SKINS[1] };
const MAMAN: Outfit = { jacket: "#c25a7a", pants: "#3b3f52", boots: INK, hat: "hair", hair: "#2a1a14", longHair: "#2a1a14", skin: SKINS[0] };
const MAMIE: Outfit = { jacket: "#8a5a9a", pants: "#4a3f52", boots: INK, hat: "hair", hair: "#d6d6dc", glasses: true, skin: SKINS[1], build: "stout" };
const YUKI_PULLS: Outfit = { ...YUKI, jacket: "#f4f1ea", buttons: "#3f6fb5", build: "stout" } as Outfit;
const bleu = (o: Outfit, k: number): Outfit => ({ ...o, skin: cmix(o.skin ?? "#ffe2c2", "#cfe0f4", k) });

// ---------------- ambiances ----------------
const D = LIGHTS.day;
const salon: Mood = { L: { ...D, lit: [1.5, 1.4, 1.26], shade: [0.46, 0.42, 0.46], lift: [0.06, 0.05, 0.07], sideK: 0.86, fogNear: 40, fogFar: 200, fog: "#e8dcc8", charTint: [1, 0.97, 0.93] }, sat: 1.1, sky: ["#2a3a6a", "#24335e", "#1e2b52", "#182346", "#121a38"] };
const froid: Mood = { L: { ...D, lit: [1.05, 1.22, 1.55], shade: [0.2, 0.28, 0.44], lift: [0.03, 0.05, 0.1], sideK: 0.8, fogNear: 30, fogFar: 140, fog: "#2a3d62", charTint: [0.86, 0.94, 1.08], charShade: 0.8, sideTint: [0.75, 0.85, 1.0] }, sat: 1.0, sky: ["#1e2e58", "#1a2850", "#162246", "#121c3c", "#0e1630"] };
const chaud: Mood = { L: { ...D, lit: [1.65, 1.32, 0.95], shade: [0.42, 0.28, 0.2], lift: [0.09, 0.05, 0.02], sideK: 0.82, fogNear: 30, fogFar: 150, fog: "#7a4a1a", charTint: [1.06, 0.96, 0.84], charShade: 0.82, sideTint: [1.0, 0.86, 0.7] }, sat: 1.18, sky: ["#a86a20", "#8a5418", "#6a4012", "#4a2c0c", "#2e1b08"], grade: GRADES.golden };
const nuit: Mood = { L: { ...D, lit: [0.95, 0.9, 1.15], shade: [0.22, 0.2, 0.34], lift: [0.04, 0.03, 0.08], sideK: 0.8, fogNear: 30, fogFar: 140, fog: "#1e1a36", charTint: [0.92, 0.9, 1.02] }, sat: 1.05, sky: ["#141430", "#12122a", "#0f0f24", "#0c0c1e", "#090918"] };

// ---------------- plans ----------------
type P3 = [number, number, number];
const shot = (a: number, b: number, s: Omit<Shot, "a" | "b">): Shot => ({ a, b, ...s });
const P = (pos: P3, look: P3, fov: number) => ({ pos, look, fov });
const SHOTS: Shot[] = [
  shot(0, F(T.sauf - 0.5), { from: P([0.4, 1.75, 5.4], [0.3, 0.75, -0.4], 48), to: P([0.3, 1.6, 4.5], [0.3, 0.75, -0.4], 46), blur: 3, focus: [0, 0.8, 0] }),
  shot(F(T.sauf - 0.5), F(T.prem - 0.08), { from: P([1.4, 1.5, 3.9], [1.65, 1.25, 0.9], 40), to: P([1.5, 1.5, 3.4], [1.65, 1.28, 0.9], 38), glide: 12, blur: 5, kicks: [F(T.sauf) + 1] }),
  shot(F(T.prem - 0.08), F(T.cherche - 0.08), { from: P([0.9, 1.55, 4.3], [1.3, 1.2, 0.6], 44), to: P([1.0, 1.5, 3.8], [1.35, 1.2, 0.6], 42), glide: 14, blur: 4 }),
  shot(F(T.cherche - 0.08), F(T.beau - 0.08), { from: P([0.6, 1.5, 4.3], [1.1, 1.15, 0.3], 46), to: P([-0.7, 1.5, 4.1], [-1.3, 1.15, 0.2], 46), glide: 12, blur: 3, kicks: [F(T.pasy) + 2] }),
  shot(F(T.beau - 0.08), F(T.e1 - 0.08), { from: P([0, 1.8, 5.4], [0, 1.0, -0.6], 48), to: P([0, 1.7, 4.8], [0, 1.0, -0.6], 46), glide: 14, blur: 2 }),
  shot(F(T.e1 - 0.08), F(T.bonh - 0.08), { from: P([1.3, 1.45, 3.7], [1.6, 1.22, 0.8], 42), to: P([1.4, 1.45, 3.3], [1.6, 1.25, 0.8], 40), blur: 5 }),
  shot(F(T.bonh - 0.08), F(T.e2 - 0.08), { from: P([1.5, 1.4, 3.2], [1.62, 1.25, 0.8], 38), to: P([1.55, 1.4, 2.9], [1.62, 1.28, 0.8], 36), glide: 12, blur: 6, kicks: [F(T.froid) + 1] }),
  shot(F(T.e2 - 0.08), F(T.fam - 0.08), { from: P([1.2, 1.45, 3.8], [1.6, 1.25, 0.8], 42), to: P([1.3, 1.45, 3.4], [1.6, 1.28, 0.8], 40), glide: 12, blur: 4 }),
  shot(F(T.fam - 0.08), F(T.mamie - 0.08), { from: P([0.1, 1.35, 3.4], [0, 0.85, -0.5], 46), to: P([0.05, 1.3, 2.9], [0, 0.85, -0.5], 44), blur: 3 }),
  shot(F(T.mamie - 0.08), F(T.fait - 0.08), { from: P([0.15, 1.2, 2.5], [0.05, 0.9, -0.7], 40), to: P([0.1, 1.15, 2.2], [0.05, 0.92, -0.7], 38), glide: 12, blur: 5, kicks: [F(T.viens) + 1] }),
  shot(F(T.fait - 0.08), F(T.dessous - 0.08), { from: P([0.3, 1.45, 3.8], [0, 0.75, -0.3], 46), to: P([0.25, 1.35, 3.3], [0, 0.75, -0.3], 44), blur: 3 }),
  shot(F(T.dessous - 0.08), F(T.idee - 0.08), { from: P([0.35, 1.05, 2.9], [0, 0.85, 0], 44), to: P([0.3, 1.0, 2.5], [0, 0.85, 0], 42), glide: 14, blur: 4 }),
  shot(F(T.idee - 0.08), F(T.glisse - 0.08), { from: P([0, 1.5, 3.8], [0, 1.0, 0], 46), to: P([0, 1.45, 3.4], [0, 1.0, 0], 44), glide: 14, blur: 3 }),
  shot(F(T.glisse - 0.08), F(T.heure - 0.08), { from: P([1.0, 1.25, 2.9], [0.95, 0.85, 0], 42), to: P([1.0, 1.2, 2.5], [0.95, 0.85, 0], 40), blur: 5, kicks: [F(T.paradis) + 1] }),
  shot(F(T.heure - 0.08), F(T.japs - 0.08), { from: P([0.3, 1.6, 4.4], [0.2, 0.95, -0.3], 48), to: P([0.25, 1.55, 3.9], [0.2, 0.95, -0.3], 46), glide: 14, blur: 3 }),
  shot(F(T.japs - 0.08), F(T.evid - 0.08), { from: P([0.6, 1.35, 3.3], [0.5, 0.9, 0], 44), to: P([0.65, 1.3, 2.9], [0.5, 0.9, 0], 42), glide: 12, blur: 4 }),
  shot(F(T.evid - 0.08), F(T.chanson - 0.08), { from: P([1.0, 1.25, 2.6], [0.95, 0.95, 0], 40), to: P([1.0, 1.22, 2.3], [0.95, 0.95, 0], 38), glide: 12, blur: 6 }),
  shot(F(T.chanson - 0.08), F(T.elle - 0.08), { from: P([0.4, 1.45, 3.6], [0.3, 0.95, 0], 46), to: P([0.35, 1.4, 3.2], [0.3, 0.95, 0], 44), glide: 14, blur: 3 }),
  shot(F(T.elle - 0.08), F(T.soir - 0.08), { from: P([0.5, 1.0, 2.6], [0.45, 0.7, 0.5], 40), to: P([0.5, 0.95, 2.3], [0.45, 0.7, 0.5], 38), glide: 12, blur: 6 }),
  shot(F(T.soir - 0.08), F(T.toi - 0.08), { from: P([1.0, 1.3, 2.7], [1.0, 1.05, 0], 40), to: P([1.0, 1.3, 2.4], [1.0, 1.08, 0], 38), glide: 12, blur: 5, kicks: [F(T.etait) + 2] }),
  shot(F(T.toi - 0.08), F(T.abo - 0.08), { from: P([0.4, 1.6, 4.5], [0.3, 0.9, -0.3], 48), to: P([0.35, 1.55, 4.0], [0.3, 0.9, -0.3], 46), glide: 14, blur: 3 }),
  shot(F(T.abo - 0.08), END, { from: P([0.8, 1.3, 3.2], [0.8, 0.95, 0], 44), to: P([0.7, 1.4, 3.9], [0.6, 0.95, 0], 46), glide: 12, blur: 3 }),
];

// ---------------- textures ----------------
const tatami = () => ctex("tatami", 512, 512, (g, r) => {
  g.fillStyle = "#3a4a2a"; g.fillRect(0, 0, 512, 512);
  const mats: [number, number, number, number][] = [[0, 0, 256, 512], [256, 0, 256, 256], [256, 256, 256, 256]];
  for (const [x, y, w, h] of mats) { g.fillStyle = "#cfc98a"; g.fillRect(x + 6, y + 6, w - 12, h - 12); g.strokeStyle = "rgba(120,110,50,0.35)"; g.lineWidth = 2; for (let k = y + 12; k < y + h - 8; k += 7) { g.beginPath(); g.moveTo(x + 8, k); g.lineTo(x + w - 8, k); g.stroke(); } }
});
const shoji = () => ctex("shoji", 512, 512, (g) => {
  g.fillStyle = "#fbf6ea"; g.fillRect(0, 0, 512, 512); g.strokeStyle = "#8a6a48"; g.lineWidth = 10;
  for (let x = 0; x <= 512; x += 128) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 512); g.stroke(); }
  for (let y = 0; y <= 512; y += 102) { g.beginPath(); g.moveTo(0, y); g.lineTo(512, y); g.stroke(); }
});
const fenetre = () => ctex("fenetre", 512, 512, (g, r) => {
  const gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, "#1a2350"); gr.addColorStop(1, "#3a4a80"); g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  g.fillStyle = "#2a2a44"; for (let i = 0; i < 7; i++) { const x = i * 80 - 10, h = 120 + r() * 160; g.fillRect(x, 512 - h, 70, h); g.fillStyle = "#ffd98a"; for (let k = 0; k < 6; k++) if (r() > 0.5) g.fillRect(x + 10 + (k % 2) * 30, 512 - h + 20 + Math.floor(k / 2) * 40, 14, 18); g.fillStyle = "#2a2a44"; }
  g.fillStyle = "#ffffff"; for (let i = 0; i < 70; i++) { g.beginPath(); g.arc(r() * 512, r() * 512, 2 + r() * 4, 0, 7); g.fill(); }
  g.strokeStyle = "#6a4a30"; g.lineWidth = 18; g.strokeRect(0, 0, 512, 512); g.beginPath(); g.moveTo(256, 0); g.lineTo(256, 512); g.stroke();
});
const futon = () => ctex("futon", 512, 512, (g, r) => {
  g.fillStyle = "#c0353a"; g.fillRect(0, 0, 512, 512);
  g.fillStyle = "#e05a4a"; for (let y = 0; y < 512; y += 64) for (let x = (y / 64) % 2 ? 32 : 0; x < 512; x += 64) g.fillRect(x, y, 32, 32);
  g.fillStyle = "#ffd9a0"; for (let i = 0; i < 12; i++) { const x = r() * 512, y = r() * 512; for (let k = 0; k < 5; k++) { g.beginPath(); g.arc(x + 12 * Math.cos(k * 1.256), y + 12 * Math.sin(k * 1.256), 8, 0, 7); g.fill(); } }
});
const ecran = () => ctex("ecran", 512, 320, (g) => { const gr = g.createLinearGradient(0, 0, 512, 320); gr.addColorStop(0, "#6ac0ff"); gr.addColorStop(1, "#ff9ad0"); g.fillStyle = gr; g.fillRect(0, 0, 512, 320); g.fillStyle = "#fff"; g.beginPath(); g.arc(256, 160, 70, 0, 7); g.fill(); g.fillStyle = INK; g.beginPath(); g.arc(230, 145, 10, 0, 7); g.arc(282, 145, 10, 0, 7); g.fill(); });

// ---------------- dessins 2D ----------------
const txt = (g: CanvasRenderingContext2D, s: string, x: number, y: number, size: number, col = "#fff", font = '"Arial Black",sans-serif') => { g.fillStyle = col; g.textAlign = "center"; g.textBaseline = "middle"; g.font = `900 ${size}px ${font}`; g.fillText(s, x, y); };
const thermo = (p: Pen) => { p.poly([[125, 30], [175, 30], [175, 210], [125, 210]], "#ffffff", 9); p.ell(150, 235, 45, 45, "#3f9fe0", 9); p.poly([[140, 150], [160, 150], [160, 230], [140, 230]], "#3f9fe0", 0); txt(p.g, "12°", 150, 95, 54, "#3f6fb5"); };
const radiateur = (p: Pen) => { for (let i = 0; i < 6; i++) p.poly([[40 + i * 38, 60], [72 + i * 38, 60], [72 + i * 38, 240], [40 + i * 38, 240]], "#e8e8ee", 7); p.line([[40, 270], [260, 30]], "#ff4a4a", 26); };
const maison = (p: Pen) => { p.poly([[50, 140], [150, 50], [250, 140]], "#c0353a", 10); p.poly([[70, 140], [230, 140], [230, 260], [70, 260]], "#f2e6d8", 10); p.poly([[130, 190], [170, 190], [170, 260], [130, 260]], "#8b5a2b", 7); flocon(p, 235, 70, 40); };
const flocon = (p: Pen, x = 150, y = 150, r = 110) => { for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3; p.line([[x, y], [x + r * Math.cos(a), y + r * Math.sin(a)]], "#ffffff", r / 9); p.line([[x + r * 0.6 * Math.cos(a), y + r * 0.6 * Math.sin(a)], [x + r * 0.85 * Math.cos(a + 0.35), y + r * 0.85 * Math.sin(a + 0.35)]], "#ffffff", r / 12); } };
const pull = (col: string) => (p: Pen) => { p.poly([[100, 50], [200, 50], [270, 110], [240, 150], [215, 125], [215, 260], [85, 260], [85, 125], [60, 150], [30, 110]], col, 10); p.arc(150, 50, 30, 18, 0, 180, 8); };
const chaussette = (col: string) => (p: Pen) => { p.poly([[110, 30], [180, 30], [180, 190], [240, 220], [240, 270], [110, 270]], col, 10); p.line([[110, 70], [180, 70]], "#ffffff", 14); };
const tasse = (k: number) => (p: Pen) => { p.poly([[80, 130], [220, 130], [205, 260], [95, 260]], "#2a8f6a", 10); p.arc(230, 190, 30, 40, -90, 90, 10); for (let i = 0; i < 3; i++) p.stroke([[110 + i * 40, 115], [100 + i * 40 + 12 * Math.sin(k + i), 80], [115 + i * 40, 45], [105 + i * 40 + 10 * Math.cos(k + i), 15]], 9, "#ffffff"); };
const schema = (k: number) => (p: Pen) => { // coupe du kotatsu : plateau, couverture, chauffage rouge, jambes
  p.poly([[20, 40], [380, 40], [380, 70], [20, 70]], "#b07a4a", 9);
  p.poly([[40, 70], [360, 70], [395, 250], [5, 250]], "#c0353a", 9);
  p.poly([[150, 80], [250, 80], [240, 110], [160, 110]], "#555", 7);
  p.ell(200, 112, 40, 14, k > 0.5 ? "#ff7a2a" : "#ff4a2a", 6);
  for (let i = 0; i < 4; i++) p.stroke([[120 + i * 55, 140], [130 + i * 55 + 10 * Math.sin(k * 6 + i), 175], [120 + i * 55, 210]], 8, "#ffd935");
  p.ell(200, 270, 195, 12, "#8a7a4a", 0);
};
const chaleur = (k: number) => (p: Pen) => { for (let i = 0; i < 3; i++) p.stroke([[80 + i * 70, 270], [95 + i * 70 + 15 * Math.sin(k * 6 + i), 200], [80 + i * 70, 130], [95 + i * 70, 50]], 14, "#ff9a3c"); };
const rond = (s: string, col: string, size = 110) => (p: Pen) => { p.ell(150, 150, 135, 135, col, 12); const L = s.split("\n"); L.forEach((l, i) => txt(p.g, l, 150, 158 + (i - (L.length - 1) / 2) * size * 1.05, size)); };
const charbon = (p: Pen) => { p.ell(150, 200, 120, 50, "#6a6a72", 9); for (let i = 0; i < 5; i++) p.ell(85 + i * 32, 175 - (i % 2) * 12, 26, 20, i % 2 ? "#ff6a2a" : "#3a3036", 7); for (let i = 0; i < 3; i++) p.stroke([[110 + i * 40, 140], [100 + i * 40, 90], [115 + i * 40, 40]], 8, "#ff9a3c"); };
const coeur = (p: Pen) => { p.poly([[150, 260], [40, 140], [60, 70], [120, 60], [150, 100], [180, 60], [240, 70], [260, 140]], "#ff5a7a", 10); };
const horloge = (p: Pen) => { p.ell(150, 150, 125, 125, "#ffffff", 12); p.line([[150, 150], [150, 60]], INK, 12); p.line([[150, 150], [215, 150]], INK, 12); txt(p.g, "+1 h", 150, 225, 58, "#c0353a"); };
const mikan = (p: Pen) => { for (const [x, y] of [[100, 180], [200, 180], [150, 100]]) { p.ell(x, y, 65, 58, "#ff9a2a", 9); p.ell(x, y - 52, 12, 8, "#4a8a2a", 5); } };
const cartes = (p: Pen) => { for (let i = 0; i < 3; i++) { p.g.save(); p.g.translate(150, 170); p.g.rotate((i - 1) * 0.35); p.g.translate(-150, -170); p.poly([[100, 50], [200, 50], [200, 230], [100, 230]], "#fffaf0", 8); txt(p.g, ["♥", "♣", "♦"][i], 150, 140, 80, i === 1 ? INK : "#c0353a", "sans-serif"); p.g.restore(); } };
const tv = (p: Pen) => { p.poly([[30, 50], [270, 50], [270, 220], [30, 220]], "#2b2b36", 10); p.poly([[50, 70], [250, 70], [250, 200], [50, 200]], "#6ac0ff", 0); p.line([[110, 260], [150, 220], [190, 260]], INK, 10); };
const zzz = (k: number) => (p: Pen) => { [[70, 230, 70], [150, 150, 95], [230, 60, 120]].forEach(([x, y, s], i) => txt(p.g, "Z", x, y + 8 * Math.sin(k * 4 + i), s, "#e8f0ff")); };
const rhume = (p: Pen) => { p.ell(150, 150, 120, 120, "#ffe2c2", 10); p.ell(150, 165, 22, 18, "#ff8a8a", 6); p.arc(150, 205, 30, 14, 180, 360, 8); p.stroke([[160, 180], [168, 215]], 10, "#7dd3fc"); p.line([[105, 120], [130, 125]], INK, 9); p.line([[170, 125], [195, 120]], INK, 9); };
const chanson = (p: Pen) => { p.poly([[20, 40], [380, 40], [380, 260], [20, 260]], "#fffaf0", 10); txt(p.g, "雪", 110, 150, 150, INK, '"Noto Sans CJK JP","Noto Sans CJK TC",sans-serif'); txt(p.g, "YUKI", 270, 110, 72, "#c0353a"); txt(p.g, "1911", 270, 200, 64, "#3f6fb5"); p.ell(345, 70, 14, 11, INK, 0); p.line([[357, 70], [357, 20]], INK, 6); };
const chat = (k: number) => (p: Pen) => { // chat roulé en boule
  p.ell(150, 180, 120, 75, "#f0a050", 10); p.stroke([[40, 200], [25, 150], [60, 130], [95, 160]], 22, "#f0a050");
  p.ell(205, 150, 58, 50, "#f0a050", 10); p.poly([[165, 120], [172, 72], [200, 108]], "#f0a050", 8); p.poly([[215, 104], [240, 64], [250, 118]], "#f0a050", 8);
  p.arc(190, 152, 10, 6, 20, 160, 6); p.arc(225, 152, 10, 6, 20, 160, 6); p.ell(208, 168, 5, 4, "#ff7a8a", 0);
  for (let i = 0; i < 3; i++) p.line([[90 + i * 30, 125], [105 + i * 30, 145]], "#c0702a", 8);
  if (k >= 0) txt(p.g, "z", 260, 70 - 6 * Math.sin(k * 4), 54, "#ffffff");
};
const oreilles = (p: Pen) => { p.poly([[40, 260], [80, 60], [150, 220]], "#2a1a14", 10); p.poly([[70, 230], [88, 130], [125, 210]], "#ff9ab0", 0); p.poly([[150, 220], [220, 60], [260, 260]], "#2a1a14", 10); p.poly([[175, 210], [212, 130], [230, 230]], "#ff9ab0", 0); };

// ---------------- monde ----------------
let tvMat: THREE.MeshBasicMaterial | null = null;
const build = (root: THREE.Group) => {
  const b = new Batch(), nc = new Batch();
  nc.add(box(0, -0.2, 0, 7, 0.2, 7), mat("tatami", () => ({ map: tatami() })));
  nc.add(box(0, 0, -2.4, 7, 3.0, 0.2), mat("mur", { color: "#efe4cf" }));
  nc.add(box(-3.1, 0, 0, 0.2, 3.0, 7), mat("mur2", { color: "#e6d8bc" }));
  nc.add(box(3.1, 0, 0, 0.2, 3.0, 7), mat("mur3", { color: "#e6d8bc" }));
  nc.add(box(0, 3.0, 0, 7, 0.15, 7), mat("plaf", { color: "#6a4a30" }));
  nc.add(box(0, 2.2, -2.28, 7, 0.08, 0.06), mat("poutre", { color: "#6a4a30" }));
  // fenêtre de nuit (neige) et shoji
  { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.3), new THREE.MeshBasicMaterial({ map: fenetre(), fog: false })); m.position.set(0.9, 1.45, -2.28); root.add(m); }
  for (const x of [-1.9, -2.7]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 2.0), new THREE.MeshBasicMaterial({ map: shoji() })); m.position.set(-3.0 + 0.001, 1.0, x + 2.6); m.rotation.y = Math.PI / 2; root.add(m); }
  { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 2.0), new THREE.MeshBasicMaterial({ map: shoji() })); m.position.set(2.2, 1.0, -2.28); root.add(m); }
  // meuble télé
  b.add(box(-1.6, 0, -2.0, 1.6, 0.45, 0.5), mat("meuble", { color: "#8b5a2b" }));
  b.add(box(-1.6, 0.45, -2.05, 1.1, 0.7, 0.08), mat("tvcadre", { color: "#2b2b36" }));
  tvMat = new THREE.MeshBasicMaterial({ color: "#1a1a24", fog: false });
  { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.6), tvMat); m.position.set(-1.6, 0.8, -2.0); root.add(m); }
  // plante et lampe
  b.add(cyl(2.5, 0, -1.8, 0.2, 0.4, 14), mat("pot", { color: "#c46a4e" }));
  b.add(cyl(2.5, 0.4, -1.8, 0.35, 0.7, 10), mat("plante", { color: "#5a8a3a" }));
  nc.add(cyl(0, 2.6, 0, 0.35, 0.3, 16), glow("lampe", "#fff1d0", 1.3));
  // le kotatsu : couverture puis plateau
  b.add(box(0, 0, 0, 1.56, 0.34, 1.56), mat("futon", () => ({ map: futon() })));
  b.add(box(0, 0.34, 0, 1.1, 0.05, 1.1), mat("plateau", { color: "#b07a4a" }));
  // zabuton (coussins)
  for (const [x, z] of [[-0.6, -1.15], [0, -1.15], [0.6, -1.15], [1.15, 0]]) b.add(box(x, 0, z, 0.55, 0.08, 0.55), mat("zabuton", { color: "#3f6fb5" }));
  b.build(root); nc.build(root, false);

  // ---------------- mise en scène ----------------
  return (t: number, f: number, api: Stage, s: Shot) => {
    const between = (a: number, c: number) => t >= a && t < c;
    const card = (key: string, draw: (p: Pen) => void, x: number, y: number, z: number, W: number, H: number, a: number, w = 300, h = 300) => { const k = pop(ramp(t, a, a + 0.3)); if (k > 0) api.card({ key, w, h, draw, x, y, z, W: W * k, H: H * k }); };
    if (tvMat) tvMat.color.set(t >= T.tele - 0.1 && t < T.evid ? "#7ac8ff" : "#1a1a24");
    const assise = t >= T.glisse - 0.1;
    const dort = between(T.endors, T.chanson + 0.4);
    const froidK = t < T.glisse ? 1 : 0;
    // famille derrière le kotatsu (assise par terre, jambes sous la couverture)
    const regardeYuki = t < T.fait && t >= T.sauf - 0.3;
    const fam: [Outfit, number, string][] = [[PAPA, -0.6, "p"], [MAMIE, 0, "m"], [MAMAN, 0.6, "a"]];
    fam.forEach(([o, x, k], i) => {
      const isM = k === "m";
      const appel = isM && between(T.mamie - 0.1, T.fait);
      const expr = dort ? "smile_closed" : appel ? "laugh" : between(T.mange, T.japs) ? "laugh" : regardeYuki ? (i === 1 ? "smile" : "sly") : "smile_closed";
      api.person({ o, okey: "fam" + k, x, y: -0.12, z: -0.75, seed: 20 + i, view: "front", front: { expr: expr as any, mode: "sit", blink: (f + i * 23) % 100 < 4, facing: regardeYuki ? 1 : 0, look: regardeYuki ? 0.8 : 0, arms: appel ? "up" : between(T.mange, T.japs) && !isM ? "rub" : undefined, armK: t * 3, headTilt: dort ? 10 : 0 } });
    });
    // Yuki
    if (!assise) {
      let x = 1.65, z = 0.9;
      if (between(T.cherche - 0.1, T.beau)) { x = mix(1.65, -1.4, ss(ramp(t, T.cherche, T.pasy))); }
      else if (between(T.beau, T.e1 - 0.1)) { x = mix(-1.4, 1.65, ss(ramp(t, T.beau, T.e1 - 0.2))); }
      const marche = between(T.cherche, T.pasy) || between(T.beau, T.e1 - 0.2);
      const pulls = between(T.e1 + 0.1, T.e2);
      const hop = between(T.the, T.fam) ? 0.14 * Math.abs(Math.sin(t * 9)) : 0;
      const tremble = 0.012 * Math.sin(t * 60);
      const expr = t < T.sauf ? "grin" : t < T.prem ? "nervous" : marche ? "nervous" : t < T.e1 ? "sad" : pulls ? (t < T.froid ? "proud" : "pained") : t < T.fam ? "nervous" : t < T.viens ? "dazed" : "wow";
      const o = pulls ? YUKI_PULLS : YUKI;
      api.person({ o: bleu(o, 0.35 * froidK * (t > T.sauf - 0.5 ? 1 : 0)), okey: "yuki", x: x + tremble, y: hop, z, seed: 2, dir: marche ? [x > 0 ? -1 : 1, 0] : undefined, view: marche ? undefined : "front", front: { expr: expr as any, mode: marche ? "stroll" : "stand", phase: t * 1.4, arms: between(T.e2, T.fam + 1) ? "hold" : between(T.sauf - 0.3, T.cherche) || pulls ? "rub" : undefined, armK: t * 4, facing: t >= T.fam ? -1 : 0, look: t >= T.fam ? -0.8 : 0 }, side: { expr: "nervous", mode: "march", phase: t * 1.4, stride: 0.6 } });
      if (pulls && between(T.e1, T.e1 + 0.5)) api.card({ key: "puff" + Math.floor((t - T.e1) * 12), w: 300, h: 300, draw: (p) => fxPuff(p, (t - T.e1) / 0.5), x: 1.65, y: 1.0, z: 1.0, W: 1.0, H: 1.0, soft: true });
    } else {
      const expr = dort ? "smile_closed" : t < T.heure ? "relief" : t < T.mange ? "relief_open" : t < T.japs ? "laugh" : t < T.evid ? "nervous" : t < T.soir ? "smile_closed" : t < T.toi ? "sly" : "laugh";
      api.person({ o: YUKI, okey: "yuki", x: 1.12, y: -0.12, z: 0.02, seed: 2, view: "front", front: { expr: expr as any, mode: "sit", blink: !dort && f % 110 < 4, headTilt: dort ? -12 : 0, arms: t >= T.abo ? "up" : t >= T.toi ? "point" : undefined, wave: t >= T.abo ? t * 3 : undefined } });
      if (between(T.glisse, T.glisse + 0.5)) api.card({ key: "puffk" + Math.floor((t - T.glisse) * 12), w: 300, h: 300, draw: (p) => fxPuff(p, (t - T.glisse) / 0.5), x: 1.0, y: 0.45, z: 0.5, W: 0.8, H: 0.8, soft: true });
    }
    // ===== acte 1 : le froid =====
    if (between(T.prem, T.cherche)) card("thermo", thermo, 1.15, 1.75, 1.0, 0.3, 0.3, T.deg - 0.2);
    if (between(T.pasy - 0.1, T.beau)) card("radiat", radiateur, -1.15, 1.6, 0.9, 0.4, 0.4, T.pasy - 0.1);
    if (between(T.beau, T.e1)) { card("maison", maison, 0, 2.05, 0, 0.75, 0.75, T.beau); if (t > T.parfois - 0.1) card("flocon", (p) => flocon(p), 0.65, 2.3, 0.2, 0.35, 0.35, T.parfois - 0.1); }
    if (between(T.pulls - 0.15, T.bonh)) [["#3f6fb5", 0], ["#2a8f6a", 1], ["#c0353a", 2]].forEach(([c, i]) => card("pull" + i, pull(c as string), 1.3 + (i as number) * 0.28, 1.92, 1.0, 0.24, 0.24, T.pulls - 0.15 + (i as number) * 0.12));
    if (between(T.chaus - 0.1, T.bonh)) for (const i of [0, 1]) card("chaus" + i, chaussette(i ? "#ffd935" : "#ff8a3a"), 1.45 + i * 0.3, 1.62, 1.05, 0.2, 0.2, T.chaus - 0.1 + i * 0.1);
    if (between(T.bonh, T.e2)) for (let i = 0; i < 9; i++) { const y = 2.3 - ((t * 0.35 + i * 0.13) % 1) * 1.8; api.card({ key: "fl" + i, w: 300, h: 300, draw: (p) => flocon(p), x: 1.2 + (i % 3) * 0.32 + 0.05 * Math.sin(t * 2 + i), y, z: 1.2 + (i % 2) * 0.2, W: 0.1, H: 0.1, soft: true }); }
    if (between(T.e2 - 0.1, T.fam + 1)) api.card({ key: "tasse" + (Math.floor(t * 6) % 4), w: 300, h: 300, draw: tasse(Math.floor(t * 6) % 4), x: 1.95, y: 1.1 + (between(T.the, T.fam) ? 0.14 * Math.abs(Math.sin(t * 9)) : 0), z: 1.05, W: 0.2, H: 0.2 });
    if (between(T.mamie + 0.3, T.fait)) card("viens", rond("VIENS !", "#ff8a3a", 62), 0.35, 1.55, -0.3, 0.42, 0.42, T.viens - 0.1);
    // ===== acte 2 : le kotatsu =====
    if (between(T.dessous - 0.1, T.idee)) { card("schema" + (Math.floor(t * 4) % 4), schema(Math.floor(t * 4) % 4 / 4), 0, 1.2, 0.6, 0.95, 0.71, T.dessous - 0.1, 400, 300); }
    if (between(T.couv, T.idee)) card("chaleur" + (Math.floor(t * 4) % 3), chaleur(Math.floor(t * 4) % 3), 0.62, 1.15, 0.8, 0.3, 0.3, T.couv);
    if (between(T.idee - 0.05, T.glisse)) { card("ans", rond("700\nANS", "#c0353a", 80), -0.4, 1.75, 0.4, 0.5, 0.5, T.idee - 0.05); if (t > T.charbon - 0.15) card("charbon", charbon, 0.4, 1.75, 0.4, 0.5, 0.5, T.charbon - 0.15); }
    if (between(T.paradis - 0.1, T.heure)) { const u = (t - T.paradis + 0.1) / 0.6; if (u < 1) api.card({ key: "burst" + Math.floor(u * 10), w: 500, h: 500, draw: (p) => fxBurst(p, u, "#ffd9a0"), x: 1.12, y: 1.3, z: 0.3, W: 1.0, H: 1.0 }); for (let i = 0; i < 3; i++) card("coeur" + i, coeur, 0.85 + i * 0.27, 1.85 + 0.05 * Math.sin(t * 4 + i), 0.3, 0.16, 0.16, T.paradis + i * 0.1); }
    if (between(T.heure, T.mange)) card("horloge", horloge, 0.2, 1.95, 0, 0.5, 0.5, T.heure);
    if (between(T.mange - 0.1, T.japs)) { card("mikan", mikan, -0.3, 0.58, 0.1, 0.45, 0.45, T.mange - 0.1); if (t > T.joue - 0.1) card("cartes", cartes, 0.25, 0.58, 0.2, 0.42, 0.42, T.joue - 0.1); if (t > T.tele - 0.1) card("tv", tv, -1.6, 1.5, -1.8, 0.4, 0.4, T.tele - 0.1); }
    if (between(T.japs, T.evid)) { card("dzz", zzz(0), 0.0, 1.7, 0, 0.38, 0.38, T.japs + 0.3); if (t > T.rhume - 0.15) card("rhume", rhume, 0.75, 1.7, 0, 0.38, 0.38, T.rhume - 0.15); }
    if (dort || between(T.evid + 0.6, T.chanson + 0.4)) api.card({ key: "zzz" + (Math.floor(t * 6) % 6), w: 300, h: 300, draw: zzz(Math.floor(t * 6) % 6), x: 1.4, y: 1.8, z: 0.2, W: 0.3, H: 0.3, soft: true });
    if (between(T.chanson + 0.2, T.elle)) card("chanson", chanson, 0.3, 1.85, 0, 0.8, 0.6, T.yuki - 0.25, 400, 300);
    // chat : dort au bord de la couverture, puis vedette
    if (t >= T.mange - 0.1) api.card({ key: "chat" + (Math.floor(t * 4) % 4), w: 300, h: 260, draw: chat(Math.floor(t * 4) % 4), x: 0.45, y: 0.47, z: 0.85, W: 0.42, H: 0.36 });
    if (between(T.etait - 0.05, T.toi)) card("oreilles", oreilles, 1.12, 1.77, 0.08, 0.3, 0.3, T.etait - 0.05);
    if (between(T.toi, T.abo)) { card("q1", rond("RESTE", "#c0353a", 56), -0.35, 2.0, 0, 0.42, 0.42, T.toi + 0.2); card("q2", rond("SORS", "#3f6fb5", 64), 0.55, 2.0, 0, 0.42, 0.42, T.toi + 0.4); }
  };
};

export const KOTATSU: ShortDef = {
  id: "Kotatsu", frames: END, shots: SHOTS, words: words as any, audio: "kotatsu/mix.wav",
  moods: { salon, froid, chaud, nuit }, sun: [0.5, 0.8, 0.6], build,
  light: [
    { f: 0, mood: "salon" }, { f: F(T.sauf - 0.5), mood: "froid", dur: 10 }, { f: F(T.fam - 0.1), mood: "salon", dur: 10 },
    { f: F(T.fait - 0.1), mood: "chaud", dur: 8 }, { f: F(T.japs - 0.1), mood: "salon", dur: 10 }, { f: F(T.endors - 0.1), mood: "nuit", dur: 10 },
    { f: F(T.chanson + 0.3), mood: "chaud", dur: 10 }, { f: F(T.toi - 0.1), mood: "salon", dur: 10 },
  ],
  titles: [
    { a: 0, b: F(T.sauf - 0.5), txt: "AU JAPON, L'HIVER,\nON VIT SOUS UNE TABLE", size: 92 },
    { a: F(T.beau), b: F(T.e1 - 0.1), txt: "PAS DE CHAUFFAGE CENTRAL", col: "vert" },
    { a: F(T.e1), b: F(T.e1 + 2.2), txt: "ESSAI N°1" },
    { a: F(T.e2), b: F(T.e2 + 2.2), txt: "ESSAI N°2" },
    { a: F(T.kota - 0.1), b: F(T.dessous + 1.5), txt: "LE KOTATSU", col: "vert" },
    { a: F(T.japs), b: F(T.evid - 0.1), txt: "DICTON JAPONAIS", col: "vert" },
    { a: F(T.toi), b: F(T.abo), txt: "TU SORTIRAIS ?" },
    { a: F(T.abo), b: END, txt: "ABONNE-TOI !", col: "rouge" },
  ],
};
