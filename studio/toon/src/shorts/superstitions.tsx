// NipponFlash — « Ne fais JAMAIS ça au Japon » : superstitions (nom en rouge, chiffre 4, tête au nord). Moteur toon, mode gratuit.
// Voix : studio/stories/superstitions.py (OmniVoice) ; faits et sources dans ce même fichier .py.
// Trois lieux : RUE (x = 40), CAFÉ (comptoir, x = 80), CHAMBRE (tatami, x = 120).
import * as THREE from "three";
import { ShortDef, Shot, Stage, FPS, sayer, ss, pop, ramp, mix, Mood } from "../moteur/engine";
import { Batch, box, cyl, rod, ctex, mat, glow } from "../moteur/geo";
import { LIGHTS } from "../moteur/look/lights";
import { YUKI, SALARYMAN, CHEF, Pen, INK, fxBurst, Outfit, SKINS, mix as cmix } from "../moteur/toon";
import { GRADES } from "../moteur/look/grade";
import words from "./superstitions-words.json";

const say = sayer(words as any);
const F = (t: number) => Math.round(t * FPS);
const T = {
  porte: say("porté malheur"), pourtant: say("Et pourtant"), gentille: say("gentille"),
  n1: say("Numéro un"), stylo: say("Je prends"), rouge: say("Rouge"), nom: say("J'écris son nom"), coeur: say("cœur"),
  lit: say("Aiko lit"), blanche: say("blanche"), jap1: say("Au Japon, on écrit"), tombes: say("tombes"), alors1: say("Alors un nom"),
  n2: say("Numéro deux"), offre: say("j'offre"), boite: say("Une jolie boîte"), quatre: say("quatre gâteaux"), recule: say("Aiko recule"),
  shi: say("En japonais"), mort: say("Comme le mot"), hop: say("Certains hôpitaux"), chambre: say("chambre numéro"),
  n3: say("Numéro trois"), soir: say("Le soir"), pose: say("Je pose"), nord: say("Vers le nord"), grand: say("Sa grand-mère"), cri: say("pousse un cri"),
  fait: say("En fait"), bouddha: say("Comme le Bouddha"), alors3: say("Alors dormir"), mortf: say("faire le mort"),
  bilan: say("Bilan"), aime: say("Aiko m'aime"), porteb: say("porte-bonheur"), toi: say("Et toi"), abo: say("Abonne-toi"),
};
const LAST = (words as any[])[(words as any[]).length - 1].b;
const END = F(LAST + 1.4);

// ---------------- personnages ----------------
const AIKO: Outfit = { jacket: "#7b5ac9", pants: "#3b3f52", boots: "#5a3b2a", hat: "hair", hair: "#1c1418", longHair: "#1c1418", skin: SKINS[0], buttons: "#ffd935" };
const MAMIE: Outfit = { jacket: "#8a5a9a", pants: "#4a3f52", boots: INK, hat: "hair", hair: "#d6d6dc", glasses: true, skin: SKINS[1], build: "stout" };
const PASSANTS: Outfit[] = [
  { jacket: "#3f6fb5", pants: "#3b3f52", boots: "#4a3426", hat: "hair", hair: "#1c1820", skin: SKINS[1] },
  { jacket: "#c25a7a", pants: "#3b3f52", boots: "#4a3426", hat: "hair", hair: "#2a1a14", longHair: "#2a1a14", skin: SKINS[0] },
  { jacket: "#5d7a3a", pants: "#4a4f66", boots: "#2a2230", hat: "cap", cap: "#f0a21e", skin: SKINS[2] },
  { ...SALARYMAN, tie: "#c0353a", hair: "#3a2a20" },
  { jacket: "#e0e0e0", pants: "#2c3550", boots: INK, hat: "hair", hair: "#d0d0d0", glasses: true, skin: SKINS[0], build: "stout" },
];
const pale = (o: Outfit, k: number): Outfit => ({ ...o, skin: cmix(o.skin ?? "#f5c9a0", "#dfe8f0", k) });

// ---------------- ambiances ----------------
const D = LIGHTS.day;
const dedans: Mood = { L: { ...D, lit: [1.5, 1.42, 1.3], shade: [0.46, 0.44, 0.5], lift: [0.05, 0.05, 0.09], sideK: 0.86, fogNear: 60, fogFar: 260, fog: "#e8e0d0", charTint: [1, 0.97, 0.94] }, sat: 1.1 };
const soir: Mood = { L: { ...D, lit: [1.45, 1.25, 1.0], shade: [0.4, 0.36, 0.46], lift: [0.06, 0.05, 0.1], sideK: 0.85, fogNear: 60, fogFar: 260, fog: "#d8c8b0", charTint: [1, 0.95, 0.88] }, sat: 1.1 };
const interdit: Mood = { L: { ...D, lit: [1.45, 0.82, 0.78], shade: [0.34, 0.16, 0.2], lift: [0.08, 0.03, 0.05], sideK: 0.8, fogNear: 30, fogFar: 120, fog: "#5a1e28", charTint: [1.0, 0.8, 0.78], charShade: 0.8, sideTint: [1.0, 0.75, 0.75] }, sat: 1.15, sky: ["#7a2030", "#6a1c2a", "#561624", "#44121e", "#300c16"], grade: GRADES.golden };
const rue: Mood = { L: { ...D }, sat: 1.12 };

// ---------------- plans ----------------
const RX = 40, KX = 80, CX = 120; // rue, café, chambre
const shot = (a: number, b: number, s: Omit<Shot, "a" | "b">): Shot => ({ a, b, ...s });
const SHOTS: Shot[] = [
  // intro : rue
  shot(0, F(T.pourtant - 0.1), { from: { pos: [RX + 0.3, 1.7, 9.5], look: [RX, 1.4, 2], fov: 46 }, to: { pos: [RX + 0.2, 1.6, 7.2], look: [RX, 1.4, 2], fov: 44 }, blur: 3, focus: [RX, 1.3, 3.2] }),
  shot(F(T.pourtant - 0.1), F(T.n1 - 0.1), { from: { pos: [RX + 1.0, 1.6, 6.6], look: [RX, 1.6, 3.2], fov: 40 }, to: { pos: [RX + 0.7, 1.6, 6.0], look: [RX, 1.62, 3.2], fov: 39 }, glide: 14, blur: 6 }),
  // 1. rue : la carte au nom rouge
  shot(F(T.n1 - 0.1), F(T.stylo - 0.08), { from: { pos: [RX + 0.1, 1.5, 4.9], look: [RX + 0.05, 1.35, 0], fov: 44 }, to: { pos: [RX + 0.05, 1.5, 4.3], look: [RX + 0.05, 1.35, 0], fov: 42 }, blur: 4 }),
  shot(F(T.stylo - 0.08), F(T.lit - 0.08), { from: { pos: [RX - 0.6, 1.45, 3.2], look: [RX - 0.55, 1.3, 0], fov: 40 }, to: { pos: [RX - 0.6, 1.4, 2.8], look: [RX - 0.55, 1.28, 0], fov: 38 }, glide: 12, blur: 6, kicks: [F(T.rouge) + 1] }),
  shot(F(T.lit - 0.08), F(T.jap1 - 0.08), { from: { pos: [RX + 0.7, 1.55, 2.9], look: [RX + 0.65, 1.45, 0], fov: 36 }, to: { pos: [RX + 0.68, 1.55, 2.4], look: [RX + 0.65, 1.5, 0], fov: 34 }, blur: 7, kicks: [F(T.blanche) + 1] }),
  shot(F(T.jap1 - 0.08), F(T.n2 - 0.1), { from: { pos: [RX + 0.05, 1.55, 4.8], look: [RX + 0.05, 1.45, 0], fov: 46 }, to: { pos: [RX + 0.05, 1.5, 4.3], look: [RX + 0.05, 1.45, 0], fov: 44 }, glide: 14, blur: 4 }),
  // 2. café : quatre gâteaux
  shot(F(T.n2 - 0.1), F(T.boite - 0.08), { from: { pos: [KX + 3.4, 1.6, 3.4], look: [KX + 0.9, 1.0, -0.4], fov: 46 }, to: { pos: [KX + 3.0, 1.55, 2.8], look: [KX + 1.0, 1.0, -0.4], fov: 44 }, blur: 3 }),
  shot(F(T.boite - 0.08), F(T.recule - 0.08), { from: { pos: [KX + 1.1, 1.35, 2.7], look: [KX + 1.0, 1.05, 0], fov: 42 }, to: { pos: [KX + 1.05, 1.3, 2.3], look: [KX + 1.0, 1.05, 0], fov: 40 }, glide: 12, blur: 6 }),
  shot(F(T.recule - 0.08), F(T.shi - 0.08), { from: { pos: [KX + 1.4, 1.5, 4.0], look: [KX + 0.6, 1.1, 0], fov: 52 }, to: { pos: [KX + 1.3, 1.5, 3.6], look: [KX + 0.6, 1.1, 0], fov: 50 }, blur: 2, kicks: [F(T.recule) + 6] }),
  shot(F(T.shi - 0.08), F(T.n3 - 0.1), { from: { pos: [KX + 1.0, 1.5, 4.2], look: [KX + 1.0, 1.2, 0], fov: 44 }, to: { pos: [KX + 1.0, 1.5, 3.6], look: [KX + 1.0, 1.25, 0], fov: 42 }, glide: 14, blur: 4, kicks: [F(T.mort) + 4] }),
  // 3. chambre : la tête au nord
  shot(F(T.n3 - 0.1), F(T.pose - 0.08), { from: { pos: [CX + 0.4, 1.7, 5.0], look: [CX, 0.8, -0.6], fov: 46 }, to: { pos: [CX + 0.3, 1.6, 4.3], look: [CX, 0.8, -0.6], fov: 44 }, blur: 3 }),
  shot(F(T.pose - 0.08), F(T.grand - 0.08), { from: { pos: [CX - 0.2, 1.6, 3.2], look: [CX, 0.7, -0.6], fov: 44 }, to: { pos: [CX - 0.15, 1.5, 2.8], look: [CX, 0.7, -0.6], fov: 42 }, glide: 12, blur: 5, kicks: [F(T.nord) + 2] }),
  shot(F(T.grand - 0.08), F(T.fait - 0.08), { from: { pos: [CX + 0.6, 1.5, 4.4], look: [CX + 0.7, 1.0, 0], fov: 48 }, to: { pos: [CX + 0.6, 1.5, 3.9], look: [CX + 0.7, 1.05, 0], fov: 46 }, blur: 3, kicks: [F(T.cri) + 2] }),
  shot(F(T.fait - 0.08), F(T.bilan - 0.1), { from: { pos: [CX - 0.3, 1.8, 4.6], look: [CX, 0.9, -0.4], fov: 46 }, to: { pos: [CX + 0.3, 1.7, 4.0], look: [CX, 0.9, -0.4], fov: 44 }, glide: 14, blur: 4 }),
  // fin : rue
  shot(F(T.bilan - 0.1), F(T.toi - 0.08), { from: { pos: [RX + 0.2, 1.7, 7.5], look: [RX, 1.3, 2], fov: 46 }, to: { pos: [RX + 0.1, 1.6, 6.6], look: [RX, 1.3, 2], fov: 44 }, blur: 3 }),
  shot(F(T.toi - 0.08), F(T.abo - 0.1), { from: { pos: [RX + 0.25, 1.55, 6.6], look: [RX, 1.6, 3.2], fov: 42 }, to: { pos: [RX + 0.15, 1.55, 6.1], look: [RX, 1.62, 3.2], fov: 40 }, glide: 14, blur: 6 }),
  shot(F(T.abo - 0.1), END, { from: { pos: [RX + 0.3, 1.6, 7.0], look: [RX, 1.4, 3.0], fov: 44 }, to: { pos: [RX + 0.2, 1.7, 8.0], look: [RX, 1.45, 3.0], fov: 46 }, glide: 12, blur: 3 }),
];

// ---------------- textures ----------------
const sol = (k: string, a: string, b: string) => ctex("sol" + k, 512, 512, (g, r) => { g.fillStyle = b; g.fillRect(0, 0, 512, 512); for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = [a, cmix(a, b, 0.15), cmix(a, "#ffffff", 0.08)][Math.floor(r() * 3)]; g.fillRect(x * 128 + 3, y * 128 + 3, 122, 122); } });
const JP = '"Noto Sans CJK JP","Noto Sans CJK TC",sans-serif';
const menuTex = () => ctex("menuk", 1024, 256, (g) => {
  g.fillStyle = "#3a2418"; g.fillRect(0, 0, 1024, 256);
  const items = [["ケーキ", "500円"], ["お茶", "300円"], ["団子", "250円"], ["パフェ", "800円"]];
  items.forEach(([a, b], i) => { g.fillStyle = "#f6ecd8"; g.fillRect(16 + i * 252, 16, 236, 224); g.fillStyle = "#241726"; g.textAlign = "center"; g.font = `900 64px ${JP}`; g.fillText(a, 134 + i * 252, 120); g.font = `900 52px ${JP}`; g.fillStyle = "#c0353a"; g.fillText(b, 134 + i * 252, 200); });
});
const vertSign = (k: string, txt: string, bg: string) => ctex("vs" + k, 128, 512, (g) => {
  g.fillStyle = INK; g.fillRect(0, 0, 128, 512); g.fillStyle = bg; g.fillRect(8, 8, 112, 496); g.fillStyle = "#fff6e0"; g.textAlign = "center"; g.textBaseline = "middle";
  g.font = `900 84px ${JP}`; [...txt].forEach((c, i) => g.fillText(c, 64, 70 + i * 112));
});
const tatami = () => ctex("tatami", 512, 512, (g) => {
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
  g.fillStyle = "#fff6c8"; g.beginPath(); g.arc(380, 110, 46, 0, 7); g.fill();
  g.fillStyle = "#2a2a44"; for (let i = 0; i < 7; i++) { const x = i * 80 - 10, h = 120 + r() * 160; g.fillRect(x, 512 - h, 70, h); g.fillStyle = "#ffd98a"; for (let k = 0; k < 6; k++) if (r() > 0.5) g.fillRect(x + 10 + (k % 2) * 30, 512 - h + 20 + Math.floor(k / 2) * 40, 14, 18); g.fillStyle = "#2a2a44"; }
  g.strokeStyle = "#6a4a30"; g.lineWidth = 18; g.strokeRect(0, 0, 512, 512); g.beginPath(); g.moveTo(256, 0); g.lineTo(256, 512); g.stroke();
});
const futonTex = () => ctex("futonb", 512, 512, (g) => {
  g.fillStyle = "#3f6fb5"; g.fillRect(0, 0, 512, 512);
  g.fillStyle = "#6a94d4"; for (let y = 0; y < 512; y += 64) for (let x = (y / 64) % 2 ? 32 : 0; x < 512; x += 64) g.fillRect(x, y, 32, 32);
});

// ---------------- dessins 2D ----------------
const txt = (p: Pen, s: string, x: number, y: number, size: number, col: string, font = JP) => { const g = p.g; g.fillStyle = col; g.textAlign = "center"; g.textBaseline = "middle"; g.font = `900 ${size}px ${font}`; g.fillText(s, x, y); };
const coeur = (p: Pen, x: number, y: number, s: number, col: string) => p.poly([[x, y + s * 0.9], [x - s, y], [x - s * 0.95, y - s * 0.55], [x - s * 0.5, y - s * 0.8], [x, y - s * 0.4], [x + s * 0.5, y - s * 0.8], [x + s * 0.95, y - s * 0.55], [x + s, y]], col, 8);
const stylo = (p: Pen) => { p.poly([[60, 230], [230, 60], [260, 90], [90, 260]], "#d42a2a", 9); p.poly([[60, 230], [90, 260], [40, 280]], "#f2d7b0", 7); p.dot(42, 276, 8, "#d42a2a"); p.poly([[200, 90], [230, 60], [260, 90], [230, 120]], "#2b2b36", 7); };
const carteNom = (k: number) => (p: Pen) => { // carte avec le nom en rouge (k = part écrite)
  p.poly([[20, 20], [380, 20], [380, 230], [20, 230]], "#fffaf0", 10);
  p.g.save(); p.g.beginPath(); p.g.rect(20, 20, 40 + 330 * k, 210); p.g.clip(); txt(p, "愛子", 170, 125, 110, "#d42a2a"); p.g.restore();
  if (k >= 1) coeur(p, 320, 120, 42, "#d42a2a");
};
const tombe = (p: Pen) => {
  p.poly([[110, 20], [290, 20], [290, 330], [110, 330]], "#a9adb5", 10); p.poly([[60, 330], [340, 330], [340, 390], [60, 390]], "#8d9099", 10);
  const g = p.g; g.fillStyle = INK; g.textAlign = "center"; g.textBaseline = "middle"; g.font = `900 54px ${JP}`;
  ["山", "田", "家"].forEach((c, i) => g.fillText(c, 165, 80 + i * 70)); g.fillStyle = "#d42a2a"; ["愛", "子"].forEach((c, i) => g.fillText(c, 240, 120 + i * 80));
};
const croix = (p: Pen) => { p.line([[40, 40], [260, 260]], "#ff4a4a", 40); p.line([[260, 40], [40, 260]], "#ff4a4a", 40); };
const boite = (n: number) => (p: Pen) => { // boîte de gâteaux
  p.poly([[20, 90], [380, 90], [380, 280], [20, 280]], "#f7e3ec", 10); p.line([[200, 90], [200, 280]], "#d44a7a", 14);
  for (let i = 0; i < n; i++) { const x = 70 + i * 87; p.poly([[x - 32, 230], [x + 32, 230], [x + 32, 175], [x - 32, 175]], "#fff6e0", 7); p.poly([[x - 32, 175], [x + 32, 175], [x + 32, 160], [x - 32, 160]], "#ffffff", 6); p.ell(x, 145, 16, 15, "#e0304a", 6); }
  if (n === 4) { p.ell(340, 50, 40, 40, "#c0353a", 8); txt(p, "4", 340, 54, 56, "#fff", '"Arial Black",sans-serif'); }
};
const egal = (p: Pen) => { // 四 = 死
  p.poly([[10, 30], [590, 30], [590, 270], [10, 270]], "#fffaf0", 10);
  txt(p, "四", 130, 140, 150, INK); txt(p, "=", 300, 140, 120, "#d42a2a", '"Arial Black",sans-serif'); txt(p, "死", 470, 140, 150, "#d42a2a");
  txt(p, "shi", 130, 240, 44, "#555", '"Arial Black",sans-serif'); txt(p, "shi", 470, 240, 44, "#555", '"Arial Black",sans-serif');
};
const portes = (p: Pen) => { // couloir d'hôpital : 3, 5… pas de 4
  for (const [i, n] of [[0, "3"], [1, "4"], [2, "5"]] as const) { const x = 30 + i * 190; p.poly([[x, 40], [x + 160, 40], [x + 160, 300], [x, 300]], i === 1 ? "#dfe4ea" : "#9cc3e6", 9); p.ell(x + 80, 90, 44, 34, "#fff", 6); txt(p, n, x + 80, 94, 54, INK, '"Arial Black",sans-serif'); p.dot(x + 140, 180, 9, INK); }
  p.line([[210, 40], [370, 300]], "#ff4a4a", 22); p.line([[370, 40], [210, 300]], "#ff4a4a", 22);
};
const boussole = (p: Pen) => {
  p.ell(150, 150, 125, 125, "#fffaf0", 10); p.poly([[150, 40], [180, 150], [120, 150]], "#d42a2a", 7); p.poly([[150, 260], [180, 150], [120, 150]], "#9aa3ad", 7);
  txt(p, "北", 232, 66, 60, "#d42a2a");
};
const oreiller = (p: Pen) => { p.poly([[30, 110], [270, 90], [285, 190], [40, 210]], "#ffffff", 10); p.stroke([[70, 150], [240, 140]], 5, "#c9c9d6"); };
const kitamakura = (p: Pen) => { p.poly([[10, 20], [490, 20], [490, 260], [10, 260]], "#fffaf0", 10); txt(p, "北枕", 250, 120, 140, INK); txt(p, "kitamakura", 250, 225, 40, "#d42a2a", '"Arial Black",sans-serif'); };
const lotus = (p: Pen) => { // fleur de lotus et bâton d'encens
  for (const [a, c] of [[-50, "#f7b6cf"], [50, "#f7b6cf"], [-25, "#f49ab8"], [25, "#f49ab8"], [0, "#f07ea6"]] as const) { p.g.save(); p.g.translate(150, 230); p.g.rotate((a * Math.PI) / 180); p.ell(0, -70, 34, 72, c, 7); p.g.restore(); }
  p.ell(150, 250, 110, 22, "#5a8a3a", 7); p.line([[250, 60], [250, 230]], "#8b5a2b", 8); p.dot(250, 56, 8, "#ff7a3a");
};
const omamori = (p: Pen) => { p.poly([[90, 70], [210, 70], [230, 300], [70, 300]], "#c0353a", 10); p.arc(150, 70, 30, 30, 180, 360, 8, "#ffd935"); p.poly([[105, 120], [195, 120], [195, 270], [105, 270]], "#ffd935", 0); const g = p.g; g.fillStyle = "#c0353a"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = `900 52px ${JP}`; ["御", "守"].forEach((c, i) => g.fillText(c, 150, 160 + i * 66)); };
const numero = (n: string, col: string) => (p: Pen) => { p.ell(150, 150, 130, 130, col, 12); txt(p, n, 150, 160, 170, "#fff", '"Arial Black",sans-serif'); };
const regard = (p: Pen) => { for (const s of [-1, 1]) { p.ell(150 + s * 60, 110, 50, 34, "#ffffff", 8); p.dot(150 + s * 60 + 14, 118, 16); p.stroke([[150 + s * 60 - 50, 64], [150 + s * 60 + 40, 76]], 12); } };

// ---------------- monde ----------------
const build = (root: THREE.Group) => {
  const b = new Batch(), nc = new Batch();
  // ===== RUE (x = 40) =====
  nc.add(box(RX, -0.2, -10, 30, 0.2, 60, 3), mat("pave", () => ({ map: sol("p", "#d9cdb8", "#8f8676") })));
  nc.add(box(RX, -0.18, -10, 3.2, 0.2, 60), mat("route", () => ({ map: sol("r", "#c46a4e", "#8a4434") })));
  const murs = ["#f2c6a0", "#bfe0c4", "#fff0b8", "#c9dcff", "#f7c8d0", "#e3d0ff"];
  const signes: [string, string][] = [["花屋", "#c0353a"], ["寿司", "#1f6fb2"], ["文具", "#e08a1e"], ["本屋", "#2a8f6a"], ["喫茶", "#b5417a"], ["薬", "#3a5fb0"]];
  for (const s of [-1, 1]) for (let i = 0; i < 6; i++) {
    const z = 6 - i * 5.2, h = 4.2 + ((i * 7 + (s > 0 ? 3 : 0)) % 4) * 0.6, x = RX + s * 5.2, c = murs[(i + (s > 0 ? 2 : 0)) % 6];
    b.add(box(x, 0, z, 3.2, h, 4.8), mat("m" + c, { color: c }));
    b.add(box(x, h, z, 3.8, 0.3, 5.3), mat("toit", { color: "#3a3f4b" }));
    nc.add(box(x - s * 1.62, 0.1, z, 0.06, 2.0, 2.2), mat("vitrine", { color: "#7fb3d1" }));
    b.add(box(x - s * 1.7, 2.3, z, 0.5, 0.06, 3.6), mat("auvent" + (i % 2), { color: i % 2 ? "#c0353a" : "#2e6e8e" }));
    const [tx, bg] = signes[(i + (s > 0 ? 3 : 0)) % 6]; const sg = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.8, 0.45), new THREE.MeshBasicMaterial({ map: vertSign(tx, tx, bg), fog: false })); sg.position.set(x - s * 1.9, 3.4, z + 1.6); sg.rotation.y = Math.PI / 2; root.add(sg);
    nc.add(cyl(x - s * 1.85, 2.6, z - 1.6, 0.18, 0.4, 12), glow("lant" + (i % 2), i % 2 ? "#ffefd0" : "#ff6a4a", 1.2));
  }
  for (let z = 4; z > -24; z -= 6) nc.add(rod([RX - 3.4, 3.6, z], [RX + 3.4, 3.6, z], 0.01), mat("fil", { color: "#333" }));
  // ===== CAFÉ (x = 80) =====
  nc.add(box(KX, -0.2, 0, 10, 0.2, 10), mat("ksol", () => ({ map: sol("k", "#c9a77a", "#8a6a48") })));
  nc.add(box(KX, 0, -3.2, 10, 3.2, 0.2), mat("kmur", { color: "#f7e3ec" }));
  nc.add(box(KX - 4.9, 0, 0, 0.2, 3.2, 10), mat("kmur2", { color: "#efd4de" }));
  nc.add(box(KX, 3.2, 0, 10, 0.15, 10), mat("kplaf", { color: "#5a3a22" }));
  { const m = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 1.1), new THREE.MeshBasicMaterial({ map: menuTex(), fog: false })); m.position.set(KX, 2.35, -3.08); root.add(m); }
  b.add(box(KX, 0, -0.7, 5.6, 1.0, 0.7), mat("comptoir", { color: "#8b5a2b" }));
  b.add(box(KX, 1.0, -0.7, 5.8, 0.06, 0.8), mat("plan", { color: "#d8b98a" }));
  b.add(box(KX, 0, -2.6, 5.6, 0.95, 0.7), mat("vitrineg", { color: "#f2f4f6" }));
  for (let i = 0; i < 6; i++) b.add(cyl(KX - 2.2 + i * 0.9, 0.95, -2.6, 0.14, 0.12, 14), mat("gateau" + (i % 2), { color: i % 2 ? "#ffe0ea" : "#fff6e0" }));
  for (let i = 0; i < 4; i++) { const x = KX - 1.5 + i; b.add(cyl(x, 0, 0.05, 0.05, 0.6, 10), mat("pied", { color: "#444" })); b.add(cyl(x, 0.6, 0.05, 0.2, 0.08, 16), mat("assise", { color: "#d44a7a" })); }
  for (let i = 0; i < 5; i++) nc.add(cyl(KX - 2 + i, 2.6, -1.4, 0.2, 0.45, 12), glow("lanterne", "#ffd9a0", 1.2));
  // ===== CHAMBRE (x = 120) =====
  nc.add(box(CX, -0.2, 0, 7, 0.2, 7), mat("tatami", () => ({ map: tatami() })));
  nc.add(box(CX, 0, -2.4, 7, 3.0, 0.2), mat("cmur", { color: "#efe4cf" }));
  nc.add(box(CX - 3.1, 0, 0, 0.2, 3.0, 7), mat("cmur2", { color: "#e6d8bc" }));
  nc.add(box(CX + 3.1, 0, 0, 0.2, 3.0, 7), mat("cmur3", { color: "#e6d8bc" }));
  nc.add(box(CX, 3.0, 0, 7, 0.15, 7), mat("cplaf", { color: "#6a4a30" }));
  nc.add(box(CX, 2.2, -2.28, 7, 0.08, 0.06), mat("poutre", { color: "#6a4a30" }));
  { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.3), new THREE.MeshBasicMaterial({ map: fenetre(), fog: false })); m.position.set(CX - 0.2, 1.45, -2.28); root.add(m); }
  { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 2.0), new THREE.MeshBasicMaterial({ map: shoji() })); m.position.set(CX + 2.0, 1.0, -2.28); root.add(m); }
  for (const z of [-0.6, 0.6]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 2.0), new THREE.MeshBasicMaterial({ map: shoji() })); m.position.set(CX - 3.0 + 0.001, 1.0, z); m.rotation.y = Math.PI / 2; root.add(m); }
  b.add(box(CX, 0, -0.2, 1.2, 0.14, 2.2), mat("futon", () => ({ map: futonTex() })));
  b.add(box(CX, 0.14, -1.05, 0.7, 0.12, 0.35), mat("oreiller", { color: "#ffffff" }));
  b.add(cyl(CX - 2.3, 0, -1.6, 0.25, 0.9, 14), mat("lampe", { color: "#f4e3c0" }));
  nc.add(cyl(CX, 2.6, 0, 0.35, 0.3, 16), glow("clampe", "#fff1d0", 1.3));
  b.build(root); nc.build(root, false);

  // ---------------- mise en scène ----------------
  return (t: number, f: number, api: Stage, s: Shot) => {
    const between = (a: number, c: number) => t >= a && t < c;
    // ===== RUE =====
    const enRue = t < T.n2 + 0.2 || t >= T.bilan - 0.2;
    if (enRue) {
      for (let i = 0; i < 5; i++) { const z = -6 - i * 2.3, x = RX + (i % 2 ? 1.0 : -1.2), w = ((t * 0.55 + i * 0.37) % 1); api.person({ o: PASSANTS[i % 5], okey: "f" + i, x, z: z + (i % 2 ? 1 : -1) * (w * 2 - 1), seed: 30 + i, dir: [0, i % 2 ? 1 : -1], side: { expr: "neutral", mode: "march", phase: t * 1.1 + i, stride: 0.7 }, front: { expr: "neutral", mode: "stroll", phase: t * 1.1 + i } }); }
      if (t < T.n1 - 0.1) { // intro : Yuki arrive
        const z = mix(0.5, 3.2, ss(ramp(t, 0, T.pourtant)));
        api.person({ o: YUKI, okey: "yuki", x: RX, z, seed: 2, front: { expr: t < T.pourtant ? "nervous" : t < T.gentille ? "sad" : "smile_closed", mode: t < T.pourtant ? "stroll" : "stand", phase: t * 1.2, arms: t > T.pourtant ? "cheeks" : undefined, armK: 0.5 } });
        if (t > T.porte + 0.3) { const k = pop(ramp(t, T.porte + 0.3, T.porte + 0.6)); [["1", "#3f6fb5"], ["2", "#2a8f6a"], ["3", "#c0353a"]].forEach(([n, c], i) => api.card({ key: "num" + n, w: 300, h: 300, draw: numero(n, c), x: RX - 0.48 + i * 0.48, y: 2.0, z: 3.0, W: 0.28 * k, H: 0.3 * k })); }
      } else if (t < T.n2 + 0.2) { // 1. la carte au nom rouge
        const blanc = ss(ramp(t, T.blanche - 0.2, T.blanche + 0.3)) * (t < T.alors1 ? 1 : 1 - ss(ramp(t, T.alors1, T.alors1 + 0.6)));
        const explique = t >= T.jap1;
        const tend = between(T.lit - 0.3, T.jap1);
        api.person({ o: pale(AIKO, blanc), okey: "aiko", x: RX + 0.65, z: 0, seed: 7, view: "front", front: { facing: between(T.blanche - 0.15, T.jap1) ? 0 : -1, look: between(T.blanche - 0.15, T.jap1) ? 0 : -0.8, expr: t < T.lit ? "smile" : t < T.blanche - 0.1 ? "neutral" : t < T.jap1 ? "shock" : t < T.alors1 ? "sad" : "nervous", mode: "stand", arms: tend ? "hold" : undefined } });
        const ecrit = between(T.stylo, T.lit - 0.3);
        api.person({ o: YUKI, okey: "yuki", x: RX - 0.55, z: 0, seed: 2, view: "front", front: { facing: explique ? 0 : 1, look: explique ? 0 : 0.8, expr: explique ? (t > T.alors1 ? "nervous" : "flat") : t < T.lit ? "grin" : t < T.blanche ? "smile" : "nervous", mode: "stand", arms: ecrit ? "hold" : explique ? "cheeks" : undefined, armK: 0.5 } });
        if (between(T.stylo - 0.05, T.nom)) { const k = pop(ramp(t, T.stylo - 0.05, T.stylo + 0.25)); api.card({ key: "stylo", w: 300, h: 300, draw: stylo, x: RX - 0.55, y: 1.0 + 0.03 * Math.sin(t * 8), z: 0.3, W: 0.32 * k, H: 0.32 * k, roll: 0.2 * Math.sin(t * 5) }); }
        if (between(T.nom, T.lit - 0.3)) { const k = Math.min(1, ramp(t, T.nom, T.coeur)); api.card({ key: "nom" + Math.round(k * 10), w: 400, h: 250, draw: carteNom(t >= T.coeur ? 1 : k), x: RX - 0.4, y: 1.15, z: 0.35, W: 0.48, H: 0.3 }); }
        if (between(T.lit - 0.3, T.jap1)) api.card({ key: "nomA", w: 400, h: 250, draw: carteNom(1), x: RX + mix(0.05, 0.45, ss(ramp(t, T.lit - 0.3, T.lit + 0.1))), y: 1.05, z: 0.25, W: 0.3, H: 0.19 });
        if (between(T.blanche, T.blanche + 0.5)) api.card({ key: "burst" + Math.floor((t - T.blanche) * 10), w: 500, h: 500, draw: (p) => fxBurst(p, (t - T.blanche) / 0.5), x: RX + 0.65, y: 1.7, z: -0.1, W: 0.7, H: 0.7 });
        if (between(T.jap1 + 0.1, T.alors1)) { const k = pop(ramp(t, T.jap1 + 0.1, T.jap1 + 0.45)); api.card({ key: "tombe", w: 400, h: 400, draw: tombe, x: RX + 0.05, y: 1.5, z: 0.9, W: 0.6 * k, H: 0.6 * k }); }
        if (between(T.alors1, T.n2)) { const k = pop(ramp(t, T.alors1, T.alors1 + 0.35)); api.card({ key: "nomA", w: 400, h: 250, draw: carteNom(1), x: RX + 0.05, y: 1.5, z: 0.9, W: 0.6 * k, H: 0.375 * k }); api.card({ key: "x", w: 300, h: 300, draw: croix, x: RX + 0.05, y: 1.5, z: 0.92, W: 0.34 * k, H: 0.34 * k }); }
      } else { // fin
        const k = ss(ramp(t, T.bilan, T.bilan + 0.6));
        api.person({ o: YUKI, okey: "yuki", x: RX - 0.4, z: 3.2, seed: 2, front: { expr: t < T.aime ? "nervous" : t < T.toi ? "relief" : t < T.abo ? "grin" : "laugh", mode: "stand", arms: t >= T.abo ? "up" : t >= T.toi ? "point" : "cheeks", wave: t >= T.abo ? t * 3 : undefined } });
        if (t >= T.aime - 0.3 && t < T.toi) api.person({ o: AIKO, okey: "aiko", x: RX + 0.45, z: 3.0 - (1 - k) * 1.5, seed: 7, front: { expr: t < T.porteb ? "smile" : "sly", mode: "stand", arms: t >= T.porteb - 0.2 ? "hold" : undefined, look: -0.6 } });
        if (between(T.porteb - 0.1, T.toi)) { const kk = pop(ramp(t, T.porteb - 0.1, T.porteb + 0.25)); api.card({ key: "omamori", w: 300, h: 340, draw: omamori, x: RX + 0.45, y: 1.2, z: 3.25, W: 0.22 * kk, H: 0.25 * kk }); }
        if (between(T.bilan, T.aime - 0.3)) [[carteNom(1), 400, 250], [boite(4), 400, 300], [oreiller, 300, 300]].forEach(([d, w, h], i) => { const kk = pop(ramp(t, T.bilan + 0.35 * i, T.bilan + 0.35 * i + 0.3)); api.card({ key: "b" + i, w: w as number, h: h as number, draw: d as any, x: RX - 0.5 + i * 0.5, y: 2.0, z: 3.0, W: 0.36 * kk, H: 0.36 * kk * (h as number) / (w as number) }); });
        if (between(T.toi, T.abo)) [[carteNom(1), "#3f6fb5"], [boite(4), "#2a8f6a"], [oreiller, "#c0353a"]].forEach(([d, c], i) => { const kk = pop(ramp(t, T.toi + 0.15 * i, T.toi + 0.15 * i + 0.3)); api.card({ key: "n" + i, w: 300, h: 300, draw: numero(String(i + 1), c as string), x: RX - 0.5 + i * 0.5, y: 2.12, z: 3.0, W: 0.22 * kk, H: 0.26 * kk }); api.card({ key: "c" + i, w: 400, h: 300, draw: d as any, x: RX - 0.5 + i * 0.5, y: 1.86, z: 3.0, W: 0.3 * kk, H: 0.22 * kk }); });
      }
    }
    // ===== CAFÉ =====
    if (between(T.n2 - 0.2, T.n3 + 0.1)) {
      const choc = t >= T.recule - 0.05 && t < T.shi + 0.5;
      api.person({ o: CHEF, okey: "chef", x: KX - 0.6, z: -1.7, seed: 60, dir: choc ? [1.8, 1.5] : [0, 1], front: { expr: choc ? "shock" : "grin", mode: "stand", arms: choc ? "hips" : undefined } });
      api.person({ o: PASSANTS[4], okey: "client", x: KX - 1.5, y: 0.3, z: 0.3, seed: 52, view: choc ? "front" : undefined, dir: choc ? undefined : [0, -1], front: { expr: choc ? "stern" : "smile", mode: "sit", facing: choc ? 1 : 0, look: choc ? 0.8 : 0 }, side: { expr: "smile", mode: "stand" } });
      const debout = t >= T.recule;
      const ax = debout ? mix(KX + 0.5, KX + 0.0, ss(ramp(t, T.recule, T.recule + 0.4))) : KX + 0.5;
      api.person({ o: AIKO, okey: "aiko", x: ax, y: debout ? 0 : 0.3, z: debout ? 0.7 : 0.3, seed: 7, view: "front", front: { facing: 1, look: 0.6, expr: t < T.quatre ? "smile" : t < T.recule ? "neutral" : t < T.hop ? "shock" : "nervous", mode: debout ? "stand" : "sit" } });
      api.person({ o: YUKI, okey: "yuki", x: KX + 1.5, y: 0.3, z: 0.3, seed: 2, view: "front", front: { facing: -1, look: -0.7, expr: t < T.recule ? "grin" : t < T.shi ? "shock" : t < T.hop ? "nervous" : "wow", mode: "sit", arms: between(T.offre, T.recule + 0.3) ? "hold" : undefined } });
      if (between(T.offre, T.recule + 0.6)) { const k = pop(ramp(t, T.offre, T.offre + 0.3)); api.card({ key: "boite4", w: 400, h: 300, draw: boite(4), x: KX + mix(1.3, 1.1, ss(ramp(t, T.boite, T.quatre))), y: 1.1, z: 0.55, W: 0.42 * k, H: 0.32 * k }); }
      if (between(T.recule + 0.2, T.shi)) for (const dx of [-1.5, -0.6]) api.card({ key: "regard", w: 300, h: 160, draw: regard, x: KX + dx, y: dx < -1 ? 1.85 : 2.15, z: dx < -1 ? 0.2 : -1.5, W: 0.3, H: 0.16, soft: true });
      if (between(T.shi + 0.1, T.hop)) { const k = pop(ramp(t, T.shi + 0.1, T.shi + 0.45)); api.card({ key: "egal", w: 600, h: 300, draw: egal, x: KX + 1.0, y: 1.65, z: 1.3, W: 0.75 * k, H: 0.375 * k }); }
      if (between(T.hop, T.n3)) { const k = pop(ramp(t, T.hop, T.hop + 0.35)); api.card({ key: "portes", w: 600, h: 340, draw: portes, x: KX + 1.0, y: 1.65, z: 1.3, W: 0.75 * k, H: 0.425 * k }); }
    }
    // ===== CHAMBRE =====
    if (between(T.n3 - 0.2, T.bilan + 0.1)) {
      const nord = t >= T.pose - 0.1;
      const peur = t >= T.cri && t < T.fait + 0.4;
      api.person({ o: YUKI, okey: "yuki", x: CX + 0.05, y: 0.14, z: 0.25, seed: 2, view: "front", front: { facing: t >= T.grand + 0.2 && t < T.fait ? 1 : 0, look: t >= T.grand + 0.2 && t < T.fait ? 0.7 : 0, expr: t < T.pose ? "smile_closed" : t < T.grand ? "grin" : peur ? "shock" : t < T.alors3 ? "nervous" : t < T.mortf ? "dazed" : "nervous", mode: "sit", arms: between(T.pose, T.nord + 0.4) ? "hold" : undefined } });
      if (t >= T.grand - 0.1) { const mx = mix(CX + 2.8, CX + 1.25, ss(ramp(t, T.grand - 0.1, T.cri - 0.1))); api.person({ o: MAMIE, okey: "mamie", x: mx, z: 0.55, seed: 61, view: t < T.cri - 0.1 ? undefined : "front", dir: t < T.cri - 0.1 ? [-1, 0.1] : undefined, side: { expr: "smile", mode: "march", phase: t * 1.4, stride: 0.6 }, front: { facing: -1, look: -0.8, expr: peur ? "shock" : t < T.alors3 ? "stern" : "smile_closed", mode: "stand", arms: peur ? "cheeks" : t >= T.fait ? "point" : undefined, armK: 0.8 } }); }
      if (between(T.pose - 0.05, T.nord - 0.1)) { const k = pop(ramp(t, T.pose - 0.05, T.pose + 0.25)); api.card({ key: "oreiller", w: 300, h: 300, draw: oreiller, x: CX + 0.5, y: 0.7, z: 0.7, W: 0.36 * k, H: 0.36 * k }); }
      if (between(T.nord - 0.1, T.grand)) { const k = pop(ramp(t, T.nord - 0.1, T.nord + 0.25)); api.card({ key: "boussole", w: 300, h: 300, draw: boussole, x: CX - 0.4, y: 1.25, z: -0.3, W: 0.45 * k, H: 0.45 * k }); }
      if (between(T.cri, T.cri + 0.5)) api.card({ key: "burst" + Math.floor((t - T.cri) * 10), w: 500, h: 500, draw: (p) => fxBurst(p, (t - T.cri) / 0.5), x: CX + 1.25, y: 1.75, z: 0.4, W: 0.8, H: 0.8 });
      if (between(T.fait + 0.1, T.bouddha)) { const k = pop(ramp(t, T.fait + 0.1, T.fait + 0.45)); api.card({ key: "kita", w: 500, h: 280, draw: kitamakura, x: CX, y: 1.6, z: 1.0, W: 0.8 * k, H: 0.45 * k }); }
      if (between(T.bouddha, T.alors3)) { const k = pop(ramp(t, T.bouddha, T.bouddha + 0.35)); api.card({ key: "lotus", w: 300, h: 300, draw: lotus, x: CX + 0.55, y: 1.45, z: 1.0, W: 0.5 * k, H: 0.5 * k }); }
      if (between(T.alors3 + 0.1, T.bilan)) { const k = pop(ramp(t, T.mortf - 0.1, T.mortf + 0.25)); api.card({ key: "oreillerx", w: 300, h: 300, draw: (p) => { oreiller(p); croix(p); }, x: CX + 0.55, y: 1.45, z: 1.0, W: 0.45 * Math.max(k, 0.001), H: 0.45 * Math.max(k, 0.001) }); }
    }
  };
};

export const SUPERSTITIONS: ShortDef = {
  id: "Superstitions", frames: END, shots: SHOTS, words: words as any, audio: "superstitions/mix.wav",
  moods: { rue, dedans, soir, interdit }, sun: [0.5, 0.8, 0.5], build,
  light: [
    { f: 0, mood: "rue" }, { f: F(T.blanche), mood: "interdit", dur: 6 }, { f: F(T.jap1), mood: "rue", dur: 10 },
    { f: F(T.n2 - 0.1), mood: "dedans" }, { f: F(T.recule), mood: "interdit", dur: 6 }, { f: F(T.shi), mood: "dedans", dur: 10 },
    { f: F(T.n3 - 0.1), mood: "soir" }, { f: F(T.cri), mood: "interdit", dur: 6 }, { f: F(T.fait), mood: "soir", dur: 10 }, { f: F(T.bilan - 0.1), mood: "rue" },
  ],
  titles: [
    { a: 0, b: F(T.n1 - 0.1), txt: "NE FAIS JAMAIS\nÇA AU JAPON", size: 104 },
    { a: F(T.n1), b: F(T.n1 + 2.2), txt: "N°1 : L'ENCRE ROUGE" },
    { a: F(T.jap1), b: F(T.n2 - 0.1), txt: "LA VRAIE RÈGLE", col: "vert" },
    { a: F(T.n2), b: F(T.n2 + 2.2), txt: "N°2 : LE 4" },
    { a: F(T.shi), b: F(T.n3 - 0.1), txt: "LA VRAIE RÈGLE", col: "vert" },
    { a: F(T.n3), b: F(T.n3 + 2.2), txt: "N°3 : LE NORD" },
    { a: F(T.fait), b: F(T.bilan - 0.1), txt: "LA VRAIE RÈGLE", col: "vert" },
    { a: F(T.toi), b: F(T.abo), txt: "1, 2 OU 3 ?" },
    { a: F(T.abo), b: END, txt: "ABONNE-TOI !", col: "rouge" },
  ],
};
