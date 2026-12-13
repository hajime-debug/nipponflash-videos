// NipponFlash — « Les oshiya » (oshiya) : format TUTO ABSURDE en 3 étapes, moteur toon, mode gratuit (modèle : omiyage.tsx).
// Voix : studio/stories/oshiya.py (OmniVoice) ; fait réel et sources dans ce même .py. Lieux : QUAI (x = -40, origine), RUE (x = 40).
import * as THREE from "three";
import { ShortDef, Shot, Stage, FPS, sayer, ss, pop, ramp, mix, Mood } from "../moteur/engine";
import { Batch, box, cyl, rod, ctex, mat, glow } from "../moteur/geo";
import { LIGHTS } from "../moteur/look/lights";
import { YUKI, SALARYMAN, Pen, INK, fxBurst, Outfit, SKINS, mix as cmix } from "../moteur/toon";
import { GRADES } from "../moteur/look/grade";
import words from "./oshiya-words.json";

const say = sayer(words as any);
const F = (t: number) => Math.round(t * FPS);
const T = {
  si: say("Si tu veux"), plup: say("la plupart"), poli: say("Poliment"), heures: say("Pendant des"), err: say("Mais c'est une"), reg: say("Regarde"),
  pointe: say("Aux heures"), appelle: say("On les appelle"), gants: say("En gants"), portes: say("Pour que les"), metier: say("Et ce métier"), etapes: say("Donc, il y a"),
  e1: say("Premièrement"), respire: say("Respire"), pousse1: say("Les pousseurs"), plat: say("tu deviens"), sac: say("Ton sac"),
  e2: say("Deuxièmement"), mets: say("Mets des"), voisin: say("Pousse ton"), sien: say("Ton voisin"), pardon: say("Tout le monde dit"), quai: say("Mais le quai"),
  e3: say("Troisièmement"), pquai: say("Pousse le quai"), gare: say("Puis la gare"), quartier: say("Puis tout le"), pp: say("poussent les pousseurs"),
  japon: say("Bientôt"), enfin: say("Et les portes"), toi: say("Toi, tu t'arrêtes"), abo: say("Abonne-toi"), surtout: say("Et surtout"),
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
const OSHIYA: Outfit = { jacket: "#24365e", pants: "#24365e", boots: INK, hat: "cap", cap: "#24365e", shirt: "#f1efe6", tie: "#c0353a", buttons: "#e8c45a", skin: SKINS[1] } as Outfit;
const OSHIYA2: Outfit = { ...OSHIYA, skin: SKINS[0], build: "stout" } as Outfit;
const YUKI_OSHI: Outfit = { ...YUKI, hat: "cap", cap: "#24365e" } as Outfit;

// ---------------- ambiances ----------------
const D = LIGHTS.day;
const quaiM: Mood = { L: { ...D, lit: [1.5, 1.46, 1.38], shade: [0.44, 0.45, 0.54], lift: [0.05, 0.05, 0.09], sideK: 0.86, fogNear: 40, fogFar: 200, fog: "#dfe6ee", charTint: [1, 0.99, 0.97] }, sat: 1.1 };
const interdit: Mood = { L: { ...D, lit: [1.45, 0.82, 0.78], shade: [0.34, 0.16, 0.2], lift: [0.08, 0.03, 0.05], sideK: 0.8, fogNear: 30, fogFar: 120, fog: "#5a1e28", charTint: [1.0, 0.8, 0.78], charShade: 0.8, sideTint: [1.0, 0.75, 0.75] }, sat: 1.15, sky: ["#7a2030", "#6a1c2a", "#561624", "#44121e", "#300c16"], grade: GRADES.golden };
const rue: Mood = { L: { ...D }, sat: 1.12 };
const soir: Mood = { L: { ...D, lit: [1.5, 1.15, 0.9], shade: [0.4, 0.3, 0.42], lift: [0.07, 0.04, 0.08], fog: "#f0b890", fogNear: 40, fogFar: 160 }, sat: 1.2, sky: ["#ffb070", "#ff9a6a", "#e07a7a", "#9a5a8a", "#4a3a6a"], grade: GRADES.golden };

// ---------------- plans ----------------
const QX = -40, RX = 40;
const shot = (a: number, b: number, s: Omit<Shot, "a" | "b">): Shot => ({ a, b, ...s });
const ouv = { pos: [QX + 0.1, 1.5, 5.4] as [number, number, number], look: [QX + 0.1, 1.2, -0.6] as [number, number, number], fov: 46 };
const SHOTS: Shot[] = [
  // intro sur le quai
  shot(0, F(T.err - 0.08), { from: { ...ouv, pos: [QX + 0.15, 1.55, 5.8] }, to: { ...ouv, pos: [QX + 0.05, 1.5, 5.0], fov: 45 }, blur: 3, focus: [QX, 1.2, 0] }),
  shot(F(T.err - 0.08), F(T.pointe - 0.08), { from: { pos: [QX - 0.4, 1.45, 4.2], look: [QX - 0.3, 1.2, -0.6], fov: 44 }, to: { pos: [QX - 0.4, 1.45, 3.7], look: [QX - 0.3, 1.15, -0.6], fov: 43 }, glide: 10, blur: 4, kicks: [F(T.err) + 3] }),
  shot(F(T.pointe - 0.08), F(T.etapes - 0.08), { from: { ...ouv, pos: [QX + 0.1, 1.6, 5.6] }, to: { ...ouv, pos: [QX + 0.1, 1.6, 5.0], fov: 44 }, glide: 14, blur: 3, kicks: [F(T.portes) + 10] }),
  shot(F(T.etapes - 0.08), F(T.e1 - 0.08), { from: { ...ouv, pos: [QX + 0.1, 1.6, 5.2] }, to: { ...ouv, pos: [QX + 0.1, 1.6, 4.8] }, glide: 12, blur: 3 }),
  // étape 1 : dos en premier
  shot(F(T.e1 - 0.08), F(T.pousse1 - 0.08), { from: { pos: [QX + 0.1, 1.45, 4.6], look: [QX + 0.1, 1.2, -0.6], fov: 44 }, to: { pos: [QX + 0.1, 1.45, 4.0], look: [QX + 0.1, 1.2, -0.6], fov: 43 }, glide: 12, blur: 3 }),
  shot(F(T.pousse1 - 0.08), F(T.e2 - 0.08), { from: { pos: [QX + 0.1, 1.4, 3.9], look: [QX + 0.1, 1.15, -0.8], fov: 44 }, to: { pos: [QX + 0.05, 1.4, 3.5], look: [QX + 0.05, 1.1, -0.8], fov: 43 }, glide: 10, blur: 4, kicks: [F(T.plat) + 3, F(T.sac) + 20] }),
  // étape 2 : devenir pousseur
  shot(F(T.e2 - 0.08), F(T.quai - 0.08), { from: { pos: [QX + 0.3, 1.5, 5.6], look: [QX + 0.3, 1.2, -0.3], fov: 46 }, to: { pos: [QX + 0.4, 1.5, 5.0], look: [QX + 0.4, 1.2, -0.3], fov: 46 }, glide: 12, blur: 3, kicks: [F(T.voisin) + 4] }),
  shot(F(T.quai - 0.08), F(T.e3 - 0.08), { from: { pos: [QX + 0.3, 2.6, 9.5], look: [QX, 1.0, 0.5], fov: 50 }, to: { pos: [QX + 0.3, 2.4, 8.6], look: [QX, 1.0, 0.5], fov: 50 }, blur: 2 }),
  // étape 3 : pousser la ville
  shot(F(T.e3 - 0.08), F(T.pp - 0.08), { from: { pos: [RX + 0.2, 1.7, 7.0], look: [RX, 1.2, -1], fov: 48 }, to: { pos: [RX + 0.1, 1.7, 6.0], look: [RX, 1.2, -1.5], fov: 48 }, blur: 3, kicks: [F(T.gare) + 3, F(T.quartier) + 3] }),
  shot(F(T.pp - 0.08), F(T.japon - 0.08), { from: { pos: [RX + 3.2, 1.6, 4.5], look: [RX, 1.1, 0], fov: 46 }, to: { pos: [RX + 2.8, 1.6, 4.0], look: [RX, 1.1, 0], fov: 46 }, blur: 3 }),
  // tout Tokyo dans un wagon
  shot(F(T.japon - 0.08), F(T.toi - 0.08), { from: { ...ouv, pos: [QX + 0.1, 1.7, 6.6], fov: 48 }, to: { ...ouv, pos: [QX + 0.1, 1.6, 5.2], fov: 46 }, blur: 3, kicks: [F(T.enfin) + 14] }),
  // fin
  shot(F(T.toi - 0.08), F(T.surtout - 0.08), { from: { pos: [RX + 0.25, 1.55, 6.6], look: [RX, 1.6, 3.2], fov: 42 }, to: { pos: [RX + 0.15, 1.55, 6.1], look: [RX, 1.62, 3.2], fov: 40 }, blur: 5 }),
  shot(F(T.surtout - 0.08), END, { from: { ...ouv, pos: [QX + 0.05, 1.5, 5.0] }, to: { ...ouv, pos: [QX + 0.15, 1.55, 5.8] }, blur: 3 }),
];

// ---------------- textures ----------------
const sol = (k: string, a: string, b: string) => ctex("sol" + k, 512, 512, (g, r) => { g.fillStyle = b; g.fillRect(0, 0, 512, 512); for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = [a, cmix(a, b, 0.15), cmix(a, "#ffffff", 0.08)][Math.floor(r() * 3)]; g.fillRect(x * 128 + 3, y * 128 + 3, 122, 122); } });
const vertSign = (k: string, txt: string, bg: string) => ctex("vs" + k, 128, 512, (g) => {
  g.fillStyle = INK; g.fillRect(0, 0, 128, 512); g.fillStyle = bg; g.fillRect(8, 8, 112, 496); g.fillStyle = "#fff6e0"; g.textAlign = "center"; g.textBaseline = "middle";
  g.font = '900 84px "Noto Sans CJK JP","Noto Sans CJK TC",sans-serif'; [...txt].forEach((c, i) => g.fillText(c, 64, 70 + i * 112));
});
const panneau = () => ctex("panneau", 512, 160, (g) => {
  g.fillStyle = INK; g.fillRect(0, 0, 512, 160); g.fillStyle = "#f4f4f0"; g.fillRect(8, 8, 496, 144); g.fillStyle = "#2a8f4a"; g.fillRect(8, 112, 496, 40);
  g.fillStyle = INK; g.textAlign = "center"; g.textBaseline = "middle"; g.font = '900 70px "Noto Sans CJK JP",sans-serif'; g.fillText("新宿", 256, 60);
  g.fillStyle = "#fff"; g.font = '900 30px "Arial Black",sans-serif'; g.fillText("SHINJUKU", 256, 133);
});

// ---------------- dessins 2D ----------------
const JP = '"Noto Sans CJK JP","Noto Sans CJK TC",sans-serif';
const rond = (txt: string, col: string, size = 170) => (p: Pen) => { p.ell(150, 150, 130, 130, col, 12); const g = p.g; g.fillStyle = "#fff"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = `900 ${size}px "Arial Black",sans-serif`; g.fillText(txt, 150, 160); };
const croix = (p: Pen) => { p.line([[40, 40], [260, 260]], "#ff4a4a", 40); p.line([[260, 40], [40, 260]], "#ff4a4a", 40); };
const bulle = (txt: string, size = 120, font = '"Arial Black",sans-serif') => (p: Pen) => { p.ell(150, 130, 135, 100, "#ffffff", 10); p.poly([[120, 215], [90, 285], [170, 222]], "#ffffff", 0); const g = p.g; g.fillStyle = INK; g.textAlign = "center"; g.textBaseline = "middle"; g.font = `900 ${size}px ${font}`; g.fillText(txt, 150, 135); };
const horloge = (a: number) => (p: Pen) => { p.ell(150, 150, 125, 125, "#fffaf0", 12); for (let i = 0; i < 12; i++) { const r = i * Math.PI / 6; p.line([[150 + 100 * Math.cos(r), 150 + 100 * Math.sin(r)], [150 + 112 * Math.cos(r), 150 + 112 * Math.sin(r)]], INK, 8); }
  p.line([[150, 150], [150 + 85 * Math.cos(a * 12 - 1.57), 150 + 85 * Math.sin(a * 12 - 1.57)]], INK, 10); p.line([[150, 150], [150 + 55 * Math.cos(a - 1.57), 150 + 55 * Math.sin(a - 1.57)]], "#c0353a", 14); p.ell(150, 150, 12, 12, INK, 0); };
const wagon = (p: Pen) => { // train bondé, visages écrasés aux vitres
  p.poly([[20, 60], [580, 60], [580, 260], [20, 260]], "#d9dde3", 10); p.poly([[20, 200], [580, 200], [580, 225], [20, 225]], "#2a8f4a", 0);
  for (let i = 0; i < 4; i++) { const x = 45 + i * 135; p.poly([[x, 85], [x + 110, 85], [x + 110, 185], [x, 185]], "#9fd3f0", 7);
    for (let j = 0; j < 3; j++) { p.ell(x + 22 + j * 33, 140 + (j % 2) * 10, 20, 24, SKINS[(i + j) % 3], 5); p.ell(x + 16 + j * 33, 136, 3, 3, INK, 0); p.ell(x + 28 + j * 33, 136, 3, 3, INK, 0); } }
  for (const x of [120, 480]) p.ell(x, 268, 26, 26, "#3a3f4b", 7);
};
const kanji = (txt: string, col: string) => (p: Pen) => { p.poly([[20, 30], [380, 30], [380, 270], [20, 270]], col, 12); const g = p.g; g.fillStyle = "#fff"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = `900 120px ${JP}`; g.fillText(txt, 200, 150); };
const gant = (p: Pen) => { p.ell(150, 170, 90, 100, "#ffffff", 10); for (let i = 0; i < 4; i++) p.ell(85 + i * 43, 70, 20, 48, "#ffffff", 8); p.ell(250, 170, 22, 50, "#ffffff", 8); };
const sepia = (p: Pen) => { // vieille photo : un pousseur d'autrefois
  p.poly([[20, 20], [380, 20], [380, 300], [20, 300]], "#f3e6cf", 10); const g = p.g; g.fillStyle = "#b99b74"; g.fillRect(45, 45, 310, 210);
  p.poly([[70, 255], [70, 90], [330, 90], [330, 255]], "#8a6f50", 5); for (let i = 0; i < 5; i++) p.ell(105 + i * 48, 150, 22, 26, "#d8c3a0", 5);
  p.ell(300, 205, 30, 34, "#d8c3a0", 5); p.poly([[270, 238], [330, 238], [340, 300], [260, 300]], "#5a4630", 5); p.ell(250, 225, 18, 18, "#ffffff", 4);
};
const sac = (p: Pen) => { p.poly([[50, 110], [250, 110], [260, 280], [40, 280]], "#c0353a", 10); p.line([[90, 110], [110, 40], [190, 40], [210, 110]], INK, 12); p.ell(150, 190, 20, 20, "#f0a21e", 5); };
const gareD = (p: Pen) => { // la gare entière
  p.poly([[20, 120], [480, 120], [480, 290], [20, 290]], "#e8dcc6", 10); p.poly([[10, 120], [250, 30], [490, 120]], "#c0353a", 10);
  for (let i = 0; i < 4; i++) p.poly([[50 + i * 110, 180], [120 + i * 110, 180], [120 + i * 110, 290], [50 + i * 110, 290]], "#7fb3d1", 6);
  const g = p.g; g.fillStyle = INK; g.textAlign = "center"; g.textBaseline = "middle"; g.font = `900 60px ${JP}`; g.fillText("駅", 250, 90);
};
const quartier = (p: Pen) => { for (let i = 0; i < 6; i++) { const x = 20 + i * 78, h = 110 + ((i * 53) % 120); p.poly([[x, 300 - h], [x + 70, 300 - h], [x + 70, 300], [x, 300]], ["#f2c6a0", "#bfe0c4", "#c9dcff", "#f7c8d0", "#fff0b8", "#e3d0ff"][i], 7);
  for (let y = 300 - h + 15; y < 285; y += 28) p.poly([[x + 14, y], [x + 56, y], [x + 56, y + 14], [x + 14, y + 14]], "#7fb3d1", 3); } };
const tokyo = (p: Pen) => { // tout Tokyo dans le wagon
  p.poly([[20, 40], [580, 40], [580, 260], [20, 260]], "#d9dde3", 10);
  const g = p.g; g.save(); g.beginPath(); g.rect(40, 60, 520, 180); g.clip(); g.fillStyle = "#9fd3f0"; g.fillRect(40, 60, 520, 180);
  for (let i = 0; i < 9; i++) { const x = 40 + i * 60, h = 90 + ((i * 47) % 90); g.fillStyle = ["#f2c6a0", "#bfe0c4", "#c9dcff", "#f7c8d0", "#fff0b8"][i % 5]; g.fillRect(x, 240 - h, 54, h); }
  g.fillStyle = "#c0353a"; g.beginPath(); g.moveTo(300, 70); g.lineTo(320, 240); g.lineTo(280, 240); g.closePath(); g.fill(); g.restore();
  g.fillStyle = INK; g.textAlign = "center"; g.font = `900 54px ${JP}`; g.fillText("東京", 300, 30 + 0);
};

// ---------------- monde ----------------
let porteG: THREE.Mesh | null = null, porteD: THREE.Mesh | null = null;
const build = (root: THREE.Group) => {
  const b = new Batch(), nc = new Batch();
  // ===== QUAI (x = -40) : quai devant (z > -1.2), wagon derrière =====
  nc.add(box(QX, -0.2, 3, 16, 0.2, 9), mat("qsol", () => ({ map: sol("q", "#c9c4b8", "#9d988c") })));
  nc.add(box(QX, -0.19, -0.55, 16, 0.2, 0.22), mat("ligne", { color: "#f2c230" }));
  // caisse du wagon : murs de part et d'autre de la porte (ouverture 1.4 m centrée sur QX)
  const W = (x: number, w: number) => { b.add(box(x, 0, -1.2, w, 2.0, 0.12), mat("caisse", { color: "#dfe3e8" })); b.add(box(x, 0.62, -1.13, w, 0.16, 0.02), mat("bande", { color: "#2a8f4a" })); };
  W(QX - 4.45, 6.7); W(QX + 4.45, 6.7);
  b.add(box(QX, 2.0, -1.2, 16, 0.6, 0.12), mat("caisseh", { color: "#dfe3e8" }));
  b.add(box(QX, 2.6, -1.9, 16, 0.12, 1.6), mat("toitw", { color: "#9aa3b5" }));
  for (const dx of [-2.4, 2.4]) nc.add(box(QX + dx, 1.05, -1.13, 1.3, 0.7, 0.02), mat("vitrew", { color: "#9fd3f0" }));
  // intérieur sombre du wagon
  nc.add(box(QX, -0.05, -2.3, 3.0, 0.1, 2.2), mat("isol", { color: "#6a6c78" }));
  nc.add(box(QX, 0, -3.4, 3.0, 2.6, 0.1), mat("ifond", { color: "#c9ccd4" }));
  for (const dx of [-0.6, 0.6]) b.add(rod([QX + dx, 0, -2.0], [QX + dx, 2.5, -2.0], 0.03), mat("inox", { color: "#c4ccd6" }));
  nc.add(box(QX, 2.45, -2.3, 2.4, 0.05, 0.4), glow("neon", "#fff8e8", 1.4));
  // portes coulissantes
  const pm = new THREE.MeshStandardMaterial({ color: "#d4d8de" });
  porteG = new THREE.Mesh(new THREE.BoxGeometry(0.7, 2.0, 0.06), pm); porteD = new THREE.Mesh(new THREE.BoxGeometry(0.7, 2.0, 0.06), pm);
  for (const m of [porteG, porteD]) { m.position.set(QX, 1.0, -1.08); root.add(m); }
  // piliers et panneau du quai
  for (const dx of [-3.2, 3.2]) b.add(box(QX + dx, 0, 1.6, 0.35, 3.2, 0.35), mat("pilier", { color: "#e8e4da" }));
  b.add(box(QX, 3.2, 1.6, 16, 0.2, 0.4), mat("poutre", { color: "#cfc8b8" }));
  const pn = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.44), new THREE.MeshBasicMaterial({ map: panneau(), fog: false })); pn.position.set(QX + 2.2, 2.75, 1.4); root.add(pn);
  // ===== RUE (x = 40) =====
  nc.add(box(RX, -0.2, -10, 30, 0.2, 60, 3), mat("pave", () => ({ map: sol("p", "#d9cdb8", "#8f8676") })));
  nc.add(box(RX, -0.18, -10, 3.2, 0.2, 60), mat("route", () => ({ map: sol("r", "#c46a4e", "#8a4434") })));
  const murs = ["#f2c6a0", "#bfe0c4", "#fff0b8", "#c9dcff", "#f7c8d0", "#e3d0ff"];
  const signes: [string, string][] = [["駅", "#2a8f4a"], ["寿司", "#1f6fb2"], ["新宿", "#e08a1e"], ["本屋", "#2a8f6a"], ["喫茶", "#b5417a"], ["電車", "#3a5fb0"]];
  for (const s of [-1, 1]) for (let i = 0; i < 6; i++) {
    const z = 6 - i * 5.2, h = 4.2 + ((i * 7 + (s > 0 ? 3 : 0)) % 4) * 0.6, x = RX + s * 5.2, c = murs[(i + (s > 0 ? 2 : 0)) % 6];
    b.add(box(x, 0, z, 3.2, h, 4.8), mat("m" + c, { color: c }));
    b.add(box(x, h, z, 3.8, 0.3, 5.3), mat("toit", { color: "#3a3f4b" }));
    nc.add(box(x - s * 1.62, 0.1, z, 0.06, 2.0, 2.2), mat("vitrine", { color: "#7fb3d1" }));
    b.add(box(x - s * 1.7, 2.3, z, 0.5, 0.06, 3.6), mat("auvent" + (i % 2), { color: i % 2 ? "#c0353a" : "#2e6e8e" }));
    const [txt, bg] = signes[(i + (s > 0 ? 3 : 0)) % 6]; const sg = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.8, 0.45), new THREE.MeshBasicMaterial({ map: vertSign(txt, txt, bg), fog: false })); sg.position.set(x - s * 1.9, 3.4, z + 1.6); sg.rotation.y = Math.PI / 2; root.add(sg);
    nc.add(cyl(x - s * 1.85, 2.6, z - 1.6, 0.18, 0.4, 12), glow("lant" + (i % 2), i % 2 ? "#ffefd0" : "#ff6a4a", 1.2));
  }
  for (let z = 4; z > -24; z -= 6) nc.add(rod([RX - 3.4, 3.6, z], [RX + 3.4, 3.6, z], 0.01), mat("fil", { color: "#333" }));
  b.build(root); nc.build(root, false);

  // ---------------- mise en scène ----------------
  return (t: number, f: number, api: Stage, s: Shot) => {
    const between = (a: number, c: number) => t >= a && t < c;
    const lerpT = (a: number, c: number, v0: number, v1: number) => mix(v0, v1, ss(ramp(t, a, c)));
    // portes : 1 = ouvertes ; elles se ferment après « se fermer », sur le sac, et à la fin
    const ferme = (a: number, c: number) => Math.min(ramp(t, a, a + 0.5), 1 - ramp(t, c, c + 0.5));
    const fermeture = Math.max(ferme(T.portes + 0.6, T.etapes - 0.3), ferme(T.sac + 0.9, T.e2 - 0.4), ferme(T.enfin + 0.2, T.toi + 5), t >= T.surtout - 0.1 ? 0 : 0);
    const ouvert = 1 - ss(fermeture);
    if (porteG && porteD) { porteG.position.x = QX - 0.35 - 0.72 * ouvert; porteD.position.x = QX + 0.35 + 0.72 * ouvert; }
    const pers = (o: Outfit, key: string, x: number, z: number, facing: -1 | 0 | 1, expr: any, seed: number, extra: any = {}, more: any = {}) =>
      api.person({ o, okey: key, x, z, seed, view: "front", ...more, front: { facing, look: 0.8 * facing, expr, mode: "stand", ...extra } });
    const card = (key: string, draw: (p: Pen) => void, x: number, y: number, z: number, W: number, H: number, t0: number, w = 300, h = 300, roll = 0) => {
      const k = pop(ramp(t, t0, t0 + 0.3)); if (k > 0) api.card({ key, w, h, draw, x, y, z, W: W * k, H: H * k, roll });
    };
    const foule = (n: number, expr: any, sq = 0.85) => { // passagers serrés dans le wagon (vus par la porte)
      for (let i = 0; i < n; i++) pers(PASSANTS[i % 6], "in" + i, QX - 0.5 + (i % 4) * 0.33, -1.6 - Math.floor(i / 4) * 0.35 - (i % 2) * 0.1, 0, expr, 20 + i, { tilt: ((i % 3) - 1) * 6 }, { sx: sq });
    };
    const surQuai = t < T.e3 - 0.1 || between(T.japon - 0.1, T.toi - 0.1) || t >= T.surtout - 0.1;

    // ===== QUAI : intro et boucle =====
    if (t < T.e1 - 0.1 || t >= T.surtout - 0.1) {
      const fin = t >= T.surtout - 0.1;
      foule(8, fin || t < T.err ? "nervous" : "dazed");
      const yExpr = fin ? "smile" : t < T.plup ? "smile" : t < T.poli ? "neutral" : t < T.err ? "dazed" : t < T.pointe ? "nervous" : t < T.etapes ? "shock" : "proud";
      pers(YUKI, "yuki", QX - 0.75, 0.5, 1, yExpr, 2, { arms: !fin && between(T.err, T.pointe) ? "cheeks" : undefined });
      if (!fin) {
        if (between(T.heures - 0.1, T.err)) card("horl", horloge((t - T.heures) * 3), QX - 0.75, 2.05, 0.6, 0.42, 0.42, T.heures - 0.1);
        if (between(T.err, T.reg)) card("croix", croix, QX - 0.75, 1.95, 0.6, 0.4, 0.4, T.err);
        if (between(T.reg, T.pointe)) card("wagon", wagon, QX - 0.2, 1.95, 0.6, 0.95, 0.5, T.reg, 600, 300);
        // les pousseurs
        if (t >= T.pointe - 0.1) {
          const pousse = between(T.gants, T.portes + 0.6);
          pers(OSHIYA, "osh1", QX + 0.95, -0.45, -1, t < T.gants ? "proud" : "stern", 40, { tilt: pousse ? -22 : 0, arms: pousse ? "hold" : undefined });
          if (between(T.appelle, T.metier)) card("kj", kanji("押し屋", "#24365e"), QX + 0.3, 2.05, 0.6, 0.7, 0.46, T.appelle, 400, 300);
          if (between(T.gants - 0.1, T.portes + 0.6)) [0, 1].forEach((i) => card("g" + i, gant, QX + 0.65 - i * 0.12, 1.05 + i * 0.1, -0.2, 0.16, 0.16, T.gants - 0.1));
          // un passager poussé dans le wagon
          const zP = lerpT(T.gants + 0.3, T.portes + 0.4, -0.5, -1.35);
          if (t < T.etapes) pers(PASSANTS[3], "pp", QX + 0.2, zP, 0, t < T.portes ? "shock" : "dazed", 31, {}, { sx: lerpT(T.gants + 0.3, T.portes + 0.4, 1, 0.8) });
          if (between(T.metier, T.etapes)) card("sep", sepia, QX + 0.05, 2.0, 0.6, 0.55, 0.45, T.metier, 400, 320);
        }
        if (between(T.etapes, T.e1)) [["1", "#3f6fb5"], ["2", "#2a8f6a"], ["3", "#c0353a"]].forEach(([n, c], i) => card("num" + n, rond(n, c), QX - 0.48 + i * 0.48, 2.0, 0.6, 0.3, 0.3, T.etapes + 0.15 * i));
      }
    }
    // ===== étape 1 : dos en premier =====
    if (between(T.e1 - 0.1, T.e2 - 0.1)) {
      foule(8, "dazed", 0.8);
      const z = lerpT(T.e1 + 0.5, T.respire, 0.4, -0.75);
      const gonfle = between(T.respire, T.pousse1) ? 1.18 : 1;
      const plat = t >= T.plat ? lerpT(T.plat, T.plat + 0.25, 1, 0.45) : 1;
      pers(YUKI, "yuki", QX, z, 0, t < T.respire ? "nervous" : t < T.pousse1 ? "stern" : t < T.plat ? "shock" : "flat", 2, { arms: gonfle > 1 ? "cheeks" : undefined }, { sx: gonfle * plat, sy: gonfle > 1 ? 1.06 : 1 });
      if (t >= T.pousse1 - 0.1) {
        const k = between(T.pousse1, T.sac + 0.9) ? 1 : 0;
        pers(OSHIYA, "osh1", QX + 0.62, -0.25, -1, "stern", 40, { tilt: k ? -28 : 0, arms: "hold" });
        pers(OSHIYA2, "osh2", QX - 0.62, -0.25, 1, "stern", 41, { tilt: k ? 28 : 0, arms: "hold" });
        [0, 1].forEach((i) => card("gg" + i, gant, QX + (i ? 0.32 : -0.32), 1.1, -0.05, 0.16, 0.16, T.pousse1));
      }
      if (between(T.plat, T.plat + 0.6)) api.card({ key: "pf" + Math.floor((t - T.plat) * 10), w: 500, h: 500, draw: (p) => fxBurst(p, (t - T.plat) / 0.6), x: QX, y: 1.0, z: -0.3, W: 1.2, H: 1.2 });
      if (t >= T.sac - 0.1) card("sac", sac, QX + 0.05 + 0.02 * Math.sin(t * 30) * ramp(t, T.sac + 0.9, T.sac + 1.1), 0.7, -0.9, 0.3, 0.3, T.sac - 0.1);
    }
    // ===== étape 2 : deviens pousseur =====
    if (between(T.e2 - 0.1, T.quai - 0.1)) {
      foule(8, "dazed", 0.8);
      // file de passagers que l'on pousse, en domino
      const chain = [[-0.6, -0.65], [-0.1, -0.35], [0.4, -0.05], [0.9, 0.25]];
      chain.forEach(([dx, z], i) => { const tk = T.voisin + 0.25 + 0.3 * i, pk = t >= T.sien ? ramp(t, tk, tk + 0.3) : i === 0 ? ramp(t, T.voisin + 0.2, T.voisin + 0.5) : 0;
        pers(PASSANTS[(i + 2) % 6], "v" + i, QX + dx - 0.25 * pk, z, -1, pk > 0 ? "shock" : "neutral", 70 + i, { tilt: -18 * pk });
        if (t >= T.pardon) card("pd" + i, bulle("すみません", 36, JP), QX + dx + 0.1, 2.0 + (i % 2) * 0.12, z + 0.3, 0.42, 0.34, T.pardon + 0.15 * i); });
      const yo = t >= T.mets ? YUKI_OSHI : YUKI;
      const yp = between(T.voisin, T.quai) ? 1 : 0;
      pers(yo, t >= T.mets ? "yukio" : "yuki", QX + 1.35, 0.6, -1, t < T.mets ? "proud" : t < T.pardon ? "stern" : "grin", 2, { tilt: -24 * yp, arms: t >= T.mets ? "hold" : undefined });
      if (t >= T.mets) [0, 1].forEach((i) => card("gy" + i, gant, QX + 1.15 - i * 0.12, 1.05 + i * 0.08, 0.85, 0.16, 0.16, T.mets + 0.2));
    }
    // quai toujours plein
    if (between(T.quai - 0.1, T.e3 - 0.1)) {
      foule(8, "dazed", 0.8);
      for (let i = 0; i < 18; i++) { const x = QX - 2.6 + (i % 6) * 1.05 + (Math.floor(i / 6) % 2) * 0.5, z = 0.1 + Math.floor(i / 6) * 0.9;
        pers(i === 8 ? YUKI_OSHI : PASSANTS[i % 6], "q" + i, x, z, 0, i === 8 ? "flat" : "dazed", 120 + i); }
      card("croixq", croix, QX + 0.1, 2.2, 1.5, 0.45, 0.45, T.quai + 0.8);
    }
    // ===== RUE : pousser le quai, la gare, le quartier =====
    if (between(T.e3 - 0.1, T.japon - 0.1)) {
      if (t < T.pp - 0.1) {
        const zz = -(t - T.e3) * 0.25;
        for (let i = 0; i < 5; i++) pers(i === 2 ? YUKI_OSHI : i % 2 ? OSHIYA : OSHIYA2, "r" + i, RX - 1.0 + i * 0.5, 0.6 + zz + (i % 2) * 0.2, 0, i === 2 ? "stern" : "stern", 80 + i, { arms: "up" });
        if (t >= T.pquai) card("cq", wagon, RX, 1.7 + 0, -1.4, 1.3, 0.65, T.pquai, 600, 300);
        if (t >= T.gare) card("cg", gareD, RX - 0.1, 2.5, -1.8, 1.3, 0.8, T.gare, 500, 300);
        if (t >= T.quartier) card("cqr", quartier, RX + 0.1, 3.3, -2.2, 1.6, 1.0, T.quartier, 500, 300);
      } else {
        // les pousseurs poussent les pousseurs : une file de profil, chacun penché sur le suivant
        for (let i = 0; i < 7; i++) { const x = RX - 1.8 + i * 0.55 + 0.06 * Math.sin(t * 6 + i);
          pers(i === 3 ? YUKI_OSHI : i % 2 ? OSHIYA : OSHIYA2, "pp" + i, x, 0.1 - i * 0.02, -1, i === 3 ? "grin" : "stern", 90 + i, { tilt: -26, arms: "hold" }); }
      }
    }
    // ===== tout Tokyo dans un seul wagon =====
    if (between(T.japon - 0.1, T.toi - 0.1)) {
      foule(8, "dazed", 0.7);
      card("tk", tokyo, QX, 1.15 + 0.03 * Math.sin(t * 9), -0.95, 1.25 * (t > T.enfin + 0.2 ? 0.9 : 1), 0.62, T.japon, 600, 280);
      [[OSHIYA, 0.95, -1], [OSHIYA2, -0.95, 1]].forEach(([o, dx, fc], i) => pers(o as Outfit, "ot" + i, QX + (dx as number), -0.3, fc as -1 | 1, "stern", 40 + i, { tilt: -(fc as number) * 26, arms: "hold" }));
      pers(YUKI_OSHI, "yukio", QX - 0.35, 0.7, 1, t < T.enfin + 0.5 ? "stern" : "laugh", 2, { arms: t > T.enfin + 0.5 ? "up" : "hold" });
    }
    // ===== FIN =====
    if (between(T.toi - 0.1, T.surtout - 0.1)) {
      api.person({ o: YUKI, okey: "yuki", x: RX, z: 3.2, seed: 2, front: { expr: t < T.abo ? "grin" : "laugh", mode: "stand", arms: t >= T.abo ? "up" : "point", wave: t >= T.abo ? t * 3 : undefined } });
      if (t < T.abo) [["1", "#3f6fb5"], ["2", "#2a8f6a"], ["3", "#c0353a"]].forEach(([n, c], i) => card("n" + n, rond(n, c), RX - 0.5 + i * 0.5, 2.12, 3.0, 0.22, 0.26, T.toi + 0.15 * i));
    }
    void surQuai;
  };
};

export const OSHIYA_SHORT: ShortDef = {
  id: "Oshiya", frames: END, shots: SHOTS, words: words as any, audio: "oshiya/mix.wav",
  moods: { rue, quai: quaiM, interdit, soir }, sun: [0.5, 0.8, 0.5], build,
  light: [
    { f: 0, mood: "quai" }, { f: F(T.err), mood: "interdit", dur: 5 }, { f: F(T.pointe), mood: "quai", dur: 10 },
    { f: F(T.quai - 0.08), mood: "interdit", dur: 8 }, { f: F(T.e3 - 0.08), mood: "rue" },
    { f: F(T.japon - 0.08), mood: "soir" }, { f: F(T.toi - 0.08), mood: "rue", dur: 10 }, { f: F(T.surtout - 0.08), mood: "quai" },
  ],
  titles: [
    { a: 0, b: F(T.err), txt: "SI LE TRAIN\nEST BONDÉ…", size: 100 },
    { a: F(T.err), b: F(T.pointe - 0.1), txt: "ERREUR !", col: "rouge" },
    { a: F(T.pointe), b: F(T.etapes - 0.1), txt: "LA VRAIE RÈGLE", col: "vert" },
    { a: F(T.etapes), b: F(T.e1), txt: "3 ÉTAPES" },
    { a: F(T.e1), b: F(T.e1 + 2.2), txt: "ÉTAPE 1" },
    { a: F(T.e2), b: F(T.e2 + 2.2), txt: "ÉTAPE 2" },
    { a: F(T.quai), b: F(T.e3 - 0.1), txt: "OH NON…", col: "rouge" },
    { a: F(T.e3), b: F(T.e3 + 2.2), txt: "ÉTAPE 3" },
    { a: F(T.japon), b: F(T.toi - 0.1), txt: "TOUT TOKYO\nDANS UN WAGON", size: 96 },
    { a: F(T.toi), b: F(T.abo), txt: "1, 2 OU 3 ?" },
    { a: F(T.abo), b: F(T.surtout), txt: "ABONNE-TOI !", col: "rouge" },
  ],
};
