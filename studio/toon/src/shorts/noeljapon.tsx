// NipponFlash — « VRAI OU FAUX ? Noël et Nouvel An au Japon » (noeljapon) : moteur toon, mode gratuit.
// Voix : studio/stories/noeljapon.py (faits et sources). Lieux : TRAIN (x = 0), RUE de nuit illuminée (x = 40), TEMPLE et sa cloche (x = 80).
import * as THREE from "three";
import { ShortDef, Shot, Stage, FPS, sayer, ss, pop, ramp, mix, Mood } from "../moteur/engine";
import { Batch, box, cyl, rod, ctex, mat, glow } from "../moteur/geo";
import { LIGHTS } from "../moteur/look/lights";
import { YUKI, SALARYMAN, Pen, INK, fxBurst, Outfit, SKINS, mix as cmix } from "../moteur/toon";
import { GRADES } from "../moteur/look/grade";
import words from "./noeljapon-words.json";

const W = words as any[];
const say = sayer(W);
const F = (t: number) => Math.round(t * FPS);
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9' ]/g, "");
// compte à rebours n°k : [trois, deux, un, fin]
const CD = (k: number): number[] => {
  let n = 0;
  for (let i = 0; i + 2 < W.length; i++) if (norm(W[i].w).includes("trois") && norm(W[i + 1].w).includes("deux") && norm(W[i + 2].w) === "un" && ++n === k) return [W[i].a, W[i + 1].a, W[i + 2].a, W[i + 2].b, W[i + 3].a];
  throw new Error("compte à rebours introuvable " + k);
};
const C1 = CD(1), C2 = CD(2), C3 = CD(3);
const T = {
  queue: say("queue"), ff: say("fast-food"), vf: say("Vrai ou faux"), aff: say("affirmations"), seule: say("Une seule"), moi: say("Moi, Yuki"), trom: say("trompée"),
  n1: say("Numéro un"), ferie: say("férié"), q1: say("Vrai ou faux", 2), faux1: C1[4], trav: say("travailler"), chret: say("chrétiens"),
  soir: say("Le soir"), amou: say("amoureux"), resto: say("Restaurants"), illu: say("illuminations"), valent: say("Saint-Valentin"),
  n2: say("Numéro deux"), poulet: say("poulet frit"), q2: say("Vrai ou faux", 3), vrai2: C2[4], pub: say("publicité"), slog: say("slogan"),
  auj: say("Aujourd'hui"), seau: say("seau"), sem: say("semaines"),
  n3: say("Numéro trois"), cloche: say("cloche"), q3: say("Vrai ou faux", 4), vrai3: C3[4], joya: say("joya"), coup: say("Un coup"), desir: say("désir"),
  ilya: say("Il y en"), souvent: say("Souvent"), dern: say("dernier coup"), minuit: say("minuit"), fait: say("En fait"), famille: say("en famille"),
  noel2: say("Noël, lui"), galant: say("galant"), toi2: say("Et toi", 2), comm: say("commentaire"), abo: say("Abonne-toi"),
};
const LAST = W[W.length - 1].b;
const END = F(LAST + 1.4);
const STRIKES = [T.cloche, T.vrai3, T.dern];

// ---------------- personnages ----------------
const PASSANTS: Outfit[] = [
  { jacket: "#3f6fb5", pants: "#3b3f52", boots: "#4a3426", hat: "hair", hair: "#1c1820", skin: SKINS[1] },
  { jacket: "#c25a7a", pants: "#3b3f52", boots: "#4a3426", hat: "hair", hair: "#2a1a14", longHair: "#2a1a14", skin: SKINS[0] },
  { jacket: "#5d7a3a", pants: "#4a4f66", boots: "#2a2230", hat: "cap", cap: "#c0353a", skin: SKINS[2] },
  { ...SALARYMAN, tie: "#c0353a", hair: "#3a2a20" },
  { jacket: "#7b5ac9", pants: "#3b3f52", boots: "#5a3b2a", hat: "hair", hair: "#5a3b2a", longHair: "#5a3b2a", skin: SKINS[1] },
  { jacket: "#e0e0e0", pants: "#2c3550", boots: INK, hat: "hair", hair: "#d0d0d0", glasses: true, skin: SKINS[0], build: "stout" },
];
const COSTUMES: Outfit[] = [SALARYMAN, { ...SALARYMAN, tie: "#c0353a" }, { ...SALARYMAN, jacket: "#3a3a44", pants: "#3a3a44", tie: "#e0a21e", glasses: true }, { ...SALARYMAN, tie: "#7b5ac9", hair: "#3a2a20" }, { ...SALARYMAN, jacket: "#2f3f3a", pants: "#2f3f3a", hair: "#d0d0d0", build: "stout" }];
const YUKI_H: Outfit = { ...YUKI, jacket: "#e04a5a", buttons: "#ffffff" }; // manteau rouge d'hiver

// ---------------- ambiances ----------------
const D = LIGHTS.day;
const nuit: Mood = { L: { ...D, lit: [1.2, 1.1, 1.25], shade: [0.3, 0.26, 0.42], lift: [0.06, 0.05, 0.12], sideK: 0.82, fogNear: 30, fogFar: 150, fog: "#262048", charTint: [1.0, 0.95, 1.0] }, sat: 1.15, sky: ["#1c1a44", "#181638", "#14122e", "#100e26", "#0b0a1c"] };
const dedans: Mood = { L: { ...D, lit: [1.5, 1.42, 1.3], shade: [0.46, 0.44, 0.5], lift: [0.05, 0.05, 0.09], sideK: 0.86, fogNear: 60, fogFar: 260, fog: "#e8e0d0", charTint: [1, 0.97, 0.94] }, sat: 1.1 };
const interdit: Mood = { L: { ...D, lit: [1.45, 0.82, 0.78], shade: [0.34, 0.16, 0.2], lift: [0.08, 0.03, 0.05], sideK: 0.8, fogNear: 30, fogFar: 120, fog: "#5a1e28", charTint: [1.0, 0.8, 0.78], charShade: 0.8, sideTint: [1.0, 0.75, 0.75] }, sat: 1.15, sky: ["#7a2030", "#6a1c2a", "#561624", "#44121e", "#300c16"], grade: GRADES.golden };
const temple: Mood = { L: { ...D, lit: [1.4, 1.1, 0.85], shade: [0.3, 0.22, 0.36], lift: [0.07, 0.04, 0.08], sideK: 0.8, fogNear: 25, fogFar: 120, fog: "#2a1e3a", charTint: [1.0, 0.9, 0.8] }, sat: 1.15, sky: ["#2a1e48", "#22183c", "#1a1230", "#140e26", "#0c0a1a"], grade: GRADES.golden };
const vrai: Mood = { L: { ...D, lit: [1.2, 1.4, 1.15], shade: [0.26, 0.36, 0.3], lift: [0.05, 0.08, 0.06], sideK: 0.84, fogNear: 30, fogFar: 150, fog: "#1e3a30", charTint: [0.95, 1.0, 0.95] }, sat: 1.15, sky: ["#1a4038", "#16362e", "#122c26", "#0e221e", "#0a1814"] };

// ---------------- lieux ----------------
const RX = 40, KX = 80; // rue, temple
const SH = { x: RX - 2.3 }; // file devant le marchand de poulet (façade gauche)
const shot = (a: number, b: number, s: Omit<Shot, "a" | "b">): Shot => ({ a, b, ...s });
const SHOTS: Shot[] = [
  // A : la file devant le fast-food
  shot(0, F(T.vf - 0.1), { from: { pos: [RX + 1.6, 1.8, 9.5], look: [SH.x, 1.4, 0.5], fov: 46 }, to: { pos: [RX + 1.2, 1.7, 7.6], look: [SH.x, 1.4, 0.5], fov: 44 }, blur: 3, focus: [SH.x, 1.3, 2.6], kicks: [F(T.ff) + 1] }),
  // B : Yuki face caméra
  shot(F(T.vf - 0.1), F(T.n1 - 0.1), { from: { pos: [RX + 0.3, 1.6, 7.2], look: [RX, 1.55, 3.2], fov: 42 }, to: { pos: [RX + 0.2, 1.6, 6.3], look: [RX, 1.6, 3.2], fov: 40 }, blur: 6, capY: 1500 }),
  // C : n°1 + compte à rebours
  shot(F(T.n1 - 0.1), F(C1[0] - 0.05), { from: { pos: [RX - 0.6, 1.6, 7.4], look: [RX, 1.55, 3.2], fov: 44 }, to: { pos: [RX - 0.4, 1.6, 6.8], look: [RX, 1.6, 3.2], fov: 42 }, glide: 14, blur: 5, capY: 1500 }),
  shot(F(C1[0] - 0.05), F(T.faux1 - 0.08), { from: { pos: [RX + 0.1, 1.6, 6.4], look: [RX, 1.6, 3.2], fov: 40 }, to: { pos: [RX + 0.1, 1.6, 5.6], look: [RX, 1.62, 3.2], fov: 38 }, glide: 10, blur: 6, capY: 1500 }),
  // D : train du 25 décembre
  shot(F(T.faux1 - 0.08), F(T.chret - 0.08), { from: { pos: [0.1, 1.55, 6.5], look: [-0.3, 1.0, -2], fov: 50 }, to: { pos: [0.1, 1.5, 4.8], look: [-0.4, 1.0, -2], fov: 48 }, blur: 3, focus: [-1.1, 1.0, 0], kicks: [F(T.faux1) + 1] }),
  shot(F(T.chret - 0.08), F(T.soir - 0.1), { from: { pos: [0.7, 1.3, 2.7], look: [-1.1, 1.0, 0], fov: 42 }, to: { pos: [0.55, 1.25, 2.3], look: [-1.1, 1.02, 0], fov: 40 }, glide: 12, blur: 6 }),
  // E : soirée en amoureux, illuminations
  shot(F(T.soir - 0.1), F(T.resto - 0.08), { from: { pos: [RX + 0.4, 1.7, 10.5], look: [RX, 1.5, 0], fov: 46 }, to: { pos: [RX + 0.3, 1.65, 9.0], look: [RX, 1.5, 0], fov: 44 }, blur: 3, focus: [RX, 1.3, 2.0] }),
  shot(F(T.resto - 0.08), F(T.n2 - 0.1), { from: { pos: [RX + 2.8, 1.5, 6.5], look: [RX + 1.0, 2.0, -3], fov: 50 }, to: { pos: [RX + 2.4, 1.4, 6.0], look: [RX + 1.2, 2.3, -3], fov: 48 }, glide: 14, blur: 3, kicks: [F(T.valent) + 1] }),
  // F : n°2, le poulet frit
  shot(F(T.n2 - 0.1), F(C2[0] - 0.05), { from: { pos: [RX + 1.2, 1.65, 7.0], look: [SH.x, 1.4, 0.8], fov: 44 }, to: { pos: [RX + 0.8, 1.6, 6.0], look: [SH.x, 1.4, 0.8], fov: 42 }, blur: 4, focus: [SH.x, 1.3, 2.6] }),
  shot(F(C2[0] - 0.05), F(T.vrai2 - 0.08), { from: { pos: [SH.x + 0.7, 1.55, 6.0], look: [SH.x, 1.55, 2.6], fov: 40 }, to: { pos: [SH.x + 0.6, 1.55, 5.3], look: [SH.x, 1.58, 2.6], fov: 38 }, glide: 12, blur: 6, capY: 1500 }),
  shot(F(T.vrai2 - 0.08), F(T.auj - 0.08), { from: { pos: [SH.x + 1.4, 1.6, 6.4], look: [SH.x - 0.2, 1.5, 2.0], fov: 44 }, to: { pos: [SH.x + 1.1, 1.6, 5.8], look: [SH.x - 0.2, 1.55, 2.0], fov: 42 }, glide: 12, blur: 5, capY: 1500, kicks: [F(T.vrai2) + 1] }),
  shot(F(T.auj - 0.08), F(T.n3 - 0.1), { from: { pos: [RX + 1.6, 1.8, 9.0], look: [SH.x, 1.4, 0.5], fov: 46 }, to: { pos: [RX + 1.3, 1.75, 8.0], look: [SH.x, 1.4, 0.3], fov: 44 }, glide: 14, blur: 3, focus: [SH.x, 1.3, 2.6] }),
  // G : temple, cloche du Nouvel An
  shot(F(T.n3 - 0.1), F(C3[0] - 0.05), { from: { pos: [KX + 0.6, 1.9, 8.0], look: [KX + 0.6, 1.6, -1], fov: 46 }, to: { pos: [KX + 0.6, 1.8, 6.8], look: [KX + 0.7, 1.6, -1], fov: 44 }, blur: 3, focus: [KX + 0.5, 1.4, 0.5], kicks: [F(T.cloche) + 2] }),
  shot(F(C3[0] - 0.05), F(T.vrai3 - 0.08), { from: { pos: [KX + 0.3, 1.55, 4.2], look: [KX + 0.1, 1.55, 1.0], fov: 40 }, to: { pos: [KX + 0.25, 1.55, 3.6], look: [KX + 0.1, 1.58, 1.0], fov: 38 }, glide: 12, blur: 6, capY: 1500 }),
  shot(F(T.vrai3 - 0.08), F(T.coup - 0.08), { from: { pos: [KX + 0.6, 1.6, 5.0], look: [KX + 0.4, 1.6, -0.6], fov: 44 }, to: { pos: [KX + 0.55, 1.6, 4.4], look: [KX + 0.4, 1.65, -0.6], fov: 42 }, blur: 4, kicks: [F(T.vrai3) + 2] }),
  shot(F(T.coup - 0.08), F(T.souvent - 0.08), { from: { pos: [KX + 0.4, 1.7, 6.5], look: [KX + 0.4, 1.7, -1], fov: 46 }, to: { pos: [KX + 0.4, 1.7, 5.8], look: [KX + 0.4, 1.75, -1], fov: 44 }, glide: 12, blur: 3 }),
  shot(F(T.souvent - 0.08), F(T.fait - 0.08), { from: { pos: [KX + 0.7, 1.5, 4.9], look: [KX + 0.45, 1.6, -0.6], fov: 44 }, to: { pos: [KX + 0.65, 1.5, 4.3], look: [KX + 0.45, 1.65, -0.6], fov: 42 }, glide: 12, blur: 4, kicks: [F(T.dern) + 2] }),
  shot(F(T.fait - 0.08), F(T.noel2 - 0.1), { from: { pos: [KX + 0.2, 1.7, 7.5], look: [KX - 0.3, 1.3, 1.2], fov: 46 }, to: { pos: [KX + 0.1, 1.65, 6.4], look: [KX - 0.3, 1.35, 1.2], fov: 44 }, glide: 14, blur: 3 }),
  // H : fin dans la rue
  shot(F(T.noel2 - 0.1), F(T.toi2 - 0.08), { from: { pos: [RX + 0.25, 1.65, 7.4], look: [RX, 1.55, 3.2], fov: 44 }, to: { pos: [RX + 0.15, 1.6, 6.6], look: [RX, 1.58, 3.2], fov: 42 }, blur: 5, capY: 1500 }),
  shot(F(T.toi2 - 0.08), F(T.abo - 0.1), { from: { pos: [RX + 0.25, 1.55, 6.6], look: [RX, 1.6, 3.2], fov: 42 }, to: { pos: [RX + 0.15, 1.55, 6.1], look: [RX, 1.62, 3.2], fov: 40 }, glide: 14, blur: 6, capY: 1500 }),
  shot(F(T.abo - 0.1), END, { from: { pos: [RX + 0.3, 1.6, 7.0], look: [RX, 1.4, 3.0], fov: 44 }, to: { pos: [RX + 0.2, 1.7, 8.2], look: [RX, 1.45, 3.0], fov: 46 }, glide: 12, blur: 3, capY: 1500 }),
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
const enseigne = () => ctex("chicken", 1024, 256, (g) => {
  for (let i = 0; i < 16; i++) { g.fillStyle = i % 2 ? "#ffffff" : "#c0353a"; g.fillRect(i * 64, 0, 64, 256); }
  g.fillStyle = "#fff6e0"; g.fillRect(60, 50, 904, 156); g.strokeStyle = INK; g.lineWidth = 10; g.strokeRect(60, 50, 904, 156);
  g.fillStyle = "#c0353a"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = '900 104px "Noto Sans CJK JP","Noto Sans CJK TC",sans-serif'; g.fillText("フライドチキン", 512, 130);
});
const txt = (p: Pen, s: string, x: number, y: number, size: number, col = INK, font = '"Arial Black",sans-serif') => { const g = p.g; g.fillStyle = col; g.textAlign = "center"; g.textBaseline = "middle"; g.font = `900 ${size}px ${font}`; g.fillText(s, x, y); };

// ---------------- dessins 2D ----------------
const calendrier = (jour: string, mois: string, barre = false) => (p: Pen) => {
  p.poly([[30, 40], [270, 40], [270, 290], [30, 290]], "#fffaf0", 10); p.poly([[30, 40], [270, 40], [270, 110], [30, 110]], "#c0353a", 10);
  for (const x of [90, 210]) p.ell(x, 40, 12, 22, "#cfd3da", 7);
  txt(p, mois, 150, 78, 44, "#ffffff"); txt(p, jour, 150, 205, 130);
  if (barre) { p.line([[40, 280], [260, 50]], "#ff4a4a", 30); }
};
const panneau = (s: string, col: string) => (p: Pen) => { p.poly([[14, 14], [386, 14], [386, 186], [14, 186]], col, 12); txt(p, s, 200, 104, 96, "#ffffff"); };
const coeur = (col = "#ff4a6a") => (p: Pen) => { const g = p.g; g.beginPath(); g.moveTo(150, 260); g.bezierCurveTo(-40, 140, 40, 10, 150, 90); g.bezierCurveTo(260, 10, 340, 140, 150, 260); g.closePath(); g.fillStyle = col; g.fill(); g.lineWidth = 12; g.strokeStyle = INK; g.stroke(); p.ell(105, 105, 22, 14, "#ffd0da", 0, 0, 360, -30); };
const seau = (p: Pen) => {
  for (let i = 0; i < 5; i++) p.ell(85 + i * 32, 95 + (i % 2) * 12, 36, 30, "#d98a3a", 8);
  p.poly([[40, 110], [260, 110], [230, 290], [70, 290]], "#ffffff", 10);
  for (let i = 0; i < 4; i++) p.poly([[66 + i * 50, 112], [90 + i * 50, 112], [96 + i * 44, 288], [78 + i * 44, 288]], "#c0353a", 0);
  p.poly([[40, 110], [260, 110], [230, 290], [70, 290]], null, 10);
};
const tv1974 = (p: Pen) => {
  p.poly([[20, 30], [380, 30], [380, 250], [20, 250]], "#8b5a2b", 12); p.poly([[45, 52], [300, 52], [300, 228], [45, 228]], "#f2e6c8", 8);
  txt(p, "1974", 172, 140, 90, "#c0353a"); p.dot(340, 90, 16, "#e8c45a"); p.dot(340, 150, 16, "#e8c45a");
  p.line([[120, 30], [80, -10]], INK, 8); p.line([[200, 30], [250, -10]], INK, 8);
};
const reserve = (p: Pen) => { calendrier("24", "DÉC")(p); p.ell(225, 235, 55, 55, "#2a8f6a", 9); p.line([[195, 235], [220, 260], [260, 210]], "#ffffff", 14, false); };
const gros = (s: string, col: string, size = 150) => (p: Pen) => { p.ell(150, 150, 135, 135, col, 12); txt(p, s, 150, 160, size, "#ffffff"); };
const horloge = (p: Pen) => { p.ell(150, 150, 130, 130, "#fffaf0", 12); for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; p.dot(150 + 105 * Math.sin(a), 150 - 105 * Math.cos(a), 7); } p.line([[150, 150], [150, 50]], INK, 14, false); p.line([[150, 150], [154, 78]], "#c0353a", 8, false); p.dot(150, 150, 14); };
const numero = (n: string, col: string) => (p: Pen) => { p.ell(150, 150, 130, 130, col, 12); txt(p, n, 150, 160, 170, "#ffffff"); };
const famille = (p: Pen) => { p.poly([[30, 260], [150, 60], [270, 260]], "#e8c45a", 10); p.poly([[95, 260], [95, 180], [205, 180], [205, 260]], "#c0353a", 9); txt(p, "1/1", 150, 225, 46, "#ffffff"); };

// ---------------- monde ----------------
let vitreTex: THREE.Texture | null = null;
let buche: THREE.Mesh | null = null, cloche: THREE.Mesh | null = null;
const LUM: THREE.Mesh[] = [];
const build = (root: THREE.Group) => {
  const b = new Batch(), nc = new Batch();
  // ===== TRAIN (origine) =====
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
  // ===== RUE (x = 40), de nuit =====
  nc.add(box(RX, -0.2, -10, 30, 0.2, 60, 3), mat("pave", () => ({ map: sol("p", "#b9aea0", "#6f6676") })));
  nc.add(box(RX, -0.18, -10, 3.2, 0.2, 60), mat("route", () => ({ map: sol("r", "#8a5a6e", "#5a3a4a") })));
  const murs = ["#f2c6a0", "#bfe0c4", "#fff0b8", "#c9dcff", "#f7c8d0", "#e3d0ff"];
  const signes: [string, string][] = [["ラーメン", "#c0353a"], ["寿司", "#1f6fb2"], ["居酒屋", "#e08a1e"], ["本屋", "#2a8f6a"], ["喫茶", "#b5417a"], ["薬", "#3a5fb0"]];
  for (const s of [-1, 1]) for (let i = 0; i < 6; i++) {
    const z = 6 - i * 5.2, h = 4.2 + ((i * 7 + (s > 0 ? 3 : 0)) % 4) * 0.6, x = RX + s * 5.2, c = murs[(i + (s > 0 ? 2 : 0)) % 6];
    b.add(box(x, 0, z, 3.2, h, 4.8), mat("m" + c, { color: c }));
    b.add(box(x, h, z, 3.8, 0.3, 5.3), mat("toit", { color: "#3a3f4b" }));
    nc.add(box(x - s * 1.62, 0.1, z, 0.06, 2.0, 2.2), glow("vitrine", "#ffe6a8", 1.0));
    if (!(s < 0 && i === 1)) b.add(box(x - s * 1.7, 2.3, z, 0.5, 0.06, 3.6), mat("auvent" + (i % 2), { color: i % 2 ? "#c0353a" : "#2e6e8e" }));
    const [tx, bg] = signes[(i + (s > 0 ? 3 : 0)) % 6]; const sg = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.8, 0.45), new THREE.MeshBasicMaterial({ map: vertSign(tx, tx, bg), fog: false })); sg.position.set(x - s * 1.9, 3.4, z + 1.6); sg.rotation.y = Math.PI / 2; root.add(sg);
  }
  // marchand de poulet frit (façade gauche, z ≈ 0.8)
  { const m = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 0.9), new THREE.MeshBasicMaterial({ map: enseigne(), fog: false })); m.position.set(RX - 3.52, 2.7, 0.8); m.rotation.y = Math.PI / 2; root.add(m); }
  b.add(box(RX - 3.4, 2.15, 0.8, 0.5, 0.08, 3.6), mat("auventr", { color: "#c0353a" }));
  // guirlandes lumineuses
  const cols = ["#ffd24a", "#ff6a6a", "#7ad8ff", "#9aff8a", "#ffffff"];
  for (let z = 4; z > -24; z -= 3) { nc.add(rod([RX - 3.5, 3.6, z], [RX + 3.5, 3.6, z], 0.01), mat("fil", { color: "#333" }));
    for (let k = 0; k < 9; k++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), new THREE.MeshBasicMaterial({ color: cols[(k + Math.round(z)) % 5], fog: false })); m.position.set(RX - 3.2 + k * 0.8, 3.52 - 0.12 * Math.sin((k / 8) * Math.PI), z); root.add(m); LUM.push(m); } }
  // sapin illuminé
  { const tx = RX + 2.3, tz = -3.0;
    b.add(cyl(tx, 0, tz, 0.15, 0.6, 10), mat("tronc", { color: "#6a4026" }));
    [[0.6, 1.3, 1.5], [1.5, 1.0, 1.15], [2.3, 0.75, 0.9]].forEach(([y, r, h]) => b.add(cyl(tx, y, tz, r, h, 14, 0.0), mat("sapin", { color: "#2f8a4a" })));
    nc.add(cyl(tx, 3.15, tz, 0.16, 0.22, 5, 0.16), glow("etoile", "#ffe14a", 1.6));
    for (let k = 0; k < 18; k++) { const y = 0.75 + (k / 18) * 2.2, r = mix(1.25, 0.2, (y - 0.6) / 2.6), a = k * 2.4; const m = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), new THREE.MeshBasicMaterial({ color: cols[k % 5], fog: false })); m.position.set(tx + r * Math.sin(a), y, tz + r * Math.cos(a)); root.add(m); LUM.push(m); } }
  // ===== TEMPLE (x = 80), de nuit =====
  nc.add(box(KX, -0.2, -2, 16, 0.2, 18), mat("gravier", () => ({ map: sol("g", "#cfc6b4", "#9a917e") })));
  b.add(box(KX, 0, -7, 9, 3.4, 3), mat("hall", { color: "#9a3a2a" }));
  b.add(box(KX, 3.4, -7, 10.5, 0.45, 4.4), mat("toitt", { color: "#2c2a34" }));
  b.add(box(KX, 3.85, -7, 7, 0.6, 2.8), mat("toitt", { color: "#2c2a34" }));
  for (let i = 0; i < 5; i++) nc.add(box(KX - 3 + i * 1.5, 1.0, -5.45, 0.9, 1.4, 0.05), glow("shoji", "#ffe2a0", 0.9));
  // pavillon de la cloche
  const BX = KX + 1.2, BZ = -1.0;
  for (const dx of [-1, 1]) for (const dz of [-1, 1]) b.add(cyl(BX + dx * 1.0, 0, BZ + dz * 1.0, 0.1, 2.8, 10), mat("poteau", { color: "#8a2a1e" }));
  b.add(box(BX, 2.8, BZ, 2.9, 0.22, 2.9), mat("toitt", { color: "#2c2a34" }));
  b.add(box(BX, 3.02, BZ, 1.9, 0.4, 1.9), mat("toitt", { color: "#2c2a34" }));
  b.add(rod([BX - 1.0, 2.6, BZ], [BX + 1.0, 2.6, BZ], 0.07), mat("poutre", { color: "#5a3a22" }));
  cloche = new THREE.Mesh(cyl(0, -1.35, 0, 0.5, 1.25, 28, 0.4), mat("bronze", { color: "#6f6a3a" })); cloche.position.set(BX, 2.55, BZ); root.add(cloche);
  { const c2 = new THREE.Mesh(cyl(0, -0.1, 0, 0.4, 0.12, 24, 0.25), mat("bronze", { color: "#6f6a3a" })); cloche.add(c2); }
  buche = new THREE.Mesh(rod([-1.1, 0, 0], [0, 0, 0], 0.11, 12), mat("buche", { color: "#c9a77a" })); buche.position.set(BX - 0.55, 1.75, BZ); root.add(buche);
  for (const s of [-1, 1]) { b.add(rod([BX - 1.1, 2.6, BZ + s * 0.08], [BX - 1.1, 1.75, BZ + s * 0.08], 0.012), mat("corde", { color: "#e8e0c8" })); }
  for (const [x, z] of [[KX - 3.5, 1.5], [KX + 3.8, 1.5], [KX - 3.5, -3], [KX + 3.8, -3]]) { b.add(box(x, 0, z, 0.4, 1.0, 0.4), mat("pierre", { color: "#9a958c" })); nc.add(box(x, 1.0, z, 0.36, 0.36, 0.36), glow("lanterne", "#ffc870", 1.3)); b.add(box(x, 1.36, z, 0.6, 0.12, 0.6), mat("pierre", { color: "#9a958c" })); }
  for (const s of [-1, 1]) for (let k = 0; k < 3; k++) { const x = KX + s * (6 + k * 0.8), z = -3 - k * 2.5; b.add(cyl(x, 0, z, 0.15, 1.2, 8), mat("tronc", { color: "#6a4026" })); b.add(cyl(x, 1.0, z, 1.0, 2.4, 10, 0.0), mat("pin", { color: "#1f4a34" })); }
  b.build(root); nc.build(root, false);

  // ---------------- mise en scène ----------------
  return (t: number, f: number, api: Stage, s: Shot) => {
    if (vitreTex) vitreTex.offset.x = (t * 0.35) % 1;
    LUM.forEach((m, i) => { m.visible = (Math.floor(t * 2.5 + i * 0.7) % 4) !== 0; });
    // cloche : la bûche recule puis frappe
    let sw = 0, sh = 0;
    for (const a of STRIKES) { if (t > a - 0.7 && t < a) sw = Math.max(sw, ss(ramp(t, a - 0.7, a - 0.15)) * (1 - ss(ramp(t, a - 0.15, a)))); if (t >= a && t < a + 1.5) sh = Math.max(sh, Math.exp(-(t - a) * 3)); }
    if (buche) buche.position.x = KX + 1.2 - 0.55 - 0.6 * sw;
    if (cloche) cloche.rotation.z = 0.04 * sh * Math.sin((t) * 30);
    const between = (a: number, c: number) => t >= a && t < c;
    const vfCards = (C: number[], q: number, x: number, y: number, z: number, w = 0.3) => {
      if (!between(q + 0.2, C[3] + 0.1)) return; const k = pop(ramp(t, q + 0.2, q + 0.5));
      api.card({ key: "pv", w: 400, h: 200, draw: panneau("VRAI", "#2a9d5a"), x: x - w * 0.62, y, z, W: w * k, H: w * 0.5 * k, roll: 0.08 });
      api.card({ key: "pf", w: 400, h: 200, draw: panneau("FAUX", "#d0343a"), x: x + w * 0.62, y, z, W: w * k, H: w * 0.5 * k, roll: -0.08 });
    };
    // ===== TRAIN (25 décembre, tout le monde au travail) =====
    if (between(T.faux1 - 0.2, T.soir + 0.1)) {
      const sp = [[-1.15, -2.2, 0], [-1.15, 2.0, 1], [1.15, -0.6, 2], [1.15, 1.7, 3], [1.15, -3.4, 4], [-1.15, -4.6, 1], [1.15, 3.9, 2]] as const;
      sp.forEach(([x, z, v], i) => api.person({ o: COSTUMES[v], okey: "c" + i, x, z, seed: 10 + i, view: "front", front: { expr: i % 3 ? "flat" : "dazed", mode: "sit", blink: (f + i * 17) % 90 < 4, arms: i % 2 ? "hold" : undefined } }));
      api.person({ o: YUKI_H, okey: "yuki", x: -1.15, z: 0, seed: 2, view: "front", front: { expr: t < T.trav + 0.3 ? "shock" : t < T.chret ? "nervous" : "smile", mode: "sit", look: t < T.chret ? 0.6 : 0, arms: t < T.trav + 0.3 ? "cheeks" : undefined, armK: 0.5 } });
      if (t < T.chret) { const k = pop(ramp(t, T.faux1, T.faux1 + 0.35)); api.card({ key: "cal25x", w: 300, h: 300, draw: calendrier("25", "DÉC", true), x: -0.2, y: 1.75, z: 0.4, W: 0.5 * k, H: 0.5 * k }); }
      else { const k = pop(ramp(t, T.chret, T.chret + 0.3)); api.card({ key: "pct", w: 300, h: 300, draw: gros("1 %", "#3f6fb5", 110), x: -0.75, y: 1.62, z: 0.3, W: 0.26 * k, H: 0.26 * k }); }
    }
    // ===== RUE =====
    const enRue = t < T.faux1 + 0.2 || between(T.soir - 0.2, T.n3 + 0.2) || t >= T.noel2 - 0.2;
    if (enRue) {
      // la file devant le marchand de poulet (toujours là)
      const file = [0, 4, 3, 1, 5];
      file.forEach((v, i) => api.person({ o: PASSANTS[v], okey: "q" + i, x: SH.x + (i % 2 ? 0.08 : -0.08), z: -0.4 + i * 0.75 - 3.0 + 3.0, seed: 20 + i, dir: [-1, -0.6], front: { expr: i % 2 ? "smile" : "neutral", mode: "stand", blink: (f + i * 23) % 100 < 4 }, side: { expr: i % 2 ? "smile" : "neutral", mode: "stand" } }));
      const yuQ = t < T.vf || between(T.n2 - 0.2, T.n3 + 0.2);
      if (yuQ) {
        const big = between(C2[0] - 0.1, T.auj);
        const ex = t < T.vf ? (t < T.queue ? "grin" : "laugh") : t < T.poulet ? "smile" : between(C2[0], C2[3]) ? "nervous" : t < T.auj ? "wow" : "grin";
        api.person({ o: YUKI_H, okey: "yuki", x: SH.x, z: 3.2, seed: 2, view: big ? "front" : undefined, dir: big ? undefined : [-1, -0.6], front: { expr: ex as any, mode: "stand", arms: t > T.vrai2 && t < T.auj ? "cheeks" : undefined, armK: 0.6 }, side: { expr: ex as any, mode: "stand" } });
        if (between(T.poulet - 0.1, C2[0])) { const k = pop(ramp(t, T.poulet - 0.1, T.poulet + 0.25)); api.card({ key: "seau", w: 300, h: 300, draw: seau, x: SH.x + 0.05, y: 2.15, z: 3.0, W: 0.4 * k, H: 0.4 * k }); }
        vfCards(C2, T.q2, SH.x, 2.05, 3.1);
        if (between(T.pub - 0.1, T.auj)) { const k = pop(ramp(t, T.pub - 0.1, T.pub + 0.25)); api.card({ key: "tv", w: 400, h: 270, draw: tv1974, x: SH.x - 0.05, y: 2.15, z: 2.9, W: 0.55 * k, H: 0.37 * k }); }
        if (between(T.auj, T.n3)) { const k = pop(ramp(t, T.sem - 0.2, T.sem + 0.15)); if (k > 0) api.card({ key: "res", w: 300, h: 300, draw: reserve, x: SH.x + 0.2, y: 2.3, z: 3.0, W: 0.5 * k, H: 0.5 * k }); }
        if (between(T.vrai2, T.vrai2 + 0.5)) api.card({ key: "b" + Math.floor((t - T.vrai2) * 10), w: 500, h: 500, draw: (p) => fxBurst(p, (t - T.vrai2) / 0.5, "#9aff8a"), x: SH.x, y: 1.6, z: 2.9, W: 0.9, H: 0.9 });
      } else if (t < T.faux1 + 0.2) { // B, C : Yuki au milieu de la rue
        const ex = t < T.moi ? "grin" : t < T.n1 ? (t < T.trom + 0.2 ? "nervous" : "sly") : between(C1[0], C1[3]) ? "nervous" : "smile";
        api.person({ o: YUKI_H, okey: "yuki", x: RX, z: 3.2, seed: 2, front: { expr: ex as any, mode: "stand", arms: between(T.trom + 0.3, T.n1) ? "point" : t < T.moi ? "hips" : undefined } });
        if (between(T.aff, T.moi)) { const k = pop(ramp(t, T.aff, T.aff + 0.3)); [["1", "#3f6fb5"], ["2", "#2a8f6a"], ["3", "#c0353a"]].forEach(([n, c], i) => api.card({ key: "num" + n, w: 300, h: 300, draw: numero(n, i === 2 && t > T.seule ? "#ff4a4a" : c), x: RX - 0.42 + i * 0.42, y: 2.05, z: 3.0, W: 0.25 * k, H: 0.27 * k })); }
        if (between(T.ferie - 0.2, T.q1 + 0.1)) { const k = pop(ramp(t, T.ferie - 0.2, T.ferie + 0.15)); api.card({ key: "cal25", w: 300, h: 300, draw: calendrier("25", "DÉC"), x: RX + 0.02, y: 2.18, z: 3.0, W: 0.34 * k, H: 0.34 * k }); }
        vfCards(C1, T.q1, RX, 2.1, 3.0, 0.26);
      } else if (t < T.noel2 - 0.2) { // E : soirée en amoureux
        const k = ss(ramp(t, T.soir - 0.2, T.n2));
        [[-0.55, 4, 0], [0.55, 1, 3]].forEach(([dx, a, b2], j) => { const z = mix(-3 - j * 2.5, 0.6 - j * 2.5, k); [a, b2].forEach((v, i) => api.person({ o: PASSANTS[v], okey: "cp" + j + i, x: RX + dx + (i ? 0.25 : -0.25), z, seed: 70 + j * 2 + i, dir: [0, 1], front: { expr: "smile_closed", mode: "stroll", phase: t * 1.1 + i * 0.5 }, side: { expr: "smile", mode: "march", phase: t * 1.1 } })); api.card({ key: "coeur", w: 300, h: 300, draw: coeur(), x: RX + dx, y: 2.05 + 0.05 * Math.sin(t * 4 + j), z, W: 0.3, H: 0.3 }); });
        api.person({ o: YUKI_H, okey: "yuki", x: RX + 1.4, z: 2.4, seed: 2, dir: [-1, -0.3], front: { expr: t < T.amou + 0.4 ? "wow" : "grin", mode: "stand", arms: t > T.valent ? "cheeks" : undefined, armK: 0.5 }, side: { expr: "wow", mode: "stand" } });
        if (between(T.valent - 0.1, T.n2)) { const kk = pop(ramp(t, T.valent - 0.1, T.valent + 0.25)); api.card({ key: "gcoeur", w: 300, h: 300, draw: coeur("#ff2a5a"), x: RX + 1.1, y: 2.6, z: -1, W: 1.1 * kk, H: 1.1 * kk }); }
      } else { // H : fin
        api.person({ o: YUKI_H, okey: "yuki", x: RX, z: 3.2, seed: 2, front: { expr: t < T.toi2 ? "laugh" : t < T.abo ? "grin" : "laugh", mode: "stand", arms: t >= T.abo ? "up" : t >= T.toi2 ? "point" : "hips", wave: t >= T.abo ? t * 3 : undefined } });
        if (t < T.toi2) { const k1 = pop(ramp(t, T.noel2, T.noel2 + 0.3)), k2 = pop(ramp(t, T.galant - 0.4, T.galant - 0.1));
          api.card({ key: "seauF", w: 300, h: 300, draw: seau, x: RX - 0.32, y: 2.1, z: 3.0, W: 0.32 * k1, H: 0.32 * k1 });
          if (k2 > 0) api.card({ key: "coeurF", w: 300, h: 300, draw: coeur(), x: RX + 0.32, y: 2.1, z: 3.0, W: 0.32 * k2, H: 0.32 * k2 }); }
        else if (t < T.abo) [["1", "#3f6fb5"], ["2", "#2a8f6a"], ["3", "#c0353a"]].forEach(([n, c], i) => { const kk = pop(ramp(t, T.toi2 + 0.15 * i, T.toi2 + 0.15 * i + 0.3)); api.card({ key: "f" + n, w: 300, h: 300, draw: numero(n, c), x: RX - 0.42 + i * 0.42, y: 2.08, z: 3.0, W: 0.25 * kk, H: 0.27 * kk }); });
      }
    }
    // ===== TEMPLE =====
    if (between(T.n3 - 0.2, T.noel2 + 0.1)) {
      [[KX - 1.6, 2.2, 0], [KX - 2.3, 3.0, 4], [KX - 1.4, 3.8, 3]].forEach(([x, z, v], i) => api.person({ o: PASSANTS[v], okey: "t" + i, x, z, seed: 80 + i, dir: [1, -1], front: { expr: t > T.fait ? "smile" : "neutral", mode: "stand", blink: (f + i * 29) % 110 < 4 }, side: { expr: "neutral", mode: "stand" } }));
      const fam = t >= T.fait;
      const ex = between(C3[0], C3[3]) ? "nervous" : t < T.vrai3 ? "wow" : t < T.fait ? "proud" : "smile";
      api.person({ o: YUKI_H, okey: "yuki", x: fam ? KX - 0.3 : KX + 0.1, z: 1.0, seed: 2, view: between(C3[0] - 0.1, T.vrai3) || fam ? "front" : undefined, dir: [1, -0.6], front: { expr: ex as any, mode: "stand", arms: fam ? "hips" : undefined }, side: { expr: ex as any, mode: "stand" } });
      if (fam) [[KX - 1.0, 1.0, 5], [KX + 0.4, 1.0, 1], [KX + 0.95, 1.3, 2]].forEach(([x, z, v], i) => api.person({ o: PASSANTS[v], okey: "fa" + i, x, z, seed: 90 + i, scale: i === 2 ? 0.75 : 1, view: "front", front: { expr: i === 2 ? "laugh" : "smile", mode: "stand" } }));
      vfCards(C3, T.q3, KX + 0.1, 2.0, 1.3, 0.28);
      for (const a of STRIKES) if (between(a, a + 0.6)) api.card({ key: "ring" + Math.floor((t - a) * 10), w: 500, h: 500, draw: (p) => fxBurst(p, (t - a) / 0.6, "#ffe9a0"), x: KX + 1.2, y: 1.9, z: -0.3, W: 1.4, H: 1.4, soft: true });
      if (between(T.desir - 0.1, T.souvent)) { const k = pop(ramp(t, T.ilya - 0.2, T.ilya + 0.15)); if (k > 0) api.card({ key: "108", w: 300, h: 300, draw: gros("108", "#c0353a", 120), x: KX + 0.4, y: 2.25, z: 0.6, W: 0.6 * k, H: 0.6 * k }); }
      if (between(T.minuit - 0.15, T.fait)) { const k = pop(ramp(t, T.minuit - 0.15, T.minuit + 0.2)); api.card({ key: "horloge", w: 300, h: 300, draw: horloge, x: KX + 2.3, y: 2.0, z: 0.4, W: 0.45 * k, H: 0.45 * k }); }
      if (between(T.famille - 0.1, T.noel2)) { const k = pop(ramp(t, T.famille - 0.1, T.famille + 0.25)); api.card({ key: "cal11", w: 300, h: 300, draw: calendrier("1er", "JANV"), x: KX - 0.1, y: 2.5, z: 1.0, W: 0.5 * k, H: 0.5 * k }); }
    }
  };
};

const cdTitles = (C: number[], q: number) => [
  { a: F(q), b: F(C[0]), txt: "VRAI OU FAUX ?" },
  { a: F(C[0]), b: F(C[1]), txt: "3", size: 300, y: 170, col: "blanc" },
  { a: F(C[1]), b: F(C[2]), txt: "2", size: 300, y: 170, col: "blanc" },
  { a: F(C[2]), b: F(C[3] + 0.35), txt: "1", size: 300, y: 170, col: "blanc" },
];

export const NOELJAPON: ShortDef = {
  id: "Noeljapon", frames: END, shots: SHOTS, words: words as any, audio: "noeljapon/mix.wav",
  moods: { nuit, dedans, interdit, temple, vrai }, sun: [0.5, 0.8, 0.5], build,
  light: [
    { f: 0, mood: "nuit" }, { f: F(C1[0]), mood: "interdit", dur: 8 }, { f: F(T.faux1 - 0.08), mood: "interdit" }, { f: F(T.trav), mood: "dedans", dur: 12 },
    { f: F(T.soir - 0.1), mood: "nuit" }, { f: F(C2[0]), mood: "interdit", dur: 8 }, { f: F(T.vrai2 - 0.08), mood: "vrai" }, { f: F(T.auj - 0.08), mood: "nuit", dur: 10 },
    { f: F(T.n3 - 0.1), mood: "temple" }, { f: F(C3[0]), mood: "interdit", dur: 8 }, { f: F(T.vrai3 - 0.08), mood: "vrai" }, { f: F(T.coup), mood: "temple", dur: 12 },
    { f: F(T.noel2 - 0.1), mood: "nuit" },
  ],
  titles: [
    { a: 0, b: F(T.moi), txt: "VRAI OU FAUX ?\nNOËL AU JAPON", size: 100 },
    { a: F(T.n1), b: F(T.q1), txt: "N°1 : FÉRIÉ ?" },
    ...cdTitles(C1, T.q1),
    { a: F(T.faux1), b: F(T.soir - 0.1), txt: "FAUX !", col: "rouge", size: 170 },
    { a: F(T.n2), b: F(T.q2), txt: "N°2 : LE POULET" },
    ...cdTitles(C2, T.q2),
    { a: F(T.vrai2), b: F(T.slog), txt: "VRAI !", col: "vert", size: 170 },
    { a: F(T.slog), b: F(T.auj), txt: "« KENTUCKY\nPOUR NOËL ! »", size: 96, col: "blanc" },
    { a: F(T.n3), b: F(T.q3), txt: "N°3 : LA CLOCHE" },
    ...cdTitles(C3, T.q3),
    { a: F(T.vrai3), b: F(T.coup), txt: "VRAI !", col: "vert", size: 170 },
    { a: F(T.joya), b: F(T.coup), txt: "JOYA NO KANE", size: 90, y: 420 },
    { a: F(T.fait), b: F(T.noel2 - 0.1), txt: "LA VRAIE FÊTE :\nLE NOUVEL AN", col: "vert", size: 96 },
    { a: F(T.toi2), b: F(T.abo), txt: "TU AVAIS TROUVÉ ?" },
    { a: F(T.abo), b: END, txt: "ABONNE-TOI !", col: "rouge" },
  ],
};
