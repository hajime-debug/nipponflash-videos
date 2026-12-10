// Short 1, « Comment ton supermarché te piège » : tout en code, personnages dessinés, décor construit, aucune image générée.
import * as THREE from "three";
import { ShortDef, Shot, Stage, V3, DAY, FPS, sayer, ss, sss, pop, ramp, mix, mix3, clamp01, Mood } from "../moteur/engine";
import { Batch, box, cyl, rod, ctex, mat, glow, instances, M4, signTex, V, rng } from "../moteur/geo";
import { LIGHTS } from "../moteur/look/lights";
import { PAPY, DIRECTEUR, CLIENTE, CLIENT, Pen, INK, fxNote, Expr, mul, Outfit } from "../moteur/toon";
import { GRADES } from "../moteur/look/grade";
import { ITEM, GEO, caddie, chipsTex, bagGeo, leafTex } from "./objets";
import words from "./super-words.json";

const say = sayer(words as any);
const F = (t: number) => Math.round(t * FPS);
const T = {
  piege: say("piège"), papy: say("Papy venait"), lait1: say("lait"), chercher: say("chercher"), paquet: say("paquet"), la: say("Et là"), pom: say("pommes"), tom: say("tomates"), sal: say("salades"), remplit: say("Il remplit"),
  sain: say("sain"), fier: say("fier"), exact: say("Et c'est exactement"), att: say("attendaient"), fait: say("En fait"), cerv: say("cerveau"), perm: say("permission"),
  pris: say("J'ai pris"), broc: say("brocolis"), donc: say("donc"), merite: say("mérité"), chips: say("chips"), chips2: say("Et les chips"), juste: say("juste après"),
  lait2: say("Et son lait"), fond: say("tout au"), alors: say("Alors il"), gat: say("gâteaux"), trav2: say("il traverse", 2), sauc: say("saucisson"), mus: say("La musique"), donc2: say("donc il ralentit"), ral: say("ralentit"),
  cad: say("Le caddie"), imm: say("immense"), vide: say("vide"), res: say("Résultat"), lait3: say("lait", 3), papy2: say("Papy venait", 2), repart: say("Il repart"), tout: say("tout", 2), sauf: say("Sauf"),
};
const END = F(39.6);

// ---------------- ambiances ----------------
const D = LIGHTS.day;
const magasin: Mood = { L: { ...D, lit: [1.5, 1.45, 1.34], shade: [0.46, 0.44, 0.5], lift: [0.05, 0.05, 0.09], sideK: 0.86, fogNear: 60, fogFar: 260, fog: "#cfe0f2", charTint: [1, 0.96, 0.94] }, sat: 1.12 };
const complot: Mood = { L: { ...D, lit: [0.82, 0.86, 1.28], shade: [0.2, 0.22, 0.42], lift: [0.03, 0.04, 0.12], sideK: 0.8, fogNear: 14, fogFar: 70, fog: "#1c2660", charTint: [0.74, 0.82, 1.0], charShade: 0.72, sideTint: [0.7, 0.72, 1.0] }, sat: 1.15, sky: ["#25306e", "#1d2760", "#182052", "#121945", "#0c1236"], grade: GRADES.golden };
const bureau: Mood = { L: { ...complot.L, lit: [1.15, 0.92, 1.3], shade: [0.3, 0.25, 0.5], fogNear: 30, fogFar: 90, fog: "#1a1540", charTint: [0.98, 0.9, 1.0], charShade: 0.9 }, sat: 1.15, sky: complot.sky, grade: GRADES.golden };

// ---------------- plans ----------------
const O: V3 = [60, 0, 0]; // bureau du directeur
const shot = (a: number, b: number, s: Omit<Shot, "a" | "b">): Shot => ({ a, b, ...s });
const papyZ = { walk: (t: number) => -19.2 - 1.75 * (t - T.alors) }; // traverse les gâteaux puis le saucisson
const slow = T.mus - 0.15;
const walkZ = (t: number) => (t < slow ? papyZ.walk(t) : papyZ.walk(slow) - 1.75 * (0.75 * (1 - Math.exp(-(t - slow) / 0.75))));
const SHOTS: Shot[] = [
  shot(0, F(say("fruits") - 0.26), { from: { pos: [0.02, 1.75, 17.2], look: [0, 1.5, 8], fov: 52 }, to: { pos: [0, 1.6, 7.4], look: [0, 1.45, -2], fov: 54 }, sun: [0.5, 0.8, 0.5] }),
  shot(F(say("fruits") - 0.26), F(say("sont") + 0.06), { from: { pos: [-2.3, 1.25, 4.9], look: [-0.7, 1.35, 0.6], fov: 48 }, to: { pos: [-0.6, 1.3, 4.6], look: [0.2, 1.4, 0.4], fov: 47 }, glide: 14, blur: 3 }),
  shot(F(say("sont") + 0.06), F(T.piege - 0.36), { from: { pos: [0.9, 2.3, 6.9], look: [0.2, 1.7, 0], fov: 50 }, to: { pos: [1.0, 2.5, 7.3], look: [0.2, 1.75, 0], fov: 50 }, glide: 16 }),
  shot(F(T.piege - 0.36), F(T.papy - 0.1), { from: { pos: [2.6, 2.9, 7.6], look: [0.1, 1.5, 0.2], fov: 66 }, to: { pos: [1.5, 2.6, 6.6], look: [0.1, 1.45, 0.2], fov: 62 }, glide: 14, kicks: [F(T.piege) + 3] }),
  shot(F(T.papy - 0.1), F(T.la - 0.08), { from: { pos: [0.1, 1.5, 10.2], look: [0.1, 1.45, 5.6], fov: 36 }, to: { pos: [0.25, 1.55, 8.1], look: [0.12, 1.6, 4.0], fov: 36 }, blur: 9, focus: (t) => [0, 1.3, papyIn(t)] }),
  shot(F(T.la - 0.08), F(T.tom - 0.1), { from: { pos: [-1.5, 1.75, 4.3], look: [-1.55, 1.35, 0.8], fov: 38 }, to: { pos: [-1.6, 1.72, 3.6], look: [-1.6, 1.35, 0.7], fov: 37 }, glide: 14, blur: 4 }),
  shot(F(T.tom - 0.1), F(T.sal - 0.1), { from: { pos: [0.05, 1.75, 3.9], look: [0, 1.35, 0.7], fov: 37 }, to: { pos: [0, 1.7, 3.4], look: [0, 1.35, 0.7], fov: 37 }, glide: 11, blur: 4 }),
  shot(F(T.sal - 0.1), F(T.remplit - 0.08), { from: { pos: [1.65, 1.75, 4.0], look: [1.65, 1.35, 0.7], fov: 38 }, to: { pos: [1.7, 1.7, 3.3], look: [1.65, 1.35, 0.7], fov: 37 }, glide: 11, blur: 4 }),
  shot(F(T.remplit - 0.08), F(T.sain - 0.38), { from: { pos: [1.15, 2.5, 8.0], look: [0.05, 0.95, 4.8], fov: 42 }, to: { pos: [0.9, 2.35, 7.6], look: [0.02, 1.0, 4.8], fov: 41 }, glide: 14, blur: 5 }),
  shot(F(T.sain - 0.38), F(T.exact - 0.06), { from: { pos: [0.2, 0.8, 8.2], look: [0, 1.25, 4.3], fov: 36 }, to: { pos: [-0.1, 0.75, 7.4], look: [0, 1.35, 4.3], fov: 35 }, glide: 14, blur: 6 }),
  shot(F(T.exact - 0.06), F(T.fait - 0.06), { from: { pos: [O[0] + 0.75, 1.85, 5.3], look: [O[0] + 0.08, 1.28, 0], fov: 42 }, to: { pos: [O[0] + 0.45, 1.74, 4.75], look: [O[0] + 0.07, 1.3, 0], fov: 41 }, blur: 3, sun: [-0.4, 0.55, 0.7] }),
  shot(F(T.fait - 0.06), F(T.pris - 0.1), { from: { pos: [0.1, 1.6, 8.5], look: [0, 1.62, 4.3], fov: 36 }, path: (_u, t) => { const k = ss(ramp(t, T.cerv - 0.3, T.cerv + 0.25)), z = ss(ramp(t, T.perm - 0.35, T.perm + 0.1)); return { pos: [0.05, 1.6, 7.0 + 1.35 * k - 0.1 * z - 0.35 * (t - T.fait) * (1 - k)], look: [0, 1.45 + 0.28 * k, 4.3], fov: 34 + 3 * k }; }, blur: 5 }),
  shot(F(T.pris - 0.1), F(T.chips2 - 0.12), { from: { pos: [0, 1.65, 8.2], look: [0, 1.75, 4.3], fov: 37.5 }, to: { pos: [0.1, 1.68, 8.0], look: [0, 1.75, 4.3], fov: 37.5 }, glide: 10, blur: 4, kicks: [F(T.merite) + 1] }),
  shot(F(T.chips2 - 0.12), F(T.juste - 0.1), { from: { pos: [-1.5, 1.6, -5.3], look: [2.0, 1.76, -12.0], fov: 56 }, to: { pos: [-1.5, 1.56, -5.95], look: [2.1, 1.75, -12.1], fov: 54 }, kicks: [F(T.chips2 + 0.12)] }),
  shot(F(T.juste - 0.1), F(T.lait2 - 0.1), { from: { pos: [-1.9, 1.6, -9.4], look: [1.1, 1.1, -12.8], fov: 44 }, to: { pos: [-1.6, 1.55, -9.8], look: [1.1, 1.12, -12.8], fov: 42 }, glide: 14, blur: 3 }),
  shot(F(T.lait2 - 0.1), F(T.alors - 0.08), { from: { pos: [0, 1.6, -17.0], look: [0, 1.6, -38], fov: 14 }, to: { pos: [0, 1.75, -9.5], look: [0, 1.7, -38], fov: 52 } }),
  shot(F(T.alors - 0.08), F(T.trav2 - 0.05), { from: { pos: [2.5, 1.4, -19], look: [-0.5, 1.15, -19] }, path: (_u, t) => ({ pos: [2.6, 1.35, walkZ(t) - 0.3], look: [-0.6, 1.02, walkZ(t) - 0.5], fov: 58 }), blur: 2 }),
  shot(F(T.trav2 - 0.05), F(T.mus - 0.1), { from: { pos: [2.5, 1.4, -19], look: [-0.5, 1.15, -19] }, path: (_u, t) => ({ pos: [2.5, 0.95, walkZ(t) - 0.9], look: [-0.6, 1.25, walkZ(t) - 0.5], fov: 60 }), glide: 16, blur: 2 }),
  shot(F(T.mus - 0.1), F(T.donc2 - 0.05), { from: { pos: [-1.5, 2.2, -31.9], look: [-2.75, 3.0, -34.4], fov: 46 }, to: { pos: [-1.8, 2.3, -32.2], look: [-2.75, 3.0, -34.4], fov: 44 }, glide: 14 }),
  shot(F(T.donc2 - 0.05), F(T.cad - 0.1), { from: { pos: [2.5, 1.4, -19], look: [-0.5, 1.15, -19] }, path: (u, t) => ({ pos: [2.6 - 0.3 * u, 1.3, walkZ(t) - 0.5], look: [-0.6, 1.1, walkZ(t) - 0.5], fov: 58 - 3 * u }), glide: 14, blur: 3 }),
  shot(F(T.cad - 0.1), F(T.vide - 0.5), { from: { pos: [0.3, 1.0, -5.6], look: [0.02, 1.05, -10.4], fov: 46 }, to: { pos: [0.06, 1.35, -2.35], look: [0.04, 1.45, -10.4], fov: 50 }, kicks: [F(T.imm) + 1], blur: 3 }),
  shot(F(T.vide - 0.5), F(T.res - 0.08), { from: { pos: [0.1, 4.0, -3.6], look: [0.04, 1.0, -9.6], fov: 47 }, to: { pos: [0.08, 4.1, -4.0], look: [0.04, 1.0, -9.6], fov: 47 }, glide: 16 }),
  shot(F(T.res - 0.08), F(T.repart - 0.06), { from: { pos: [0.4, 1.4, 20.6], look: [0, 1.75, 13], fov: 37 }, to: { pos: [0.2, 1.4, 19.6], look: [0, 1.75, 13], fov: 37 }, sun: [0.5, 0.8, 0.5], blur: 4 }),
  shot(F(T.repart - 0.06), F(T.sauf - 0.08), { from: { pos: [0.5, 1.1, 19.6], look: [0.05, 1.7, 12.6], fov: 42 }, to: { pos: [0.5, 0.9, 22.4], look: [0.05, 2.45, 12.6], fov: 43 }, glide: 12, sun: [0.5, 0.8, 0.5], kicks: [F(T.tout + 0.24)] }),
  shot(F(T.sauf - 0.08), END, { from: { pos: [0.3, 1.75, -35.3], look: [0, 1.48, -38], fov: 38 }, to: { pos: [0.05, 1.68, -36.1], look: [0, 1.48, -38], fov: 36 }, blur: 4 }),
];
function papyIn(t: number) { return mix(6.4, 4.3, ss(ramp(t, T.papy - 0.5, T.la - 0.2))); }

// ---------------- textures ----------------
const floorTex = () => ctex("sol", 1024, 1024, (g, r) => {
  g.fillStyle = "#6f6873"; g.fillRect(0, 0, 1024, 1024);
  for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) {
    const c = (x + y) % 2 ? ["#f1e7d3", "#ecdfc8", "#f4ebd9"] : ["#e2d0b4", "#dcc9ab", "#e6d6bd"];
    g.fillStyle = c[Math.floor(r() * 3)]; g.fillRect(x * 256 + 3, y * 256 + 3, 250, 250);
    for (let i = 0; i < 5; i++) { g.fillStyle = `rgba(120,90,70,${0.03 + r() * 0.04})`; g.beginPath(); g.ellipse(x * 256 + r() * 256, y * 256 + r() * 256, 20 + r() * 60, 8 + r() * 20, r() * 3, 0, 7); g.fill(); }
  }
});
const woodTex = (k: string, a: string, b: string) => ctex("bois" + k, 512, 512, (g, r) => {
  g.fillStyle = a; g.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 4; y++) { g.fillStyle = y % 2 ? a : mul(a, [0.95, 0.94, 0.93]); g.fillRect(0, y * 128, 512, 128); for (let i = 0; i < 14; i++) { g.strokeStyle = b; g.globalAlpha = 0.18 + r() * 0.22; g.lineWidth = 1.5 + r() * 2.5; const yy = y * 128 + 8 + r() * 112; g.beginPath(); g.moveTo(0, yy); g.bezierCurveTo(150, yy + r() * 10 - 5, 340, yy + r() * 10 - 5, 512, yy); g.stroke(); } g.globalAlpha = 1; g.fillStyle = "#3b2418"; g.fillRect(0, y * 128, 512, 5); }
});
const wallTex = () => ctex("mur", 512, 512, (g) => { g.fillStyle = "#f3ead6"; g.fillRect(0, 0, 512, 512); g.fillStyle = "#4d9d8a"; g.fillRect(0, 300, 512, 212); g.fillStyle = "#f2b13c"; g.fillRect(0, 278, 512, 26); g.fillStyle = "rgba(36,23,38,0.5)"; g.fillRect(0, 300, 512, 5); g.fillRect(0, 272, 512, 5); g.fillStyle = "rgba(255,255,255,0.10)"; for (let i = 0; i < 6; i++) g.fillRect(i * 90, 305, 40, 207); });
const brickTex = () => ctex("brique", 512, 512, (g, r) => { g.fillStyle = "#8f6a58"; g.fillRect(0, 0, 512, 512); for (let y = 0; y < 8; y++) for (let x = -1; x < 5; x++) { g.fillStyle = ["#cf7d58", "#c67350", "#d68a64", "#bd6b4b"][Math.floor(r() * 4)]; g.fillRect(x * 128 + (y % 2) * 64 + 4, y * 64 + 4, 120, 56); } });
const paveTex = () => ctex("trottoir", 512, 512, (g, r) => { g.fillStyle = "#857f86"; g.fillRect(0, 0, 512, 512); for (let y = 0; y < 2; y++) for (let x = 0; x < 2; x++) { g.fillStyle = ["#c9c3bd", "#c1bab4", "#d0cac4"][Math.floor(r() * 3)]; g.fillRect(x * 256 + 4, y * 256 + 4, 248, 248); } });

// ---------------- dessins 2D ----------------
const bulle = (inner: (p: Pen) => void) => (p: Pen) => { for (const [x, y, r] of [[90, 470, 16], [130, 425, 26]] as const) p.ell(x, y, r, r * 0.9, "#ffffff", 9); p.ell(280, 220, 230, 180, "#ffffff", 11); inner(p); };
const lait2D = (p: Pen, x: number, y: number, s: number, face?: "sad" | "wave") => {
  p.poly([[x - 60 * s, y - 60 * s], [x + 60 * s, y - 60 * s], [x + 60 * s, y + 130 * s], [x - 60 * s, y + 130 * s]], "#fbfdff", 9 * s);
  p.poly([[x - 60 * s, y + 70 * s], [x - 20 * s, y + 52 * s], [x + 25 * s, y + 85 * s], [x + 60 * s, y + 64 * s], [x + 60 * s, y + 130 * s], [x - 60 * s, y + 130 * s]], "#3b82d6", 0);
  p.poly([[x - 60 * s, y - 60 * s], [x - 38 * s, y - 125 * s], [x + 38 * s, y - 125 * s], [x + 60 * s, y - 60 * s]], "#3b82d6", 9 * s);
  p.poly([[x - 38 * s, y - 150 * s], [x + 38 * s, y - 150 * s], [x + 38 * s, y - 122 * s], [x - 38 * s, y - 122 * s]], "#5b9ae6", 8 * s);
  if (face) { for (const k of [-1, 1]) { p.ell(x + k * 24 * s, y - 5 * s, 14 * s, 17 * s, "#ffffff", 5 * s); p.dot(x + k * 24 * s, y + 2 * s, 7 * s); p.stroke([[x + k * 38 * s, y - 32 * s], [x + k * 12 * s, y - 42 * s]], 7 * s); } p.arc(x, y + 52 * s, 20 * s, 14 * s, 200, 340, 7 * s); }
};
const cerveau = (blink: number, k: number) => (p: Pen) => {
  p.line([[120, 330], [95 - 20 * k, 250 - 60 * k]], "#f1a7b8", 14); p.line([[380, 330], [410 + 18 * k, 250 - 70 * k]], "#f1a7b8", 14);
  for (const [x, y, r] of [[150, 230, 90], [250, 190, 105], [350, 230, 90], [185, 310, 85], [315, 310, 85], [250, 300, 110]] as const) p.ell(x, y, r, r * 0.82, "#f1a7b8", 14);
  for (const [x, y, r] of [[150, 230, 84], [250, 190, 99], [350, 230, 84], [185, 310, 80], [315, 310, 80], [250, 290, 110]] as const) p.ell(x, y, r, r * 0.82, "#f4b4c3", 0);
  for (const [x, y, rx, a0, a1] of [[175, 205, 52, 180, 330], [255, 165, 46, 160, 350], [335, 205, 52, 210, 360], [250, 135, 30, 200, 340]] as const) p.arc(x, y, rx, rx * 0.5, a0, a1, 9, "#c46f86");
  p.stroke([[250, 108], [246, 175]], 8, "#c46f86");
  for (const s of [-1, 1]) { if (blink) p.stroke([[250 + s * 52 - 22, 268], [250 + s * 52 + 22, 268]], 11); else { p.ell(250 + s * 52, 268, 30, 36, "#ffffff", 8); p.dot(250 + s * 52 + 6, 272, 14); } }
  p.ell(250, 335, 46, 30, "#5a1e28", 8, 0, 180); p.stroke([[204, 335], [296, 335]], 8);
};
const bonPour = (stamp: number) => (p: Pen) => {
  const g = p.g;
  p.poly([[20, 20], [680, 20], [680, 430], [20, 430]], "#fff8e6", 14);
  p.poly([[20, 20], [680, 20], [680, 110], [20, 110]], "#4f9a3d", 10);
  g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#fff8e6"; g.font = '900 62px "Titre","Arial Black"'; g.fillText("PERMISSION", 350, 68);
  g.fillStyle = INK; g.font = '900 54px "Titre","Arial Black"'; g.fillText("Bon pour", 350, 185); g.font = '900 66px "Titre","Arial Black"'; g.fillText("1 craquage", 350, 270);
  for (let i = 0; i < 3; i++) p.stroke([[90, 340 + i * 30], [330 - i * 30, 340 + i * 30]], 7, "#cdbf9f");
  if (stamp > 0) { g.save(); g.translate(520, 340); g.rotate(-0.22); g.scale(stamp, stamp); g.strokeStyle = "#d8342f"; g.lineWidth = 14; g.strokeRect(-130, -55, 260, 110); g.fillStyle = "#d8342f"; g.font = '900 72px "Titre","Arial Black"'; g.fillText("OUI !", 0, 6); g.restore(); }
};
const brocoli2D = (p: Pen) => { p.poly([[170, 230], [230, 230], [222, 370], [178, 370]], "#a9cf6f", 12); for (const [x, y, r] of [[120, 180, 62], [280, 180, 62], [200, 130, 82], [160, 225, 48], [240, 225, 48]] as const) p.ell(x, y, r, r * 0.9, "#3f8a3c", 12); for (const [x, y, r] of [[120, 178, 55], [280, 178, 55], [200, 130, 76], [160, 215, 42], [240, 215, 42]] as const) p.ell(x, y, r, r * 0.9, "#4c9c46", 0); for (const s of [-1, 1]) p.dot(200 + s * 26, 168, 8); p.arc(200, 185, 20, 14, 20, 160, 7); };
const chips2D = (p: Pen) => { p.poly([[70, 40], [330, 40], [345, 380], [55, 380]], "#d8342f", 13); p.clip([[70, 40], [330, 40], [345, 380], [55, 380]], () => { p.poly([[40, 150], [120, 130], [200, 160], [280, 130], [360, 155], [360, 290], [280, 270], [200, 300], [120, 270], [40, 290]], "#ffd23d", 8); }); for (const [x, y] of [[160, 215], [235, 225], [200, 190]] as const) { p.ell(x, y, 46, 33, "#f3c65a", 7, 0, 360, 20); p.ell(x - 8, y - 6, 20, 12, "#ffe9a8", 0, 0, 360, 20); } for (let i = 0; i < 9; i++) p.poly([[72 + i * 29, 40], [86 + i * 29, 22], [100 + i * 29, 40]], "#b52824", 5); };
const fleche = (p: Pen) => p.poly([[20, 70], [200, 70], [200, 20], [320, 120], [200, 220], [200, 170], [20, 170]], "#ffd935", 13);
const halo = (p: Pen) => { p.ell(200, 60, 170, 42, null, 30); p.ell(200, 60, 170, 42, null, 16); p.g.strokeStyle = "#ffd935"; p.g.lineWidth = 16; p.g.beginPath(); p.g.ellipse(200, 60, 170, 42, 0, 0, 7); p.g.stroke(); };
const rayons = (a: number) => (p: Pen) => { for (let i = 0; i < 14; i++) { const t = a + (i * 6.283) / 14; p.poly([[500, 500], [500 + 700 * Math.cos(t - 0.1), 500 + 700 * Math.sin(t - 0.1)], [500 + 700 * Math.cos(t + 0.1), 500 + 700 * Math.sin(t + 0.1)]], "#ffe27a", 0); } };
const etoile = (p: Pen) => p.poly([[60, 4], [72, 46], [116, 60], [72, 74], [60, 116], [48, 74], [4, 60], [48, 46]], "#fff3b0", 7);
const ecran = (k: number) => ctex("ecran" + k, 320, 240, (g, r) => {
  const p = new Pen(g); g.fillStyle = ["#2b6f86", "#2a5f94", "#35547f"][k % 3]; g.fillRect(0, 0, 320, 240); g.fillStyle = "rgba(255,255,255,0.14)"; for (let y = 0; y < 240; y += 8) g.fillRect(0, y, 320, 2);
  if (k % 4 === 0) { g.fillStyle = "#1c3b52"; g.fillRect(0, 170, 320, 70); for (let i = 0; i < 7; i++) p.ell(40 + i * 40, 165, 22, 20, ["#d3302f", "#86c445", "#ee7a1c"][i % 3], 4); }
  else if (k % 4 === 1) { g.fillStyle = "#e8dcc2"; g.fillRect(0, 190, 320, 50); p.ell(160, 90, 48, 45, "#ffe2c2", 6); p.ell(160, 55, 52, 20, "#9a7b52", 6); for (const s of [-1, 1]) p.dot(160 + s * 18, 92, 5); p.arc(160, 112, 14, 9, 20, 160, 5); p.poly([[120, 140], [200, 140], [210, 220], [110, 220]], "#2f6b4a", 6); }
  else if (k % 4 === 2) { for (let y = 0; y < 3; y++) for (let x = 0; x < 6; x++) p.poly([[20 + x * 50, 30 + y * 68], [56 + x * 50, 30 + y * 68], [58 + x * 50, 84 + y * 68], [18 + x * 50, 84 + y * 68]], ["#d8342f", "#f0a21e", "#4f9a3d"][(x + y) % 3], 4); }
  else { lait2D(p, 160, 120, 0.7); }
  g.fillStyle = "#ff4b3e"; g.beginPath(); g.arc(26, 24, 9, 0, 7); g.fill();
});

// ---------------- monde ----------------
const build = (root: THREE.Group) => {
  const b = new Batch(), noCast = new Batch();
  const floor = mat("sol", () => { const t = floorTex(); t.repeat.set(1, 1); return { map: t }; });
  const wall = mat("mur", () => ({ map: wallTex() })), white = mat("blanc", { color: "#f4f1ea" }), steel = mat("acier", { color: "#9aa5b3" }), dark = mat("sombre", { color: "#4a4456" }), wood = mat("bois", () => ({ map: woodTex("a", "#c98a50", "#7a4a26") })), green = mat("vert", { color: "#4d9d8a" });
  // coque du magasin
  noCast.add(box(0, -0.2, -16, 15, 0.2, 48, 2.4), floor);
  for (const s of [-1, 1]) noCast.add(box(s * 7.6, 0, -16, 0.2, 5, 48, 5), wall);
  noCast.add(box(0, 0, -40.2, 15, 5, 0.2, 5), wall);
  noCast.add(box(0, 5, -16, 15.4, 0.2, 48), mat("plafond", { color: "#dfe6ea" }));
  for (let z = 4; z > -39; z -= 6) for (const x of [-3.6, 3.6]) noCast.add(box(x, 4.86, z, 1.5, 0.12, 3.2), glow("neon", "#fff7e2", 1.5));
  for (let z = 6; z > -39; z -= 6) noCast.add(box(0, 4.75, z, 15, 0.25, 0.16), steel);
  // façade + portes
  const brick = mat("brique", () => ({ map: brickTex() }));
  for (const s of [-1, 1]) { b.add(box(s * 5, 0, 8.1, 5.4, 5.6, 0.35, 2.2), brick); b.add(box(s * 5, 0.9, 8.32, 3.6, 2.3, 0.12), steel); b.add(box(s * 5, 1.0, 8.36, 3.4, 2.1, 0.12), mat("vitre", { color: "#8fc7dd" })); }
  b.add(box(0, 3.3, 8.1, 4.8, 2.3, 0.35, 2.2), brick);
  b.add(box(0, 3.55, 8.5, 6.4, 1.15, 0.5), green);
  noCast.add((() => { const g = new THREE.PlaneGeometry(6.1, 0.95); g.scale(0.72, 0.78, 1); g.translate(0, 4.12, 8.77); return g; })(), mat("enseigne", () => ({ map: signTex("enseigne", 1024, 160, "SUPERMARCHÉ", "#4d9d8a", "#fff6e0", 0.62) })));
  for (let i = -5; i < 6; i++) b.add(box(i * 0.58, 3.28, 9.0, 0.58, 0.1, 1.2), mat(i % 2 ? "sto1" : "sto2", { color: i % 2 ? "#f4f1ea" : "#d8342f" }));
  for (const s of [-1, 1]) b.add(box(s * 2.35, 0, 8.1, 0.2, 3.35, 0.5), steel);
  noCast.add(box(0, -0.2, 14.2, 40, 0.2, 12, 1.6), mat("trottoir", () => ({ map: paveTex() })));
  noCast.add(box(0, -0.34, 27, 60, 0.2, 14), mat("route", { color: "#6d6a78" }));
  for (const [x, z] of [[-6.5, 11], [6.8, 10.5]] as const) { b.add(box(x, 0, z, 1.2, 0.6, 1.2), mat("pot", { color: "#b5603c" })); const g = new THREE.IcosahedronGeometry(0.95, 3); g.translate(x, 1.35, z); b.add(g, mat("buisson", { color: "#5f9a4c" })); }
  for (const x of [-9, 9.5]) { b.add(box(x, 0, 4.5, 6, 7, 6, 2.2), mat("imm" + x, { color: x < 0 ? "#e0b98a" : "#c99a9a" })); }
  // portes coulissantes
  const doors = [-1, 1].map((s) => { const g = new THREE.Group(), bb = new Batch(); for (const [x, w] of [[-1.08, 0.09], [1.08, 0.09]] as const) bb.add(box(x, 0, 0, w, 3.2, 0.09), steel); for (const y of [0.0, 1.5, 3.1]) bb.add(box(0, y, 0, 2.2, 0.1, 0.08), steel); bb.build(g); const gl = new THREE.Mesh(new THREE.PlaneGeometry(2.1, 3.1), new THREE.MeshBasicMaterial({ color: "#bfe6f5", transparent: true, opacity: 0.28, depthWrite: false })); gl.position.y = 1.6; gl.layers.set(3); g.add(gl); g.position.set(s * 1.13, 0, 8.0); root.add(g); return { g, s }; });
  // ---- présentoir de fruits et légumes sur sa tapette ----
  const stand = new THREE.Group(); root.add(stand);
  const sb = new Batch();
  const crate = (x: number, y: number, z: number) => { sb.add(box(x, y, z, 1.5, 0.06, 0.85, 1), wood); for (const s of [-1, 1]) { sb.add(box(x + s * 0.74, y, z, 0.05, 0.22, 0.85, 1), wood); sb.add(box(x, y, z + s * 0.42, 1.5, 0.22, 0.05, 1), wood); } };
  const ROWS = [[1.75, 0.5], [0.95, 0.92], [0.15, 1.34], [-0.65, 1.76]] as const; // z, y
  ROWS.forEach(([z, y]) => { sb.add(box(0, 0.16, z, 5.0, y - 0.16, 0.82, 1.2), mat("bois2", () => ({ map: woodTex("b", "#a96f3e", "#5f3a1e") }))); for (const x of [-1.65, 0, 1.65]) crate(x, y, z); });
  sb.build(stand);
  const r = rng(77);
  type Pile = { geo: THREE.BufferGeometry; col: string[]; n: number; s: number };
  const P: Record<string, Pile> = {
    apple: { geo: GEO.apple(), col: ["#d3302f", "#c8282c", "#e0483a"], n: 26, s: 1.15 }, green: { geo: GEO.apple(), col: ["#a7cf3d", "#9cc437"], n: 26, s: 1.1 }, tomato: { geo: GEO.ball(0.11, 0.82), col: ["#e5452b", "#ea5536"], n: 26, s: 1.1 }, orange: { geo: GEO.ball(0.11, 0.97), col: ["#f2901f", "#f59f34"], n: 24, s: 1.08 },
    salad: { geo: GEO.salad(2), col: ["#86c445", "#79b83c", "#95cf55"], n: 12, s: 1.25 }, carrot: { geo: GEO.carrot(), col: ["#ee7a1c", "#f0852c", "#e86f14"], n: 40, s: 1.2 }, banana: { geo: GEO.banana(), col: ["#f6cf3c", "#f1c52c"], n: 16, s: 1.3 }, beet: { geo: GEO.ball(0.11, 0.92), col: ["#8d2f5c", "#7c2750"], n: 24, s: 1.05 }, potato: { geo: GEO.ball(0.11, 0.75), col: ["#c79a5e", "#bb8d52"], n: 24, s: 1.15 }, lemon: { geo: GEO.ball(0.1, 0.8), col: ["#f7e04a", "#f2d73a"], n: 24, s: 1.1 }, cabbage: { geo: GEO.salad(5), col: ["#8c5aa8", "#7d4d99"], n: 12, s: 1.2 }, eggpl: { geo: GEO.ball(0.11, 1.2), col: ["#5a3470", "#4d2b62"], n: 20, s: 1.0 },
  };
  const layout = [["apple", "tomato", "salad"], ["orange", "carrot", "cabbage"], ["lemon", "beet", "green"], ["banana", "potato", "eggpl"]];
  const piles: Record<string, { im: THREE.InstancedMesh; mx: THREE.Matrix4[]; c: V3; ex?: THREE.InstancedMesh }> = {};
  const EXTRA: Record<string, { geo: THREE.BufferGeometry; col: string[] }> = { carrot: { geo: GEO.carrotTop(), col: ["#3f8f3a", "#4c9c46"] }, banana: { geo: GEO.bananaTips(), col: ["#5e3d1f"] } };
  ROWS.forEach(([z, y], ri) => [-1.65, 0, 1.65].forEach((x, ci) => {
    const k = layout[ri][ci], p = P[k], mx: THREE.Matrix4[] = [];
    const big = p.n <= 16, cr = k === "carrot", cols = big ? 4 : cr ? 9 : 6, step = big ? 0.34 : cr ? 0.15 : 0.23;
    let left = p.n, lay = 0;
    while (left > 0 && lay < 4) { const nx = cols - lay, nz = (big || cr ? 2 : 3) - Math.floor(lay / 1.5); if (nz < 1) break; for (let iz = 0; iz < nz; iz++) for (let ix = 0; ix < nx && left > 0; ix++) { mx.push(M4(x + (ix - (nx - 1) / 2) * step + (r() - 0.5) * 0.03, y + (cr ? 0.045 : 0.1) + lay * (big ? 0.2 : cr ? 0.11 : 0.15), z + (iz - (nz - 1) / 2) * (big ? 0.3 : cr ? 0.34 : 0.22) + (r() - 0.5) * 0.03, p.s * (0.94 + r() * 0.12), k === "carrot" ? 0.35 * (r() - 0.5) - Math.PI / 2 : k === "banana" ? (r() - 0.5) * 0.5 + (ix % 2 ? Math.PI : 0) : r() * 6.28, k === "banana" ? (r() - 0.5) * 0.12 : 0, k === "carrot" ? 0 : (r() - 0.5) * 0.3)); left--; } lay++; }
    piles[k] = { im: instances(p.geo, k === "salad" || k === "cabbage" ? mat("pile" + k, () => ({ color: "#ffffff", map: leafTex() })) : mat("pile" + k, { color: "#ffffff" }), mx, stand, p.col), mx, c: [x, y, z] };
    if (EXTRA[k]) piles[k].ex = instances(EXTRA[k].geo, mat("pilex" + k, { color: "#ffffff" }), mx, stand, EXTRA[k].col);
  }));
  // panneau suspendu
  const hang = (txt: string, z: number, bg: string, w = 4.4, y = 3.35) => { const g = new THREE.Group(), bb = new Batch(); const h = w * 0.22; const pl = new THREE.PlaneGeometry(w, h); pl.translate(0, 0, 0.06); bb.add(pl, mat("sg" + txt, () => ({ map: signTex("sg" + txt, 1024, Math.round(1024 * 0.22), txt, bg, "#fff6e0", 0.62) }))); bb.add(box(0, -h / 2, 0, w, h, 0.1), dark); for (const s of [-1, 1]) bb.add(rod([s * w * 0.42, h / 2, 0], [s * w * 0.42, 1.6, 0], 0.02), dark); bb.build(g); g.position.set(0, y, z); root.add(g); return g; };
  const signs = [hang("FRUITS & LÉGUMES", 0.4, "#4f9a3d", 3.7, 3.5), hang("CHIPS", -9.2, "#d8342f", 3.0, 3.5), hang("GÂTEAUX", -18.2, "#c85a94", 3.4, 3.5), hang("SAUCISSON", -23.4, "#8f3f34", 3.8, 3.5), hang("LAIT", -35.2, "#3b82d6", 2.6, 3.6)];
  // la tapette géante
  const trap = new THREE.Group(); root.add(trap);
  const tb = new Batch(); tb.add(box(0, 0, 0.1, 6.2, 0.16, 5.6, 1.6), mat("planche", () => ({ map: woodTex("c", "#d9a868", "#8a5a30") })));
  for (const s of [-1, 1]) tb.add(cyl(s * 2.75, 0.16, -1.5, 0.12, 0.35, 12), steel);
  for (let i = 0; i < 12; i++) { const t = new THREE.TorusGeometry(0.2, 0.045, 8, 18); t.rotateY(Math.PI / 2); t.translate(-2.4 + (i % 6) * 0.16 + (i >= 6 ? 4.0 : 0), 0.42, -1.5); tb.add(t, steel); }
  tb.build(trap);
  const red2 = mat("barre", { color: "#e2392f" }); const bar = new THREE.Group(), bb2 = new Batch(); for (const s of [-1, 1]) bb2.add(rod([s * 2.7, 0, 0], [s * 2.7, 0, -3.0], 0.11), red2); bb2.add(rod([-2.75, 0, -3.0], [2.75, 0, -3.0], 0.13), red2); bb2.build(bar); bar.position.set(0, 0.42, -1.5); root.add(bar);
  // ---- rayons ----
  const gondola = (s: number, z0: number, z1: number, col: string) => { const len = z0 - z1, zc = (z0 + z1) / 2; b.add(box(s * 3.75, 0, zc, 0.12, 2.5, len), mat("gdos" + col, { color: col })); for (const y of [0.18, 0.78, 1.38, 1.98]) b.add(box(s * 3.4, y, zc, 0.72, 0.06, len), white); for (const z of [z0, z1]) b.add(box(s * 3.4, 0, z, 0.8, 2.5, 0.08), mat("gdos" + col, { color: col })); b.add(box(s * 3.4, 2.46, zc, 0.8, 0.1, len + 0.1), mat("gtop" + col, { color: mul(col, [0.8, 0.8, 0.8]) })); };
  for (const s of [-1, 1]) { gondola(s, -8.6, -17.2, "#e2574c"); gondola(s, -18.2, -22.6, "#d88ab0"); }
  const bag = bagGeo(), bm: THREE.Matrix4[][] = [[], [], [], [], []];
  for (const s of [-1, 1]) for (const [yi, y] of [0.24, 0.84, 1.44, 2.04].entries()) for (let i = 0; i < 25; i++) { const z = -8.9 - i * 0.335; bm[(yi + Math.floor(i / 5) + (s > 0 ? 2 : 0)) % 5].push(M4(s * 3.14 + (r() - 0.5) * 0.03, y, z, 1.0 + r() * 0.06, s > 0 ? -Math.PI / 2 : Math.PI / 2, 0, (r() - 0.5) * 0.06)); if (i % 1 === 0) bm[(yi + Math.floor(i / 5) + (s > 0 ? 2 : 0)) % 5].push(M4(s * 3.36, y, z + 0.02, 1.0, s > 0 ? -Math.PI / 2 : Math.PI / 2)); }
  const bags = bm.map((m, k) => instances(bag, mat("bag" + k, () => ({ map: chipsTex(k) })), m, root));
  const place = (k: string, x: number, y: number, z: number, s = 1, ry = 0, parent: THREE.Object3D = root) => { const g = ITEM[k](); g.position.set(x, y, z); g.scale.setScalar(s); g.rotation.y = ry; parent.add(g); return g; };
  for (const s of [-1, 1]) for (const [yi, y] of [0.24, 0.84, 1.44, 2.04].entries()) for (let i = 0; i < 6; i++) { const k = ["cake", "cupcake", "choco", "donut"][(yi + i + (s > 0 ? 1 : 0)) % 4], z = -18.65 - i * 0.7, small = k === "cupcake" || k === "donut"; place(k, s * 3.32, y, z, small ? 1.25 : 0.82, r() * 6); if (small) place(k, s * 3.32, y, z - 0.3, 1.25, r() * 6); }
  { const pl = new THREE.PlaneGeometry(3.0, 0.72); pl.rotateY(-Math.PI / 2); pl.translate(2.98, 2.95, -11.4); b.add(box(3.1, 2.56, -11.4, 0.16, 0.78, 3.1), dark); noCast.add(pl, mat("sgchips2", () => ({ map: signTex("sgchips2", 1024, 246, "CHIPS", "#d8342f", "#fff6e0", 0.72) }))); }
  const presG = new THREE.Group(); root.add(presG); const pb = new Batch();
  // saucissons pendus
  for (const s of [-1, 1]) for (const x of [2.4, 3.2]) { (s > 0 ? pb : b).add(rod([s * x, 2.75, -23.6], [s * x, 2.75, -31.5], 0.045), steel); for (const z of [-23.8, -27.5, -31.3]) (s > 0 ? pb : b).add(rod([s * x, 2.75, z], [s * x, 5, z], 0.03), steel); for (let i = 0; i < 18; i++) { const z = -23.9 - i * 0.42, g = place("saucisson", s * x, 1.72 - ((i % 3) * 0.12), z, 1.45, r() * 6, s > 0 ? presG : root); g.userData.sw = r() * 6; (s > 0 ? pb : b).add(rod([s * x, 2.75, z], [s * x, 2.55 - (i % 3) * 0.12, z], 0.012), mat("string", { color: "#f3e7cf" })); } }
  for (const s of [-1, 1]) { (s > 0 ? pb : b).add(box(s * 3.2, 0, -27.5, 1.5, 0.95, 7.8, 1.4), wood); (s > 0 ? pb : b).add(box(s * 3.2, 0.95, -27.5, 1.6, 0.08, 7.9), white); for (let i = 0; i < 9; i++) { const g = place("saucisson", s * 2.9, 1.11, -24.4 - i * 0.75, 1.1, 0, s > 0 ? presG : root); g.rotation.z = Math.PI / 2; } }
  pb.build(presG);
  // frigos du fond
  b.add(box(0, 0, -39.5, 9.4, 3.1, 0.9), mat("frigo", { color: "#dfe7ee" }));
  noCast.add(box(0, 0.3, -39.02, 8.6, 2.5, 0.06), glow("frigoint", "#cfeaff", 1.12));
  for (let i = -2; i <= 2; i++) { b.add(box(i * 1.72, 0.3, -38.92, 0.08, 2.5, 0.14), steel); } for (const y of [0.3, 1.1, 1.9, 2.75]) b.add(box(0, y, -38.8, 8.7, 0.07, 0.45), white);
  for (const y of [0.37, 1.17, 1.97]) for (let i = 0; i < 22; i++) { const x = -4.1 + i * 0.39;  place("milk", x, y, -38.75, 1.35); }
  // enceinte au plafond
  const spk = new THREE.Group(), sk = new Batch(); sk.add(box(0, -0.28, 0, 0.7, 0.56, 0.4), dark); const cn = new THREE.CylinderGeometry(0.2, 0.2, 0.06, 24); cn.rotateX(Math.PI / 2); cn.translate(0, 0.02, 0.22); sk.add(cn, mat("cone", { color: "#7a7486" })); const cn2 = new THREE.CylinderGeometry(0.09, 0.09, 0.08, 20); cn2.rotateX(Math.PI / 2); cn2.translate(0, 0.02, 0.25); sk.add(cn2, dark); sk.add(rod([0, 0.28, 0], [0, 1.6, 0], 0.03), steel); sk.build(spk); spk.position.set(-2.9, 3.35, -34.4); spk.rotation.x = 0.25; root.add(spk);
  b.build(root); noCast.build(root, false);
  // ---- bureau du directeur ----
  const off = new THREE.Group(); off.position.set(...O); root.add(off);
  const ob = new Batch(), on = new Batch(); on.add(box(0, -0.2, 0, 9, 0.2, 12, 1.5), mat("solb", { color: "#3a2f52" })); on.add(box(0, 0, -2.4, 9, 4.6, 0.2), mat("murb", { color: "#332a4d" })); for (const s of [-1, 1]) on.add(box(s * 4, 0, 0, 0.2, 4.6, 12), mat("murb", { color: "#332a4d" }));
  for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { const cx = -1.95 + x * 1.3, cy = 0.35 + y * 0.98; ob.add(box(cx, cy, -2.1, 1.2, 0.9, 0.35), mat("cadre", { color: "#211b33" })); const pl = new THREE.PlaneGeometry(1.04, 0.74); pl.translate(cx, cy + 0.45, -1.9); on.add(pl, glow("ec" + ((x + y * 3) % 7), "#ffffff", 0.72, ecran((x + y * 3) % 7))); }
  ob.add(box(0, 0, 1.15, 2.6, 0.82, 0.8, 1.4), mat("bureau", { color: "#5a3a2e" })); ob.add(box(0, 0.82, 1.15, 2.8, 0.07, 0.95), mat("bureau2", { color: "#7a4e3a" })); ob.add(cyl(0.55, 0.89, 1.25, 0.17, 0.06, 24), steel); const bouton = new THREE.Mesh(cyl(0, 0, 0, 0.13, 0.09, 24), mat("red", { color: "#d3302f" })); bouton.position.set(0.55, 0.93, 1.25); off.add(bouton);
  on.add((() => { const g = new THREE.PlaneGeometry(0.98, 0.256); g.translate(0.12, 0.52, 1.57); return g; })(), mat("plaque", () => ({ map: signTex("plaque", 768, 200, "DIRECTEUR", "#d8a93f", "#241726", 0.55) })));
  { const g = new THREE.Group(); off.add(g); const c = ITEM.chips(); c.position.set(-0.85, 0.89, 1.2); c.scale.setScalar(0.95); c.rotation.y = 0.35; off.add(c); }
  ob.build(off); on.build(off, false);
  // ---- caddies ----
  const cad = caddie(); root.add(cad);
  const load = new THREE.Group(); cad.add(load);
  type It = { g: THREE.Group; t: number; p: V3; s: number; set: "veg" | "chips" };
  const its: It[] = []; const rr = rng(5);
  const add = (k: string, t: number, s: number, set: "veg" | "chips", p?: V3) => { const g = ITEM[k](); g.rotation.set(rr() * 0.5, rr() * 6, rr() * 0.5); load.add(g); its.push({ g, t, p: p ?? [(rr() - 0.5) * 0.32, 0.53 + Math.min(0.32, its.length * 0.022), 0.25 + rr() * 0.6], s, set }); };
  ["tomato", "apple", "salad", "carrot", "broccoli", "tomato", "salad", "apple", "broccoli", "carrot", "apple", "salad"].forEach((k, i) => add(k, T.remplit - 0.1 + i * 0.105, k === "carrot" ? 1 : 1.05, "veg"));
  ["chips", "chips2", "chips", "chips2", "chips"].forEach((k, i) => add(k, T.juste + 0.12 + i * 0.15, 0.9, "chips", [(i % 2 ? 0.1 : -0.1), 0.72 + i * 0.05, 0.28 + i * 0.14]));
  ["cake", "donut", "cupcake"].forEach((k, i) => add(k, T.gat - 0.2 + i * 0.2, k === "cake" ? 0.6 : 0.9, "chips", [(i - 1) * 0.09, 1.0 + i * 0.04, 0.35 + i * 0.16]));
  ["saucisson", "saucisson", "saucisson"].forEach((k, i) => add(k, T.sauc + 0.02 + i * 0.18, 0.8, "chips", [(i - 1) * 0.1, 1.02, 0.4 + i * 0.13]));
  // caddie final : la montagne
  const mont = new THREE.Group(); cad.add(mont); const m2 = rng(21), kinds = ["chips", "cake", "saucisson", "donut", "chips2", "cupcake", "choco", "salad", "chips", "tomato", "saucisson", "broccoli"];
  for (let i = 0; i < 120; i++) { const u = i / 120, y = 0.6 + u * 2.9, rad = 0.5 * (1 - u) ** 0.8 + 0.08, a = i * 2.4; const g = ITEM[kinds[i % kinds.length]](); g.position.set(Math.cos(a) * rad * 0.85, y, 0.52 + Math.sin(a) * rad); g.rotation.set(m2() * 1.2 - 0.6, m2() * 6, m2() * 1.2 - 0.6); g.scale.setScalar(kinds[i % kinds.length] === "cake" || kinds[i % kinds.length] === "choco" ? 0.75 : 1.05); mont.add(g); }
  mont.userData.y = mont.children.map((c) => c.position.y);
  const sadMilk = new THREE.Group(); root.add(sadMilk);
  const m4 = new THREE.Matrix4(), mS = new THREE.Matrix4();

  const blink = (t: number, seed: number) => { const f = Math.round(t * 30) + seed * 37, c = f % 71; return c < 4 ? [0.5, 1, 1, 0.5][c] : 0; };
  const PAPYK = "papy";
  return (t: number, f: number, api: Stage, s: Shot) => {
    const si = SHOTS.indexOf(s);
    // portes : s'ouvrent à l'arrivée
    const dk = si >= 22 ? 1 : ss(ramp(t, 0.25, 1.1)); doors.forEach(({ g, s }) => (g.position.x = s * (1.13 + 2.1 * dk)));
    signs.forEach((g, i) => (g.rotation.x = 0.02 * Math.sin(t * 1.6 + i)));
    signs[0].scale.setScalar(1 + 0.08 * Math.max(0, pop(ramp(t, say("fruits") - 0.05, say("fruits") + 0.3)) - ramp(t, say("fruits") + 0.1, say("fruits") + 0.6)));
    // rebond des piles sur les mots
    const bounce: Record<string, number> = { apple: T.pom, tomato: T.tom, salad: T.sal };
    const hookB = [say("fruits"), say("légumes"), say("entrée")];
    for (const k of Object.keys(piles)) {
      let amt = 0; for (const tb of hookB) { const e = t - tb; if (e > -0.04 && e < 0.45) amt = Math.max(amt, Math.sin(Math.min(1, (e + 0.04) / 0.45) * Math.PI) * 0.1); }
      if (t > T.piege + 0.06 && t < T.piege + 0.5) amt = Math.max(amt, 0.45 * Math.sin(((t - T.piege - 0.06) / 0.44) * Math.PI)); const w = bounce[k]; if (w && t > w - 0.06 && t < w + 0.5) amt = Math.sin(((t - w + 0.06) / 0.56) * Math.PI) * 0.5;
      const pl = piles[k]; pl.mx.forEach((m, i) => { const u = amt * (0.5 + 0.5 * Math.sin(i * 2.1 + 0.6) ** 2); m4.copy(m); m4.elements[13] += u * 0.55; pl.im.setMatrixAt(i, m4); pl.ex?.setMatrixAt(i, m4); }); pl.im.instanceMatrix.needsUpdate = true; if (pl.ex) pl.ex.instanceMatrix.needsUpdate = true;
    }
    bouton.scale.y = t > T.att - 0.04 && t < T.att + 0.35 ? 0.35 : 1;
    // tapette
    const tr = t > T.piege - 0.4 && t < T.papy; { const k = ramp(t, T.piege - 0.03, T.piege + 0.1), e = t - T.piege - 0.1; bar.rotation.x = 0.45 + 2.2 * k * k + (k >= 1 ? 0.22 * Math.exp(-e * 7) * Math.cos(e * 40) - 0.22 * Math.exp(-e * 7) : 0.03 * Math.sin(t * 50) * ramp(t, T.piege - 0.4, T.piege)); } bar.visible = si <= 3; trap.visible = si <= 3; signs[0].visible = !(si >= 11 && si <= 12); signs[1].visible = !(si === 13 || si === 20 || si === 21);
    // sacs de chips qui sursautent
    bags.forEach((im, k) => { const e = clamp01((t - T.chips2 - 0.02 * k) / 0.5); im.position.y = t < T.lait2 ? 0.08 * Math.abs(Math.sin(e * Math.PI * 2)) * (1 - e) : 0; });
    // ---- caddie et papy ----
    let cp: V3 = [0, 0, 0], cdir = 0, cs = 1, show = true;
    its.forEach((it, ix) => { const v = it.set === "veg" ? t >= it.t || si > 8 : t >= it.t; it.g.visible = v && si < 22 && si > 0; const u = clamp01((t - it.t) / 0.3); it.g.position.set(it.p[0], it.p[1] + (1 - u * u) * 1.3, it.p[2]); it.g.scale.setScalar(it.s * (u < 1 ? 1 : 1 + 0.12 * Math.exp(-(t - it.t - 0.3) * 9) * Math.sin((t - it.t - 0.3) * 40))); });
    mont.visible = si === 23;
    const walk = (speed: number, tt: number) => (tt * speed) / 1.5; // phase
    const papy = (x: number, z: number, o: { expr: Expr; dir?: [number, number]; mode?: any; phase?: number; arms?: any; armK?: number; y?: number; look?: number; tilt?: number; headTilt?: number; scale?: number; view?: "front" | "side"; hold?: boolean; stride?: number }) =>
      api.person({ o: PAPY, okey: PAPYK, x, y: o.y, z, dir: o.dir, seed: 3, scale: o.scale, view: o.view, front: { expr: o.expr, mode: o.mode ?? "stand", phase: o.phase ?? 0, blink: blink(t, 1), arms: o.arms, armK: o.armK, look: o.look, tilt: o.tilt, headTilt: o.headTilt }, side: { expr: o.expr, mode: o.mode === "stand" ? "stand" : "march", phase: o.phase ?? 0, blink: blink(t, 1), hold: o.hold ?? true, stride: o.stride ?? 0.9 } });
    const bob = 0.012 * Math.sin(t * 5);
    if (si === 0) {
      const go = ss(ramp(t, 0, 0.9)), w = t > 1.55; cp = [0.62, 0, mix(12.6, 11.2, go)]; cdir = Math.PI;
      papy(mix(-0.46, -0.66, go), mix(13.3, 11.6, go), { expr: t < 0.75 ? "shock" : w ? "wow" : "smile", view: "front", arms: t < 0.75 ? "cheeks" : w ? "up" : "point", armK: t * 2, y: 0.09 * Math.abs(Math.sin(t * 9)), headTilt: 7 * Math.sin(t * 6), tilt: 4 * Math.sin(t * 6) });
    }
    else if (si === 2) papy(0.06, 3.5, { expr: "wow", view: "front", arms: "cheeks", armK: t * 2, y: 0.03 * Math.abs(Math.sin(t * 8)) - 2.2 * (1 - pop(ramp(t, say("entrée") - 0.02, say("entrée") + 0.2))), headTilt: 5 * Math.sin(t * 4) });
    else if (si === 3) { const e = t - T.piege - 0.08; papy(0.42, 3.6, { expr: e > -0.1 ? "shock" : "smile", view: "front", arms: e > -0.1 ? "up" : "hips", armK: t * 3, y: e > 0 && e < 0.45 ? 0.55 * Math.sin((e / 0.45) * Math.PI) : 0, headTilt: e > 0 ? 6 * Math.sin(t * 22) : 0 }); }
    else if (si === 4) { const z = papyIn(t); cp = [0.05, 0, z + 0.42]; papy(0.05, z, { expr: "smile", mode: "stroll", phase: t * 1.1, arms: "handle", headTilt: 3 * Math.sin(t * 3), view: "front" }); }
    else if (si >= 5 && si <= 7) { const at: V3[] = [[-1.62, 0, 1.78], [0, 0, 1.78], [1.65, 0, 1.78]]; const i = si - 5, w = [T.pom, T.tom, T.sal][i], k = pop(ramp(t, w - 0.22, w + 0.1)); show = false; papy(at[i][0], at[i][2], { expr: "wow", y: -1.0 + [1.14, 1.14, 1.3][i] * k + 0.02 * Math.sin(t * 12), scale: 0.86, arms: "up", armK: t * 2, view: "front", headTilt: [8, -6, 8][i] }); }
    else if (si === 8) { cp = [0.05, 0, 4.72]; papy(0.3, 4.3, { expr: t > T.remplit + 0.5 ? "grin" : "smile", arms: "handle", headTilt: 4 * Math.sin(t * 6), view: "front", tilt: 2 * Math.sin(t * 6) }); }
    else if (si === 9) {
      show = false; const a = T.sain, k = pop(ramp(t, T.fier - 0.2, T.fier + 0.12));
      api.card({ key: "ray" + Math.round(t * 30), w: 1000, h: 1000, draw: rayons(t * 0.5), x: 0, y: 1.6, z: 3.1, W: 5.2, H: 5.2, soft: true, opacity: 0.8 * ss(ramp(t, a - 0.3, a)) });
      papy(0, 4.3, { expr: t > T.fier - 0.15 ? "proud" : "grin", arms: t > T.fier - 0.2 ? "hips" : "up", armK: t * 2.2, view: "front", y: 0.05 * Math.abs(Math.sin(t * 7)) * (t < T.fier ? 1 : 0.2), headTilt: t > T.fier ? -5 : 4 * Math.sin(t * 8) });
      if (k > 0) api.card({ key: "halo", w: 400, h: 120, draw: halo, x: 0.02, y: 1.98 + 0.03 * Math.sin(t * 4), z: 4.36, W: 0.62 * k, H: 0.19 * k });
      for (let i = 0; i < 6; i++) { const u = (t * 1.1 + i * 0.37) % 1; api.card({ key: "et", w: 120, h: 120, draw: etoile, x: (i % 2 ? 1 : -1) * (0.45 + 0.12 * (i % 3)), y: 0.7 + u * 1.3, z: 4.4, W: 0.16 * Math.sin(u * Math.PI), H: 0.16 * Math.sin(u * Math.PI), soft: true }); }
    } else if (si === 10) {
      show = false; const k = ss(ramp(t, T.exact - 0.1, T.att + 0.2));
      api.person({ o: DIRECTEUR, okey: "dir", x: O[0], y: 0.1, z: 0, seed: 5, scale: 1.15, view: "front", front: { expr: t > T.att - 0.25 ? "laugh" : "sly", mode: "stand", arms: t > T.att - 0.2 && t < T.att + 0.4 ? "point" : "rub", armK: t * 2.4, blink: blink(t, 4), headTilt: 5 * Math.sin(t * 3.2), tilt: 2 * Math.sin(t * 2.4) + (t > T.att - 0.25 ? 2 * Math.sin(t * 26) : 0) }, shadow: false });
      void k;
    } else if (si === 11 || si === 12) {
      show = false;
      const look = t > T.pris ? 0 : 0;
      papy(0, 4.3, { expr: t < T.cerv ? "smile" : t < T.perm ? "wow" : t < T.broc ? "smile" : t < T.merite ? "proud" : "wow", arms: t > T.merite - 0.1 ? "up" : "hips", armK: t * 2, view: "front", look, headTilt: 3 * Math.sin(t * 2.4) });
      const kb = pop(ramp(t, T.cerv - 0.12, T.cerv + 0.22)); // le cerveau sort
      if (kb > 0) api.card({ key: `cv${blink(t, 7) >= 1 ? 1 : 0}${Math.round((0.5 + 0.5 * Math.sin(t * 9)) * 6)}`, w: 500, h: 460, draw: cerveau(blink(t, 7) >= 1 ? 1 : 0, Math.round((0.5 + 0.5 * Math.sin(t * 9)) * 6) / 6), x: 0.0, y: 1.82 + 0.2 * kb + 0.02 * Math.sin(t * 6), z: 4.42, W: 0.66 * kb, H: 0.61 * kb, roll: 0.05 * Math.sin(t * 5) });
      const kp = pop(ramp(t, T.perm - 0.1, T.perm + 0.25)) * (1 - ss(ramp(t, T.pris - 0.1, T.pris + 0.08)));
      if (kp > 0) api.card({ key: "bon0", w: 700, h: 450, draw: bonPour(0), x: 0, y: 2.55, z: 4.5, W: 1.02 * kp, H: 0.66 * kp, roll: -0.05 + 0.03 * Math.sin(t * 5) });
      if (si === 12) {
        const k1 = pop(ramp(t, T.broc - 0.1, T.broc + 0.2)), k2 = pop(ramp(t, T.donc - 0.05, T.donc + 0.2)), k3 = pop(ramp(t, T.paquet - 0.22, T.paquet + 0.1)), kS = ramp(t, T.merite, T.merite + 0.12);
        if (k1 > 0) api.card({ key: "broc2", w: 400, h: 400, draw: brocoli2D, x: -0.43, y: 2.62 + 0.02 * Math.sin(t * 7), z: 4.5, W: 0.48 * k1, H: 0.48 * k1 });
        if (k2 > 0) api.card({ key: "fl", w: 340, h: 240, draw: fleche, x: 0.0, y: 2.64, z: 4.5, W: 0.27 * k2, H: 0.19 * k2 });
        if (k3 > 0) api.card({ key: "ch2", w: 400, h: 400, draw: chips2D, x: 0.43, y: 2.64, z: 4.5, W: 0.54 * k3, H: 0.54 * k3, roll: 0.12 * Math.sin(t * 16) * (1 - ramp(t, T.chips, T.chips + 0.6)) });
        if (kS > 0 && t < T.chips2) { const z = 1 + (1 - kS) * 1.2; api.card({ key: "oui", w: 420, h: 240, draw: (p) => { const g = p.g; g.translate(210, 120); g.rotate(-0.12); p.poly([[-190, -90], [190, -90], [190, 90], [-190, 90]], "#fff8e6", 16); g.strokeStyle = "#d8342f"; g.lineWidth = 12; g.strokeRect(-172, -72, 344, 144); g.fillStyle = "#d8342f"; g.font = '900 82px "Titre","Arial Black"'; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("MÉRITÉ", 0, 6); }, x: 0, y: 2.27, z: 4.95, W: 0.54 * z, H: 0.31 * z }); }
      }
    } else if (si === 13) { const av = -0.95 * (1 - ss(ramp(t, T.chips2 - 0.12, T.juste - 0.1))); cp = [0.95 - 0.34 * av, 0, -12.2 + 0.94 * av]; cdir = -0.35; papy(0.95 - 0.34 * av, -12.62 + 0.94 * av, { expr: t > say("hasard") ? "wow" : "smile", arms: "handle", view: "front", y: 0.035 * Math.abs(Math.sin(t * 8)), headTilt: 7 * Math.sin(t * 6) }); api.person({ o: CLIENTE, okey: "t1", x: -1.9, z: -14.5, seed: 4, dir: [-1, 0], front: { expr: "smile", mode: "stand" }, side: { expr: "smile", mode: "stand" } }); }
    else if (si === 14) { cp = [0.95, 0, -12.2]; cdir = -0.35; papy(0.95, -12.62, { expr: "wow", arms: "handle", headTilt: 5 * Math.sin(t * 9), view: "front", tilt: 2 * Math.sin(t * 9) }); }
    else if (si === 15) { show = false; const k = pop(ramp(t, T.fond - 0.05, T.fond + 0.25)); if (k > 0) api.card({ key: "fl2", w: 340, h: 240, draw: fleche, x: 0, y: 4.75 + 0.16 * Math.sin(t * 12), z: -34.6, W: 1.9 * k, H: 1.34 * k, roll: -Math.PI / 2 }); }
    else if ((si >= 16 && si <= 17) || si === 19) { const z = walkZ(t), v = si === 19 ? 0.3 : 1; const ph = (z + 19.2) / -1.6; cp = [-0.6, 0, z - 0.42]; cdir = Math.PI; papy(-0.6, z, { expr: si === 19 ? (t > T.ral ? "dazed" : "flat") : t > T.gat - 0.2 && t < T.trav2 ? "lick" : t > T.sauc - 0.3 ? "wow" : "smile", dir: [0, -1], mode: "walk", phase: ph, view: "side", stride: 0.95 * v + 0.1 }); }
    else if (si === 18) { show = false; }
    else if (si === 20 || si === 21) {
      const k = si === 20 ? mix(1, 2.4, pop(ramp(t, T.imm - 0.12, T.imm + 0.28))) : 2.4; cs = k; const g0 = ss(ramp(t, T.imm - 0.15, T.imm + 0.2)); cp = [mix(0.34, 0.4, g0), 0, -10.2]; cdir = 0;
      papy(mix(-0.5, -0.98, g0), mix(-9.95, -9.3, g0), { expr: t > T.imm ? "shock" : "smile", arms: t > T.imm ? "cheeks" : "hips", view: "front", y: 0, headTilt: t > T.imm ? 6 * Math.sin(t * 5) : 3 * Math.sin(t * 4), scale: 1 });
    } else if (si === 22) { show = false; papy(0, 13.2, { expr: t > T.lait3 - 0.1 ? "proud" : "smile", arms: t > T.lait3 - 0.1 ? "hips" : "up", armK: t * 1.6, view: "front", y: 0.05 * Math.abs(Math.sin(t * 8)), headTilt: 5 * Math.sin(t * 5) }); const k = pop(ramp(t, T.lait3 - 0.2, T.lait3 + 0.1)); if (k > 0) api.card({ key: "bl", w: 520, h: 520, draw: bulle((p) => lait2D(p, 280, 225, 0.95)), x: 0.46, y: 2.15, z: 13.3, W: 0.66 * k, H: 0.66 * k }); }
    else if (si === 23) { cp = [0.3, 0, 12.7]; const j = si === 23 ? 0.04 * Math.abs(Math.sin(t * 9)) : 0; { const gl = ss(ramp(t, T.repart - 0.1, T.repart + 0.22)); cp = [mix(1.9, 0.34, gl), 0, 12.7]; } papy(mix(0, -0.66, ss(ramp(t, T.repart - 0.1, T.repart + 0.22))), 13.4, { expr: si === 23 ? "grin" : t > say("lait", 3) - 0.1 ? "proud" : "smile", arms: si === 23 ? "up" : "hips", armK: t * 2, view: "front", y: j, headTilt: 4 * Math.sin(t * 5) }); const nv = Math.round(mix(6, 120, ss(ramp(t, T.repart - 0.1, T.tout + 0.2)))); mont.children.forEach((c, i) => { c.visible = i < nv; const e = i >= 6 ? clamp01((t - mix(T.repart - 0.1, T.tout + 0.2, (i - 6) / 114)) / 0.16) : 1; c.position.y = mont.userData.y[i] + (1 - e) * 1.2; }); mont.rotation.z = 0.02 * Math.sin(t * 7); }
    else if (si === 24) { show = false; const k = pop(ramp(t, T.sauf - 0.05, T.sauf + 0.25)), w = Math.sin(t * 3); api.card({ key: "triste" + Math.round(t * 30), w: 420, h: 440, draw: (p) => { lait2D(p, 210, 220, 1.25, "sad"); const L = ((t - T.sauf) * 1.1 + 10) % 1; if (L < 0.75) p.ell(158, 236 + L * 78, 10, 15, "#8fd0ff", 5); p.g.fillStyle = "#ffffff"; p.g.font = '900 44px "Titre","Arial Black"'; p.g.textAlign = "center"; p.g.fillText("LAIT", 210, 366);  p.line([[290, 260], [350, 300]], "#fbfdff", 12); p.line([[130, 260], [70, 300]], "#fbfdff", 12); }, x: 0.02 * w, y: 1.62 + 0.01 * Math.sin(t * 5), z: -38.3, W: 0.9 * (0.9 + 0.1 * k), H: 0.94 * (0.9 + 0.1 * k), roll: 0.04 * w }); }
    { const big = si === 20 || si === 21; load.scale.setScalar(big ? 1 / cs : 1); load.position.set(0, big ? 0.53 * (1 - 1 / cs) : 0, big ? 0.5 * (1 - 1 / cs) : 0); }
    cad.visible = show && !(si >= 1 && si <= 3); cad.position.set(cp[0], cp[1], cp[2]); cad.rotation.y = cdir; cad.scale.setScalar(cs);
    if (cad.visible) api.blob(cp[0], 0, cp[2] + (cdir ? -0.5 : 0.5) * cs, 1.5 * cs);
    // figurants
    if (si >= 1 && si <= 2) { api.person({ o: CLIENT, okey: "t3", x: 3.6, z: 3.4, seed: 6, dir: [-1, 0.2], front: { expr: "smile", mode: "stand", blink: blink(t, 9) }, side: { expr: "smile", mode: "stand" } }); }
    // bulle « lait »
    if (si === 4) { const k = pop(ramp(t, T.lait1 - 0.28, T.lait1 + 0.02)); if (k > 0) api.card({ key: "bl", w: 520, h: 520, draw: bulle((p) => lait2D(p, 280, 225, 0.95)), x: 0.46, y: 2.12 + 0.02 * Math.sin(t * 5), z: papyIn(t) + 0.1, W: 0.66 * k, H: 0.66 * k, top: false }); }
    // notes de musique
    if (si === 18 || si === 19) for (let i = 0; i < 6; i++) { const u = ((t - T.mus) * 0.42 + i / 6 + 1) % 1, ox = si === 18 ? -2.9 : 0.4, y0 = si === 18 ? 3.3 : 1.9, z0 = si === 18 ? -34.1 : walkZ(t) - 1.2 + i * 0.45; api.card({ key: "note" + (i % 3), w: 230, h: 250, draw: (p) => fxNote(p, i % 3, "#3a2f6e"), x: ox + Math.sin(u * 5 + i) * 0.4 + (si === 18 ? (i - 2.5) * 0.16 : -0.6), y: y0 - u * (si === 18 ? 0.9 : -0.7), z: z0 + (si === 18 ? u * 0.9 : 0), W: 0.26 * Math.sin(u * Math.PI) + 0.001, H: 0.33 * Math.sin(u * Math.PI) + 0.001, soft: true, roll: 0.3 * Math.sin(t * 2 + i) }); }
    presG.visible = !(si >= 16 && si <= 19);
    spk.scale.setScalar(1 + 0.03 * Math.sin(t * 6));
  };
};

export const SUPERMARCHE: ShortDef = {
  id: "Supermarche", frames: END, shots: SHOTS, words: words as any, audio: "super/mix.wav",
  moods: { magasin, complot, bureau }, sun: [0.35, 0.85, 0.45],
  light: [{ f: 0, mood: "magasin" }, { f: F(T.piege - 0.3), mood: "complot", dur: 10 }, { f: F(T.papy - 0.1), mood: "magasin" }, { f: F(T.exact - 0.06), mood: "bureau" }, { f: F(T.fait - 0.06), mood: "complot" }, { f: F(T.pris + 0.4), mood: "magasin", dur: 24 }, { f: F(T.sauf - 0.08), mood: "complot" }],
  build,
};
