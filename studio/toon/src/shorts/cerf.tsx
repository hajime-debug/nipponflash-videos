// NipponFlash — « Si un cerf te rackette au Japon… » (cerf) : TUTO ABSURDE, moteur toon. Voix et faits : studio/stories/cerf.py.
// Décors réutilisables : ../decors/nara.ts (parc, légende, gare, cabinet, prairie de nuit, trône, étang) ; cerfs : ../decors/cerf.ts.
import * as THREE from "three";
import { ShortDef, Shot, Stage, FPS, V3, Pose, sayer, ss, pop, ramp, mix, clamp01, Mood } from "../moteur/engine";
import { LIGHTS } from "../moteur/look/lights";
import { GRADES } from "../moteur/look/grade";
import { YUKI, Pen, INK, fxBurst, fxPuff, fxStars, bodyFour, Outfit, FrontOpts, Expr } from "../moteur/toon";
import { cerfProfil, cerfFace, CerfOpts, CerfFaceOpts } from "../decors/cerf";
import * as D from "../decors/nara";
import words from "./cerf-words.json";

const say = sayer(words as any), F = (t: number) => Math.round(t * FPS);
const FIN = (words as any[])[(words as any[]).length - 1].b, END = F(FIN + 0.55);
const X = { P: 0, L: 100, G: 200, C: 300, N: 400, T: 500, E: 600 };

// ---------------- plans : [nom, début (s), lieu, caméra] ----------------
type Cam = { p: V3; l: V3; f?: number; p2?: V3; l2?: V3; f2?: number; r?: number; r2?: number; glide?: number; kick?: number[]; cap?: number; suit?: (t: number) => number };
const T = {
  rack: say("rackette"), plup: say("la plupart"), err: say("Mais c'est une"), court: say("Il court plus"), nara: say("À Nara"), leg: say("Selon la"), dieu: say("un dieu"), blanc: say("sur un cerf"), dep: say("Depuis"), sav: say("Et ils le"),
  bais: say("Ils baissent"), recl: say("pour réclamer"), etapes: say("Donc, il y a"), e1: say("Premièrement"), aussi: say("aussi"), donne: say("Donne vite"), tous: say("Tous"), puis: say("Puis montre"), vides: say("mains vides"), vrai: say("C'est le vrai"), rien: say("plus rien"), sauf: say("Sauf qu'il"), sac: say("ton sac"),
  e2: say("Deuxièmement"), plan: say("Il mange ton"), billet: say("Puis ton billet"), prop: say("Propose-lui"), contrat: say("un contrat"), mange2: say("Il mange le"), app: say("Appelle"), avo: say("L'avocat"), cerf2: say("est un cerf"),
  e3: say("Troisièmement"), att: say("Attache"), tete: say("ta tête"), marche: say("Marche à"), broute: say("Broute"), inc2: say("Incline-toi devant"), donne2: say("Il te donne"), gout: say("Ça a un"), carton: say("carton"), rede: say("Redemandes-en"),
  soir: say("Le soir"), mois: say("Un mois"), cheffe: say("la cheffe"), trone: say("Tu as un"), douze: say("Et douze"), toi: say("Toi, tu"), cours: say("ou tu cours"), dis: say("Dis-le"), abo: say("Abonne-toi"), car: say("Car demain"), que: say("que faire"),
};
const g = 0.08, cx1 = (t: number) => mix(-8, 1.2, ramp(t, T.plup - g, T.err)), cx2 = (t: number) => mix(-3.5, 4.5, ramp(t, T.court - g, T.nara)), cx3 = (t: number) => mix(-1.7, 0.7, ramp(t, T.marche - g, T.broute));
const L: [string, number, keyof typeof X, Cam][] = [
  ["vol", 0, "P", { p: [0.14, 1.42, 5.7], l: [0.12, 1.3, 0], f: 42, p2: [0.12, 1.38, 5.0], cap: 1500 }],
  ["menace", T.rack + 0.12, "P", { p: [2.4, 1.05, 3.4], l: [2.4, 1.42, 0.5], f: 42, p2: [2.4, 1.05, 2.95], kick: [F(T.rack) + 5], cap: 1500 }],
  ["fuite", T.plup - g, "P", { p: [0, 1.25, 5.6], l: [0, 1.15, 0], f: 42, suit: cx1, cap: 1500 }],
  ["erreur", T.err - g, "P", { p: [4.75, 0.32, 3.3], l: [5, 1.42, 0.5], f: 48, p2: [4.9, 0.3, 2.8], f2: 42, r: -0.05, r2: 0.03, kick: [F(T.err + 0.45)], cap: 1500 }],
  ["double", T.court - g, "P", { p: [0, 0.6, 5.7], l: [0, 1.2, 0], f: 44, suit: cx2, cap: 1500 }],
  ["nara", T.nara - g, "P", { p: [0.4, 7.2, 10.2], l: [0.2, 1.2, -4], f: 44, p2: [-0.6, 5.6, 8.6], l2: [-0.4, 1.4, -5], cap: 1640 }],
  ["legende", T.leg - g, "L", { p: [0, 1.3, 6.6], l: [0, 2.5, -4], f: 48, p2: [0, 1.5, 5.7], l2: [0, 2.1, -4], cap: 1520 }],
  ["blanc", T.blanc - g, "L", { p: [0.2, 1.3, 5.2], l: [-0.05, 1.5, 0], f: 44, p2: [0.05, 1.35, 4.7], cap: 1520 }],
  ["medaille", T.dep - g, "P", { p: [-6.1, 1.2, 5.2], l: [-6.05, 1.24, 0], f: 42, p2: [-6.05, 1.25, 4.8], cap: 1500 }],
  ["frime", T.sav - g, "P", { p: [-5.55, 0.95, 2.75], l: [-5.55, 1.36, 0.2], f: 42, p2: [-5.55, 0.98, 2.45], cap: 1500 }],
  ["salut", T.bais - g, "P", { p: [9.1, 1.5, 4.9], l: [9.05, 1.32, -0.4], f: 42, p2: [9.05, 1.45, 4.3], cap: 1500 }],
  ["trois", T.etapes - g, "P", { p: [13.2, 0.35, 3.9], l: [13.2, 1.42, 0], f: 46, p2: [13.2, 0.4, 3.6], cap: 1520 }],
  ["bonk", T.e1 - g, "P", { p: [4.2, 1.3, 5.3], l: [4.2, 1.18, 0], f: 42, p2: [4.18, 1.2, 4.9], kick: [F(T.aussi + 0.22)], cap: 1500 }],
  ["offre", T.donne - g, "P", { p: [9.0, 2.15, 2.5], l: [9.0, 1.0, 0.1], f: 42, p2: [9.0, 2.0, 2.2], cap: 1560 }],
  ["mains", T.puis - g, "P", { p: [16.5, 1.35, 3.1], l: [16.5, 1.34, 0], f: 42, p2: [16.5, 1.35, 2.75], cap: 1500 }],
  ["partent", T.vrai - g, "P", { p: [16.5, 1.6, 5.4], l: [16.5, 1.3, 0], f: 42, p2: [16.5, 1.7, 5.9], glide: 12, cap: 1500 }],
  ["sac", T.sauf - g, "P", { p: [18.85, 0.75, 3.3], l: [18.85, 0.98, 0], f: 46, p2: [18.85, 0.72, 3.0], cap: 1330 }],
  ["nego", T.e2 - g, "P", { p: [-10, 1.5, 4.6], l: [-10, 1.18, -0.8], f: 42, p2: [-10, 1.45, 4.1], cap: 1500 }],
  ["plan", T.plan - g, "P", { p: [-9.25, 1.2, 2.2], l: [-9.25, 1.28, -0.7], f: 40, p2: [-9.25, 1.22, 1.9], cap: 1500 }],
  ["billet", T.billet - g, "G", { p: [0.3, 1.45, 4.5], l: [0.1, 1.42, -0.6], f: 46, p2: [0.2, 1.45, 3.9], kick: [F(T.billet + 0.55)], cap: 1500 }],
  ["contrat", T.prop - g, "P", { p: [-10.75, 1.75, 2.4], l: [-10.7, 1.22, -0.7], f: 42, p2: [-10.72, 1.65, 2.0], cap: 1500 }],
  ["croque", T.mange2 - g, "P", { p: [-8.85, 0.95, 2.8], l: [-8.85, 1.25, -0.7], f: 42, p2: [-8.8, 1.0, 2.4], cap: 1500 }],
  ["appel", T.app - g, "G", { p: [-3.3, 1.05, -0.9], l: [-3.3, 1.38, -4.4], f: 42, p2: [-3.3, 1.1, -1.4], cap: 1500 }],
  ["avocat", T.avo - g, "C", { p: [0, 1.65, 5.0], l: [0, 1.5, 0], f: 42, p2: [0, 1.6, 4.4], kick: [F(T.cerf2 + 0.05)], cap: 1340 }],
  ["maitre", T.cerf2 + 0.75, "C", { p: [0, 1.5, 2.6], l: [0, 1.74, -0.4], f: 42, p2: [0, 1.52, 2.3], cap: 1500 }],
  ["camp", T.e3 - g, "E", { p: [-0.2, 1.5, 6.4], l: [0.1, 1.55, -2], f: 44, p2: [0, 1.45, 5.6], cap: 1500 }],
  ["bois", T.att - g, "E", { p: [-3.3, 1.4, 3.0], l: [-3.3, 1.48, 0], f: 42, p2: [-3.3, 1.4, 2.65], cap: 1540 }],
  ["quatre", T.marche - g, "E", { p: [0, 0.8, 4.6], l: [0, 0.98, 0], f: 42, suit: cx3, cap: 1500 }],
  ["broute", T.broute - g, "E", { p: [3.62, 0.5, 3.0], l: [3.62, 0.72, 0], f: 44, p2: [3.65, 0.48, 2.7], cap: 1540 }],
  ["touriste", T.inc2 - g, "E", { p: [5.95, 1.4, 5.4], l: [5.95, 1.2, 0], f: 42, p2: [5.95, 1.35, 5.0], cap: 1500 }],
  ["cadeau", T.donne2 - g, "E", { p: [6.25, 1.55, 3.8], l: [6.2, 1.12, 0], f: 42, p2: [6.22, 1.5, 3.4], cap: 1540 }],
  ["carton", T.gout - g, "E", { p: [-3.3, 1.45, 2.5], l: [-3.3, 1.46, 0], f: 42, p2: [-3.3, 1.45, 2.15], cap: 1540 }],
  ["encore", T.rede - g, "E", { p: [-4.6, 2.5, 3.6], l: [-4.6, 1.15, 0], f: 42, p2: [-4.6, 2.3, 3.2], cap: 1540 }],
  ["dodo", T.soir - g, "N", { p: [0.3, 3.2, 6.4], l: [0.1, 0.5, -1.2], f: 42, p2: [0.1, 2.7, 5.7], cap: 1590 }],
  ["cheffe", T.mois - g, "T", { p: [0, 0.45, 6.6], l: [0, 1.5, 1], f: 44, p2: [0, 0.45, 6.0], cap: 1540 }],
  ["trone", T.trone - g, "T", { p: [0, 1.75, 2.7], l: [0, 1.68, -1.6], f: 42, p2: [0, 1.75, 2.2], cap: 1540 }],
  ["douze", T.douze - g, "T", { p: [0, 2.1, 5.8], l: [0, 1.62, -1.0], f: 46, p2: [0, 2.6, 7.3], cap: 1560 }],
  ["choix", T.toi - g, "T", { p: [0, 1.95, 1.75], l: [0, 1.98, -1.4], f: 44, p2: [0, 1.95, 1.5], cap: 1540 }],
  ["dis", T.dis - g, "T", { p: [0.9, 1.25, 4.2], l: [0.9, 1.45, 1.0], f: 42, p2: [0.9, 1.25, 3.9], cap: 1540 }],
  ["abo", T.abo - g, "E", { p: [0.2, 1.2, 5.3], l: [0.2, 1.42, 0], f: 42, p2: [0.2, 1.2, 4.8], cap: 1540 }],
  ["demain", T.car - g, "P", { p: [-3.6, 1.55, 3.3], l: [-3.6, 1.38, 0], f: 42, p2: [-3.6, 1.5, 2.9], cap: 1500 }],
  ["boucle", T.que - 0.05, "P", { p: [0.2, 1.5, 6.6], l: [0.12, 1.32, 0], f: 42, p2: [0.14, 1.42, 5.7], l2: [0.12, 1.3, 0], cap: 1500 }],
];
const add = (v: V3, x: number): V3 => [v[0] + x, v[1], v[2]];
const SHOTS: Shot[] = L.map(([, t, lieu, c], i) => {
  const o = X[lieu], from: Pose = { pos: add(c.p, o), look: add(c.l, o), fov: c.f ?? 42, roll: c.r ?? 0 }, to: Pose = { pos: add(c.p2 ?? c.p, o), look: add(c.l2 ?? c.l, o), fov: c.f2 ?? c.f ?? 42, roll: c.r2 ?? c.r ?? 0 };
  return { a: i ? F(t) : 0, b: i + 1 < L.length ? F(L[i + 1][1]) : END, from, to, glide: c.glide, kicks: c.kick, capY: c.cap, ...(c.suit ? { path: (_u: number, tt: number) => ({ pos: add(c.p, o + c.suit!(tt)), look: add(c.l, o + c.suit!(tt)), fov: c.f }) } : {}) };
});
export const PLANS = L.map(([n], i) => [n, SHOTS[i].a, SHOTS[i].b]);

// ---------------- ambiances ----------------
const J = LIGHTS.day;
const md = (o: Partial<typeof J>, sat: number, sky?: string[], grade?: any): Mood => ({ L: { ...J, ...o }, sat, sky, grade });
const moods: Record<string, Mood> = {
  parc: md({ lit: [1.62, 1.52, 1.28], fogNear: 40, fogFar: 260 }, 1.14),
  erreur: md({ lit: [1.6, 0.7, 0.6], shade: [0.34, 0.12, 0.16], charTint: [1, 0.78, 0.74], fog: "#7a2030", fogNear: 20, fogFar: 90 }, 1.1),
  legende: md({ lit: [1.25, 1.02, 1.35], shade: [0.34, 0.24, 0.5], lift: [0.06, 0.03, 0.12], charTint: [1, 0.93, 0.98], fog: "#5a3a86", fogNear: 30, fogFar: 120 }, 1.2),
  gare: md({ lit: [1.4, 1.42, 1.4], shade: [0.46, 0.5, 0.56], fog: "#a8c4d0", fogNear: 60, fogFar: 260 }, 1.15),
  cabinet: md({ lit: [1.55, 1.25, 0.95], shade: [0.42, 0.3, 0.28], lift: [0.07, 0.04, 0.04], charTint: [1, 0.93, 0.86], fog: "#4a2a1a", fogNear: 60, fogFar: 260 }, 1.15, undefined, GRADES.golden),
  nuit: md({ lit: [0.72, 0.86, 1.25], shade: [0.24, 0.3, 0.5], lift: [0.03, 0.04, 0.1], charTint: [0.74, 0.8, 1.0], charShade: 0.8, sideTint: [0.7, 0.75, 1], fog: "#22386e", fogNear: 25, fogFar: 110 }, 1.1),
  trone: md({ lit: [1.5, 1.1, 0.8], shade: [0.42, 0.24, 0.26], lift: [0.07, 0.03, 0.05], charTint: [1, 0.92, 0.84], fog: "#5a2620", fogNear: 60, fogFar: 260 }, 1.18, ["#ffc070", "#f0905a", "#b5506a", "#6a3a70", "#3a2a5a"], GRADES.golden),
  soir: md({ lit: [1.6, 1.12, 0.82], shade: [0.46, 0.28, 0.4], lift: [0.08, 0.04, 0.08], charTint: [1, 0.9, 0.84], fog: "#f0a080", fogNear: 40, fogFar: 200 }, 1.16),
};
const AMB: Record<string, string> = { P: "parc", L: "legende", G: "gare", C: "cabinet", N: "nuit", T: "trone", E: "soir" };
const TEINTE: Record<string, string | undefined> = { L: "rgba(120,80,190,0.12)", N: "rgba(30,50,130,0.34)", E: "rgba(255,120,60,0.1)", T: "rgba(150,40,20,0.1)", C: "rgba(120,60,20,0.08)" };

// ---------------- personnages et objets ----------------
const BRANCHES = "#8a5a34";
const YCERF = (k = 1, shades = false): Outfit => ({ ...YUKI, antlers: BRANCHES, antK: k, shades });
const TOURISTE: Outfit = { jacket: "#3fa0c8", pants: "#c9a56b", boots: "#5a3b2a", hat: "cap", cap: "#f4f1ea", hair: "#c98a3a", skin: "#f5c9a0", buttons: "#ffffff" };
const txt = (p: Pen, s: string, x: number, y: number, size: number, col = INK, font = '"Arial Black","Noto Sans CJK JP"') => { const q = p.g; q.fillStyle = col; q.textAlign = "center"; q.textBaseline = "middle"; q.font = `900 ${size}px ${font},sans-serif`; q.fillText(s, x, y); };
const bulle = (s: string, gauche: boolean | "c", w = 620) => (p: Pen) => { const c: [number, number][] = [[30, 60], [60, 30], [w - 60, 30], [w - 30, 60], [w - 30, 190], [w - 60, 220], [60, 220], [30, 190]]; const q: [number, number][] = gauche === "c" ? [[w / 2 - 60, 214], [w / 2 + 10, 300], [w / 2 + 60, 214]] : gauche ? [[120, 214], [70, 300], [220, 214]] : [[w - 120, 214], [w - 70, 300], [w - 220, 214]]; p.poly(q, "#ffffff", 14); p.poly(c, "#ffffff", 14); p.poly(q, "#ffffff", 0); txt(p, s, w / 2, 130, 108); };
const disque = (p: Pen, x: number, y: number, r: number, ry = r) => { p.ell(x, y, r, ry, "#d9a45c", 10); p.ell(x, y, r * 0.7, ry * 0.7, null, 5); p.ell(x, y, r * 0.38, ry * 0.38, null, 5); };
const biscuit = (p: Pen) => disque(p, 100, 100, 84);
const pile = (n: number) => (p: Pen) => { p.g.translate(60, 0); for (const s of [-1, 1]) { p.ol = 10; p.line([[200 + s * 268, 800], [200 + s * 196, 440], [200 + s * 160, 392]], "#ffc928", 62); } for (let i = 0; i < n; i++) disque(p, 200 + 5 * Math.sin(i * 2), 330 - i * 26, 118, 38); for (const s of [-1, 1]) { p.ol = 10; p.line([[200 + s * 150, 380], [200 + s * 104, 372]], "#ffe2c2", 46); for (const k of [0, 1, 2]) p.line([[200 + s * 100, 356 + k * 17], [200 + s * 52, 352 + k * 19]], "#ffe2c2", 13); p.stroke([[200 + s * 150, 380], [200 + s * 100, 372]], 46, "#ffe2c2"); } };
const paume = (s: number) => (p: Pen) => { p.ol = 9; const x = (v: number) => 150 + s * (v - 150); for (const [a, b, c, d] of [[92, 170, 66, 66], [128, 150, 116, 30], [168, 150, 172, 28], [205, 168, 226, 58]]) p.line([[x(a), b], [x(c), d]], "#ffe2c2", 34); p.line([[x(210), 225], [x(268), 172]], "#ffe2c2", 34); p.ell(150, 208, 78, 74, "#ffe2c2", 10); for (const [a, b, c, d] of [[92, 170, 66, 66], [128, 150, 116, 30], [168, 150, 172, 28], [205, 168, 226, 58], [210, 225, 268, 172]]) p.stroke([[x(a), b], [x(c), d]], 34, "#ffe2c2"); p.ell(150, 208, 70, 66, "#ffe2c2", 0); p.arc(150, 214, 40, 26, 20, 150, 6, "#c98a6a"); };
const carte = (k: number) => (p: Pen) => { // plan de Nara, mangé de droite à gauche (k 0 -> 1)
  const w = 460 * (1 - 0.72 * k), z: [number, number][] = [[-20, -30], [w, -30]]; for (let i = 0; i <= 6; i++) z.push([w - (i % 2 ? 34 : 0), -30 + i * 50]); z.push([-20, 270]);
  p.poly(z, "#fff3d0", 11); p.clip(z, () => { p.poly([[40, 0], [190, -20], [210, 110], [60, 130]], "#a8d08a", 0); p.stroke([[-20, 190], [140, 150], [300, 200], [470, 120]], 20, "#6cc0f0"); p.stroke([[60, -30], [120, 270]], 13, "#f0a21e"); p.stroke([[250, -30], [230, 270]], 13, "#f0a21e"); p.ell(330, 60, 28, 28, "#d8342f", 6); }); if (w > 300) txt(p, "PLAN", 170, 70, 84); };
const ticket = (p: Pen) => { p.poly([[-30, -20], [230, -20], [230, 130], [-30, 130]], "#ffb87a", 10); txt(p, "奈良→京都", 100, 30, 46); txt(p, "BILLET", 100, 86, 48); };
const contrat = (p: Pen) => { p.poly([[20, 20], [580, 20], [580, 510], [20, 510]], "#fffaf0", 13); txt(p, "CONTRAT", 300, 105, 108, "#c0353a"); p.stroke([[70, 175], [530, 175]], 8); txt(p, "1 BISCUIT", 300, 260, 84); txt(p, "=", 300, 345, 90); txt(p, "1 SELFIE", 300, 430, 84); };
const boiteCarton = (p: Pen) => { p.poly([[40, 130], [360, 130], [360, 380], [40, 380]], "#c99a5e", 13); p.poly([[40, 130], [0, 60], [160, 60], [200, 130]], "#dbb075", 12); p.poly([[360, 130], [400, 60], [240, 60], [200, 130]], "#dbb075", 12); txt(p, "CARTON", 200, 265, 76); };
const sac = (p: Pen) => { p.poly([[150, 110], [170, 40], [270, 40], [290, 110]], null, 24); p.poly([[70, 130], [120, 95], [320, 95], [370, 130], [390, 440], [50, 440]], "#e2453c", 14); p.poly([[95, 260], [345, 260], [352, 410], [88, 410]], "#c0302c", 11); p.stroke([[80, 235], [360, 235]], 12, "#7a1f1c"); p.ell(220, 335, 40, 40, "#ffd23d", 9); disque(p, 300, 92, 62, 58); p.poly([[60, 130], [120, 95], [260, 95], [300, 150], [66, 190]], "#e2453c", 0); p.stroke([[262, 100], [306, 152], [372, 135]], 12); };
const tel = (p: Pen) => { p.poly([[30, 20], [130, 20], [130, 220], [30, 220]], "#2c2830", 9); p.poly([[42, 40], [118, 40], [118, 195], [42, 195]], "#7dd3fc", 0); };
const chiffre = (n: number, c: string) => (p: Pen) => { p.poly([[20, 20], [280, 20], [280, 260], [20, 260]], c, 14); txt(p, String(n), 150, 146, 200, "#ffffff"); };
const choix = (s: string, c: string, dess: (p: Pen) => void) => (p: Pen) => { p.poly([[20, 20], [480, 20], [480, 420], [20, 420]], c, 16); p.g.save(); p.g.translate(150, 30); dess(p); p.g.restore(); txt(p, s, 250, 345, 96, "#ffffff"); };
const baskets = (p: Pen) => { for (const [x, y] of [[0, 30], [50, 130]]) { p.poly([[x, y], [x + 60, y], [x + 80, y + 40], [x + 150, y + 55], [x + 150, y + 85], [x, y + 85]], "#fbf8f1", 10); p.stroke([[x - 60, y + 30], [x - 20, y + 30]], 11, "#ffffff"); p.stroke([[x - 70, y + 62], [x - 20, y + 62]], 11, "#ffffff"); } };
const brins = (p: Pen) => { for (let i = 0; i < 5; i++) p.stroke([[10, 8 + i * 5], [80 + i * 12, -34 + i * 24]], 13, i % 2 ? "#5f9a43" : "#8fbf57"); };
const fauteuil = (p: Pen) => { p.poly([[90, 60], [410, 60], [450, 130], [440, 640], [60, 640], [50, 130]], "#5a2226", 18); p.poly([[120, 95], [380, 95], [410, 150], [402, 600], [98, 600], [90, 150]], "#7a3034", 0); for (const x of [170, 250, 330]) for (const y of [180, 300, 420]) p.ell(x, y, 13, 13, "#c99a3e", 6); };
const zzz = (p: Pen) => { txt(p, "Z", 60, 210, 120, "#ffffff"); txt(p, "Z", 150, 120, 92, "#ffffff"); txt(p, "z", 220, 55, 70, "#ffffff"); };
const dieu = (p: Pen) => { // cavalier : dieu en habit de cour, posé sur le dos du cerf (toile du cerf)
  p.poly([[330, 470], [350, 300], [440, 285], [500, 330], [520, 470], [500, 640], [420, 640]], "#7b5ac9", 12); p.poly([[372, 300], [430, 470], [470, 300]], "#fff6e0", 8); p.poly([[350, 330], [285, 400], [330, 470], [400, 420]], "#8f6fe0", 11); p.poly([[330, 610], [505, 600], [520, 650], [340, 660]], "#f2c230", 10);
  p.ell(420, 225, 66, 62, "#ffe2c2", 11); p.poly([[358, 200], [365, 150], [380, 60], [440, 40], [462, 140], [480, 195]], INK, 8); p.arc(405, 226, 11, 8, 20, 160, 7); p.arc(450, 226, 11, 8, 20, 160, 7); p.arc(430, 246, 14, 9, 20, 160, 6); p.stroke([[424, 284], [428, 312]], 12, "#ffffff"); };
const rayons = (a: number, c: string) => (p: Pen) => { for (let i = 0; i < 16; i++) { const t = a + (i * 6.283) / 16; p.poly([[500, 500], [500 + 700 * Math.cos(t - 0.1), 500 + 700 * Math.sin(t - 0.1)], [500 + 700 * Math.cos(t + 0.1), 500 + 700 * Math.sin(t + 0.1)]], c, 0); } };
const traits = (seed: number) => (p: Pen) => { for (let i = 0; i < 9; i++) { const y = 60 + ((i * 97 + seed * 53) % 880), x = (i * 211 + seed * 137) % 700; p.stroke([[x, y], [x + 220, y]], 9, "rgba(255,255,255,0.85)"); } };
const feuille = (c: string) => (p: Pen) => { p.poly([[50, 8], [74, 34], [66, 68], [50, 84], [34, 68], [26, 34]], c, 6); p.stroke([[50, 30], [50, 96]], 5); };

// ---------------- monde ----------------
const build = (root: THREE.Group) => {
  const lieux: Record<string, THREE.Group> = { P: D.parc(), L: D.legende(), G: D.gare(), C: D.cabinet(), N: D.nuit(), T: D.trone(), E: D.etang() };
  for (const k of Object.keys(lieux)) { lieux[k].position.x = X[k as keyof typeof X]; root.add(lieux[k]); }
  return (t: number, _f: number, api: Stage, s: Shot) => {
    const i = Math.max(0, SHOTS.indexOf(s)), [id, , lieu] = L[i], o = X[lieu], a = s.a / FPS, b = s.b / FPS, lt = t - a, tk = TEINTE[lieu];
    for (const k of Object.keys(lieux)) lieux[k].visible = k === lieu;
    lieux.C.userData.signes.forEach((w: THREE.Object3D) => (w.visible = id !== "maitre")); lieux.G.userData.dep.visible = id !== "appel"; lieux.G.userData.affs.visible = id === "appel";
    const q = (v: number) => Math.round(v * 40) / 40, cli = (n: number) => { const c = (Math.round(t * 30) + n * 37) % 83; return c < 4 ? 1 : 0; };
    const P = (t0: number, d = 0.28) => pop(ramp(t, t0, t0 + d)), R = (t0: number, t1: number, v0 = 0, v1 = 1) => mix(v0, v1, ss(ramp(t, t0, t1)));
    const carte2 = (key: string, w: number, h: number, draw: (p: Pen) => void, x: number, y: number, z: number, W: number, k = 1, roll = 0, soft = false) => { if (k > 0.01) api.card({ key, w, h, draw, x: o + x, y, z, W: W * k, H: ((W * h) / w) * k, roll, soft }); };
    const res = (w: number, h: number, r: number, d: (p: Pen) => void) => ({ w: w * r, h: h * r, d: (p: Pen) => { p.g.scale(r, r); d(p); } });
    /** cerf de profil : x = centre, dir 1 = vers la droite */
    const profil = (x: number, z: number, dir: 1 | -1, c: CerfOpts = {}, H = 1.8, y = 0, r = 1, ob = "") => { const e: CerfOpts = { teinte: tk, ...c, phase: c.phase === undefined ? undefined : q(((c.phase % 1) + 1) % 1), tete: q(c.tete ?? 0), bouche: q(c.bouche ?? 0), oreille: q(c.oreille ?? 0) }, v = res(900, 900, r, (p) => { if (dir < 0) { p.g.translate(900, 0); p.g.scale(-1, 1); } cerfProfil(e)(p); });
      api.card({ key: `cp${dir}${JSON.stringify(e)}${ob}`, w: v.w, h: v.h, draw: v.d, x: o + x, y: y + H * 0.478, z, W: H, H }); if (y < 0.3) api.blob(o + x, 0, z, 1.9 * (H / 1.8)); };
    /** cerf de face */
    const face = (x: number, z: number, c: CerfFaceOpts = {}, H = 1.9, y = 0, r = 1, ob = "", roll = 0) => { const e: CerfFaceOpts = { teinte: tk, ...c, k: c.k === undefined ? undefined : q(((c.k % 1) + 1) % 1), penche: c.penche === undefined ? undefined : Math.round(c.penche), regard: c.regard ? [q(c.regard[0]), q(c.regard[1])] : undefined }, v = res(800, 1150, r, cerfFace(e));
      api.card({ key: `cf${JSON.stringify(e)}${ob}`, w: v.w, h: v.h, draw: v.d, x: o + x, y: y + H * 0.483, z, W: (H * 800) / 1150, H, roll }); if (y < 0.3 && c.corps !== "aucun") api.blob(o + x, 0, z, 1.1 * (H / 1.9)); };
    const yuki = (x: number, z: number, expr: Expr, f: FrontOpts = {}, oo: Outfit = YUKI, y = 0, ex: any = {}) => api.person({ o: oo, okey: "yk" + (oo.antlers ? "a" + q(oo.antK ?? 1) : "") + (oo.shades ? "s" : ""), x: o + x, y, z, seed: 2, view: "front", front: { expr, mode: "stand", blink: cli(1), ...f }, ...ex });
    const court = (oo: Outfit, key: string, x: number, z: number, dir: 1 | -1, expr: Expr, ph: number, stride = 1.5) => api.person({ o: oo, okey: key, x: o + x, y: 0.09 * Math.abs(Math.sin(ph * 6.283)), z, seed: 2, view: "side", mirror: dir < 0, side: { expr, mode: "march", phase: ph, stride, stomp: 1.7 } });
    const quatre = (x: number, z: number, dir: 1 | -1, oo: { phase?: number; expr?: Expr; down?: number; lie?: boolean; blink?: number }, W = 1.95, r = 1) => { const e = { ...oo, phase: q((((oo.phase ?? 0) % 1) + 1) % 1), down: q(oo.down ?? 0) }, v = res(900, 760, r, (p) => { if (dir < 0) { p.g.translate(900, 0); p.g.scale(-1, 1); } p.g.save(); bodyFour(p, YCERF(), e); p.g.restore(); }); api.card({ key: `yq${dir}${JSON.stringify(e)}`, w: v.w, h: v.h, draw: v.d, x: o + x, y: (W * 760) / 900 * 0.474, z, W, H: (W * 760) / 900 }); api.blob(o + x, 0, z, 1.8); };
    const tk2 = Math.floor(t * 15);
    // feuilles qui tombent dehors (jamais une image figée)
    if (lieu === "P" || lieu === "E") for (let n = 0; n < 4; n++) { const u = (t * 0.22 + n * 0.25) % 1, cx = api.pos.x + (n % 2 ? 1 : -1) * (0.86 + 0.12 * Math.sin(n * 2.3 + t * 0.7)), cz = api.pos.z - 2.9 - (n % 3) * 1.1; api.card({ key: "fe" + (n % 3), w: 100, h: 100, draw: feuille(["#d8542e", "#f0a21e", "#c0353a"][n % 3]), x: cx, y: api.pos.y + 1.5 - 3 * u, z: cz, W: 0.09, H: 0.09, roll: t * 2 + n }); }

    if (id === "vol" || id === "boucle") { // le racket : premier plan = dernier plan
      const lo = id === "vol" ? lt : 0, tir = 0.05 * Math.sin(lo * 22), k = id === "boucle" ? R(a, b - 0.1, 0.5, 0) : 0;
      profil(0.8 + k + tir * 0.4, 0.15, -1, { lid: 0.42, colere: true, bois: true, bouche: 0.25 + 0.25 * Math.sin(lo * 20), oreille: Math.sin(lo * 9) }, 1.95);
      yuki(-0.4 + tir, 0, "shock", { hands: [[-0.42, 1.55 + 0.05 * Math.sin(lo * 25)], [0.4, 1.5 - 0.05 * Math.sin(lo * 25)]], tilt: -7 + 3 * Math.sin(lo * 22), headTilt: -5, blink: 0 });
      profil(-1.5, -1.0, 1, { lid: 0.5, tete: 0.1 + 0.06 * Math.sin(lo * 7) }, 1.7); face(0.15, -1.3, { lid: 0.45, bouche: "mache", k: lo * 2 }, 1.75);
      const kb = id === "vol" ? P(0.12, 0.2) : 0; carte2("bbis", 720, 320, bulle("BISCUIT !", false, 720), 0.32, 2.12, 0.5, 1.3, kb, 0.03);
    } else if (id === "menace") {
      face(2.4, 0.5, { lid: 0.4, colere: true, bois: true, bouche: "mache", k: lt * 2.4, regard: [0, 0.1] }, 2.0, 0, 1.4); face(1.75, -0.6, { lid: 0.5, colere: true }, 1.85); face(3.05, -0.7, { lid: 0.5, colere: true }, 1.85);
    } else if (id === "fuite") {
      const x = cx1(t), ph = t * 2.7; court(YUKI, "yk", x + 0.42, 0, 1, "shock", ph); profil(x - 0.95, 0.1, 1, { galop: true, phase: t * 2.3, bois: true, lid: 0.35, colere: true, bouche: 0.4 }, 1.8); profil(x - 1.7, -0.9, 1, { galop: true, phase: t * 2.3 + 0.4, lid: 0.35 }, 1.7); profil(x + 0.4, -1.25, 1, { galop: true, phase: t * 2.5 + 0.7, lid: 0.3 }, 1.5);
      for (let n = 0; n < 4; n++) { const u = (lt * 1.5 + n * 0.25) % 1; carte2("bi", 200, 200, biscuit, x + 0.3 - u * 1.4, 1.15 + 0.75 * Math.sin(u * 3.1) - u * 0.5, 0.35, 0.22, 1, u * 9); }
      carte2("tr" + (tk2 % 6), 1000, 1000, traits(tk2 % 6), x, 1.4, 1.2, 2.6, 1, 0, true); for (const d of [0, 0.5]) { const u = (t * 2.7 + d) % 1; carte2("pf" + q(u), 300, 300, (p) => fxPuff(p, u), x + 0.1 - u * 0.4, 0.2, 0.3, 0.6, 1, 0, true); }
    } else if (id === "erreur") {
      face(5, 0.5, { lid: 0.3, colere: true, bois: true, bouche: "ligne", teinte: "rgba(170,20,20,0.16)" }, 2.0, 0, 1.5);
      for (const d of [-1, 1]) face(5 + d * 0.95, -1.2, { lid: 0.4, colere: true, teinte: "rgba(120,10,20,0.35)" }, 1.8);
    } else if (id === "double") {
      const x = cx2(t), dx = mix(-1.6, 0.5, ss(ramp(t, T.court - g, b))); court(YUKI, "yk", x - 0.62, -0.2, 1, "pained", t * 2.7);
      profil(x + dx, 0.55, 1, { galop: true, phase: t * 2.2, bois: true, lid: 0.55, regard: -1, cavalier: (p) => { p.poly([[345, 470], [505, 462], [512, 610], [350, 618]], "#ffffff", 9); txt(p, "1", 428, 542, 120, "#c0353a"); } }, 1.75, 0, 1, "dos1");
      profil(x - 1.4 - 0.1 * Math.sin(t * 3), -1.2, 1, { galop: true, phase: t * 2.2 + 0.3, lid: 0.5 }, 1.6); carte2("tr" + (tk2 % 6), 1000, 1000, traits(tk2 % 6), x, 1.4, 1.2, 2.6, 1, 0, true);
    } else if (id === "nara") {
      const pos: [number, number, 1 | -1, number][] = [[-1.9, 1.7, 1, 0], [1.6, 2.2, -1, 1], [0.1, 0.4, 1, 2], [-1.2, -1.2, -1, 1], [1.5, -0.8, 1, 0], [-3, -3.2, 1, 2], [2.8, -3.2, -1, 0], [0.4, -3.3, -1, 1], [-1.4, -5.3, 1, 0], [1.5, -5.6, -1, 2], [3.6, -6.2, -1, 1], [-3.6, -6.8, 1, 1], [0.1, -7.2, 1, 0]];
      pos.forEach(([x, z, d, m], n) => { const w = m === 0 ? lt * 0.45 * d : 0; profil(x + w, z, d, m === 0 ? { phase: t * 0.9 + n * 0.3, bois: n % 2 === 0, lid: 0.2 } : m === 1 ? { tete: 0.92 + 0.08 * Math.sin(t * 6 + n), lid: 0.4, bouche: 0.2 + 0.2 * Math.sin(t * 12 + n) } : { couche: true, lid: 0.5, oreille: Math.sin(t * 5 + n) }, 1.65 * P(T.nara - 0.1 + n * 0.05, 0.25)); });
      yuki(0.5, 1.6, "wow", { arms: "up", armK: t * 2 });
    } else if (id === "legende" || id === "blanc") {
      const N = lieux.L.userData; N.nuages.forEach((n: THREE.Mesh, k: number) => (n.position.x = N.x0[k] + (k % 2 ? 1 : -1) * 0.22 * (t - T.leg)));
      const lg = id === "legende", y = lg ? R(T.leg + 0.3, T.blanc, 3.0, 0.9) : R(a, a + 0.5, 0.25, 0) + 0.04 * Math.sin(t * 5), x = lg ? R(T.leg + 0.3, T.blanc, 1.3, 0.1) : 0.1, z = lg ? -2.2 : 0;
      api.card({ key: "ray" + q((t * 0.35) % 1), w: 1000, h: 1000, draw: rayons(q((t * 0.35) % 1) * 0.393, "rgba(255,233,168,0.55)"), x: o + x, y: y + 1.4, z: z - 0.6, W: lg ? 5.5 : 4.4, H: lg ? 5.5 : 4.4, soft: true, opacity: 0.8 });
      profil(x, z, -1, { col: "#f6f1ea", bois: true, lid: lg ? 0.6 : t > b - 0.45 ? 1 : 0.4, phase: t * (lg ? 1.4 : 0.8), cavalier: dieu, tete: 0, oreille: Math.sin(t * 4), regard: -0.6 }, 2.3, y, 1.3, "dieu"); if (!lg) api.blob(o, 0, 0, 2.2);
      for (let n = 0; n < 7; n++) { const u = (t * 0.8 + n * 0.143) % 1; carte2("st", 100, 100, (p) => p.poly([[50, 4], [60, 40], [96, 50], [60, 60], [50, 96], [40, 60], [4, 50], [40, 40]], "#fff3b0", 6), x + 1.05 * Math.sin(n * 2.4), y + 0.3 + 1.9 * ((n * 0.37) % 1), z + 0.4, 0.2, Math.sin(u * 3.14)); }
      if (!lg) for (const d of [-1, 1]) face(d * 1.15, -1.6, { lid: 1, penche: d * 8 }, 1.6);
    } else if (id === "medaille" || id === "frime") {
      const fr = id === "frime"; face(-5.55, 0.2, { lid: fr ? 0.5 : 0.3, medaille: true, bois: true, bouche: fr ? "sourire" : "ligne", shades: fr && t > T.sav + 0.42, penche: fr ? 5 * Math.sin(lt * 5) : 0 }, 1.95, 0, 1.4);
      if (!fr) { const k = Math.sin(t * 16); yuki(-6.6, 0.1, "grin", { hands: [[-0.06 - 0.1 * Math.abs(k), 1.05], [0.06 + 0.1 * Math.abs(k), 1.05]], headTilt: 5 * Math.sin(t * 6) }); profil(-5.0, -1.4, -1, { lid: 0.5, oreille: Math.sin(t * 7) }, 1.6); profil(-7.4, -1.5, 1, { tete: 0.9, bouche: 0.3 }, 1.5); }
      else { const u = ramp(t, T.sav + 0.12, T.sav + 0.42); if (u < 1) carte2("lun", 300, 110, (p) => { for (const x of [80, 220]) p.poly([[x - 62, 20], [x + 62, 20], [x + 48, 90], [x - 46, 94]], "#17141c", 9); p.stroke([[20, 18], [280, 18]], 14); }, -5.55, 2.25 - 0.87 * u * u, 0.35, 0.44, u > 0 ? 1 : 0); for (const d of [-1, 1]) profil(-5.55 + d * 1.2, -1.3, -d as any, { lid: 0.5, tete: 0.15 + 0.1 * Math.sin(t * 8) }, 1.6);
        if (t > T.sav + 0.42) { const v = ramp(t, T.sav + 0.42, T.sav + 0.8); if (v < 1) carte2("bu" + q(v), 500, 500, (p) => fxBurst(p, v), -5.3, 1.5, 0.45, 0.8); } }
    } else if (id === "salut") {
      const h = t < T.recl ? 0.8 * Math.abs(Math.sin(ramp(t, T.bais + 0.1, T.recl) * 6.283)) : 0.15 + 0.15 * Math.sin(t * 9); profil(9.75, 0.1, -1, { tete: h, lid: 0.3, bois: true, bouche: t > T.recl ? 0.3 + 0.3 * Math.sin(t * 14) : 0 }, 1.85);
      yuki(8.35, 0, t < T.recl ? "wow" : "smile", { hands: [[-0.28, 0.9], [0.42, 1.25 + 0.04 * Math.sin(t * 8)]], headTilt: 6 * Math.sin(t * 5), tilt: 8 * h }); carte2("bi", 200, 200, biscuit, 8.8, 1.32 + 0.04 * Math.sin(t * 8), 0.15, 0.3); if (t > T.recl) carte2("bb2", 720, 320, bulle("BISCUIT !", false, 720), 9.2, 2.08, 0.4, 0.95, P(T.recl));
      api.person({ o: { jacket: "#4f7a9a", pants: "#3b3f52", boots: INK, hat: "flatcap", cap: "#f4f1ea", sideHair: "#e8e8e8", glasses: true, skin: "#f5c9a0" }, okey: "vend", x: o + 9.15, y: 0.25, z: -2.15, seed: 6, view: "front", front: { expr: "smile_closed", mode: "stand", headTilt: 4 * Math.sin(t * 3) } });
    } else if (id === "trois") {
      [0, 1, 2].forEach((n) => { const k = P(T.etapes + 0.15 + n * 0.22), x = 13.2 + (n - 1) * 0.6; face(x, n === 1 ? 0.35 : 0, { lid: 0.35, bois: false, bouche: "sourire", penche: 6 * Math.sin(t * 7 + n) }, 1.62, -1.4 * (1 - k)); carte2("ch" + n, 300, 280, chiffre(n + 1, ["#3f6fb5", "#2a8f6a", "#c0353a"][n]), x, 1.78 - 1.4 * (1 - k) + (n === 1 ? 0.05 : 0), n === 1 ? 0.4 : 0.1, 0.46, k, 0.06 * Math.sin(t * 7 + n)); });
    } else if (id === "bonk") {
      const u = ss(ramp(t, T.e1 + 0.5, T.aussi + 0.2)), rb = t > T.aussi + 0.2 ? 0.2 * Math.exp(-(t - T.aussi - 0.2) * 5) : 0; yuki(3.45 - rb, 0.1, t > T.aussi + 0.2 ? "dazed" : "neutral", { tilt: 42 * u - 60 * rb, facing: 1, look: 0.8 }); profil(5.05 + rb, 0, -1, { tete: 0.36 * u, lid: t > T.aussi + 0.2 ? 1 : 0.3, bois: true }, 1.8);
      if (t > T.aussi + 0.2) { const v = ramp(t, T.aussi + 0.2, T.aussi + 0.6); if (v < 1) carte2("bk" + q(v), 500, 500, (p) => fxBurst(p, v), 4.2, 1.25, 0.6, 1.1); carte2("sts" + q((t * 1.2) % 1), 420, 210, (p) => fxStars(p, (t * 1.2) % 1), 3.95, 1.85, 0.5, 0.8); carte2("bonk", 560, 260, (p) => { p.poly([[20, 130], [90, 40], [470, 30], [540, 120], [460, 225], [80, 220]], "#ffd23d", 14); txt(p, "BONK !", 280, 132, 120, "#c0353a"); }, 4.3, 2.22, 0.5, 0.95, P(T.aussi + 0.2, 0.2), -0.08); }
    } else if (id === "offre") {
      const n = t < T.tous ? Math.round(mix(9, 7, ramp(t, a, T.tous))) : Math.max(0, 7 - Math.floor((t - T.tous) * 22)), v = t > T.tous - 0.1; carte2("pi" + n, 520, 760, pile(n), 9.0, 0.796, 0.5, 0.93);
      const av = v ? R(T.tous - 0.1, T.tous + 0.12) : 0.35 * Math.abs(Math.sin(t * 6)); profil(10.35 - 0.38 * av, 0.25, -1, { tete: 0.16, bouche: 0.6 * Math.abs(Math.sin(t * 13)), lid: 0.15, bois: true }, 1.8); profil(7.65 + 0.38 * av, 0.2, 1, { tete: 0.16, bouche: 0.6 * Math.abs(Math.sin(t * 13 + 1)), lid: 0.15 }, 1.8); face(9.0, -0.55, { lid: 0, bouche: "mache", k: t * 2.6, regard: [0, 0.8] }, 1.95, 0.08);
      if (v) for (let k = 0; k < 10; k++) { const u = ramp(t, T.tous, T.tous + 0.7); carte2("mi", 60, 60, (p) => p.ell(30, 30, 22, 18, "#d9a45c", 6), 9 + Math.sin(k * 2.2) * u * 0.7, 1.15 + Math.cos(k * 1.7) * 0.3 * u + 0.3 * u - u * u * 0.6, 0.65, 0.07); }
    } else if (id === "mains" || id === "partent") {
      const m1 = id === "mains", k = P(T.vides - 0.15); yuki(16.5, 0, m1 ? (t < T.vides ? "nervous" : "flat") : t > T.rien ? "relief" : "smile", { hands: [[mix(-0.12, -0.36, k), mix(1.0, 1.22, k)], [mix(0.12, 0.36, k), mix(1.0, 1.22, k)]], headTilt: 4 * Math.sin(t * 4) });
      for (const d of [-1, 1]) carte2("pa" + d, 300, 300, paume(-d), 16.5 + d * mix(0.12, 0.4, k), mix(1.0, 1.36, k), 0.3, m1 ? 0.34 : 0.3, k, d * -0.12 + 0.05 * Math.sin(t * 9));
      if (m1) { face(15.75, -0.9, { lid: 0.2, regard: [0.8, 0.2], bois: true }, 1.85); face(17.25, -1.0, { lid: 0.2, regard: [-0.8, 0.2] }, 1.8); }
      else { const w = Math.max(0, t - T.vrai - 0.1) * 0.5; profil(17.25 + w, 0.9, 1, { phase: t * 1.4, lid: 0.55, bois: true }, 1.7); profil(15.75 - w, 0.7, -1, { phase: t * 1.4 + 0.3, lid: 0.55 }, 1.7); profil(17.4 + w * 0.8, -1.0, 1, { phase: t * 1.4 + 0.5, lid: 0.5 }, 1.6); profil(15.5 - w * 0.8, -1.1, -1, { phase: t * 1.4 + 0.2, lid: 0.5, bois: true }, 1.6); }
    } else if (id === "sac") {
      carte2("sac", 440, 470, sac, 19.14, 0.3 + 0.012 * Math.sin(t * 5), 0.9, 0.62); api.blob(o + 19.14, 0, 0.9, 1.1); const k = R(T.sauf + 0.2, T.sac - 0.1); face(mix(18.42, 18.5, k), 0, { lid: mix(0.55, 0.12, k), regard: [mix(-0.4, 1, k), mix(0, 0.9, k)], bois: true, penche: 9 * k, bouche: t > T.sac + 0.1 ? "sourire" : "ligne" }, 1.85, 0, 1.3); face(19.6, -1.3, { lid: 0.3, regard: [-0.4, 0.8] }, 1.6);
      if (t > T.sac) for (let n = 0; n < 3; n++) carte2("sq", 100, 130, (p) => p.poly([[34, 6], [66, 6], [58, 82], [42, 82]], "#ffd23d", 7), 18.97 + n * 0.17, 0.78 + 0.03 * Math.sin(t * 14 + n), 0.95, 0.1, P(T.sac + n * 0.06), (1 - n) * 0.4);
    } else if (id === "nego" || id === "contrat" || id === "plan" || id === "croque") {
      if (id !== "contrat") { const pl = id === "plan", cr = id === "croque", c = ramp(t, a + 0.25, b); if (id === "nego") profil(-9.2, -0.75, -1, { couche: true, lid: 0.55, bois: true, bouche: 0.12 + 0.12 * Math.sin(t * 9), oreille: Math.sin(t * 6) }, 1.95, 0.12);
        else if (pl) { const kk = q(c); face(-9.25, -0.75, { lid: 0.5, bouche: "mache", k: t * 2.6, bois: true, objet: (p) => { p.g.scale(0.62, 0.62); p.g.rotate(0.12); carte(kk)(p); } }, 1.95, 0, 1.4, "pl" + kk); }
        else { const kk = q(c); yuki(-8.2, -1.35, 'shock', { arms: 'cheeks', headTilt: 5 * Math.sin(t * 16), tilt: 4 }, YUKI, 0.1); profil(-9.3, -0.7, 1, { lid: 0.6, bois: true, bouche: 0.5 + 0.5 * Math.sin(t * 16), objet: (p) => { p.g.scale(0.4 * (1 - 0.6 * kk), 0.42 * (1 - 0.6 * kk)); p.g.rotate(0.25); p.g.translate(-300, -30); contrat(p); } }, 2.0, 0.17, 1.4, "ct" + kk); for (let n = 0; n < 9; n++) { const u = (lt * 1.3 + n * 0.11) % 1; carte2("cf", 60, 60, (p) => p.poly([[8, 10], [50, 14], [46, 50], [12, 46]], "#fffaf0", 6), -8.55 + 0.5 * Math.sin(n * 2.1) * u, 1.35 + 0.35 * u - u * u * 1.1, -0.3, 0.08, 1, n + t * 4); } } }
      if (id === "nego") { yuki(-10.72, -0.9, t > T.e2 + 0.7 ? "sly" : "stern", { mode: "sit", headTilt: 4 * Math.sin(t * 4) }, YUKI, 0.12); carte2("nv" + (tk2 % 4), 200, 200, (p) => { for (let n = 0; n < 2; n++) p.stroke([[70 + n * 50, 180], [60 + n * 50 + 10 * Math.sin((tk2 % 4) * 1.57), 110], [80 + n * 50, 40]], 11, "rgba(255,255,255,0.8)"); }, -10.36, 0.78, -0.5, 0.22, 1, 0, true); }
      if (id === "contrat") { const k = P(T.contrat - 0.15), y = 1.06; yuki(-10.7, -0.9, t > T.contrat ? "sly" : "stern", { hands: [[-0.2, 1.05], [0.2, 1.05]], headTilt: 5 * Math.sin(t * 5) }, YUKI, 0.1); carte2("cont", 600, 760, contrat, -10.7, y - 0.13, -0.35, 0.66, k, 0.03 * Math.sin(t * 6)); profil(-9.75, -1.3, -1, { lid: 0.5, bois: true, tete: 0.1, bouche: 0.3 * Math.abs(Math.sin(t * 8)) }, 1.8); }
      if (id === "plan") for (let n = 0; n < 7; n++) { const u = (lt * 1.2 + n * 0.143) % 1; carte2("cq", 60, 60, (p) => p.poly([[8, 10], [50, 14], [46, 50], [12, 46]], "#fff3d0", 6), -9.2 + 0.45 * Math.sin(n * 2.1) * (0.3 + u), 1.05 - u * 0.6, -0.4, 0.07, 1, n + t * 4); }
    } else if (id === "billet") {
      const k = ss(ramp(t, T.billet + 0.35, T.billet + 0.5)); lieux.G.userData.ailes.forEach((w: THREE.Group, n: number) => (w.rotation.y = (n ? -1 : 1) * 1.45 * (1 - k)));
      yuki(-0.18, -1.35, t > T.billet + 0.5 ? "shock" : "smile", { arms: t > T.billet + 0.5 ? "cheeks" : undefined, tilt: t > T.billet + 0.5 ? 4 * Math.sin(t * 20) : 0, mode: t < T.billet + 0.4 ? "stroll" : "stand", phase: t * 1.4 });
      profil(0.92, 0.35, -1, { lid: 0.6, bois: true, bouche: 0.35 + 0.35 * Math.sin(t * 15), objet: (p) => { p.g.scale(-0.62, 0.62); p.g.rotate(-0.15); p.g.translate(-105, -10); ticket(p); } }, 1.7, 0, 1.2, "tk");
      carte2("stop", 300, 300, (p) => { p.ell(150, 150, 130, 130, "#e2392f", 12); p.poly([[60, 125], [240, 125], [240, 175], [60, 175]], "#ffffff", 0); }, -0.18, 0.72, -0.5, 0.46, P(T.billet + 0.5));
      api.person({ o: { jacket: "#2c3550", pants: "#2c3550", boots: INK, hat: "cap", cap: "#2c3550", tie: "#c0353a", shirt: "#ffffff", skin: "#f5c9a0" }, okey: "agent", x: o - 1.35, z: -2.0, seed: 8, view: "front", front: { expr: t > T.billet + 0.5 ? "flat" : "smile", mode: "stand", headTilt: 3 * Math.sin(t * 3) } });
    } else if (id === "appel") {
      yuki(-3.25, -4.35, t > a + 0.75 ? "relief_open" : "stern", { hands: [[-0.3, 0.92 + 0.05 * Math.sin(t * 14)], [0.27, 1.36]], headTilt: 6, tilt: 2 * Math.sin(t * 5) }); carte2("tel", 160, 240, tel, -2.98, 1.4, -4.2, 0.13, 1, -0.15); carte2("dring" + (tk2 % 2), 300, 300, (p) => { for (let n = 0; n < 3; n++) p.arc(20, 150, 60 + n * 60, 60 + n * 60, -38, 38, 16, "#ffe14a"); }, -2.76, 1.55 + 0.01 * (tk2 % 2), -4.2, 0.26, 0.9 + 0.12 * (tk2 % 2), 0.2);
      profil(-4.35, -4.7, 1, { lid: 0.5, bouche: 0.3 * Math.abs(Math.sin(t * 9)), bois: true }, 1.7);
    } else if (id === "avocat" || id === "maitre") {
      const rev = id === "maitre" || t > T.cerf2, k = id === "maitre" ? 1 : P(T.cerf2, 0.22); if (!rev || k < 0.02) { const w = ss(ramp(t, T.avo + 0.2, T.cerf2)); carte2("faut", 500, 700, fauteuil, 0.02 * Math.sin(t * 30) * w, 1.6, -0.5, 1.05 * mix(1, 0.35, w * w)); }
      if (id === "avocat" && rev) carte2("faut", 500, 700, fauteuil, 0, 1.6, -0.75, 1.05); if (id === "maitre") carte2("faut", 500, 700, fauteuil, 0, 1.6, -0.75, 1.05);
      if (rev) face(0, -0.45, { corps: "costume", lunettes: true, bois: true, lid: id === "maitre" ? (t > b - 0.55 ? 0.25 : 0.45) : 0.35, bouche: id === "maitre" && t > a + 0.35 ? "mache" : "ligne", k: t * 2.4, bras: id === "maitre" ? "hold" : "croises", penche: id === "maitre" ? 4 * Math.sin(t * 3) : 0 }, 2.35 * (0.5 + 0.5 * k), 0.12, 1.4);
      if (id === "maitre") carte2("bb3", 720, 320, bulle("BISCUIT ?", "c", 720), 0.02, 2.37, 0.0, 0.92, P(a + 0.25)); if (id === "avocat" && rev) { const v = ramp(t, T.cerf2, T.cerf2 + 0.4); if (v < 0.6) carte2("bv" + q(v), 500, 500, (p) => fxBurst(p, v), 0, 1.7, -0.6, 2.3); }
    } else if (id === "camp") {
      const w = ss(ramp(t, a, b)); yuki(mix(-1.5, -0.2, w), 1.0, "sly", { mode: "stroll", phase: t * 1.5, look: 0.8 }); profil(0.75, 0.2, -1, { lid: 0.45, bois: true, oreille: Math.sin(t * 6) }, 1.75); profil(0.3, -1.1, -1, { lid: 0.45 }, 1.6); profil(1.6, -0.9, -1, { tete: 0.92, bouche: 0.3 * Math.abs(Math.sin(t * 9)) }, 1.55);
    } else if (id === "bois") {
      const k = P(T.att + 0.55, 0.35), h = t < T.tete + 0.2; yuki(-3.3, 0, t < T.att + 0.5 ? "stern" : t < T.tete + 0.1 ? "lick" : "proud", h ? { hands: [[-0.36, 1.66 + 0.02 * Math.sin(t * 24)], [0.36, 1.66 - 0.02 * Math.sin(t * 24)]], headTilt: 3 * Math.sin(t * 18) } : { arms: "hips", headTilt: 9 * Math.sin((t - T.tete) * 9) }, YCERF(Math.max(0.02, k)));
      const ok = t > T.tete; face(-2.55, -0.9, { lid: ok ? 0 : 0.5, bouche: ok ? "O" : "ligne", bois: true, regard: [-0.6, -0.2] }, 1.75); face(-4.1, -1.0, { lid: ok ? 0 : 0.5, bouche: ok ? "O" : "ligne", regard: [0.6, -0.2] }, 1.7);
    } else if (id === "quatre") {
      const x = cx3(t); quatre(x - 0.12, 0.3, 1, { phase: t * 1.5, expr: "proud" }, 1.95, 1.2); profil(x - 1.7, 0.1, 1, { phase: t * 1.5, lid: 0.45, bois: true }, 1.7); profil(x - 0.95, -1.1, 1, { phase: t * 1.5 + 0.25, lid: 0.45 }, 1.65); profil(x + 0.95, -1.3, 1, { phase: t * 1.5 + 0.5, lid: 0.45, bois: true }, 1.6);
    } else if (id === "broute") {
      quatre(3.2, 0.2, 1, { down: 0.86 + 0.08 * Math.sin(t * 12), expr: Math.sin(t * 14) > 0 ? "grin" : "smile", phase: 0.1 }, 1.95, 1.5); const m = res(120, 90, 1, (p) => { p.g.translate(10, 45); brins(p); }); carte2("br", m.w, m.h, m.d, 3.97, 0.31 + 0.02 * Math.sin(t * 12), 0.35, 0.28, 1, 0.12 * Math.sin(t * 12)); face(4.3, -1.7, { bouche: "mache", k: t * 2.2, lid: 0.45, bois: true }, 1.6);
    } else if (id === "touriste" || id === "cadeau") {
      const c = id === "cadeau", d = c ? 0 : 0.75 * Math.sin(ramp(t, T.inc2 + 0.1, b - 0.1) * 3.14); quatre(5.5, 0.25, 1, { down: d, expr: c ? "wow" : "smile_closed", phase: 0.1 }, 1.95, c ? 1.5 : 1.2);
      const gx = c ? R(a, a + 0.6, 6.7, 6.5) : 6.55; api.person({ o: TOURISTE, okey: "tour", x: o + (c ? 6.92 : 6.75), z: 0, seed: 11, view: "front", front: { expr: c ? "grin" : t > T.inc2 + 0.9 ? "wow" : "smile", mode: "stand", tilt: c ? -16 : -4 * Math.sin(t * 6), facing: -1, look: -0.8, hands: c ? [[gx - 6.92, 0.98], [0.32, 0.95]] : [[-0.2, 1.12], [0.24, 1.12]] } });
      if (c) carte2("bi", 200, 200, biscuit, gx - 0.12, 0.98 + 0.02 * Math.sin(t * 9), 0.45, 0.32); else carte2("app", 200, 150, (p) => { p.poly([[15, 40], [185, 40], [185, 135], [15, 135]], "#2c2830", 9); p.poly([[60, 40], [75, 15], [125, 15], [140, 40]], "#2c2830", 7); p.ell(100, 88, 36, 36, "#8fc7dd", 9); }, 6.77, 1.1, 0.2, 0.34);
      if (!c) { const v = ramp(t, b - 0.35, b); if (v > 0 && v < 1) carte2("fl" + q(v), 500, 500, (p) => fxBurst(p, v, "#ffffff"), 6.7, 1.15, 0.4, 0.9); } profil(4.7, -1.3, 1, { lid: 0.5, bois: true }, 1.65); profil(7.3, -1.4, -1, { lid: 0.3, tete: 0.2 }, 1.6);
    } else if (id === "carton") {
      const c = t > T.carton - 0.1; yuki(-3.3, 0, c ? "pained" : Math.sin(t * 18) > 0 ? "smile_closed" : "flat", { hands: [[-0.22, 0.95], [0.2, 1.12]], headTilt: c ? 5 * Math.sin(t * 22) : 3 * Math.sin(t * 9), blink: 0 }, YCERF()); carte2("bim", 200, 200, (p) => { biscuit(p); p.g.globalCompositeOperation = "destination-out"; p.g.beginPath(); p.g.arc(60, 40, 52, 0, 7); p.g.fill(); p.g.globalCompositeOperation = "source-over"; }, -3.08, 1.18, 0.25, 0.24);
      carte2("boc", 400, 400, boiteCarton, -3.17, 0.98, 0.45, 0.37, P(T.carton - 0.08), 0.08 * Math.sin(t * 8)); face(-4.0, -0.9, { lid: 0.5, bois: true, regard: [0.7, 0] }, 1.7);
    } else if (id === "encore") {
      yuki(-4.6, 0, "grin", { arms: "up", armK: t * 3, headTilt: 6 * Math.sin(t * 9) }, YCERF(), 0.1 * Math.abs(Math.sin(t * 9))); for (let n = 0; n < 12; n++) { const u = (lt * 0.9 + n * 0.083) % 1; carte2("bi", 200, 200, biscuit, -4.6 + (n % 2 ? 1 : -1) * (0.42 + 0.5 * ((n * 0.37) % 1)), 2.9 - 2.7 * u, 0.3 * Math.cos(n * 1.7), 0.24, 1, n + t * 3); }
      profil(-3.5, 0.0, -1, { tete: 0, lid: 0, bouche: 0.8 * Math.abs(Math.sin(t * 9)), bois: true, regard: -1 }, 1.7); profil(-5.75, -0.1, 1, { lid: 0, bouche: 0.8 * Math.abs(Math.sin(t * 9 + 1)) }, 1.65);
    } else if (id === "dodo") {
      const r = 0.02 * Math.sin(t * 2.4); quatre(0.1, 1.0, 1, { lie: true, blink: 1, expr: "smile_closed" }, 1.9 + r, 1.2); const PP: [number, number, 1 | -1, number][] = [[-0.95, 0.1, 1, 1.7], [1.15, 0.05, -1, 1.75], [0.1, -1.0, 1, 1.7], [-1.6, -1.8, -1, 1.65], [1.7, -1.9, 1, 1.65], [0.2, -3.0, -1, 1.7]]; PP.forEach(([x, z, d, H], n) => profil(x, z, d, { couche: true, lid: 1, tete: 0.12 + 0.03 * Math.sin(t * 2.4 + n), bois: n % 2 === 0 }, H));
      for (let n = 0; n < 3; n++) { const u = (lt * 0.55 + n / 3) % 1; carte2("zz", 280, 270, zzz, [0.85, -0.5, 1.0][n], 1.35 + 0.8 * u, [1.1, 0.2, -0.8][n], 0.62, Math.sin(u * 3.14), 0.15 * Math.sin(t * 3 + n)); }
    } else if (id === "cheffe") {
      const z = mix(1.0, 2.3, ramp(t, a, b)), ch = t > T.cheffe; yuki(0, z, ch ? "proud" : "flat", { mode: "stroll", phase: t * 1.3, blink: 0 }, YCERF(1, true)); for (const [x, dz, n] of [[-0.85, -0.5, 0], [0.85, -0.5, 1], [-1.4, -1.1, 2], [1.4, -1.1, 3]] as const) face(x, z + dz, { shades: true, bois: true, bouche: "ligne", penche: 4 * Math.sin(t * 8 + n) }, 1.8, 0.05 * Math.abs(Math.sin(t * 8 + n)));
      void z;
    } else if (id === "trone" || id === "douze" || id === "choix") {
      const ch = id === "choix", y = 0.72; yuki(0, -1.35, ch ? (t > T.cours - 0.1 ? "sly" : "smile") : id === "trone" ? "proud" : "grin", ch ? { mode: "sit", headTilt: 5 * Math.sin(t * 4), look: t > T.cours ? 0.8 : -0.8 } : { mode: "sit", headTilt: 4 * Math.sin(t * 3) }, YCERF(1, id === "trone"), y, { shadow: false });
      if (!ch) { carte2("eve" + q(0.5 + 0.5 * Math.sin(t * 5)), 260, 520, (p) => { const u = Math.sin(t * 5) * 0.2; p.g.translate(130, 500); p.g.rotate(u); p.g.translate(-130, -500); p.line([[130, 500], [130, 230]], "#8a5a34", 14); for (let n = -3; n <= 3; n++) { const w = n * 0.32; p.poly([[130, 240], [130 + 150 * Math.sin(w - 0.17), 240 - 200 * Math.cos(w - 0.17)], [130 + 150 * Math.sin(w + 0.17), 240 - 200 * Math.cos(w + 0.17)]], n % 2 ? "#5f9a43" : "#8fbf57", 9); } }, 1.02, 1.62, -1.0, 0.6); if (id === "trone") profil(1.75, -0.95, -1, { bois: true, lid: 0.5, shades: true }, 1.6); if (id === "trone") profil(-1.7, -0.95, 1, { lid: 0.6, tete: 0.08 }, 1.6); }
      if (id === "douze") for (let n = 0; n < 12; n++) { const d = n % 2 ? 1 : -1, r = Math.floor(n / 4), c = Math.floor((n % 4) / 2), k = P(T.douze + 0.02 + n * 0.06, 0.22); face(d * (0.6 + c * 0.62 + r * 0.06), 2.3 - r * 1.0 - c * 0.15, { corps: "costume", lunettes: n % 3 !== 1, bois: n % 3 !== 2, lid: 0.45, cravate: ["#c0353a", "#2f6b8a", "#d9a441", "#4f8f52"][n % 4], bras: "croises", penche: Math.round(3 * Math.sin(t * 5 + n)) }, 1.5, r * 0.36 + 0.02 - 1.7 * (1 - k)); }
      if (ch) { carte2("ca", 500, 440, choix("DONNER", "#2a8f6a", biscuit), -0.27, 2.58, -0.9, 0.5, P(T.toi + 0.2), 0.04 * Math.sin(t * 5)); carte2("cb", 500, 440, choix("COURIR", "#c0353a", baskets), 0.27, 2.58, -0.88, 0.5, P(T.cours - 0.12), -0.04 * Math.sin(t * 5)); }
    } else if (id === "dis") {
      yuki(0.62, 1.0, "grin", { hands: [[-0.34, 1.0 + 0.05 * Math.sin(t * 12)], [0.42, 1.3 + 0.05 * Math.sin(t * 9)]], headTilt: 6 * Math.sin(t * 7) }, YCERF()); face(1.42, 0.7, { corps: "costume", lunettes: true, bois: true, bouche: "mache", k: t * 2.3, lid: 0.35, bras: "hold", penche: 5 * Math.sin(t * 6) }, 1.95); carte2("bb4", 720, 320, bulle("ALORS ?", false, 720), 0.85, 2.18, 1.2, 0.95, P(T.dis + 0.05));
    } else if (id === "abo") {
      const j = (n: number) => 0.32 * Math.abs(Math.sin(t * 6.5 + n)); yuki(-0.25, 0.4, "laugh", { arms: "up", armK: t * 3 }, YCERF(), j(0)); profil(0.95, 0.2, -1, { bois: true, lid: 0, bouche: 0.6, oreille: Math.sin(t * 13) }, 1.75, j(0.8)); face(-1.15, -0.5, { bouche: "sourire", lid: 0.1 }, 1.7, j(1.6)); for (let n = 0; n < 14; n++) { const u = (lt * 0.8 + n * 0.071) % 1; carte2("cn" + (n % 4), 60, 60, (p) => p.poly([[10, 14], [50, 10], [48, 46], [14, 50]], ["#ffd23d", "#ff5a5a", "#5cc8ff", "#7be07b"][n % 4], 6), (n % 2 ? 0.2 : -0.72) + 0.32 * Math.sin(n * 2.7), 2.9 - 2.5 * u, 0.7, 0.09, 1, n + t * 5); }
    } else if (id === "demain") {
      const k = 0.05 * Math.sin(t * 24); api.person({ o: TOURISTE, okey: "tour", x: o - 3.65 + k, z: 0, seed: 11, view: "front", front: { expr: "shock", mode: "stand", hands: [[-0.42, 1.5 + 0.06 * Math.sin(t * 19)], [0.42, 1.5 - 0.06 * Math.sin(t * 19)]], headTilt: 6 * Math.sin(t * 17) } }); profil(-2.5, -0.1, -1, { tete: 0.05, bouche: 0.6 * Math.abs(Math.sin(t * 12)), colere: true, lid: 0.35, bois: true }, 1.75); profil(-4.75, -0.3, 1, { bouche: 0.6 * Math.abs(Math.sin(t * 12 + 1)), lid: 0.35 }, 1.7); face(-3.5, -1.3, { lid: 0.4, colere: true }, 1.75);
    }
    void clamp01;
  };
};

const light = SHOTS.map((s, i) => ({ f: s.a, mood: L[i][0] === "erreur" ? "erreur" : AMB[L[i][2]] }));
const at = (n: string) => SHOTS[L.findIndex((x) => x[0] === n)];
export const CERF: ShortDef = {
  id: "Cerf", frames: END, shots: SHOTS, words: words as any, audio: "cerf/mix.wav", moods, sun: [0.45, 0.8, 0.5], light, build,
  titles: [
    { a: 0, b: at("menace").b, txt: "RACKETTÉE\nPAR UN CERF", size: 112, y: 170 },
    { a: F(T.err + 0.4), b: at("erreur").b, txt: "ERREUR !", col: "rouge", y: 190 },
    { a: at("nara").a + 12, b: at("nara").b, txt: "1 687 CERFS", col: "vert", y: 200 },
    { a: at("legende").a, b: at("blanc").b, txt: "LA LÉGENDE", y: 180 },
    { a: at("medaille").a, b: at("medaille").b, txt: "PROTÉGÉS", col: "vert", y: 200 },
    { a: at("trois").a, b: at("trois").b, txt: "3 ÉTAPES", y: 200 },
    { a: at("bonk").a, b: F(T.aussi + 0.15), txt: "ÉTAPE 1", y: 170 },
    { a: at("mains").a, b: at("partent").b, txt: "VRAI CONSEIL", col: "vert", y: 180, size: 108 },
    { a: at("nego").a, b: at("nego").b, txt: "ÉTAPE 2", y: 190 },
    { a: at("camp").a, b: at("camp").b, txt: "ÉTAPE 3", y: 190 },
    { a: at("abo").a, b: at("abo").b, txt: "ABONNE-TOI !", col: "rouge", y: 190, size: 110 },
  ],
};
