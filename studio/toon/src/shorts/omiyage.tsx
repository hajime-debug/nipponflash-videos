// NipponFlash — « Les omiyage » (omiyage) : format TUTO ABSURDE en 3 étapes, moteur toon, mode gratuit (modèle : reverence.tsx).
// Voix : studio/stories/omiyage.py (OmniVoice) ; fait réel et sources dans ce même .py. Lieux : BUREAU (x = -40, origine), RUE (x = 40), TRAIN (x = 0).
import * as THREE from "three";
import { ShortDef, Shot, Stage, FPS, sayer, ss, pop, ramp, mix, Mood } from "../moteur/engine";
import { Batch, box, cyl, rod, ctex, mat, glow } from "../moteur/geo";
import { LIGHTS } from "../moteur/look/lights";
import { YUKI, SALARYMAN, Pen, INK, fxBurst, Outfit, SKINS, mix as cmix } from "../moteur/toon";
import { GRADES } from "../moteur/look/grade";
import words from "./omiyage-words.json";

const say = sayer(words as any);
const F = (t: number) => Math.round(t * FPS);
const T = {
  si: say("Si tu rentres"), plup: say("la plupart"), photos: say("Avec des photos"), beauc: say("Beaucoup"), err: say("Mais c'est une"), reg: say("Regarde"), vides: say("mains vides"),
  jap: say("Au Japon, après"), douc: say("Des douceurs"), emb: say("Emballées"), gares: say("On en vend"), etapes: say("Donc, il y a"),
  e1: say("Premièrement"), patron: say("Puis une pour"), pdp: say("le patron du"), valise: say("Ta valise"), porte: say("Porte tes"),
  e2: say("Deuxièmement"), gard: say("Le gardien"), taxi: say("Le chauffeur"), pigeon: say("Un pigeon"), chacun: say("Chacun"), merci: say("avec un merci"),
  cadeau: say("Mais au Japon, un"), e3: say("Troisièmement"), repart: say("Pour ça"), reviens: say("Tu reviens"),
  japon: say("Bientôt"), trains: say("Les trains"), qui: say("Et plus personne"), toi: say("Toi, tu"), abo: say("Abonne-toi"), surtout: say("Et surtout"),
};
const LAST = (words as any[])[(words as any[]).length - 1].b;
const END = F(LAST + 1.2);

// ---------------- personnages ----------------
const PASSANTS: Outfit[] = [
  { jacket: "#3f6fb5", pants: "#3b3f52", boots: "#4a3426", hat: "hair", hair: "#1c1820", skin: SKINS[1] },
  { jacket: "#c25a7a", pants: "#3b3f52", boots: "#4a3426", hat: "hair", hair: "#2a1a14", longHair: "#2a1a14", skin: SKINS[0] },
  { jacket: "#5d7a3a", pants: "#4a4f66", boots: "#2a2230", hat: "cap", cap: "#f0a21e", skin: SKINS[2] },
  { ...SALARYMAN, tie: "#c0353a", hair: "#3a2a20" },
  { jacket: "#7b5ac9", pants: "#3b3f52", boots: "#5a3b2a", hat: "hair", hair: "#5a3b2a", longHair: "#5a3b2a", skin: SKINS[1] },
  { jacket: "#e0e0e0", pants: "#2c3550", boots: INK, hat: "hair", hair: "#d0d0d0", glasses: true, skin: SKINS[0], build: "stout" },
] as Outfit[];
const GARDIEN: Outfit = { jacket: "#2c4a7a", pants: "#2c3550", boots: INK, hat: "cap", cap: "#2c4a7a", skin: SKINS[1], build: "stout" } as Outfit;
const TAXIMAN: Outfit = { ...SALARYMAN, jacket: "#1f5f4a", hat: "cap", cap: "#1f5f4a", tie: "#f0a21e" } as Outfit;
const YUKI_GROS: Outfit = { ...YUKI, jacket: "#ff8a3a", buttons: "#2b3a67", build: "stout" } as Outfit;

// ---------------- ambiances ----------------
const D = LIGHTS.day;
const bureau: Mood = { L: { ...D, lit: [1.5, 1.44, 1.34], shade: [0.46, 0.45, 0.52], lift: [0.05, 0.05, 0.09], sideK: 0.86, fogNear: 60, fogFar: 260, fog: "#e8e4da", charTint: [1, 0.98, 0.95] }, sat: 1.1 };
const interdit: Mood = { L: { ...D, lit: [1.45, 0.82, 0.78], shade: [0.34, 0.16, 0.2], lift: [0.08, 0.03, 0.05], sideK: 0.8, fogNear: 30, fogFar: 120, fog: "#5a1e28", charTint: [1.0, 0.8, 0.78], charShade: 0.8, sideTint: [1.0, 0.75, 0.75] }, sat: 1.15, sky: ["#7a2030", "#6a1c2a", "#561624", "#44121e", "#300c16"], grade: GRADES.golden };
const rue: Mood = { L: { ...D }, sat: 1.12 };
const soir: Mood = { L: { ...D, lit: [1.5, 1.15, 0.9], shade: [0.4, 0.3, 0.42], lift: [0.07, 0.04, 0.08], fog: "#f0b890", fogNear: 40, fogFar: 160 }, sat: 1.2, sky: ["#ffb070", "#ff9a6a", "#e07a7a", "#9a5a8a", "#4a3a6a"], grade: GRADES.golden };

// ---------------- plans ----------------
const BX = -40, RX = 40;
const shot = (a: number, b: number, s: Omit<Shot, "a" | "b">): Shot => ({ a, b, ...s });
const ouv = { pos: [BX + 0.15, 1.5, 5.6] as [number, number, number], look: [BX + 0.15, 1.25, 0] as [number, number, number], fov: 46 };
const SHOTS: Shot[] = [
  // intro au bureau
  shot(0, F(T.err - 0.08), { from: { ...ouv, pos: [BX + 0.2, 1.55, 6.0] }, to: { ...ouv, pos: [BX + 0.1, 1.5, 5.2], fov: 45 }, blur: 3, focus: [BX, 1.2, 0] }),
  shot(F(T.err - 0.08), F(T.jap - 0.08), { from: { pos: [BX - 0.5, 1.4, 4.2], look: [BX - 0.5, 1.15, 0], fov: 44 }, to: { pos: [BX - 0.5, 1.4, 3.7], look: [BX - 0.5, 1.1, 0], fov: 43 }, glide: 10, blur: 5, kicks: [F(T.err) + 3] }),
  shot(F(T.jap - 0.08), F(T.etapes - 0.08), { from: { ...ouv, pos: [BX + 0.15, 1.6, 5.4] }, to: { ...ouv, pos: [BX + 0.15, 1.6, 5.0], fov: 44 }, glide: 14, blur: 4 }),
  shot(F(T.etapes - 0.08), F(T.e1 - 0.08), { from: { ...ouv, pos: [BX + 0.1, 1.6, 5.2] }, to: { ...ouv, pos: [BX + 0.1, 1.6, 4.8] }, glide: 12, blur: 3 }),
  // étape 1 : la boutique (rue)
  shot(F(T.e1 - 0.08), F(T.valise - 0.08), { from: { pos: [RX + 0.4, 1.55, 6.0], look: [RX + 0.4, 1.3, 0], fov: 46 }, to: { pos: [RX + 0.35, 1.6, 5.4], look: [RX + 0.35, 1.45, 0], fov: 46 }, blur: 3, kicks: [F(T.pdp) + 4] }),
  shot(F(T.valise - 0.08), F(T.e2 - 0.08), { from: { pos: [RX - 0.1, 1.3, 4.2], look: [RX - 0.15, 1.0, 0], fov: 46 }, to: { pos: [RX - 0.15, 1.3, 3.8], look: [RX - 0.15, 1.05, 0], fov: 45 }, glide: 12, blur: 4, kicks: [F(T.porte) + 6] }),
  // étape 2 : la distribution
  shot(F(T.e2 - 0.08), F(T.chacun - 0.08), { from: { pos: [RX + 0.1, 1.45, 4.8], look: [RX + 0.1, 1.15, 0], fov: 44 }, to: { pos: [RX + 0.1, 1.45, 4.3], look: [RX + 0.1, 1.1, 0], fov: 43 }, glide: 12, blur: 3, kicks: [F(T.pigeon) + 4] }),
  shot(F(T.chacun - 0.08), F(T.cadeau - 0.08), { from: { pos: [RX + 0.4, 1.6, 6.4], look: [RX + 0.4, 1.2, 0], fov: 48 }, to: { pos: [RX + 0.4, 1.6, 5.8], look: [RX + 0.4, 1.2, 0], fov: 46 }, glide: 14, blur: 2 }),
  shot(F(T.cadeau - 0.08), F(T.e3 - 0.08), { from: { pos: [RX - 0.4, 1.4, 4.2], look: [RX - 0.4, 1.2, 0], fov: 46 }, to: { pos: [RX - 0.4, 1.4, 3.6], look: [RX - 0.4, 1.2, 0], fov: 46 }, glide: 10, blur: 4, kicks: [F(T.cadeau) + 20] }),
  // étape 3 : repartir
  shot(F(T.e3 - 0.08), F(T.japon - 0.08), { from: { pos: [RX + 0.2, 1.55, 6.0], look: [RX, 1.2, -1], fov: 48 }, to: { pos: [RX + 0.1, 1.55, 5.4], look: [RX, 1.2, -1], fov: 46 }, glide: 12, blur: 3 }),
  shot(F(T.japon - 0.08), F(T.trains - 0.08), { from: { pos: [RX + 0.2, 2.4, 9.0], look: [RX, 1.2, -2], fov: 50 }, to: { pos: [RX + 0.1, 2.1, 7.6], look: [RX, 1.2, -2], fov: 48 }, blur: 2 }),
  // train plein de gâteaux
  shot(F(T.trains - 0.08), F(T.toi - 0.08), { from: { pos: [0.1, 1.55, 5.5], look: [0, 1.0, -1], fov: 50 }, to: { pos: [0.1, 1.5, 4.2], look: [0, 1.0, -1], fov: 48 }, blur: 3, kicks: [F(T.qui) + 6] }),
  // fin
  shot(F(T.toi - 0.08), F(T.surtout - 0.08), { from: { pos: [RX + 0.25, 1.55, 6.6], look: [RX, 1.6, 3.2], fov: 42 }, to: { pos: [RX + 0.15, 1.55, 6.1], look: [RX, 1.62, 3.2], fov: 40 }, blur: 5 }),
  shot(F(T.surtout - 0.08), END, { from: { ...ouv, pos: [BX + 0.1, 1.5, 5.0] }, to: { ...ouv, pos: [BX + 0.2, 1.55, 6.0] }, blur: 3 }),
];

// ---------------- textures ----------------
const sol = (k: string, a: string, b: string) => ctex("sol" + k, 512, 512, (g, r) => { g.fillStyle = b; g.fillRect(0, 0, 512, 512); for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = [a, cmix(a, b, 0.15), cmix(a, "#ffffff", 0.08)][Math.floor(r() * 3)]; g.fillRect(x * 128 + 3, y * 128 + 3, 122, 122); } });
const paysage = () => ctex("paysage", 2048, 256, (g, r) => {
  g.fillStyle = "#a9d4f2"; g.fillRect(0, 0, 2048, 256); g.fillStyle = "#d7ecfa"; g.fillRect(0, 150, 2048, 106);
  for (let i = 0; i < 40; i++) { const x = r() * 2048, w = 40 + r() * 90, h = 50 + r() * 140; g.fillStyle = ["#e9dcc6", "#c9d3dc", "#f2e6d8", "#b9c6d4"][Math.floor(r() * 4)]; g.fillRect(x, 256 - h, w, h); g.fillStyle = "rgba(36,23,38,0.25)"; for (let y = 256 - h + 10; y < 240; y += 22) g.fillRect(x + 8, y, w - 16, 6); }
  g.fillStyle = "#6f9a5a"; g.fillRect(0, 236, 2048, 20);
});
const vertSign = (k: string, txt: string, bg: string) => ctex("vs" + k, 128, 512, (g) => {
  g.fillStyle = INK; g.fillRect(0, 0, 128, 512); g.fillStyle = bg; g.fillRect(8, 8, 112, 496); g.fillStyle = "#fff6e0"; g.textAlign = "center"; g.textBaseline = "middle";
  g.font = '900 84px "Noto Sans CJK JP","Noto Sans CJK TC",sans-serif'; [...txt].forEach((c, i) => g.fillText(c, 64, 70 + i * 112));
});
const fenetre = () => ctex("fenetre", 512, 256, (g, r) => {
  g.fillStyle = "#bfe3fa"; g.fillRect(0, 0, 512, 256);
  for (let i = 0; i < 14; i++) { const x = r() * 512, w = 30 + r() * 60, h = 60 + r() * 150; g.fillStyle = ["#d9d2c4", "#c4cfdb", "#e8dccb"][Math.floor(r() * 3)]; g.fillRect(x, 256 - h, w, h); g.fillStyle = "rgba(36,23,38,0.2)"; for (let y = 256 - h + 8; y < 250; y += 18) g.fillRect(x + 6, y, w - 12, 5); }
  g.fillStyle = INK; g.fillRect(0, 0, 512, 10); g.fillRect(0, 246, 512, 10); g.fillRect(0, 0, 10, 256); g.fillRect(502, 0, 10, 256); g.fillRect(251, 0, 10, 256);
});

// ---------------- dessins 2D ----------------
const JP = '"Noto Sans CJK JP","Noto Sans CJK TC",sans-serif';
const rond = (txt: string, col: string, size = 170) => (p: Pen) => { p.ell(150, 150, 130, 130, col, 12); const g = p.g; g.fillStyle = "#fff"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = `900 ${size}px "Arial Black",sans-serif`; g.fillText(txt, 150, 160); };
const croix = (p: Pen) => { p.line([[40, 40], [260, 260]], "#ff4a4a", 40); p.line([[260, 40], [40, 260]], "#ff4a4a", 40); };
const bulle = (txt: string, size = 120, font = '"Arial Black",sans-serif') => (p: Pen) => { p.ell(150, 130, 135, 100, "#ffffff", 10); p.poly([[120, 215], [90, 285], [170, 222]], "#ffffff", 0); const g = p.g; g.fillStyle = INK; g.textAlign = "center"; g.textBaseline = "middle"; g.font = `900 ${size}px ${font}`; g.fillText(txt, 150, 135); };
const photo = (k: number) => (p: Pen) => { // photo de vacances
  p.poly([[20, 20], [380, 20], [380, 300], [20, 300]], "#ffffff", 10);
  const g = p.g; g.fillStyle = ["#8fd0f5", "#ffb27a", "#9fe0c8", "#c9b6ff"][k % 4]; g.fillRect(45, 45, 310, 200);
  if (k % 2 === 0) { p.poly([[70, 245], [200, 90], [330, 245]], "#5a6f9a", 6); p.poly([[165, 132], [200, 90], [235, 132], [215, 125], [200, 140], [185, 125]], "#ffffff", 4); }
  else { p.poly([[120, 245], [120, 130], [280, 130], [280, 245]], "#c0353a", 6); p.line([[90, 130], [310, 130]], INK, 16); p.line([[100, 160], [300, 160]], "#c0353a", 12); }
  p.ell(310, 80, 24, 24, "#ffe066", 4);
};
const boite = (col: string, band = "#fffaf0") => (p: Pen) => { // boîte d'omiyage emballée
  p.poly([[20, 40], [380, 40], [380, 200], [20, 200]], col, 10);
  p.poly([[160, 40], [240, 40], [240, 200], [160, 200]], band, 6);
  const g = p.g; g.fillStyle = INK; g.textAlign = "center"; g.textBaseline = "middle"; g.font = `900 46px ${JP}`; g.fillText("お土産", 200, 122);
};
const BCOLS = ["#c0353a", "#2a8f6a", "#3f6fb5", "#e08a1e", "#b5417a", "#7b5ac9"];
const manju = (p: Pen) => { // douceurs de la région
  for (const [x, y, c] of [[90, 190, "#c98a4a"], [210, 200, "#f4e2c8"], [150, 110, "#e9a3b8"]] as [number, number, string][]) { p.ell(x, y, 72, 52, c, 9); p.ell(x - 20, y - 20, 16, 9, "rgba(255,255,255,0.5)", 0); }
  const g = p.g; g.fillStyle = "#6b3e22"; g.font = `900 40px ${JP}`; g.textAlign = "center"; g.fillText("饅", 90, 205);
};
const emballes = (p: Pen) => { // petits sachets individuels
  for (let i = 0; i < 6; i++) { const x = 70 + (i % 3) * 130, y = 90 + Math.floor(i / 3) * 130;
    p.poly([[x - 45, y - 32], [x + 45, y - 32], [x + 45, y + 32], [x - 45, y + 32]], ["#fffaf0", "#ffe9c2"][i % 2], 8);
    p.poly([[x - 45, y - 32], [x - 62, y - 42], [x - 62, y + 42], [x - 45, y + 32]], "#f0d9a0", 6); p.poly([[x + 45, y - 32], [x + 62, y - 42], [x + 62, y + 42], [x + 45, y + 32]], "#f0d9a0", 6);
    p.ell(x, y, 16, 16, BCOLS[i], 0); }
};
const gare = (p: Pen) => { // boutique de gare
  p.poly([[20, 20], [480, 20], [480, 90], [20, 90]], "#1f6fb2", 10);
  const g = p.g; g.fillStyle = "#fff"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = `900 52px ${JP}`; g.fillText("駅 ・ お土産", 250, 58);
  for (let i = 0; i < 9; i++) { const x = 40 + (i % 3) * 145, y = 110 + Math.floor(i / 3) * 62; p.poly([[x, y], [x + 130, y], [x + 130, y + 52], [x, y + 52]], BCOLS[i % 6], 6); p.poly([[x + 52, y], [x + 78, y], [x + 78, y + 52], [x + 52, y + 52]], "#fffaf0", 3); }
};
const valise = (p: Pen) => { // valise qui déborde
  p.poly([[60, 130], [340, 130], [340, 300], [60, 300]], "#3f6fb5", 10); p.line([[160, 130], [160, 300]], "#2c4f8a", 8); p.line([[240, 130], [240, 300]], "#2c4f8a", 8);
  for (let i = 0; i < 5; i++) { const x = 70 + i * 52, y = 40 + ((i * 37) % 60); p.poly([[x, y], [x + 70, y - 8], [x + 78, y + 40], [x + 8, y + 48]], BCOLS[i], 7); }
  p.poly([[60, 130], [340, 130], [350, 100], [50, 100]], "#5a86c9", 8);
};
const taxi = (p: Pen) => {
  p.poly([[20, 120], [130, 120], [180, 50], [420, 50], [470, 120], [580, 120], [580, 220], [20, 220]], "#f2c230", 10);
  p.poly([[195, 65], [300, 65], [300, 118], [160, 118]], "#7dd3fc", 6); p.poly([[315, 65], [410, 65], [450, 118], [315, 118]], "#7dd3fc", 6);
  p.poly([[260, 18], [340, 18], [340, 50], [260, 50]], "#fffaf0", 6); const g = p.g; g.fillStyle = INK; g.textAlign = "center"; g.textBaseline = "middle"; g.font = '900 28px "Arial Black",sans-serif'; g.fillText("TAXI", 300, 35);
  for (const x of [130, 470]) p.ell(x, 225, 40, 40, "#3a3f4b", 9);
};
const pigeon = (p: Pen) => {
  p.ell(150, 180, 95, 70, "#9aa3b5", 10); p.ell(80, 110, 48, 46, "#8a93a8", 9); p.poly([[34, 112], [6, 122], [36, 128]], "#f0a21e", 5);
  p.ell(70, 100, 9, 9, INK, 0); p.ell(100, 140, 30, 14, "#6fb59a", 0); p.poly([[230, 170], [295, 150], [280, 205]], "#7c859a", 8);
  p.line([[140, 245], [130, 285]], "#e0705a", 8); p.line([[175, 245], [180, 285]], "#e0705a", 8);
};
const fleches = (p: Pen) => { // qui doit à qui ?
  const g = p.g; for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + 0.4; p.stroke([[200 + 70 * Math.cos(a), 150 + 70 * Math.sin(a)], [200 + 140 * Math.cos(a + 0.9), 150 + 120 * Math.sin(a + 0.9)]], 14, BCOLS[i]); }
  g.fillStyle = INK; g.textAlign = "center"; g.textBaseline = "middle"; g.font = '900 140px "Arial Black",sans-serif'; g.fillText("?", 200, 160);
};

// ---------------- monde ----------------
let vitreTex: THREE.Texture | null = null;
const build = (root: THREE.Group) => {
  const b = new Batch(), nc = new Batch();
  // ===== TRAIN (x = 0) =====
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
    // boîtes de gâteaux empilées sur les bancs et sous les filets
    for (let z = -9; z <= 3; z += 0.55) { const k = Math.abs(Math.round(z * 7)) % 6; b.add(box(s * 1.3, 0.45, z, 0.5, 0.16 + (k % 3) * 0.08, 0.42), mat("bt" + k, { color: BCOLS[k] })); b.add(box(s * 1.42, 2.0, z, 0.32, 0.14, 0.4), mat("bt" + ((k + 2) % 6), { color: BCOLS[(k + 2) % 6] })); }
  }
  for (let z = -10; z <= 10; z += 2.5) nc.add(box(0, 2.38, z, 0.6, 0.06, 1.6), glow("neon", "#fff8e8", 1.4));
  vitreTex = paysage(); vitreTex.wrapS = THREE.RepeatWrapping; vitreTex.repeat.set(1.5, 1);
  for (const s of [-1, 1]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(22, 1.0), new THREE.MeshBasicMaterial({ map: vitreTex, fog: false })); m.position.set(s * 1.59, 1.45, 0); m.rotation.y = -s * Math.PI / 2; root.add(m); }
  // ===== BUREAU (x = -40) =====
  nc.add(box(BX, -0.2, -2, 14, 0.2, 16), mat("bsol", () => ({ map: sol("b", "#cfc6b6", "#a89f90") })));
  nc.add(box(BX, 0, -3.2, 14, 3.4, 0.2), mat("bmur", { color: "#f3ead8" }));
  for (const dx of [-2.6, 0, 2.6]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 1.1), new THREE.MeshBasicMaterial({ map: fenetre(), fog: false })); m.position.set(BX + dx, 1.9, -3.08); root.add(m); }
  for (const dx of [-1.9, 0.1, 2.1]) {
    b.add(box(BX + dx, 0, -1.9, 1.5, 0.74, 0.8), mat("bureau", { color: "#c9a77c" }));
    b.add(box(BX + dx + 0.2, 0.74, -2.05, 0.5, 0.36, 0.05), mat("ecran", { color: "#2a2e3a" }));
    b.add(box(BX + dx - 0.4, 0.74, -1.8, 0.24, 0.24, 0.24), mat("dossiers", { color: "#e8e1d0" }));
  }
  b.add(box(BX - 4.5, 0, -2.6, 0.6, 1.9, 0.6), mat("armoire", { color: "#9aa3b5" }));
  // ===== RUE (x = 40) =====
  nc.add(box(RX, -0.2, -10, 30, 0.2, 60, 3), mat("pave", () => ({ map: sol("p", "#d9cdb8", "#8f8676") })));
  nc.add(box(RX, -0.18, -10, 3.2, 0.2, 60), mat("route", () => ({ map: sol("r", "#c46a4e", "#8a4434") })));
  const murs = ["#f2c6a0", "#bfe0c4", "#fff0b8", "#c9dcff", "#f7c8d0", "#e3d0ff"];
  const signes: [string, string][] = [["お土産", "#c0353a"], ["寿司", "#1f6fb2"], ["駅", "#e08a1e"], ["本屋", "#2a8f6a"], ["喫茶", "#b5417a"], ["和菓子", "#3a5fb0"]];
  for (const s of [-1, 1]) for (let i = 0; i < 6; i++) {
    const z = 6 - i * 5.2, h = 4.2 + ((i * 7 + (s > 0 ? 3 : 0)) % 4) * 0.6, x = RX + s * 5.2, c = murs[(i + (s > 0 ? 2 : 0)) % 6];
    b.add(box(x, 0, z, 3.2, h, 4.8), mat("m" + c, { color: c }));
    b.add(box(x, h, z, 3.8, 0.3, 5.3), mat("toit", { color: "#3a3f4b" }));
    nc.add(box(x - s * 1.62, 0.1, z, 0.06, 2.0, 2.2), mat("vitrine", { color: "#7fb3d1" }));
    b.add(box(x - s * 1.7, 2.3, z, 0.5, 0.06, 3.6), mat("auvent" + (i % 2), { color: i % 2 ? "#c0353a" : "#2e6e8e" }));
    const [txt, bg] = signes[(i + (s > 0 ? 3 : 0)) % 6]; const sg = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.8, 0.45), new THREE.MeshBasicMaterial({ map: vertSign(txt, txt, bg), fog: false })); sg.position.set(x - s * 1.9, 3.4, z + 1.6); sg.rotation.y = Math.PI / 2; root.add(sg);
    nc.add(cyl(x - s * 1.85, 2.6, z - 1.6, 0.18, 0.4, 12), glow("lant" + (i % 2), i % 2 ? "#ffefd0" : "#ff6a4a", 1.2));
  }
  // étal d'omiyage (étape 1), derrière le vendeur
  b.add(box(RX + 1.35, 0, -1.3, 1.6, 0.9, 0.7), mat("etal", { color: "#8a5a3a" }));
  for (let i = 0; i < 12; i++) b.add(box(RX + 0.75 + (i % 4) * 0.4, 0.9 + Math.floor(i / 4) * 0.17, -1.3, 0.34, 0.15, 0.5), mat("bt" + (i % 6), { color: BCOLS[i % 6] }));
  for (let z = 4; z > -24; z -= 6) nc.add(rod([RX - 3.4, 3.6, z], [RX + 3.4, 3.6, z], 0.01), mat("fil", { color: "#333" }));
  b.build(root); nc.build(root, false);

  // ---------------- mise en scène ----------------
  return (t: number, f: number, api: Stage, s: Shot) => {
    if (vitreTex) vitreTex.offset.x = (t * 0.35) % 1;
    const between = (a: number, c: number) => t >= a && t < c;
    const lerpT = (a: number, c: number, v0: number, v1: number) => mix(v0, v1, ss(ramp(t, a, c)));
    const pers = (o: Outfit, key: string, x: number, z: number, facing: -1 | 0 | 1, expr: any, seed: number, extra: any = {}) =>
      api.person({ o, okey: key, x, z, seed, view: "front", front: { facing, look: 0.8 * facing, expr, mode: "stand", ...extra } });
    const card = (key: string, draw: (p: Pen) => void, x: number, y: number, z: number, W: number, H: number, t0: number, w = 300, h = 300, roll = 0) => {
      const k = pop(ramp(t, t0, t0 + 0.3)); if (k > 0) api.card({ key, w, h, draw, x, y, z, W: W * k, H: H * k, roll });
    };
    const pile = (key: string, n: number, x: number, z: number, t0: number, y0 = 1.0) => { // pile de boîtes tenue dans les bras
      for (let k = 0; k < n; k++) card(key + k, boite(BCOLS[k % 6]), x + (k % 2 ? 0.03 : -0.03), y0 + 0.16 * k, z, 0.36, 0.16, t0 + 0.08 * k, 400, 220);
    };

    // ===== BUREAU : intro et boucle =====
    const auBureau = t < T.e1 - 0.1 || t >= T.surtout - 0.1;
    if (auBureau) {
      const fin = t >= T.surtout - 0.1;
      const coll = (fin || t < T.err) ? "smile" : t < T.jap ? "stern" : t < T.etapes ? "grin" : "neutral";
      pers(SALARYMAN, "sal", BX + 0.4, -0.2, -1, coll, 7, { tilt: !fin && between(T.reg, T.jap) ? -15 : 0 });
      pers(PASSANTS[1], "col1", BX + 1.0, -0.8, -1, coll, 11, { tilt: !fin && between(T.reg, T.jap) ? -15 : 0 });
      pers(PASSANTS[3], "col2", BX - 0.05, -1.1, -1, t > T.beauc && t < T.err ? "dazed" : coll, 12);
      const yExpr = fin ? "smile" : t < T.plup ? "smile" : t < T.err ? "laugh" : t < T.jap ? "nervous" : t < T.etapes ? "shock" : "proud";
      pers(YUKI, "yuki", BX - 0.55, 0.3, 1, yExpr, 2, { arms: !fin && between(T.plup, T.err) ? "point" : undefined });
      if (t < T.err || fin) card("valise0", valise, BX - 1.05, 0.38, 0.5, 0.45, 0.42, 0, 400, 320);
      if (!fin) {
        if (between(T.photos - 0.1, T.err)) { const n = t < T.beauc ? 1 : 1 + Math.min(5, Math.floor((t - T.beauc) / 0.25)); for (let k = 0; k < n; k++) card("ph" + k, photo(k), BX - 0.7 + ((k * 0.43) % 1.2), 1.95 + ((k * 0.31) % 0.4), 0.6 + k * 0.02, 0.5, 0.4, (k === 0 ? T.photos - 0.1 : T.beauc + 0.25 * (k - 1)), 400, 320, (k % 3 - 1) * 0.12); }
        if (between(T.err, T.reg)) card("croix", croix, BX - 0.55, 1.95, 0.5, 0.4, 0.4, T.err);
        if (between(T.vides - 0.15, T.jap)) [0, 1].forEach((i) => card("q" + i, bulle("?"), BX + 0.35 + i * 0.6, 1.85 - i * 0.05, 0.2 - i * 0.6, 0.36, 0.36, T.vides - 0.15 + i * 0.15));
        if (between(T.jap, T.douc)) card("boite", boite("#c0353a"), BX + 0.15, 1.95, 0.8, 0.8, 0.44, T.jap + 0.3, 400, 220);
        if (between(T.douc, T.emb)) card("manju", manju, BX + 0.15, 1.95, 0.8, 0.7, 0.6, T.douc);
        if (between(T.emb, T.gares)) card("emb", emballes, BX + 0.15, 1.95, 0.8, 0.8, 0.6, T.emb, 400, 300);
        if (between(T.gares, T.etapes)) card("gare", gare, BX + 0.15, 1.95, 0.8, 0.9, 0.6, T.gares, 500, 330);
        if (between(T.etapes, T.e1)) [["1", "#3f6fb5"], ["2", "#2a8f6a"], ["3", "#c0353a"]].forEach(([n, c], i) => card("num" + n, rond(n, c), BX - 0.33 + i * 0.48, 2.0, 0.6, 0.3, 0.3, T.etapes + 0.15 * i));
      }
    }
    // ===== RUE : rues des étapes 1, 2 et 3, puis fin =====
    const enRue = t >= T.e1 - 0.1 && t < T.trains - 0.1 || between(T.toi - 0.1, T.surtout - 0.1);
    if (enRue && t < T.japon - 0.1) for (let i = 0; i < 4; i++) { const z = -6 - i * 2.3, x = RX + (i % 2 ? 1.0 : -1.2), w = ((t * 0.5 + i * 0.37) % 1);
      api.person({ o: PASSANTS[i % 6], okey: "f" + i, x, z: z + (i % 2 ? 1 : -1) * (w * 2 - 1), seed: 30 + i, dir: [0, i % 2 ? 1 : -1], side: { expr: "neutral", mode: "march", phase: t * 1.1 + i, stride: 0.7 } }); }
    // étape 1 : la boutique
    if (between(T.e1 - 0.1, T.e2 - 0.1)) {
      pers(CHEF_V, "vendeur", RX + 1.05, -0.7, -1, t < T.pdp ? "grin" : "laugh", 40, { arms: t > T.e1 + 0.8 ? "rub" : undefined });
      const gros = t >= T.porte + 0.2;
      const n = t < T.e1 + 0.9 ? 0 : t < T.patron ? 3 : t < T.pdp ? 4 : 6;
      pers(gros ? YUKI_GROS : YUKI, "yuki" + (gros ? "g" : ""), RX - 0.25, 0.2, 1, t < T.pdp ? "proud" : t < T.valise ? "nervous" : t < T.porte ? "shock" : "flat", 2, { arms: n > 0 && t < T.valise ? "hold" : undefined });
      if (t < T.valise) pile("pile", n, RX + 0.0, 0.45, T.e1 + 0.9);
      if (t >= T.valise - 0.1) card("valise", valise, RX + 0.25, 0.45, 0.6, 0.6, 0.56, T.valise - 0.1, 400, 320);
      if (between(T.porte + 0.2, T.porte + 0.8)) api.card({ key: "pf" + Math.floor((t - T.porte) * 10), w: 500, h: 500, draw: (p) => fxBurst(p, (t - T.porte - 0.2) / 0.6), x: RX - 0.25, y: 1.0, z: 0.5, W: 1.2, H: 1.2 });
    }
    // étape 2 : la distribution
    if (between(T.e2 - 0.1, T.e3 - 0.1)) {
      const rendu = t >= T.cadeau;
      const yExpr = t < T.chacun ? "proud" : t < T.cadeau ? "laugh" : "shock";
      pers(YUKI, "yuki", RX - 0.6, 0.3, 1, yExpr, 2, { arms: t < T.cadeau ? "hold" : "cheeks" });
      if (t < T.chacun) pile("p2", Math.max(1, 4 - Math.floor((t - T.e2) / 1.2)), RX - 0.35, 0.55, T.e2 - 0.1);
      // le gardien, le taxi, le pigeon
      if (t < T.chacun) {
        if (t >= T.gard - 0.1) pers(GARDIEN, "gard", RX + 0.45, -0.1, -1, t < T.taxi ? "wow" : "smile", 50, { tilt: -20 });
        if (t >= T.taxi - 0.1) { card("taxi", taxi, RX + 1.3, 0.55, -1.3, 1.6, 0.8, T.taxi - 0.1, 600, 260); pers(TAXIMAN, "taxi", RX + 1.05, -0.6, -1, "grin", 51, { tilt: -15 }); }
        if (t >= T.pigeon - 0.1) card("pigeon", pigeon, RX + 0.25, 0.2, 0.5, 0.42, 0.42, T.pigeon - 0.1);
        if (t >= T.gard + 0.3) card("bg", boite(BCOLS[1]), RX + 0.25, 1.05, 0.1, 0.34, 0.16, T.gard + 0.3, 400, 220);
        if (t >= T.pigeon + 0.4) card("bp", boite(BCOLS[2]), RX + 0.25, 0.48, 0.55, 0.3, 0.14, T.pigeon + 0.4, 400, 220);
      } else {
        // tout le monde reçoit à deux mains, puis rend la pareille
        [[GARDIEN, 0.35, -0.3], [TAXIMAN, 0.95, -0.7], [PASSANTS[5], 1.5, -1.1], [PASSANTS[1], -0.3, -1.4]].forEach(([o, dx, z], i) => {
          pers(o as Outfit, "r" + i, RX + (dx as number), z as number, -1, rendu ? "sly" : "smile", 60 + i, { tilt: rendu ? 0 : -30, arms: "hold" });
          card("rb" + i, boite(BCOLS[(i + 3) % 6]), RX + (dx as number) - 0.15, rendu ? 1.25 : 0.95, (z as number) + 0.3, 0.34, 0.16, T.chacun + 0.2 * i, 400, 220);
        });
        if (t >= T.merci) card("bmerci", bulle("ありがとう", 46, JP), RX + 1.1, 2.05, -0.4, 0.5, 0.42, T.merci);
        if (rendu) for (let k = 0; k < 7; k++) { const tk = T.cadeau + 0.35 + 0.18 * k, a = ramp(t, tk, tk + 0.5);
          if (a > 0) card("vol" + k, boite(BCOLS[k % 6]), RX + mix(1.3 - (k % 3) * 0.4, -0.6 + ((k % 3) - 1) * 0.2, ss(a)), mix(1.5, 0.9 + 0.16 * k, ss(a)), 0.7, 0.34, 0.16, tk, 400, 220, (1 - a) * 0.8); }
      }
    }
    // étape 3 : repartir, revenir
    if (between(T.e3 - 0.1, T.japon - 0.1)) {
      const pos = t < T.reviens ? lerpT(T.repart, T.reviens, RX - 0.3, RX + 0.6) : RX + 0.6 * Math.sin((t - T.reviens) * 2.2);
      const fac = (t < T.reviens ? 1 : Math.cos((t - T.reviens) * 2.2) > 0 ? 1 : -1) as -1 | 1;
      api.person({ o: YUKI, okey: "yuki", x: pos, z: 0.4, seed: 2, view: "front", front: { facing: fac, expr: t < T.repart ? "nervous" : "flat", mode: t < T.repart ? "stand" : "stroll", phase: t * 1.6 } });
      card("valy", valise, pos - fac * 0.35, 0.3, 0.55, 0.42, 0.4, T.e3, 400, 320);
      if (t >= T.reviens - 0.1) [0, 1].forEach((i) => { const px = RX - 0.6 * Math.sin((t - T.reviens) * 2.2 + i) + 0.3 * i, fi = (Math.cos((t - T.reviens) * 2.2 + i) > 0 ? -1 : 1) as -1 | 1;
        api.person({ o: [SALARYMAN, PASSANTS[1]][i], okey: "c" + i, x: px, z: -0.8 - i * 0.7, seed: 7 + i * 4, view: "front", front: { facing: fi, expr: "flat", mode: "stroll", phase: t * 1.6 + i } });
        card("valc" + i, valise, px - fi * 0.35, 0.3, -0.65 - i * 0.7, 0.4, 0.38, T.reviens - 0.1 + 0.2 * i, 400, 320); });
    }
    // tout le Japon en voyage
    if (between(T.japon - 0.1, T.trains - 0.1)) {
      for (let i = 0; i < 9; i++) { const dirx = i % 2 ? 1 : -1, z = 3 - i * 1.1, x = RX + dirx * (((t * 0.35 + i * 0.29) % 1) * 3.6 - 1.8);
        const o = i === 0 ? YUKI : PASSANTS[i % 6];
        api.person({ o, okey: "j" + i, x, z, seed: 100 + i, view: "front", front: { facing: dirx as -1 | 1, expr: "dazed", mode: "stroll", phase: t * 1.4 + i } });
        card("vj" + i, valise, x - dirx * 0.33, 0.28, z + 0.15, 0.38, 0.36, T.japon - 0.1 + 0.05 * i, 400, 320); }
    }
    // ===== TRAIN : débordé de gâteaux =====
    if (between(T.trains - 0.1, T.toi - 0.1)) {
      const sp = [[-1.15, -2.2, 0], [-1.15, 1.6, 1], [1.15, -0.6, 2], [1.15, 1.7, 3], [1.15, -3.4, 4], [-1.15, -4.6, 5]] as const;
      sp.forEach(([x, z, v], i) => { api.person({ o: PASSANTS[v], okey: "p" + i, x, z, seed: 10 + i, view: "front", front: { expr: t > T.qui ? "dazed" : "nervous", mode: "sit", facing: x > 0 ? -1 : 1, arms: "hold" } });
        pile("tp" + i, 3, x + (x > 0 ? -0.2 : 0.2), z + 0.3, T.trains - 0.1 + 0.1 * i, 0.75); });
      pers(YUKI, "yuki", 0.1, 0.2, 0, t > T.qui ? "dazed" : "nervous", 2, { arms: "hold" });
      pile("ty", 3, 0.1, 0.45, T.trains, 0.78);
      if (t >= T.qui) card("fl", fleches, 0, 2.0, 0.3, 0.8, 0.6, T.qui, 400, 300);
    }
    // ===== FIN =====
    if (between(T.toi - 0.1, T.surtout - 0.1)) {
      api.person({ o: YUKI, okey: "yuki", x: RX, z: 3.2, seed: 2, front: { expr: t < T.abo ? "grin" : "laugh", mode: "stand", arms: t >= T.abo ? "up" : "point", wave: t >= T.abo ? t * 3 : undefined } });
      if (t < T.abo) [["1", "#3f6fb5"], ["2", "#2a8f6a"], ["3", "#c0353a"]].forEach(([n, c], i) => card("n" + n, rond(n, c), RX - 0.5 + i * 0.5, 2.12, 3.0, 0.22, 0.26, T.toi + 0.15 * i));
    }
  };
};
const CHEF_V: Outfit = { jacket: "#f4f1ea", pants: "#3b3f52", boots: INK, hat: "cap", cap: "#c0353a", skin: "#f5c9a0", build: "stout", glasses: true } as Outfit;

export const OMIYAGE: ShortDef = {
  id: "Omiyage", frames: END, shots: SHOTS, words: words as any, audio: "omiyage/mix.wav",
  moods: { rue, bureau, interdit, soir }, sun: [0.5, 0.8, 0.5], build,
  light: [
    { f: 0, mood: "bureau" }, { f: F(T.err), mood: "interdit", dur: 5 }, { f: F(T.jap), mood: "bureau", dur: 10 },
    { f: F(T.e1 - 0.08), mood: "rue" }, { f: F(T.cadeau), mood: "interdit", dur: 8 }, { f: F(T.e3 - 0.08), mood: "rue" },
    { f: F(T.japon - 0.08), mood: "soir" }, { f: F(T.trains - 0.08), mood: "bureau" }, { f: F(T.toi - 0.08), mood: "rue", dur: 10 }, { f: F(T.surtout - 0.08), mood: "bureau" },
  ],
  titles: [
    { a: 0, b: F(T.err), txt: "SI TU RENTRES\nDE VACANCES…", size: 100 },
    { a: F(T.err), b: F(T.jap - 0.1), txt: "ERREUR !", col: "rouge" },
    { a: F(T.jap), b: F(T.etapes - 0.1), txt: "LA VRAIE RÈGLE", col: "vert" },
    { a: F(T.etapes), b: F(T.e1), txt: "3 ÉTAPES" },
    { a: F(T.e1), b: F(T.e1 + 2.2), txt: "ÉTAPE 1" },
    { a: F(T.e2), b: F(T.e2 + 2.2), txt: "ÉTAPE 2" },
    { a: F(T.cadeau), b: F(T.e3 - 0.1), txt: "OH NON…", col: "rouge" },
    { a: F(T.e3), b: F(T.e3 + 2.2), txt: "ÉTAPE 3" },
    { a: F(T.japon), b: F(T.trains - 0.1), txt: "TOUT LE JAPON\nEN VOYAGE", size: 96 },
    { a: F(T.toi), b: F(T.abo), txt: "1, 2 OU 3 ?" },
    { a: F(T.abo), b: F(T.surtout), txt: "ABONNE-TOI !", col: "rouge" },
  ],
};
