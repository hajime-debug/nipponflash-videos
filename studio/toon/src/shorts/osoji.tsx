// NipponFlash — « Si tu veux faire le grand ménage au Japon » (ōsōji) : format TUTO ABSURDE en 3 étapes, moteur toon, mode gratuit.
// Voix : studio/stories/osoji.py (OmniVoice) ; fait réel et sources dans ce même .py. Lieux : SALON (origine), CHEZ LES VOISINS (x = 20), RUE (x = 40).
import * as THREE from "three";
import { ShortDef, Shot, Stage, FPS, sayer, ss, pop, ramp, mix, Mood } from "../moteur/engine";
import { Batch, box, cyl, ctex, mat, glow } from "../moteur/geo";
import { LIGHTS } from "../moteur/look/lights";
import { YUKI, SALARYMAN, Pen, INK, fxBurst, fxStars, Outfit, SKINS, KID, mix as cmix } from "../moteur/toon";
import { GRADES } from "../moteur/look/grade";
import words from "./osoji-words.json";

const say = sayer(words as any);
const F = (t: number) => Math.round(t * FPS);
const T = {
  si: say("Si tu"), plup: say("la plupart"), fen: say("Les fenetres"), err: say("Mais c'est une"), trop: say("Au printemps, au"),
  ici: say("Ici, le grand"), mais: say("Maisons, bureaux"), enf: say("Meme les enfants"), dieu: say("On accueille"), etapes: say("Donc, il y a"),
  e1: say("Premierement"), vitres: say("Les vitres"), frigo: say("Le frigo"), canape: say("Derriere le"), chaus: say("Tu retrouves"), mere: say("Ta maison brille"),
  e2: say("Deuxiemement"), salon: say("Leur salon"), balcon: say("Leur balcon"), chat: say("Leur chat"), pasd: say("Le chat n'est"), ressort: say("Il ressort"),
  e3: say("Troisiemement"), rues: say("Les rues"), trains: say("Les trains"), temples: say("Les temples"), fuji: say("Tu astiques"), escab: say("Il te faut"),
  d31: say("Le 31"), lun: say("Tout brille"),
  toi: say("Toi, tu"), abo: say("Abonne-toi"), surtout: say("Et surtout"),
};
const LAST = (words as any[])[(words as any[]).length - 1].b;
const END = F(LAST + 1.2);

// ---------------- personnages ----------------
const MERE: Outfit = { jacket: "#c25a7a", pants: "#3b3f52", boots: "#4a3426", hat: "hair", hair: "#2a1a14", longHair: "#2a1a14", skin: SKINS[0] } as Outfit;
const VOISIN: Outfit = { ...SALARYMAN, tie: "#c0353a", hair: "#3a2a20" } as Outfit;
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
const VX = 20, RX = 40;
const shot = (a: number, b: number, s: Omit<Shot, "a" | "b">): Shot => ({ a, b, ...s });
const large = { pos: [0, 1.5, 5.6] as [number, number, number], look: [0, 1.25, -0.5] as [number, number, number], fov: 46 };
const yukiP = (x: number) => ({ pos: [x, 1.4, 3.2] as [number, number, number], look: [x, 1.25, 0] as [number, number, number], fov: 44 });
const voisP = { pos: [VX, 1.5, 5.6] as [number, number, number], look: [VX, 1.3, -0.5] as [number, number, number], fov: 46 };
const rueP = { pos: [RX, 1.8, 8.0] as [number, number, number], look: [RX, 1.9, -1] as [number, number, number], fov: 50 };
const SHOTS: Shot[] = [
  // intro : Yuki attend le printemps
  shot(0, F(T.err - 0.08), { from: { ...large, pos: [0.1, 1.5, 6.0] }, to: { ...large, pos: [0.05, 1.45, 5.0], fov: 45 }, blur: 3, focus: [0, 1.2, 0.6] }),
  shot(F(T.err - 0.08), F(T.ici - 0.08), { from: yukiP(0.15), to: { ...yukiP(0.15), pos: [0.15, 1.4, 2.8], fov: 43 }, glide: 10, blur: 5, kicks: [F(T.err) + 3] }),
  // la vraie règle
  shot(F(T.ici - 0.08), F(T.etapes - 0.08), { from: { ...large, pos: [0.3, 1.55, 5.6] }, to: { ...large, pos: [0.2, 1.5, 4.9] }, glide: 14, blur: 3 }),
  shot(F(T.etapes - 0.08), F(T.e1 - 0.08), { from: large, to: { ...large, pos: [0, 1.5, 4.9] }, glide: 12, blur: 3 }),
  // étape 1 : la maison
  shot(F(T.e1 - 0.08), F(T.mere - 0.08), { from: { ...large, pos: [0, 1.55, 5.0] }, to: { ...large, pos: [0, 1.5, 4.3] }, glide: 12, blur: 4 }),
  shot(F(T.mere - 0.08), F(T.e2 - 0.08), { from: { ...large, pos: [0.3, 1.55, 5.4] }, to: { ...large, pos: [0.2, 1.5, 4.8] }, glide: 12, blur: 3 }),
  // étape 2 : chez les voisins
  shot(F(T.e2 - 0.08), F(T.pasd - 0.08), { from: voisP, to: { ...voisP, pos: [VX, 1.5, 4.8] }, blur: 3 }),
  shot(F(T.pasd - 0.08), F(T.e3 - 0.08), { from: { ...voisP, pos: [VX + 0.1, 1.45, 4.7], look: [VX + 0.1, 1.3, 0] }, to: { ...voisP, pos: [VX + 0.1, 1.45, 4.2], look: [VX + 0.1, 1.3, 0] }, glide: 12, blur: 4, kicks: [F(T.pasd) + 4] }),
  // étape 3 : toute la ville, le mont Fuji
  shot(F(T.e3 - 0.08), F(T.fuji - 0.08), { from: rueP, to: { ...rueP, pos: [RX, 1.75, 7.0] }, blur: 2 }),
  shot(F(T.fuji - 0.08), F(T.d31 - 0.08), { from: { pos: [RX, 2.4, 9.6], look: [RX, 3.2, -1], fov: 52 }, to: { pos: [RX, 2.3, 8.6], look: [RX, 3.0, -1], fov: 50 }, glide: 12, blur: 2 }),
  // le dieu de la nouvelle année arrive
  shot(F(T.d31 - 0.08), F(T.toi - 0.08), { from: { pos: [RX, 2.2, 9.6], look: [RX, 2.4, -1], fov: 50 }, to: { pos: [RX, 2.0, 8.2], look: [RX, 2.0, -1], fov: 48 }, blur: 2, kicks: [F(T.lun) + 6] }),
  // fin
  shot(F(T.toi - 0.08), F(T.surtout - 0.08), { from: { pos: [RX + 0.25, 1.55, 6.6], look: [RX, 1.6, 3.2], fov: 42 }, to: { pos: [RX + 0.15, 1.55, 6.1], look: [RX, 1.62, 3.2], fov: 40 }, glide: 12, blur: 5 }),
  shot(F(T.surtout - 0.08), END, { from: { ...large, pos: [0.05, 1.45, 5.0], fov: 45 }, to: { ...large, pos: [0.1, 1.5, 6.0], fov: 46 }, glide: 12, blur: 3, focus: [0, 1.2, 0.6] }),
];

// ---------------- textures ----------------
const sol = (k: string, a: string, b: string) => ctex("sol" + k, 512, 512, (g, r) => { g.fillStyle = b; g.fillRect(0, 0, 512, 512); for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = [a, cmix(a, b, 0.15), cmix(a, "#ffffff", 0.08)][Math.floor(r() * 3)]; g.fillRect(x * 128 + 3, y * 128 + 3, 122, 122); } });
const tatami = () => ctex("tatami", 512, 512, (g, r) => { g.fillStyle = "#c9c27a"; g.fillRect(0, 0, 512, 512); for (let y = 0; y < 64; y++) { g.fillStyle = r() < 0.5 ? "#bdb56c" : "#d2cb88"; g.fillRect(0, y * 8, 512, 4); } g.fillStyle = "#3a4a2a"; g.fillRect(0, 0, 512, 10); g.fillRect(0, 254, 512, 10); });
const parquet = () => ctex("parquet", 512, 512, (g, r) => { g.fillStyle = "#b07a4a"; g.fillRect(0, 0, 512, 512); for (let y = 0; y < 8; y++) { g.fillStyle = ["#a06a3c", "#bb8656", "#98633a"][Math.floor(r() * 3)]; g.fillRect(0, y * 64 + 2, 512, 60); } });
const vertSign = (k: string, txt: string, bg: string) => ctex("vs" + k, 128, 512, (g) => {
  g.fillStyle = INK; g.fillRect(0, 0, 128, 512); g.fillStyle = bg; g.fillRect(8, 8, 112, 496); g.fillStyle = "#fff6e0"; g.textAlign = "center"; g.textBaseline = "middle";
  g.font = '900 84px "Noto Sans CJK JP","Noto Sans CJK TC",sans-serif'; [...txt].forEach((c, i) => g.fillText(c, 64, 70 + i * 112));
});

// ---------------- dessins 2D ----------------
const JP = '"Noto Sans CJK JP",sans-serif';
const txt = (p: Pen, s: string, x: number, y: number, size: number, col = "#fff", font = '"Arial Black",sans-serif') => { const g = p.g; g.fillStyle = col; g.textAlign = "center"; g.textBaseline = "middle"; g.font = `900 ${size}px ${font}`; g.fillText(s, x, y); };
const rond = (n: string, col: string) => (p: Pen) => { p.ell(150, 150, 130, 130, col, 12); txt(p, n, 150, 160, 170); };
const croix = (p: Pen) => { p.line([[40, 40], [260, 260]], "#ff4a4a", 40); p.line([[260, 40], [40, 260]], "#ff4a4a", 40); };
// fleur de cerisier — toile 200 x 200
const sakura = (p: Pen) => { for (let i = 0; i < 5; i++) { const a = i / 5 * 6.283 - 1.57; p.ell(100 + Math.cos(a) * 46, 100 + Math.sin(a) * 46, 36, 36, "#ffc0d4", 6); } p.ell(100, 100, 20, 20, "#ff7aa0", 5); };
// oiseau — toile 200 x 160
const oiseau = (p: Pen) => { p.ell(100, 92, 60, 44, "#6ab0e8", 8); p.ell(146, 60, 30, 28, "#6ab0e8", 7); p.poly([[172, 58], [196, 64], [172, 72]], "#f0a21e", 4); p.ell(152, 54, 5, 6, INK, 0); p.poly([[60, 80], [30, 40], [100, 70]], "#4a90c8", 6); txt(p, "♪", 40, 130, 50, INK); };
// calendrier — toile 240 x 280
const cal = (j: string, m: string, col: string) => (p: Pen) => { p.poly([[14, 30], [226, 30], [226, 266], [14, 266]], "#fffaf0", 8); p.poly([[14, 30], [226, 30], [226, 96], [14, 96]], col, 0); for (const x of [70, 170]) p.ell(x, 30, 10, 18, "#888", 4); txt(p, m, 120, 64, 40); txt(p, j, 120, 182, 110, INK); };
// panneau 大掃除 — toile 400 x 180
const panneau = (p: Pen) => { p.poly([[10, 10], [390, 10], [390, 170], [10, 170]], "#fffaf0", 10); txt(p, "大掃除", 200, 96, 104, "#c0353a", JP); };
// étiquette — toile 360 x 140
const etiq = (s: string, col: string) => (p: Pen) => { p.poly([[10, 14], [350, 14], [350, 126], [10, 126]], col, 8); txt(p, s, 180, 74, s.length > 8 ? 40 : 52); };
// le dieu de l'année (Toshigami) : soleil doré avec un visage — toile 300 x 300 ; lunettes de soleil en option
const dieu = (lun: boolean) => (p: Pen) => {
  for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; p.poly([[150 + Math.cos(a - 0.12) * 100, 150 + Math.sin(a - 0.12) * 100], [150 + Math.cos(a) * 146, 150 + Math.sin(a) * 146], [150 + Math.cos(a + 0.12) * 100, 150 + Math.sin(a + 0.12) * 100]], "#ffd84a", 5); }
  p.ell(150, 150, 100, 100, "#ffe7a0", 9);
  if (lun) { p.poly([[78, 120], [142, 120], [136, 160], [84, 160]], INK, 4); p.poly([[158, 120], [222, 120], [216, 160], [164, 160]], INK, 4); p.stroke([[142, 128], [158, 128]], 6, INK); }
  else { p.ell(118, 138, 8, 11, INK, 0); p.ell(182, 138, 8, 11, INK, 0); }
  p.stroke([[112, 190], [150, 212], [188, 190]], 8, INK); p.ell(100, 178, 12, 8, "#ff9a9a", 0); p.ell(200, 178, 12, 8, "#ff9a9a", 0);
  txt(p, "神", 150, 62, 44, "#c0353a", JP);
};
// chaussette — toile 200 x 240
const chaussette = (p: Pen) => { p.poly([[60, 20], [130, 20], [130, 150], [180, 180], [170, 226], [80, 220], [60, 170]], "#7dc8a0", 8); p.poly([[60, 20], [130, 20], [130, 52], [60, 52]], "#c0353a", 6); for (let i = 0; i < 3; i++) p.ell(96, 90 + i * 34, 10, 10, "#ffffff", 0); };
// chat (propre, mouillé ou fâché) — toile 220 x 220
const chatD = (k: "mouille" | "fache" | "propre") => (p: Pen) => {
  const c = k === "mouille" ? "#c8a070" : "#e8a24a";
  p.poly([[40, 80], [62, 20], [96, 64], [124, 64], [158, 20], [180, 80]], c, 8); p.ell(110, 120, 82, 72, c, 9);
  if (k === "fache") { for (const s of [-1, 1]) p.stroke([[110 + s * 46, 96], [110 + s * 18, 112]], 7, INK); p.poly([[92, 150], [128, 150], [110, 164]], "#fff", 4); }
  else for (const s of [-1, 1]) p.ell(110 + s * 30, 110, 10, 14, INK, 0);
  if (k !== "fache") p.stroke([[100, 145], [110, 152], [120, 145]], 5, INK);
  for (const s of [-1, 1]) p.stroke([[110 + s * 40, 140], [110 + s * 80, 132]], 4, INK);
  if (k === "mouille") for (let i = 0; i < 5; i++) p.ell(30 + i * 40, 30 + (i % 2) * 20, 14, 14, "#e8f4ff", 4);
};
// bulles de savon — toile 300 x 300
const savon = (p: Pen) => { for (let i = 0; i < 7; i++) p.ell(60 + (i * 83) % 200, 60 + (i * 47) % 190, 22 + (i % 3) * 12, 22 + (i % 3) * 12, "#e8f4ff", 5); };
// train — toile 600 x 220
const train = (p: Pen) => { p.poly([[10, 30], [520, 30], [590, 110], [590, 190], [10, 190]], "#f4f1ea", 10); p.poly([[10, 130], [590, 130], [590, 150], [10, 150]], "#2a8f6a", 0); for (let i = 0; i < 5; i++) p.poly([[30 + i * 95, 56], [100 + i * 95, 56], [100 + i * 95, 110], [30 + i * 95, 110]], "#7dd3fc", 5); };
// torii — toile 360 x 320
const torii = (p: Pen) => { p.poly([[10, 40], [350, 40], [330, 70], [30, 70]], "#d8322a", 8); p.poly([[40, 100], [320, 100], [320, 124], [40, 124]], "#d8322a", 7); for (const x of [80, 260]) p.poly([[x - 16, 70], [x + 16, 70], [x + 20, 310], [x - 20, 310]], "#d8322a", 8); };
// mont Fuji — toile 800 x 500
const fujiD = (p: Pen) => { p.poly([[20, 480], [300, 90], [500, 90], [780, 480]], "#5a78b8", 10); p.poly([[300, 90], [500, 90], [560, 170], [500, 150], [450, 185], [400, 150], [340, 185], [290, 150], [240, 170]], "#ffffff", 8); };
// éponge — toile 200 x 140
const eponge = (p: Pen) => { p.poly([[10, 30], [190, 30], [190, 130], [10, 130]], "#ffd84a", 8); p.poly([[10, 30], [190, 30], [190, 66], [10, 66]], "#2a8f6a", 6); };
// escabeau géant — toile 200 x 600
const escabeau = (p: Pen) => { p.stroke([[40, 590], [100, 10]], 12, "#c9a35a"); p.stroke([[160, 590], [100, 10]], 12, "#c9a35a"); for (let i = 1; i < 12; i++) { const y = 10 + i * 48, dx = (y - 10) / 580 * 60; p.stroke([[100 - dx, y], [100 + dx, y]], 9, "#a8743e"); } };
const bulle = (s: string) => (p: Pen) => { p.ell(150, 130, 135, 100, "#ffffff", 10); p.poly([[120, 215], [90, 285], [170, 222]], "#ffffff", 0); txt(p, s, 150, 138, s.length > 3 ? 70 : 110, INK); };
// étincelle — toile 120 x 120
const etin = (p: Pen) => { const pts: [number, number][] = []; for (let k = 0; k < 8; k++) { const r = k % 2 ? 12 : 54, b = k * 0.785 - 1.57; pts.push([60 + r * Math.cos(b), 60 + r * Math.sin(b)]); } p.poly(pts, "#fff3b0", 5); };
// balai — toile 160 x 520
const balai = (p: Pen) => { p.stroke([[80, 10], [80, 360]], 12, "#a8743e"); p.poly([[30, 360], [130, 360], [150, 510], [10, 510]], "#e8c45a", 8); for (let i = 0; i < 6; i++) p.stroke([[30 + i * 20, 400], [20 + i * 24, 505]], 3, "#b8943a"); };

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
  b.add(box(-3.4, 0, -2.0, 1.8, 0.45, 0.8), mat("canape", { color: "#c25a5a" }));
  b.add(box(-3.4, 0.45, -2.35, 1.8, 0.5, 0.15), mat("canape", { color: "#c25a5a" }));
  // ===== CHEZ LES VOISINS (x = 20) =====
  nc.add(box(VX, -0.2, -2, 12, 0.2, 16), mat("parquet", () => ({ map: parquet() })));
  b.add(box(VX, 0, -2.6, 12, 4.2, 0.2), mat("murV", { color: "#cfe6d8" }));
  b.add(box(VX - 1.6, 0, -2.48, 2.0, 2.4, 0.06), mat("cadre", { color: "#ffffff" }));
  nc.add(box(VX - 1.6, 0.08, -2.42, 1.8, 2.24, 0.03), glow("vitreV", "#bfe3ff", 0.9));
  b.add(box(VX - 1.6, 0.9, -2.3, 2.0, 0.06, 0.06), mat("rambarde", { color: "#3a3f4b" }));
  b.add(box(VX + 2.2, 0, -1.9, 2.0, 0.45, 0.8), mat("canapeV", { color: "#3f6fb5" }));
  b.add(box(VX + 2.2, 0.45, -2.25, 2.0, 0.5, 0.15), mat("canapeV", { color: "#3f6fb5" }));
  // ===== RUE (x = 40) =====
  nc.add(box(RX, -0.2, -10, 30, 0.2, 60, 3), mat("pave", () => ({ map: sol("p", "#d9cdb8", "#8f8676") })));
  nc.add(box(RX, -0.18, -10, 3.2, 0.2, 60), mat("route", () => ({ map: sol("r", "#8a8f98", "#5a5f68") })));
  const murs = ["#f2c6a0", "#bfe0c4", "#fff0b8", "#c9dcff", "#f7c8d0", "#e3d0ff"];
  const signes: [string, string][] = [["寿司", "#1f6fb2"], ["本屋", "#2a8f6a"], ["喫茶", "#b5417a"], ["居酒屋", "#e08a1e"], ["薬局", "#3a5fb0"], ["花屋", "#c0353a"]];
  for (const s of [-1, 1]) for (let i = 0; i < 6; i++) {
    const z = 6 - i * 5.2, h = 4.2 + ((i * 7 + (s > 0 ? 3 : 0)) % 4) * 0.6, x = RX + s * 5.2, c = murs[(i + (s > 0 ? 2 : 0)) % 6];
    b.add(box(x, 0, z, 3.2, h, 4.8), mat("m" + c, { color: c }));
    b.add(box(x, h, z, 3.8, 0.3, 5.3), mat("toitr", { color: "#3a3f4b" }));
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

    // ===== SALON =====
    if (t < T.e2 - 0.1 || t >= T.surtout - 0.1) {
      const fin = t >= T.surtout - 0.1;
      const yExpr = fin ? "smile" : t < T.fen ? "smile" : t < T.err ? "smile_closed" : t < T.trop ? "shock" : t < T.ici ? "sad" : t < T.dieu ? "wow" : t < T.etapes ? "proud" : t < T.e1 ? "smile" : t < T.chaus ? "proud" : t < T.mere ? "wow" : "laugh";
      const frotte = !fin && between(T.e1, T.mere);
      P(YUKI, "yuki", 0, 0.2, 2, { expr: yExpr, mode: "stand", facing: 0, arms: frotte ? "rub" : "hold", wave: frotte ? t * 4 : undefined });
      // balai (intro et dernier plan)
      if (fin || t < T.err) card("balai", balai, 0.42, 0.95, 0.35, 0.3, 0.98, fin ? T.surtout - 0.1 : 0, 160, 520);
      if (!fin && between(T.plup, T.err)) { card("cal4", cal("1", "AVRIL", "#ff7aa0"), -0.55, 1.95, 0.5, 0.36, 0.42, T.plup + 0.3, 240, 280); for (let i = 0; i < 6; i++) { const u = ((t - T.plup) * 0.4 + i / 6) % 1; api.card({ key: "sakura", w: 200, h: 200, draw: sakura, x: -1.2 + i * 0.45, y: 2.6 - u * 2.2, z: 0.9, W: 0.14, H: 0.14, roll: t * 2 + i }); } }
      if (!fin && between(T.fen, T.err)) card("oiseau", oiseau, 0.6, 1.95, 0.6, 0.36, 0.29, T.fen + 0.5, 200, 160);
      if (!fin && between(T.err, T.ici)) { card("cal4b", cal("1", "AVRIL", "#ff7aa0"), 0, 1.8, 0.7, 0.4, 0.47, T.err - 0.1, 240, 280); card("croix", croix, 0, 1.8, 0.75, 0.42, 0.42, T.err + 0.1); }
      // la vraie règle
      if (!fin && between(T.ici, T.mais)) { card("cal12", cal("31", "DÉC", "#c0353a"), -0.5, 1.85, 0.6, 0.38, 0.44, T.ici, 240, 280); card("pann", panneau, 0.45, 1.95, 0.6, 0.5, 0.23, T.ici + 0.8, 400, 180); }
      if (!fin && between(T.mais, T.dieu)) {
        card("emai", etiq("MAISONS", "#3f6fb5"), -0.5, 2.0, 0.6, 0.42, 0.16, T.mais, 360, 140);
        card("ebur", etiq("BUREAUX", "#2a8f6a"), 0.5, 1.8, 0.6, 0.42, 0.16, T.mais + 0.5, 360, 140);
        if (t >= T.enf) card("eeco", etiq("ÉCOLES", "#c25a7a"), 0, 2.2, 0.6, 0.42, 0.16, T.enf, 360, 140);
      }
      if (!fin && between(T.enf, T.dieu)) [[-1.3, -0.6], [1.3, -0.6]].forEach(([x, z], i) => P(KID, "kid" + i, x, z, 70 + i, { expr: "grin", mode: "stand", facing: x > 0 ? -1 : 1, arms: "rub", wave: t * 4 + i }));
      if (!fin && between(T.dieu, T.etapes)) { card("dieu", dieu(false), 0, 2.0, 0.5, 0.6, 0.6, T.dieu + 0.3); brille(0, 1.2, 0.8, 8, 2.2, 1.4); }
      if (!fin && between(T.etapes, T.e1)) [["1", "#3f6fb5"], ["2", "#2a8f6a"], ["3", "#c0353a"]].forEach(([n, c], i) => card("num" + n, rond(n, c), -0.5 + i * 0.5, 2.0, 0.6, 0.3, 0.3, T.etapes + 0.15 * i));
      // étape 1 : vitres, frigo, canapé, chaussette
      if (!fin && between(T.e1, T.mere)) {
        if (t >= T.vitres) card("evit", etiq("VITRES", "#3f6fb5"), -0.5, 2.05, 0.6, 0.4, 0.16, T.vitres, 360, 140);
        if (t >= T.frigo) card("efri", etiq("FRIGO", "#2a8f6a"), 0.5, 1.85, 0.6, 0.36, 0.14, T.frigo, 360, 140);
        if (t >= T.canape) card("ecan", etiq("CANAPÉ", "#c25a7a"), 0, 2.3, 0.6, 0.4, 0.16, T.canape, 360, 140);
        if (t >= T.chaus) { card("chaus", chaussette, 0.5, 1.35, 0.8, 0.3, 0.36, T.chaus, 200, 240); card("wow", bulle("!?"), -0.45, 1.75, 0.8, 0.36, 0.3, T.chaus + 0.4); }
        brille(0, 0.3, 0.9, 6, 2.6, 2.0, 0.14);
      }
      if (!fin && between(T.mere, T.e2)) {
        P(MERE, "mere", -1.0, -0.2, 11, { expr: "wow", mode: "stand", facing: 1, arms: "cheeks" });
        card("larmes", bulle("SNIF !"), -1.0, 2.35, -0.1, 0.5, 0.38, T.mere + 0.8);
        brille(0, 0.3, 0.9, 12, 3.0, 2.4, 0.2);
      }
    }
    // ===== CHEZ LES VOISINS =====
    if (between(T.e2 - 0.1, T.e3 - 0.1)) {
      P(YUKI, "yuki", VX - 0.3, 0.2, 2, { expr: t < T.pasd ? "proud" : t < T.ressort ? "nervous" : "laugh", mode: "stand", facing: 1, arms: t < T.pasd ? "rub" : "cheeks", wave: t * 4 });
      if (t < T.pasd) P(VOISIN, "voisin", VX + 0.95, -0.5, 21, { expr: "shock", mode: "stand", facing: -1, arms: "up" });
      if (t >= T.salon && t < T.pasd) card("esal", etiq("SALON", "#3f6fb5"), VX - 0.6, 2.1, 0.6, 0.4, 0.16, T.salon, 360, 140);
      if (t >= T.balcon && t < T.pasd) card("ebal", etiq("BALCON", "#2a8f6a"), VX + 0.4, 2.3, 0.6, 0.42, 0.16, T.balcon, 360, 140);
      if (t >= T.chat && t < T.pasd) { card("chatM", chatD("mouille"), VX + 0.45, 1.25, 0.6, 0.4, 0.4, T.chat, 220, 220); card("savon", savon, VX + 0.45, 1.35, 0.65, 0.6, 0.6, T.chat + 0.2); }
      if (between(T.pasd, T.ressort)) { card("chatF", chatD("fache"), VX + 0.45, 1.3, 0.6, 0.5, 0.5, T.pasd, 220, 220); card("grr", bulle("GRRR"), VX + 0.75, 1.95, 0.65, 0.45, 0.34, T.pasd + 0.3); }
      if (t >= T.ressort) { card("chatP", chatD("propre"), VX + 0.45, 1.3, 0.6, 0.5, 0.5, T.ressort, 220, 220); brille(VX + 0.45, 0.9, 0.7, 8, 0.9, 0.9, 0.16); }
    }
    // ===== RUE : étape 3 =====
    if (between(T.e3 - 0.1, T.toi)) {
      const yExpr = t < T.fuji ? "proud" : t < T.d31 ? "grin" : t < T.lun ? "wow" : "laugh";
      P(YUKI, "yuki", RX - 0.5, 0.6, 2, { expr: yExpr, mode: "stand", facing: 1, arms: t < T.d31 ? "rub" : "up", wave: t * 4 });
      if (t >= T.rues) brille(RX, 0.2, 1.0, 10, 5, 1.6, 0.18);
      if (between(T.trains, T.fuji)) { const k = ss(ramp(t, T.trains - 0.1, T.trains + 1.2)); api.card({ key: "train", w: 600, h: 220, draw: train, x: mix(RX - 6, RX + 0.8, k), y: 0.75, z: -2.0, W: 3.2, H: 1.17 }); }
      if (between(T.temples, T.fuji)) card("torii", torii, RX + 1.6, 1.3, -0.4, 1.3, 1.16, T.temples, 360, 320);
      // le mont Fuji au fond, l'escabeau, l'éponge
      if (t >= T.fuji) {
        card("fuji", fujiD, RX, 3.4, -6, 9.0, 5.6, T.fuji - 0.1, 800, 500);
        if (t >= T.escab && t < T.d31) card("esc", escabeau, RX + 1.0, 2.4, -1.0, 1.0, 3.0, T.escab, 200, 600);
        if (t < T.d31) { const a = t * 6; card("epo", eponge, RX + 1.0 + Math.cos(a) * 0.4, (t >= T.escab ? 4.1 : 2.4) + Math.sin(a) * 0.2, -0.8, 0.9, 0.63, T.fuji + 0.2, 200, 140); }
        brille(RX, 2.5, -4, 10, 6, 3.5, 0.4);
      }
      // le dieu de la nouvelle année arrive
      if (t >= T.d31) {
        const k = ss(ramp(t, T.d31, T.d31 + 1.6));
        card("cal31", cal("31", "DÉC", "#c0353a"), RX - 1.6, 3.6, 0.4, 0.7, 0.82, T.d31, 240, 280);
        api.card({ key: t >= T.lun + 0.3 ? "dieuL" : "dieu", w: 300, h: 300, draw: dieu(t >= T.lun + 0.3), x: RX + 0.7, y: mix(6.5, 3.4, k), z: 0, W: 1.6, H: 1.6 });
        if (t >= T.lun) { const ts = (t - T.lun) % 1.2; api.card({ key: "burst" + Math.floor(ts * 10), w: 500, h: 500, draw: (p) => fxBurst(p, ts / 1.2), x: RX + 0.7, y: 3.4, z: -0.1, W: 3.0, H: 3.0 }); }
        [[RX + 2.2, -1.6], [RX - 2.0, -1.8], [RX + 0.6, -3.0], [RX - 0.9, -4.2]].forEach(([x, z], i) => P(PASSANTS[i], "r" + i, x, z, 40 + i, { expr: t >= T.lun ? "shock" : "wow", mode: "stand", facing: x > RX ? -1 : 1, arms: "up", wave: t * 3 + i }));
      }
    }
    // ===== FIN =====
    if (between(T.toi, T.surtout - 0.1)) {
      P(YUKI, "yuki", RX, 3.2, 2, { expr: t < T.abo ? "grin" : "laugh", mode: "stand", arms: t >= T.abo ? "up" : "point", wave: t >= T.abo ? t * 3 : undefined });
      if (t < T.abo) [["1", "#3f6fb5"], ["2", "#2a8f6a"], ["3", "#c0353a"]].forEach(([n, c], i) => card("n" + n, rond(n, c), RX - 0.5 + i * 0.5, 2.12, 3.0, 0.22, 0.26, T.toi + 0.15 * i));
    }
  };
};

export const OSOJI: ShortDef = {
  id: "Osoji", frames: END, shots: SHOTS, words: words as any, audio: "osoji/mix.wav",
  moods: { jour, interdit, soir }, sun: [0.5, 0.8, 0.5], build,
  light: [
    { f: 0, mood: "jour" }, { f: F(T.err), mood: "interdit", dur: 5 }, { f: F(T.ici), mood: "jour", dur: 10 },
    { f: F(T.d31 - 0.08), mood: "soir" }, { f: F(T.toi - 0.08), mood: "jour", dur: 10 },
  ],
  titles: [
    { a: 0, b: F(T.err), txt: "LE GRAND MÉNAGE\nAU JAPON", size: 92 },
    { a: F(T.err), b: F(T.ici - 0.1), txt: "ERREUR !", col: "rouge" },
    { a: F(T.ici), b: F(T.etapes - 0.1), txt: "LA VRAIE RÈGLE", col: "vert" },
    { a: F(T.etapes), b: F(T.e1), txt: "3 ÉTAPES" },
    { a: F(T.e1), b: F(T.e1 + 2.2), txt: "ÉTAPE 1" },
    { a: F(T.e2), b: F(T.e2 + 2.2), txt: "ÉTAPE 2" },
    { a: F(T.e3), b: F(T.e3 + 2.2), txt: "ÉTAPE 3" },
    { a: F(T.fuji), b: F(T.d31), txt: "LE MONT FUJI\nBRILLE", size: 92 },
    { a: F(T.lun), b: F(T.toi - 0.1), txt: "ÇA BRILLE !", col: "rouge" },
    { a: F(T.toi), b: F(T.abo), txt: "1, 2 OU 3 ?" },
    { a: F(T.abo), b: F(T.surtout), txt: "ABONNE-TOI !", col: "rouge" },
  ],
};
