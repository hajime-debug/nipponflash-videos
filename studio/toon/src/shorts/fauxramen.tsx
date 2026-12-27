// NipponFlash — « Si tu croques dans un ramen en plastique au Japon… » (fauxramen) : TUTO ABSURDE, moteur toon. Voix et faits : studio/stories/fauxramen.py.
// Décors réutilisables : ../decors/sampuru.ts (rue, restaurant, atelier, maison 1932, musée, vitrine géante, table vue de dessus) ; plats vivants : ../decors/plats_vivants.ts.
import * as THREE from "three";
import { ShortDef, Shot, Stage, FPS, V3, Pose, sayer, ss, pop, ramp, mix, Mood } from "../moteur/engine";
import { LIGHTS } from "../moteur/look/lights";
import { GRADES } from "../moteur/look/grade";
import { YUKI, CHEF, Pen, INK, fxBurst, fxPuff, Outfit, FrontOpts, Expr } from "../moteur/toon";
import * as D from "../decors/sampuru";
import { teinter } from "../decors/cerf";
import { viv, VivantOpts, yukiMord, yukiJoues, yukiTrou, bolDessus, bolSeul, parfaitCarte, epouse, oeufDessin, PIONNIER, vivant } from "../decors/plats_vivants";
import words from "./fauxramen-words.json";

const say = sayer(words as any), F = (t: number) => Math.round(t * FPS);
const FIN = (words as any[])[(words as any[]).length - 1].b, END = F(FIN + 0.55);
const X = { R: 0, A: 100, M: 200, I: 300, U: 400, V: 500, D: 600 };

// ---------------- plans : [nom, début (s), lieu, caméra] ----------------
type Cam = { p: V3; l: V3; f?: number; p2?: V3; l2?: V3; f2?: number; r?: number; r2?: number; glide?: number; kick?: number[]; cap?: number; sun?: V3; amb?: string };
const T = {
  plas: say("plastique"), plup: say("la plupart"), exc: say("s'excusent"), err: say("Mais c'est une"), mordre: say("Tu viens"), oeuvre: say("une œuvre"), expo: say("Au Japon, beaucoup"), faux: say("exposent"), fab: say("Ils sont"), peint: say("peints"), cout: say("Et un faux"), dix: say("dix fois"),
  pion: say("Un pionnier"), tromp: say("trompé"), avec: say("avec une"), cire: say("en cire"), etapes: say("Donc, il y a"), e1: say("Premièrement"), mache: say("Mâche"), souris: say("Souris"), dis: say("Dis que"), dent: say("Ta dent"), loeuf: say("l'œuf"), com: say("Commande"), dess: say("dessert"),
  e2: say("Deuxièmement"), car: say("Car il"), trou: say("un trou"), allo: say("Allonge-toi"), bol: say("grand bol"), pose: say("Pose un"), ventre: say("ventre"), cli: say("Et ne"), yeux: say("des yeux"), pat: say("Le patron"), neuf: say("neuf"), vex: say("C'est vexant"), cher: say("Le curry coûte"),
  e3: say("Troisièmement"), lum: say("La lumière"), eteint: say("s'éteint"), la: say("Et là"), eter: say("éternue"), lui: say("Lui aussi"), cur: say("Le curry est"), vingt: say("vingt ans"), dep: say("depuis"), ome: say("Et l'omelette"), cest: say("C'est la femme"), minuit: say("À minuit"), menu: say("tout le menu"), danse: say("danse"), aube: say("Au lever"), plusp: say("plus personne"),
  toi: say("Et toi"), quel: say("quel plat"), dl: say("Dis-le"), abo: say("Abonne-toi"), att: say("Attention"), faim: say("Il a très"), dlui: say("Dis-lui"),
};
const g = 0.08, RS: V3 = [0.35, 0.5, 1], CS: V3 = [0.3, 0.6, -0.9];
const L: [string, number, keyof typeof X, Cam][] = [
  ["croc", 0, "R", { p: [0, 1.25, 4.5], l: [0.04, 1.2, 0.6], p2: [0, 1.2, 4.0], cap: 1570 }],
  ["dents", T.plas + 0.12, "R", { p: [0.05, 1.25, 2.75], l: [0.05, 1.3, 0.6], p2: [0.05, 1.25, 2.45], kick: [F(T.plas) + 5], cap: 1210 }],
  ["recrache", T.plup - g, "R", { p: [2.45, 1.4, 6.3], l: [2.4, 1.2, 0], p2: [2.4, 1.35, 5.8], cap: 1500 }],
  ["erreur", T.err - g, "R", { p: [2.85, 0.42, 2.3], l: [2.85, 1.42, 0], f: 46, p2: [2.85, 0.4, 1.95], r: -0.05, r2: 0.04, kick: [F(T.err + 0.5)], cap: 1500, amb: "erreur" }],
  ["oeuvre", T.mordre - g, "U", { p: [0.15, 1.6, 6.6], l: [0, 1.6, -0.9], p2: [0.05, 1.6, 6.0], cap: 1500 }],
  ["vitrine", T.expo - g, "R", { p: [-0.95, 1.5, 0.75], l: [-0.95, 1.36, -1.35], f: 44, p2: [0.55, 1.45, 0.75], l2: [0.55, 1.34, -1.35], cap: 1500 }],
  ["nez", T.faux - g, "R", { p: [-0.05, 1.0, -1.62], l: [-0.05, 0.93, 0], f: 74, p2: [-0.05, 0.99, -1.6], f2: 67, cap: 1500, sun: CS }],
  ["atelier", T.fab - g, "A", { p: [0, 1.7, 4.9], l: [0.18, 1.45, -0.3], f: 44, p2: [0.1, 1.65, 4.5], cap: 1500 }],
  ["peint", T.peint - g, "A", { p: [0.02, 1.4, 2.35], l: [0.02, 1.23, 0.3], p2: [0.02, 1.36, 2.05], glide: 10, cap: 1020 }],
  ["prix", T.cout - g, "I", { p: [0, 1.5, 4.9], l: [0, 1.34, 0.3], p2: [0, 1.45, 4.5], kick: [F(T.dix + 0.1)], cap: 1500 }],
  ["femme", T.pion - g, "M", { p: [0, 1.5, 5.4], l: [0, 1.2, 0], p2: [0, 1.4, 4.7], cap: 1500, amb: "m1932" }],
  ["drame", T.tromp - g, "M", { p: [0.5, 0.85, 2.9], l: [0.5, 1.42, -0.35], p2: [0.52, 0.8, 2.5], kick: [F(T.tromp + 0.25)], cap: 1500, amb: "drame" }],
  ["omelette", T.avec - g, "M", { p: [0.3, 1.4, 4.1], l: [0.3, 1.02, 0], p2: [0.3, 1.35, 3.75], cap: 1500, amb: "m1932" }],
  ["trois", T.etapes - g, "V", { p: [0, 0.75, 6.4], l: [0, 1.25, 0], p2: [0, 0.75, 6.0], cap: 1540 }],
  ["plein", T.e1 - g, "I", { p: [0.5, 1.4, 4.1], l: [0.42, 1.24, 0], p2: [0.45, 1.38, 3.7], cap: 1500 }],
  ["mache", T.mache - g, "I", { p: [0, 1.42, 2.1], l: [0, 1.36, 0], p2: [0, 1.42, 1.85], cap: 1500 }],
  ["souris", T.souris - g, "I", { p: [-0.55, 0.98, 2.3], l: [0, 1.32, 0], r: 0.05, p2: [-0.45, 0.98, 2.05], r2: 0.02, cap: 1500 }],
  ["delice", T.dis - g, "I", { p: [0.45, 1.55, 4.6], l: [0.44, 1.44, 0], p2: [0.44, 1.5, 4.2], cap: 1500 }],
  ["dent", T.dent - g, "I", { p: [0, 1.45, 3.0], l: [0, 1.2, 0.3], p2: [0, 1.4, 2.75], cap: 1590 }],
  ["dessert", T.com - g, "I", { p: [0.4, 1.35, 5.0], l: [0.38, 1.3, 0], p2: [0.38, 1.3, 4.5], cap: 1500 }],
  ["sournois", T.e2 - g, "R", { p: [0.3, 0.5, 4.2], l: [0.25, 1.25, 0], f: 46, p2: [0, 0.5, 3.8], l2: [-0.05, 1.25, 0], cap: 1500 }],
  ["vide", T.car - g, "R", { p: [0.12, 1.08, 0.7], l: [0, 0.9, -1.3], p2: [0.05, 1.02, 0.4], cap: 1500 }],
  ["bol", T.allo - g, "D", { p: [0, 0.1, 6.3], l: [0, 0.1, 0], p2: [0, 0.1, 5.8], kick: [F(T.allo + 0.42)], cap: 1500 }],
  ["oeuf", T.pose - g, "D", { p: [0, 0.32, 4.3], l: [0, 0.32, 0], p2: [0, 0.3, 3.8], glide: 12, cap: 1500 }],
  ["cligne", T.cli - g, "V", { p: [0, 1.2, 2.0], l: [0, 1.1, 0], p2: [0, 1.2, 1.5], l2: [0, 1.14, 0], cap: 1310 }],
  ["etiquette", T.pat - g, "R", { p: [0.42, 1.2, 3.0], l: [0.38, 1.1, -0.9], p2: [0.4, 1.15, 2.75], cap: 1500 }],
  ["vexant", T.vex - g, "V", { p: [0.15, 1.15, 4.1], l: [0.1, 1.12, 0], p2: [0.15, 1.15, 3.75], cap: 1500 }],
  ["cher", T.cher - g, "V", { p: [1.6, 1.0, 6.4], l: [1.58, 1.05, 0], p2: [1.62, 1.0, 6.0], glide: 10, cap: 1500 }],
  ["nuit", T.e3 - g, "R", { p: [0.8, 1.4, 6.5], l: [0.5, 2.15, -1], f: 50, p2: [0.65, 1.4, 6.2], f2: 47, cap: 1500, amb: "nuit" }],
  ["noir", T.lum + 0.35, "V", { p: [0.3, 1.2, 5.6], l: [0.3, 1.15, 0], p2: [0.3, 1.2, 5.2], cap: 1500, amb: "noir" }],
  ["atchoum", T.la - g, "V", { p: [0.54, 1.1, 5.8], l: [0.54, 1.25, 0], p2: [0.54, 1.05, 5.5], kick: [F(T.eter + 0.2)], cap: 1500, amb: "lune" }],
  ["croque", T.lui - g, "V", { p: [1.25, 1.35, 3.6], l: [1.2, 1.32, 0], p2: [1.22, 1.3, 3.3], cap: 1500, amb: "lune" }],
  ["papy", T.cur - g, "V", { p: [-1.9, 0.6, 3.9], l: [-1.9, 1.05, 0], p2: [-1.9, 0.6, 3.4], cap: 1500, amb: "lune" }],
  ["saisons", T.dep - g, "R", { p: [0, 1.08, 0.6], l: [0, 1.0, -1.3], p2: [0, 1.03, 0.45], cap: 1500, amb: "ete" }],
  ["omel", T.ome - g, "V", { p: [3.0, 1.7, 3.4], l: [3.0, 0.62, 0], p2: [3.0, 1.5, 2.8], cap: 1500, amb: "lune" }],
  ["epouse", T.cest - g, "V", { p: [3.0, 0.42, 3.5], l: [3.0, 1.12, 0], f: 44, p2: [3.0, 0.42, 3.0], kick: [F(T.cest) + 3], cap: 1180, amb: "revele" }],
  ["chat", T.minuit - g, "R", { p: [0, 0.75, 3.7], l: [-0.02, 1.05, -1.2], p2: [0.02, 0.8, 3.4], cap: 1500, amb: "nuit" }],
  ["danse", T.menu - g, "V", { p: [0, 0.9, 7.6], l: [0, 1.4, 0], p2: [0, 1.0, 7.0], cap: 1500, amb: "disco1" }],
  ["aube", T.aube - g, "V", { p: [0.4, 1.6, 7.3], l: [0, 1.25, 0], p2: [0.2, 1.4, 7.0], cap: 1500, amb: "aube" }],
  ["fige", T.plusp - g, "V", { p: [0, 1.4, -2.5], l: [0, 1.55, 6], f: 46, p2: [0, 1.4, -2.75], cap: 1240, sun: CS }],
  ["quel", T.toi - g, "D", { p: [0, 0, 6.8], l: [0, 0, 0], p2: [0, 0, 6.45], cap: 985 }],
  ["dis", T.dl - g, "I", { p: [0, 1.45, 5.5], l: [0, 1.4, 0], p2: [0, 1.4, 5.2], cap: 1500 }],
  ["abo", T.abo - g, "U", { p: [0, 1.3, 6.8], l: [0, 1.95, -0.9], p2: [0, 1.3, 6.3], cap: 1500 }],
  ["touriste", T.att - g, "V", { p: [0, 1.4, -2.75], l: [0, 1.55, 6], f: 46, p2: [0, 1.4, -2.5], cap: 1240, sun: CS }],
  ["faim", T.faim - g, "V", { p: [0.4, 1.3, -1.8], l: [0.1, 1.6, 6], f: 46, p2: [0.3, 1.3, -1.5], cap: 1175, sun: CS }],
  ["boucle", T.dlui - 0.05, "R", { p: [0, 1.35, 5.4], l: [0.04, 1.22, 0.6], p2: [0, 1.25, 4.5], l2: [0.04, 1.2, 0.6], cap: 1570 }],
];
const add = (v: V3, x: number): V3 => [v[0] + x, v[1], v[2]];
const SHOTS: Shot[] = L.map(([, t, lieu, c], i) => {
  const o = X[lieu], from: Pose = { pos: add(c.p, o), look: add(c.l, o), fov: c.f ?? 42, roll: c.r ?? 0 }, to: Pose = { pos: add(c.p2 ?? c.p, o), look: add(c.l2 ?? c.l, o), fov: c.f2 ?? c.f ?? 42, roll: c.r2 ?? c.r ?? 0 };
  return { a: i ? F(t) : 0, b: i + 1 < L.length ? F(L[i + 1][1]) : END, from, to, glide: c.glide, kicks: c.kick, capY: c.cap, sun: c.sun ?? (lieu === "R" ? RS : undefined) };
});
export const PLANS = L.map(([n], i) => [n, SHOTS[i].a, SHOTS[i].b]);
if (typeof window !== "undefined") (window as any).NF_PLANS = PLANS;

// ---------------- ambiances ----------------
const J = LIGHTS.day;
const md = (o: Partial<typeof J>, sat: number, sky?: string[], grade?: any): Mood => ({ L: { ...J, fogNear: 60, fogFar: 320, ...o }, sat, sky, grade });
const NUIT = ["#22336e", "#1c2c62", "#152352", "#101a42", "#0b1230"];
const lampe = (lit: V3, shade: V3, tint: V3): Mood => md({ lit, shade, lift: [0.06, 0.03, 0.1], charTint: tint, charShade: 0.8, fog: "#2a2050" }, 1.2, NUIT);
const moods: Record<string, Mood> = {
  jour: md({ lit: [1.62, 1.5, 1.26] }, 1.14),
  erreur: md({ lit: [1.6, 0.7, 0.6], shade: [0.34, 0.12, 0.16], charTint: [1, 0.78, 0.74], fog: "#7a2030" }, 1.1),
  atelier: md({ lit: [1.5, 1.5, 1.38], shade: [0.42, 0.44, 0.5] }, 1.14),
  resto: md({ lit: [1.6, 1.32, 1.0], shade: [0.44, 0.32, 0.3], lift: [0.07, 0.04, 0.05], charTint: [1, 0.95, 0.89] }, 1.16, undefined, GRADES.golden),
  m1932: md({ lit: [1.5, 1.14, 0.74], shade: [0.44, 0.3, 0.22], lift: [0.08, 0.05, 0.03], charTint: [1, 0.92, 0.78] }, 0.82, undefined, GRADES.golden),
  drame: md({ lit: [0.95, 0.72, 1.3], shade: [0.26, 0.14, 0.34], lift: [0.04, 0.02, 0.1], charTint: [0.94, 0.84, 1] }, 0.95),
  musee: md({ lit: [1.55, 1.3, 1.05], shade: [0.4, 0.26, 0.3], lift: [0.06, 0.03, 0.05], charTint: [1, 0.95, 0.9] }, 1.14),
  vitrine: md({ lit: [1.62, 1.46, 1.16], shade: [0.5, 0.42, 0.42] }, 1.16),
  nuit: md({ lit: [0.25, 0.32, 0.7], shade: [0.09, 0.11, 0.28], lift: [0.01, 0.02, 0.06], charTint: [0.76, 0.82, 1], charShade: 0.8, fog: "#22386e" }, 1.1, NUIT),
  noir: md({ lit: [0.07, 0.085, 0.18], shade: [0.015, 0.02, 0.05], lift: [0, 0, 0.01], charTint: [0.1, 0.11, 0.2], charShade: 0.8, fog: "#0b1230" }, 1.0, NUIT),
  lune: md({ lit: [0.3, 0.42, 0.92], shade: [0.1, 0.13, 0.34], lift: [0.01, 0.02, 0.07], charTint: [0.82, 0.88, 1], charShade: 0.84, fog: "#22386e" }, 1.12, NUIT),
  revele: md({ lit: [1.5, 0.85, 0.72], shade: [0.34, 0.14, 0.3], lift: [0.06, 0.02, 0.1], charTint: [1, 0.88, 0.84], fog: "#3a1a40" }, 1.15, NUIT),
  disco1: lampe([1.6, 0.62, 1.15], [0.34, 0.14, 0.5], [1, 0.86, 0.96]), disco2: lampe([0.6, 1.25, 1.6], [0.14, 0.26, 0.5], [0.86, 0.96, 1]), disco3: lampe([1.6, 1.3, 0.5], [0.42, 0.2, 0.42], [1, 0.95, 0.82]),
  ete: md({ lit: [1.62, 1.5, 1.26] }, 1.14), hiver: md({ lit: [1.1, 1.3, 1.6], shade: [0.4, 0.46, 0.62], charTint: [0.9, 0.95, 1] }, 0.9), printemps: md({ lit: [1.6, 1.3, 1.4], shade: [0.46, 0.34, 0.42], charTint: [1, 0.94, 0.96] }, 1.12), automne: md({ lit: [1.65, 1.1, 0.72], shade: [0.42, 0.24, 0.26], charTint: [1, 0.9, 0.8] }, 1.12),
  aube: md({ lit: [1.65, 1.2, 0.86], shade: [0.5, 0.32, 0.42], lift: [0.08, 0.05, 0.08], charTint: [1, 0.93, 0.86], fog: "#f0b090" }, 1.16, ["#ffd9a0", "#ffb98a", "#f09a9a", "#a88ac0", "#7a8ad0"]),
};
const AMB: Record<string, string> = { R: "jour", A: "atelier", M: "m1932", I: "resto", U: "musee", V: "vitrine", D: "jour" };

// ---------------- dessins ----------------
const ARTISAN: Outfit = { jacket: "#3f6f9a", pants: "#3b3f52", boots: INK, hat: "flatcap", cap: "#f4f1ea", sideHair: "#d8d8d8", glasses: true, shirt: "#fffaf0", skin: "#f5c9a0" };
const PATRON: Outfit = { ...CHEF, moustache: "#2a2230", buttons: "#c0353a" };
const TOURISTE: Outfit = { jacket: "#3fa0c8", pants: "#c9a56b", boots: "#5a3b2a", hat: "cap", cap: "#f0502e", hair: "#c98a3a", skin: "#f5c9a0", buttons: "#ffffff" };
const GARDIEN: Outfit = { jacket: "#2c3550", pants: "#2c3550", boots: INK, hat: "cap", cap: "#2c3550", tie: "#c0353a", shirt: "#ffffff", skin: "#f5c9a0" };
const txt = (p: Pen, s: string, x: number, y: number, size: number, col = INK, font = '"Titre","Arial Black","Noto Sans CJK JP"') => { const q = p.g; q.fillStyle = col; q.textAlign = "center"; q.textBaseline = "middle"; q.font = `900 ${size}px ${font},sans-serif`; q.fillText(s, x, y); };
const eclat = (s: string, w: number, bg = "#ffd23d", fg = "#c0353a", h = 240) => (p: Pen) => { const c: [number, number][] = []; for (let i = 0; i < 28; i++) { const a = (i / 28) * 6.283, r = i % 2 ? 1 : 0.84; c.push([w / 2 + (w / 2 - 14) * r * Math.cos(a), h / 2 + (h / 2 - 12) * r * Math.sin(a)]); } p.poly(c, bg, 13); txt(p, s, w / 2, h / 2 + 5, Math.min(h * 0.44, (w * 1.28) / s.length), fg); };
const bulle = (s: string, w: number, q: "g" | "d" = "g", jp = false) => (p: Pen) => { const c: [number, number][] = [[30, 60], [60, 30], [w - 60, 30], [w - 30, 60], [w - 30, 190], [w - 60, 220], [60, 220], [30, 190]], t: [number, number][] = q === "g" ? [[110, 214], [60, 300], [210, 214]] : [[w - 110, 214], [w - 60, 300], [w - 210, 214]]; p.poly(t, "#ffffff", 14); p.poly(c, "#ffffff", 14); p.poly(t, "#ffffff", 0); txt(p, s, w / 2, 128, jp ? 104 : 112, INK, jp ? '"Noto Sans CJK JP"' : undefined); };
const prix = (l1: string, l2: string, bg: string, fg = INK) => (p: Pen) => { p.stroke([[250, 230], [250, 330]], 24); p.stroke([[250, 230], [250, 326]], 12, "#c98a50"); p.poly([[14, 14], [486, 14], [486, 246], [14, 246]], bg, 16); txt(p, l1, 250, 76, 84, fg); txt(p, l2, 250, 176, 112, fg); };
const tag = (s: string, bg = "#fffaf0", fg = "#c0281f") => (p: Pen) => { p.poly([[14, 14], [426, 14], [426, 196], [14, 196]], bg, 16); txt(p, s, 220, 110, s.length > 4 ? 98 : 122, fg, '"Noto Sans CJK JP"'); };
const chiffre = (n: number, c: string) => (p: Pen) => { p.poly([[14, 14], [286, 14], [286, 266], [14, 266]], c, 16); txt(p, String(n), 150, 148, 220, "#ffffff"); };
const dentD = (p: Pen) => { p.poly([[30, 40], [60, 16], [100, 30], [140, 16], [170, 40], [172, 100], [150, 190], [122, 190], [100, 130], [78, 190], [50, 190], [28, 100]], "#ffffff", 12); p.stroke([[58, 50], [52, 100]], 9, "#d5e4f2"); };
const oeufGeant = (p: Pen) => { p.g.translate(300, 230); p.g.scale(4.1, 4.1); oeufDessin(p, 0, 0, 1); };
const pinceau = (c: string) => (p: Pen) => { p.stroke([[90, 330], [330, 40]], 44); p.stroke([[90, 330], [330, 40]], 26, "#c98a50"); p.stroke([[78, 345], [112, 304]], 50); p.stroke([[78, 345], [112, 304]], 32, "#c4ccd6"); p.poly([[34, 400], [54, 334], [100, 372]], c, 11); };
const coeurBrise = (p: Pen) => { const c: [number, number][] = []; for (let i = 0; i < 40; i++) { const t = (i / 40) * 6.283; c.push([200 + 160 * Math.sin(t) ** 3, 180 - 10 * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t))]); } p.poly(c, "#e2453c", 14); p.stroke([[205, 70], [165, 150], [235, 200], [180, 270], [205, 345]], 30, INK); p.stroke([[205, 70], [165, 150], [235, 200], [180, 270], [205, 345]], 13, "#fff0f0"); };
const fourchette = (p: Pen) => { p.stroke([[60, 400], [90, 250], [170, 200], [200, 90]], 34); p.stroke([[60, 400], [90, 250], [170, 200], [200, 90]], 18, "#d5dde6"); for (const d of [-34, 0, 34]) { p.stroke([[200 + d * 0.6, 100], [208 + d, 20]], 22); p.stroke([[200 + d * 0.6, 100], [208 + d, 20]], 10, "#d5dde6"); } };
const affiche = (p: Pen) => { p.poly([[14, 14], [446, 14], [446, 536], [14, 536]], "#fff6dc", 15); txt(p, "DISPARU", 230, 82, 88, "#c0281f"); p.g.save(); p.g.translate(72, 150); p.g.scale(0.53, 0.53); bolSeul(false, true)(p); p.g.restore(); txt(p, "行方不明", 230, 470, 82, INK, '"Noto Sans CJK JP"'); p.poly([[180, -2], [280, 4], [276, 34], [176, 28]], "#9ad0e0", 8); };
const cercleVide = (p: Pen) => { for (let i = 0; i < 16; i++) { const a = (i / 16) * 6.283; p.g.beginPath(); p.g.ellipse(300, 110, 260, 80, 0, a, a + 0.24); p.g.lineWidth = 17; p.g.strokeStyle = "#e2321f"; p.g.stroke(); } };
const mouche = (k: number) => (p: Pen) => { for (const s of [-1, 1]) p.ell(60 + s * 24, 34, 22, k ? 26 : 12, "#dff0fa", 6); p.ell(60, 62, 22, 28, "#3a3040", 6); for (const s of [-1, 1]) p.dot(60 + s * 10, 42, 9, "#e2453c"); };
const yeux = (cl: number, rouge = false) => (p: Pen) => { for (const x of [50, 150]) { if (cl) p.stroke([[x - 34, 60], [x + 34, 60]], 12, "#ffffff"); else { p.ell(x, 60, 40, 44, "#ffffff", 0); p.dot(x + 6, 64, 15); if (rouge) p.stroke([[x - 34, 50], [x - 18, 58]], 5, "#e2453c"); } } };
const chat = (k: number) => (p: Pen) => { const c = "#2f2c38"; p.g.save(); p.stroke([[300, 400], [380, 380], [400 + 22 * k, 290], [360 + 40 * k, 240]], 46); p.stroke([[300, 400], [380, 380], [400 + 22 * k, 290], [360 + 40 * k, 240]], 24, c); p.poly([[110, 440], [100, 330], [140, 230], [220, 200], [300, 240], [340, 340], [330, 440]], c, 14); p.poly([[96, 150], [100, 40], [160, 84], [250, 84], [310, 40], [316, 150], [290, 220], [205, 246], [120, 220]], c, 14); for (const x of [160, 252]) { p.ell(x, 148, 30, 34, "#ffe14a", 7); p.ell(x, 148, 9, 26, INK, 0); } p.poly([[194, 186], [218, 186], [206, 200]], "#f5a0b4", 5); for (const s of [-1, 1]) for (const d of [0, 16]) p.stroke([[206 + s * 40, 196 + d], [206 + s * 110, 186 + d * 1.6]], 5, "#d8d8e4"); p.poly([[130, 246], [280, 246], [276, 268], [134, 268]], "#e2453c", 8); p.ell(206, 276, 16, 16, "#ffd23d", 7); p.g.restore(); };
const etoile = (c = "#fff3b0") => (p: Pen) => p.poly([[50, 4], [61, 39], [96, 50], [61, 61], [50, 96], [39, 61], [4, 50], [39, 39]], c, 6);
const rayons = (a: number, c: string) => (p: Pen) => { for (let i = 0; i < 16; i++) { const t = a + (i * 6.283) / 16; p.poly([[500, 500], [500 + 700 * Math.cos(t - 0.1), 500 + 700 * Math.sin(t - 0.1)], [500 + 700 * Math.cos(t + 0.1), 500 + 700 * Math.sin(t + 0.1)]], c, 0); } };
const lune = (p: Pen) => { p.ell(150, 150, 130, 130, "#fff3c4", 12); for (const [x, y, r] of [[110, 110, 24], [190, 170, 32], [130, 210, 16]]) p.ell(x, y, r, r * 0.85, "#f0dc98", 0); };
const vapeur = (k: number) => (p: Pen) => { for (let n = 0; n < 3; n++) { const q: [number, number][] = []; for (let i = 0; i <= 10; i++) q.push([60 + n * 80 + 18 * Math.sin(i * 0.8 + k * 6.283 + n), 290 - i * 27]); p.stroke(q, 17, "rgba(255,255,255,0.8)"); } };
const flocon = (k: "neige" | "petale" | "feuille" | "goutte") => (p: Pen) => { if (k === "neige") p.ell(30, 30, 20, 20, "#ffffff", 4); else if (k === "petale") p.poly([[30, 6], [50, 26], [38, 54], [30, 46], [22, 54], [10, 26]], "#ffb7cc", 5); else if (k === "feuille") p.poly([[30, 4], [54, 30], [30, 56], [6, 30]], "#e2602c", 5); else p.ell(30, 30, 10, 22, "#9fd8f5", 4); };
const panneauCom = (p: Pen) => { p.poly([[14, 14], [626, 14], [626, 236], [14, 236]], "#ffe14a", 16); txt(p, "COMMENTE !", 320, 128, 84, "#c0281f"); };
const boule = (k: number) => (p: Pen) => { p.stroke([[150, 0], [150, 60]], 12); p.poly([[150, 50], [262, 240], [38, 240]], "#eef4ff", 14); p.clip([[150, 50], [262, 240], [38, 240]], () => { for (let y = 0; y < 5; y++) for (let x = 0; x < 6; x++) if ((x * 3 + y * 5 + k) % 4 === 0) p.poly([[30 + x * 42, 50 + y * 40], [68 + x * 42, 50 + y * 40], [68 + x * 42, 86 + y * 40], [30 + x * 42, 86 + y * 40]], ["#ff7aa0", "#7ad8ff", "#ffe14a"][(x + y + k) % 3], 4); }); p.poly([[112, 180], [188, 180], [192, 240], [108, 240]], "#1f3a30", 10); };
const rougeEcran = (p: Pen) => { for (const s of [0, 1]) p.poly([[s * 900, 0], [s * 900 + (s ? -60 : 60), 200], [s * 900, 400]], "#c0353a", 0); };
void rougeEcran;

// ---------------- monde ----------------
const build = (root: THREE.Group) => {
  const lieux: Record<string, THREE.Group> = { R: D.rue(), A: D.atelier(), M: D.maison1932(), I: D.restaurant(), U: D.musee(), V: D.etalage(), D: D.dessus() };
  for (const k of Object.keys(lieux)) { lieux[k].position.x = X[k as keyof typeof X]; root.add(lieux[k]); }
  return (t: number, _f: number, api: Stage, s: Shot) => {
    const i = Math.max(0, SHOTS.indexOf(s)), [id, , lieu] = L[i], o = X[lieu], a = s.a / FPS, b = s.b / FPS, lt = t - a;
    for (const k of Object.keys(lieux)) lieux[k].visible = k === lieu;
    const q = (v: number, n = 40) => Math.round(v * n) / n, cli = (n: number) => ((Math.round(t * 30) + n * 37) % 83 < 4 ? 1 : 0), sin = Math.sin;
    const P = (t0: number, d = 0.28) => pop(ramp(t, t0, t0 + d)), R = (t0: number, t1: number, v0 = 0, v1 = 1) => mix(v0, v1, ss(ramp(t, t0, t1)));
    const carte = (key: string, w: number, h: number, draw: (p: Pen) => void, x: number, y: number, z: number, W: number, k = 1, roll = 0, soft = false, res = 1) => { if (k > 0.01) api.card({ key: key + res, w: w * res, h: h * res, draw: res === 1 ? draw : (p) => { p.g.scale(res, res); draw(p); }, x: o + x, y, z, W: W * k, H: ((W * h) / w) * k, roll, soft }); };
    const perso = (oo: Outfit, key: string, x: number, z: number, expr: Expr, f: FrontOpts = {}, y = 0, ex: any = {}) => api.person({ o: oo, okey: key, x: o + x, y, z, seed: key === "yk" ? 2 : key.length + 3, view: "front", front: { expr, mode: "stand", blink: cli(key.length), ...f }, ...ex });
    const sur = (okey: string, custom: (p: Pen, l: number) => void, ck: object, x: number, y: number, z: number, ex: any = {}) => api.person({ o: YUKI, okey, ckey: JSON.stringify(ck), custom, x: o + x, y, z, view: "front", ...ex });
    const plat = (v: VivantOpts, x: number, z = 0, y = 0, sc = 1, ex: any = {}) => api.person({ ...viv(v), x: o + x, y, z, scale: sc, ...ex });
    const eclats = (t0: number, x: number, y: number, z: number, n: number, c: string[], W = 0.06, v = 0.9) => { const u = t - t0; if (u > 0 && u < 0.9) for (let k = 0; k < n; k++) { const an = k * 2.4, r = v * (0.5 + 0.5 * ((k * 0.37) % 1)); carte("ec" + (k % c.length) + c[0], 60, 60, (p) => p.poly([[10, 12], [48, 8], [52, 46], [16, 52]], c[k % c.length], 7), x + Math.cos(an) * r * u, y + Math.abs(sin(an)) * r * u * 1.5 - 2.4 * u * u, z, W, 1, k + t * 9); } };
    const tk = Math.floor(t * 15);
    lieux.V.userData.loin.visible = true; lieux.V.userData.estrade.visible = false; const vit = lieux.R.userData; if (lieu === "R") { vit.noren.forEach((m: THREE.Mesh, n: number) => (m.rotation.x = 0.1 * sin(t * 2.4 + n * 0.7))); vit.lant.rotation.z = 0.07 * sin(t * 2.1); vit.vitre.visible = id !== "nez" && id !== "vide" && id !== "saisons"; }

    if (id === "croc" || id === "boucle") { // premier plan = dernier plan
      const lo = id === "croc" ? lt : 0, u = Math.abs(sin(lo * 9)), til = 6 * sin(lo * 9), e = { tire: q(u, 8), expr: "pained" as Expr };
      sur("ym", yukiMord(e), e, 0.02 + 0.03 * sin(lo * 18), 0, 0.6, { roll: (-til * Math.PI) / 360 }); const k = id === "croc" ? 1 : 1; perso(PATRON, "patron", 2.6, -0.6, "shock", { hands: [[-0.4, 1.5], [0.4, 1.5]] }); void k;
      for (let n = 0; n < 5; n++) { const v = (lo * 1.7 + n * 0.2) % 1; if (id === "croc") carte("go", 60, 60, flocon("goutte"), (n % 2 ? 1 : -1) * (0.34 + 0.34 * v), 1.62 + 0.24 * v - 0.3 * v * v, 0.62, 0.07, 1, (n % 2 ? -1 : 1) * 0.8); }
    } else if (id === "dents") {
      const e = { tire: 0.4 + q(0.4 * Math.abs(sin(t * 26)), 5), expr: "shock" as Expr }; sur("ym", yukiMord(e), e, 0.02, 0, 0.6, { roll: 0.02 * sin(t * 30) }); const v = ramp(t, a, a + 0.4); if (v < 1) carte("b1" + q(v, 12), 500, 500, (p) => fxBurst(p, v), 0.02, 1.4, 0.35, 1.5); eclats(a, 0, 1.3, 0.8, 12, ["#ffd86b", "#ffffff", "#ffe28c"], 0.045, 0.7); carte("crac", 560, 240, eclat("CRAC !", 560), 0.05, 1.83, 0.7, 0.62, P(a, 0.2), -0.09 + 0.02 * sin(t * 30));
    } else if (id === "recrache") {
      const ex = t > T.exc - 0.05, bo = ex ? 0.5 + 0.5 * sin((t - T.exc) * 11 - 1.5) : 0; perso(YUKI, "yk", 1.8, 0.2, ex ? "nervous" : lt < 0.35 ? "shock" : "pained", ex ? { tilt: 12 + 48 * bo, facing: 1, look: 0.8 } : { tilt: 10, facing: 1, hands: [[-0.2, 1.05], [0.3, 1.3]] });
      if (!ex) for (let n = 0; n < 12; n++) { const v = ((lt * 1.6 + n * 0.083) % 1); carte("nl" + (n % 2), 60, 60, (p) => { p.arc(30, 30, 17, 12, 20 + (n % 2) * 40, 230, 19); p.arc(30, 30, 17, 12, 20 + (n % 2) * 40, 230, 10, "#ffc93a"); }, 1.93 + 0.9 * v, 1.32 + 0.35 * sin(n * 2.1) * v - 0.7 * v * v, 0.4, 0.17, 1, n + t * 6); }
      perso(PATRON, "patron", 2.95, 0, "stern", { arms: "hips", headTilt: 5 * sin(t * 9) }); carte("bs1", 600, 480, bolSeul(true), 1.62, 0.13, 0.75, 0.46, 1, -0.12); api.blob(o + 1.62, 0, 0.7, 0.8);
    } else if (id === "erreur") {
      perso(PATRON, "patron", 2.85, 0, "stern", { hands: [[-0.3, 0.8], [0.34 + 0.09 * sin(t * 14), 1.42]], headTilt: 7 * sin(t * 14), blink: 0 }); carte("croix", 200, 200, (p) => { for (const d of [[[40, 40], [160, 160]], [[160, 40], [40, 160]]] as [number, number][][]) { p.stroke(d, 50); p.stroke(d, 30, "#ff4a4a"); } }, 3.19, 1.84, 0.1, 0.27, P(T.err + 0.45, 0.2), 0.1);
    } else if (id === "oeuvre") {
      const v = q((t * 0.3) % 1, 60); carte("ray" + v, 1000, 1000, rayons(v * 0.393, "rgba(255,233,168,0.6)"), 0, 1.45, -1.3, 3.0, 1, 0, true); carte("bs2", 600, 480, bolSeul(true, true), 0, 1.33, -0.85, 0.86, 1 + 0.03 * sin(t * 6)); perso(YUKI, "yk", -0.86, 0.1, "shock", { hands: [[-0.2, 1.0], [0.14, 1.22]], tilt: -6 + 2 * sin(t * 16), facing: 1, look: 0.8 }); carte("nlm", 60, 200, (p) => { p.stroke([[30, 10], [22, 70], [38, 130], [28, 190]], 24, "#a8701e"); p.stroke([[30, 10], [22, 70], [38, 130], [28, 190]], 14, "#ffd86b"); }, -0.82, 1.16, 0.25, 0.09, 1, 0.1 * sin(t * 9));
      perso(GARDIEN, "gard", 0.88, 0.05, t < T.oeuvre ? "flat" : "shock", { arms: t < T.oeuvre ? "hips" : "cheeks", tilt: t < T.oeuvre ? 0 : 3 * sin(t * 24), facing: -1, look: -0.8 }); for (let n = 0; n < 6; n++) carte("et", 100, 100, etoile(), 0.62 * Math.cos(n * 1.05 + t), 1.5 + 0.42 * sin(n * 1.05 + t), -0.7, 0.13, 0.5 + 0.5 * sin(t * 7 + n * 2));
    } else if (id === "vitrine") {
      for (let n = 0; n < 6; n++) { const v = (t * 0.8 + n * 0.167) % 1; carte("et", 100, 100, etoile("#ffffff"), -1.1 + n * 0.45, 1.05 + 0.32 * ((n * 3) % 4), -1.05, 0.1, sin(v * 3.14)); }
    } else if (id === "nez") {
      perso(YUKI, "yk", -0.05, -0.56, lt < 0.55 ? "wow" : "lick", { hands: [[-0.36, 1.34 + 0.01 * sin(t * 9)], [0.36, 1.34 - 0.01 * sin(t * 9)]], look: 0.9 * sin(t * 5), headTilt: 5 * sin(t * 4) }, -0.5); for (const d of [-1, 1]) carte("pm" + d, 160, 160, (p) => { for (let n = 0; n < 4; n++) p.stroke([[80, 90], [36 + n * 28, 26 + 8 * Math.abs(n - 1.5)]], 24, "#ffe2c2"); p.ell(80, 100, 40, 38, "#ffe2c2", 0); }, -0.05 + d * 0.36, 0.86, -0.6, 0.17);
    } else if (id === "atelier" || id === "peint") {
      const ax = id === "atelier" ? -0.26 : 0, ph = t * 5, bx = 0.12 + 0.05 * sin(ph * 2), by = 1.17 + 0.04 * sin(ph * 3); perso(ARTISAN, "art", ax, -0.15, id === "atelier" ? "smile_closed" : "stern", { hands: [[-0.17, 1.0], [bx + 0.1, by + 0.07]], headTilt: 4 * sin(t * 2.4), tilt: 2 });
      if (id === "atelier") { carte("oe", 600, 460, oeufGeant, ax - 0.04, 1.08, 0.1, 0.36, 1, 0, false, 0.5); carte("pi1", 380, 420, pinceau("#ff9a1f"), ax + bx + 0.12, by + 0.06, 0.2, 0.26); perso(YUKI, "yk", 0.72, -0.6, "wow", { arms: "cheeks", headTilt: 6 * sin(t * 5), facing: -1, look: -0.8 }); }
      else { const v = R(a + 0.1, b); carte("oeb" + q(v, 10), 600, 460, (p) => { p.g.translate(300, 230); p.g.scale(4.1, 4.1); p.ell(0, 0, 62, 48, "#fffaf0", 10); const r = 0.35 + 0.65 * q(v, 10); p.ell(3, 2, 35 * r, 28 * r, "#ff9a1f", 6); p.ell(-8, -8, 12 * r, 7 * r, "#ffd07a", 0); }, 0, 1.03, 1.06, 0.44); carte("pi1", 380, 420, pinceau("#ff9a1f"), 0.17 + 0.035 * sin(ph * 2), 1.15 + 0.025 * sin(ph * 3), 1.12, 0.28); eclats(a + 0.5, 0.02, 1.02, 1.1, 6, ["#ff9a1f"], 0.03, 0.4); }
    } else if (id === "prix") {
      const ok = t > T.dix; perso(YUKI, "yk", 0, -0.02, ok ? "shock" : "smile", { hands: ok ? [[-0.4, 1.5], [0.4, 1.5]] : [[-0.42, 0.98], [0.42, 0.98]], look: ok ? 0.9 : -0.8, headTilt: ok ? 4 * sin(t * 22) : 4 * sin(t * 4), blink: ok ? 0 : cli(1) }); perso(PATRON, "patron", 0.92, -1.0, ok ? "proud" : "smile_closed", { arms: "hips", headTilt: 4 * sin(t * 3) });
      carte("bsv", 600, 480, bolSeul(), -0.45, 0.945, 0.6, 0.56); carte("va" + q((t * 0.7) % 1, 14), 300, 320, vapeur((t * 0.7) % 1), -0.45, 1.24, 0.5, 0.36, 1, 0, true); carte("bsf", 600, 480, bolSeul(false, true), 0.45, 0.945, 0.6, 0.56, 1 + (ok ? 0.05 * sin(t * 14) : 0)); for (let n = 0; n < 5; n++) carte("et2", 100, 100, etoile("#ffe14a"), 0.45 + 0.34 * Math.cos(n * 1.3 + t * 2), 1.02 + 0.22 * sin(n * 1.3 + t * 2), 0.7, 0.11, ok ? 0.6 + 0.4 * sin(t * 9 + n) : 0);
      carte("pv", 500, 340, prix("VRAI", "900 ¥", "#ffffff"), -0.45, 1.98, 0.2, 0.68, P(a + 0.35)); carte("pf", 500, 340, prix("FAUX", "9 000 ¥", "#ffd23d", "#c0281f"), 0.45, 1.98 + (ok ? 0.02 * sin(t * 18) : 0), 0.22, 0.68, P(T.dix, 0.24), 0.04);
    } else if (id === "femme" || id === "drame" || id === "omelette") {
      const dr = id === "drame", om = id === "omelette", e: FrontOpts = dr ? { expr: "shock", arms: "cheeks", headTilt: 5 * sin(t * 20) } : om ? { expr: t > T.cire ? "flat" : "stern", hands: [[-0.2, 0.92], [0.2, 0.98]], look: -0.5 } : { expr: "smile_closed", hands: [[-0.14, 0.95], [0.14, 0.95]], headTilt: 4 * sin(t * 4), facing: -1 }; const ek = { ...e, headTilt: q(e.headTilt ?? 0, 1) };
      sur("epo", epouse(ek), ek, 0.72, 0, -0.35);
      if (!dr) perso(PIONNIER, "pio", om ? -0.2 : -0.68, om ? -0.75 : -0.35, om ? "laugh" : "proud", om ? { arms: "up", armK: t * 2 } : { hands: [[-0.1, 1.0], [0.42, 1.12 + 0.02 * sin(t * 8)]], facing: 1, look: 0.7 });
      if (id === "femme") { plat({ k: "omelette", ouvre: 0 }, -0.02, -0.1, 0.96 + 0.02 * sin(t * 8), 0.42, { shadow: false }); for (let n = 0; n < 4; n++) carte("et2", 100, 100, etoile("#ffe14a"), -0.02 + 0.42 * Math.cos(n * 1.57 + t * 2), 1.2 + 0.2 * sin(n * 1.57 + t * 2), 0.0, 0.12, 0.6 + 0.4 * sin(t * 9 + n)); }
      if (dr) { carte("cb", 400, 380, coeurBrise, 0.16, 2.02, -0.2, 0.46, P(T.tromp + 0.12, 0.2), 0.05 * sin(t * 20)); perso(PIONNIER, "pio", 0.06, -1.0, "nervous", { hands: [[-0.36, 1.2], [0.36, 1.2]] }); }
      if (om) { plat({ k: "omelette", ouvre: 0 }, 0.3, 0.45, 0.36, 0.55, { shadow: false }); carte("fou", 270, 420, fourchette, 0.62, 0.95 + (t < T.cire ? 0.04 * sin(t * 16) : 0), 0.6, 0.2, 1, 2.6); if (t > T.cire) { carte("toc", 420, 220, eclat("TOC !", 420, "#fffaf0", "#c0281f", 220), 0.02, 1.02, 0.7, 0.44, P(T.cire, 0.2), 0.1); const v = ramp(t, T.cire, T.cire + 0.4); if (v < 1) carte("bt" + q(v, 12), 500, 500, (p) => fxBurst(p, v), 0.45, 0.82, 0.68, 0.5); } }
    } else if (id === "trois") {
      (["sushi", "omelette", "curry"] as const).forEach((k, n) => { const t0 = T.etapes + 0.1 + n * 0.2, u = ramp(t, t0, t0 + 0.24), y = 2.6 * (1 - u * u), x = (n - 1) * 0.86, z = n === 1 ? 0.55 : 0; if (t > t0 - 0.02) { plat({ k, ouvre: 0 }, x, z, y, 0.62, { sy: u >= 1 ? 1 - 0.16 * Math.exp(-(t - t0 - 0.24) * 9) * Math.cos((t - t0) * 30) : 1 }); carte("ch" + n, 300, 280, chiffre(n + 1, ["#3f6fb5", "#2a8f6a", "#c0353a"][n]), x, y + 1.08, z + 0.1, 0.55, P(t0 + 0.2), 0.06 * sin(t * 7 + n)); } });
    } else if (id === "plein" || id === "mache") {
      const e = { mache: q((t * (id === "mache" ? 3.4 : 1.6)) % 1, 10), expr: (id === "mache" ? "pained" : "nervous") as Expr }; sur("yj", yukiJoues(e), e, 0, 0, 0); if (id === "plein") { const r = R(a + 0.2, a + 0.7); perso(PATRON, "patron", mix(1.35, 0.86, r), -0.45, "stern", { tilt: -14 * r, facing: -1, look: -0.9, arms: "hips", blink: 0 }); carte("bs1", 600, 480, bolSeul(true), 0, 0.93, 0.62, 0.52); }
      else { eclats(a + 0.05, 0, 1.32, 0.3, 10, ["#ffd86b", "#ffffff", "#24503c"], 0.035, 0.6); for (let n = 0; n < 2; n++) carte("crr" + n, 320, 200, eclat(n ? "CROC" : "CRAC", 320, n ? "#fffaf0" : "#ffd23d", "#c0353a", 200), n ? 0.23 : -0.22, 1.77 - n * 0.04, 0.1, 0.32, P(a + 0.1 + n * 0.22, 0.16), n ? 0.14 : -0.14); }
    } else if (id === "souris") {
      const e = { plein: true, expr: "grin" as Expr, hands: [[-0.36, 1.3], [0.36, 1.3]] as any }; sur("ys", yukiTrou(e), e, 0, 0, 0, { roll: 0.05 * sin(t * 5) }); for (let n = 0; n < 5; n++) carte("et", 100, 100, etoile("#ffffff"), 0.36 * Math.cos(n * 1.26 + 0.5), 1.36 + 0.36 * sin(n * 1.26 + 0.5), 0.25, 0.15, Math.max(0, sin((t - a) * 9 - n * 0.7)));
    } else if (id === "delice") {
      const e = { plein: true, expr: "grin" as Expr, hands: [[-0.1, 0.98], [0.34, 1.32]] as any }; sur("ys", yukiTrou(e), e, 0, 0, 0, { roll: 0.03 * sin(t * 7) }); perso(PATRON, "patron", 0.98, -0.3, t > a + 0.5 ? "relief_open" : "stern", { arms: t > a + 0.5 ? "cheeks" : "hips", headTilt: 6 * sin(t * 7) }); carte("ois", 640, 320, (p) => { bulle("", 640)(p); txt(p, "DÉLICIEUX !", 320, 98, 88, "#c0281f"); txt(p, "おいしい！", 320, 178, 58, INK, '"Noto Sans CJK JP"'); }, 0.36, 2.06, 0.2, 0.98, P(a + 0.12)); carte("bs1", 600, 480, bolSeul(true), 0, 0.93, 0.62, 0.52);
      if (t > a + 0.55) for (let n = 0; n < 6; n++) { const v = (t * 1.6 + n * 0.17) % 1; carte("go", 60, 60, flocon("goutte"), 0.98 + (n % 2 ? 0.16 : -0.16) + (n % 2 ? 0.22 : -0.22) * v, 1.36 - 0.55 * v * v, 0.0, 0.08); }
    } else if (id === "dent") {
      const k = t > T.loeuf - 0.02, e = { expr: (k ? "shock" : "smile_closed") as Expr, hands: [[-0.34, 1.2], [0.34, 1.2]] as any, blink: 0 }; sur("yt", yukiTrou(e), e, 0, 0, -0.1, { roll: k ? 0.03 * sin(t * 26) : 0 }); carte("oe", 600, 460, oeufGeant, 0, 0.99, 1.05, 0.5); const u = R(a + 0.15, T.loeuf); carte("dt", 200, 210, dentD, 0.05, k ? 1.05 : mix(1.32, 1.05, u * u), mix(0.3, 1.12, u), 0.16, 1 + 0.25 * Math.exp(-Math.max(0, t - T.loeuf) * 8) * (k ? 1 : 0), k ? 0.25 : u * 9); if (k) { const v = ramp(t, T.loeuf, T.loeuf + 0.4); if (v < 1) carte("bd" + q(v, 12), 500, 500, (p) => fxBurst(p, v), 0.05, 1.05, 1.1, 0.5); carte("poc", 400, 220, eclat("POC !", 400, "#ffd23d", "#c0353a", 220), 0.31, 1.78, 0.2, 0.36, P(T.loeuf, 0.18), 0.12); }
    } else if (id === "dessert") {
      const r = R(a + 0.05, T.dess, 1.7, 0.92), tp = t > T.dess; const e = { expr: "flat" as Expr, hands: [[-0.2, 0.9], [tp ? 0.42 + 0.05 * sin(t * 24) : 0.3, 1.12]] as any }; sur("yt", yukiTrou(e), e, -0.18, 0, 0); perso(PATRON, "patron", r + 0.32, -0.28, "relief_open", { hands: [[-0.42, 1.0], [0.1, 1.0]], tilt: -5, mode: tp ? "stand" : "stroll", phase: t * 1.6 }); carte("parf", 400, 760, parfaitCarte, r - 0.32, 1.32 + 0.015 * sin(t * 12), 0.3, 0.62, 1, 0.03 * sin(t * 9)); carte("toc2", 420, 220, eclat("TOC !", 420, "#fffaf0", "#c0281f", 220), 0.1, 1.9, 0.3, 0.46, tp ? P(T.dess + 0.05, 0.18) : 0, -0.1);
    } else if (id === "sournois") {
      const x = R(a, b, -0.1, 0.32); perso(YUKI, "yk", x, 0.4, "sly", { mode: "stroll", phase: t * 1.3, look: lt < 0.6 ? -0.9 : 0.9, hands: [[-0.14, 1.08], [0.14, 1.05]], tilt: 4 * sin(t * 4), blink: 0 }); perso(PATRON, "patron", 2.6, -0.6, "smile_closed", {}); carte("goq", 60, 60, flocon("goutte"), x + 0.32, 1.62, 0.5, 0.08);
    } else if (id === "vide") {
      carte("cv", 600, 220, cercleVide, 0, 0.71, -1.0, 0.46, 0.92 + 0.08 * sin(t * 12)); carte("aff", 460, 550, affiche, 0, 1.0, -1.28, 0.37, P(T.trou - 0.1), 0.05 * sin(t * 6)); const mx = 0.26 * sin(t * 4.2), my = 1.02 + 0.09 * sin(t * 7); carte("mo" + (tk % 2), 120, 110, mouche(tk % 2), mx, my, -0.9, 0.08);
      for (let n = 0; n < 2; n++) { const v = (t * 0.9 + n * 0.5) % 1; carte("pfu" + q(v, 10), 300, 300, (p) => fxPuff(p, v), n ? 0.17 : -0.17, 0.72, -0.98, 0.24, 1, 0, true); }
    } else if (id === "bol") {
      const u = ramp(t, a + 0.05, T.allo + 0.42), at = u >= 1, sq = at ? 0.05 * Math.exp(-(t - T.allo - 0.42) * 7) * Math.cos((t - T.allo) * 26) : 0; const pz = at ? q(R(T.allo + 0.75, T.allo + 1.25), 12) : 0, e = { yuki: at, expr: (t < T.allo + 1.0 ? "shock" : "relief") as Expr, pose: pz, hands: (t < T.allo + 1.0 ? [[-0.55, 1.45], [0.55, 1.45]] : undefined) as any }; carte("bd" + JSON.stringify(e), 1000, 1000, bolDessus(e), 0, 0.1, 0, 2.5, 1 + sq, 0, false, 1.2);
      if (!at) perso(YUKI, "yk", 0, 0.6 + 2.2 * (1 - u), "shock", { mode: "fall" }, -1.05 + 1.2 * (1 - u) * (1 - u), { roll: 0.5 * (1 - u), shadow: false }); else { const v = t - T.allo - 0.42; if (v < 0.8) for (let n = 0; n < 16; n++) { const an = n * 0.393; carte("gb", 60, 60, (p) => p.ell(30, 30, 22, 22, "#c26a2e", 6), Math.cos(an) * (0.9 + 1.7 * v), 0.1 + sin(an) * (0.9 + 1.7 * v), 0.3, 0.17, 1 - v); } }
    } else if (id === "oeuf") {
      const u = ramp(t, a + 0.25, T.ventre), k = t > T.ventre, e = { yuki: true, pose: 1, oeuf: k ? q(1 + 0.18 * Math.exp(-(t - T.ventre) * 7) * Math.cos((t - T.ventre) * 28), 30) : 0, expr: (k ? (t < T.ventre + 0.35 ? "shock" : "smile_closed") : "nervous") as Expr, look: 0.4 * sin(t * 6) }; carte("bd" + JSON.stringify({ ...e, look: q(e.look, 6) }), 1000, 1000, bolDessus({ ...e, look: q(e.look, 6) }), 0, 0.1, 0, 2.5, 1, 0, false, 1.5); if (!k && t > a + 0.25) carte("oe", 600, 460, oeufGeant, 0.9 * (1 - u), mix(1.6, -0.12, u * u), 0.4, 0.5 * mix(1.5, 1, u), 1, (1 - u) * 5); if (k) eclats(T.ventre, 0, -0.1, 0.4, 10, ["#c26a2e", "#ffd86b"], 0.07, 0.9);
    } else if (id === "cligne") {
      const u = R(a + 0.2, T.yeux), po = t > T.yeux; plat({ k: "ramen", expr: "fige", look: po ? 0 : q(1.2 * sin(t * 7), 6), headTilt: 0, bras: undefined }, 0.012 * sin(t * 40) * u, 0); const mx = po ? 0.005 : 0.5 * Math.cos(t * 5) * (1 - u) + 0.02, my = po ? 1.15 : 1.15 + 0.5 * (1 - u) + 0.12 * sin(t * 9) * (1 - u); carte("mo" + (tk % 2), 120, 110, mouche(tk % 2), mx, my, 0.2, 0.08); carte("vei", 200, 120, (p) => { for (const [x, d] of [[50, -1], [150, 1]]) for (const [y, e] of [[40, 34], [60, 60], [80, 84]]) p.stroke([[x + d * 36, e], [x + d * 24, y + 4], [x + d * 18, y]], 4, "#e2321f"); }, 0.005, 1.185, 0.08, 0.29, u > 0.5 ? 1 : 0); for (const d of [-1, 1]) { const v = (t * 0.9 + (d > 0 ? 0.4 : 0)) % 1; carte("go", 60, 60, flocon("goutte"), d * 0.3, 1.42 - 0.36 * v, 0.1, 0.07); }
    } else if (id === "etiquette") {
      const r = R(a + 0.1, T.neuf); plat({ k: "ramen", expr: t > T.neuf + 0.1 ? "nervous" : "smile_closed" }, 0, -1.12, 0.665, 0.34, { shadow: false }); perso(PATRON, "patron", 0.78, -0.45, t > T.neuf ? "proud" : "smile", { tilt: -10, facing: -1, look: -0.8, hands: [[mix(-0.05, -0.38, r), mix(1.0, 0.82, r)], [0.3, 0.9]] }); carte("t900", 440, 210, tag("900円"), t < T.neuf ? mix(0.7, 0.36, r) : 0.0, t < T.neuf ? mix(1.0, 0.8, r) : 0.76, t < T.neuf ? 0 : -0.86, t < T.neuf ? 0.4 : 0.33, 1 + 0.3 * Math.exp(-Math.max(0, t - T.neuf) * 9) * (t > T.neuf ? 1 : 0), -0.05);
    } else if (id === "vexant") {
      plat({ k: "ramen", expr: "flat", look: 0.9, bras: "hips", headTilt: q(lt < 0.5 ? 0 : 7, 1), blink: cli(2) }, 0, 0); carte("t900b", 440, 210, tag("900円"), 0.5, 1.72, 0.1, 0.64, 1 + 0.04 * sin(t * 12), 0.08);
    } else if (id === "cher") {
      plat({ k: "ramen", expr: t > a + 0.7 ? "stern" : "wow", look: 0.9, facing: 1, headTilt: 8, bras: "hips" }, 0.85, 0); plat({ k: "curry", ouvre: 0 }, 2.25, 0, 0.03 * Math.abs(sin(t * 5)), 1.05); const v = q((t * 0.3) % 1, 60); carte("ray" + v, 1000, 1000, rayons(v * 0.393, "rgba(255,225,130,0.7)"), 2.25, 0.7, -0.6, 2.4, 1, 0, true); carte("t1200", 440, 210, tag("1200円", "#ffd23d"), 2.25, 1.55, 0.2, 0.86, P(a + 0.2), 0.04 * sin(t * 6)); for (let n = 0; n < 6; n++) carte("et2", 100, 100, etoile("#ffe14a"), 2.25 + 0.72 * Math.cos(n * 1.05 + t * 2), 0.6 + 0.5 * sin(n * 1.05 + t * 2), 0.3, 0.15, 0.5 + 0.5 * sin(t * 9 + n));
    } else if (id === "nuit") {
      carte("lune", 300, 300, lune, 1.55, 5.05, -4.4, 1.0); plat({ k: "ramen", expr: "nervous", look: 0.8 }, 0, -1.12, 0.665, 0.34, { shadow: false }); const x = R(a, b, 1.25, 2.0); perso(PATRON, "patron", x, 0.8, "smile_closed", { mode: "stroll", phase: t * 1.6, wave: sin(t * 10) }); if (t > T.lum) for (const y of [0]) void y; for (let n = 0; n < 5; n++) carte("et", 100, 100, etoile(), -1.2 + n * 0.65, 4.7 + 0.3 * ((n * 2) % 3), -4.2, 0.14, 0.6 + 0.4 * sin(t * 5 + n * 2));
    } else if (id === "noir") {
      { const v: VivantOpts = { k: "ramen", expr: "shock" }; sur("vn", (p, l) => { vivant(v)(p, l); teinter(p, "rgba(10,14,44,0.7)"); }, v, 0.3, 0, 0); } const w: [number, number, number, number][] = [[0.3, 1.18, 0.3, 0.32], [1.05, 0.75, 0.1, 0.24], [-0.5, 0.95, -0.4, 0.22], [0.95, 1.75, -1.6, 0.26], [-0.45, 1.9, -1.8, 0.24]]; w.forEach(([x, y, z, W], n) => { const t0 = n ? a + 0.1 + n * 0.1 : a; if (t > t0) { const c = (Math.round(t * 30) + n * 11) % 34 < 3 ? 1 : 0; carte("yx" + c, 200, 120, yeux(c), x, y, z, W, n ? P(t0, 0.15) : 1); } });
    } else if (id === "atchoum") {
      const e = T.eter + 0.18, k = t > e, u = k ? Math.min(1, ramp(t, e, e + 0.14)) : 0, pre = R(T.la + 0.1, e); plat({ k: "sushi", ouvre: q(u, 12), expr: "pained", trou: false }, 1.12 + (k ? 0 : 0.03 * sin(t * 50) * pre), 0, 0, 1, { sy: 1 + (k ? 0.1 * Math.exp(-(t - e) * 8) : 0.08 * pre), sx: 1 - 0.05 * pre * (k ? 0 : 1) });
      plat({ k: "ramen", expr: k ? "shock" : "nervous", look: 0.9, headTilt: q(k ? -10 * Math.exp(-(t - e) * 3) : 3, 1), facing: 1 }, -0.06 - (k ? 0.07 * (1 - Math.exp(-(t - e) * 9)) : 0), 0); if (k) { const v = ramp(t, e, e + 0.45); if (v < 1) carte("ba" + q(v, 12), 500, 500, (p) => fxBurst(p, v), 1.12, 1.2, -0.3, 2.6); carte("atch", 860, 260, eclat("ATCHOUM !", 860, "#ffd23d", "#c0353a", 260), 0.54, 2.45, 0.4, 1.8, P(e, 0.18), -0.06 + 0.02 * sin(t * 30)); eclats(e, 0.95, 0.9, 0.4, 14, ["#ffffff", "#ff8a4a"], 0.09, 1.7); }
    } else if (id === "croque") {
      plat({ k: "sushi", ouvre: 1, expr: "smile_closed", trou: true, hands: [[-0.45, 1.25 + 0.05 * sin(t * 12)], [0.4, 0.95]] }, 1.12, 0); carte("bcr", 520, 420, (p) => { for (const [x, y, r] of [[70, 390, 14], [112, 350, 22]]) p.ell(x, y, r, r, "#ffffff", 9); p.ell(270, 180, 240, 160, "#ffffff", 13); p.g.save(); p.g.translate(118, 20); p.g.scale(0.5, 0.42); p.g.translate(0, -460); vivant({ k: "sushi", ouvre: 0 })(p); p.g.restore(); p.g.save(); for (const [x, y, r] of [[408, 118, 34], [414, 172, 38], [396, 226, 32]]) p.ell(x, y, r, r, "#ffffff", 0); p.g.restore(); txt(p, "CROC", 262, 292, 72, "#c0353a"); }, 1.5, 2.08, 0.1, 0.66, P(T.lui + 0.35), 0.04 * sin(t * 5));
    } else if (id === "papy") {
      plat({ k: "curry", ouvre: 1, expr: "flat", armK: q((t * 0.6) % 1, 12), blink: lt < 0.3 ? 1 : cli(3), headTilt: q(3 * sin(t * 2), 1) }, -1.9, 0); for (let n = 0; n < 3; n++) { const v = (t * 0.5 + n * 0.33) % 1; carte("tl" + n, 160, 160, (p) => { p.poly([[80, 40], [92, 80], [80, 120], [68, 80]], "#8a7a6a", 6); for (const d of [-1, 1]) for (const y of [55, 80, 105]) p.stroke([[80, 80], [80 + d * 44, y - 14], [80 + d * 58, y + 10]], 6); }, -1.9 + [-0.62, 0.62, 0.45][n], 2.35 - 0.5 * v * (n ? 0.6 : 1), -0.2, 0.16); }
    } else if (id === "saisons") {
      const n0 = Math.floor(ramp(t, a, b) * 3.999), kind = (["neige", "petale", "goutte", "feuille"] as const)[n0]; plat({ k: "curry", ouvre: 1, expr: "flat", armK: q((t * 0.6) % 1, 8) }, 0, -1.1, 0.665, 0.36, { shadow: false }); for (let n = 0; n < 26; n++) { const v = (t * 1.1 + n * 0.077) % 1; carte("fl" + kind, 60, 60, flocon(kind), -0.45 + ((n * 0.618) % 1) * 0.9 + 0.04 * sin(t * 4 + n), 1.62 - 1.3 * v, -0.7 + 0.3 * ((n * 0.31) % 1), kind === "neige" ? 0.035 : 0.05, 1, kind === "goutte" ? 0 : n + t * 3); }
    } else if (id === "omel") {
      plat({ k: "omelette", ouvre: 0 }, 3.0 + 0.008 * sin(t * 30), 0, 0, 1); carte("pi", 300, 300, (p) => txt(p, "?", 150, 160, 290, "#ffe14a"), 3.0, 1.18 + 0.03 * sin(t * 8), 0.2, 0.42, P(T.ome + 0.35), 0.08 * sin(t * 6));
    } else if (id === "epouse") {
      const u = q(ramp(t, a + 0.04, a + 0.22), 10); plat({ k: "omelette", ouvre: u, expr: "stern", trou: false, blink: 0, hands: [[-0.42, 1.05], [0.46, 1.3 + 0.02 * sin(t * 12)]], headTilt: 0 }, 3.0, 0); if (u >= 1) carte("fou", 270, 420, fourchette, 3.52, 1.62 + 0.02 * sin(t * 12), 0.15, 0.3, 1, -0.1); const v = q((t * 0.3) % 1, 60); carte("ray" + v, 1000, 1000, rayons(v * 0.393, "rgba(255,120,90,0.4)"), 3.0, 1.2, -0.7, 4.4, 1, 0, true);
    } else if (id === "chat") {
      carte("chat" + q(sin(t * 5), 5), 470, 460, chat(q(sin(t * 5), 5)), -0.32, 0.3, 1.0, 0.62); api.blob(o - 0.32, 0, 1.0, 1.2); (["sushi", "ramen", "omelette"] as const).forEach((k, n) => plat({ k, ouvre: 1, expr: "laugh", jambes: q((t * 2 + n * 0.3) % 1, 10), bras: k === "sushi" ? undefined : "up", armK: q((t * 2) % 1, 8) }, -0.36 + n * 0.36, -1.06, 0.665 + 0.05 * Math.abs(sin(t * 9 + n)), 0.27, { shadow: false })); for (let n = 0; n < 7; n++) { const v = (t * 0.7 + n * 0.143) % 1; carte("nt" + (n % 3), 160, 200, (p) => { p.ell(50, 160, 34, 26, ["#ff7aa0", "#7ad8ff", "#ffe14a"][n % 3], 9); p.stroke([[80, 156], [80, 30], [130, 56]], 13); }, -0.2 + ((n * 0.61) % 1) * 1.3, 1.2 + 0.9 * v, -0.75, 0.13, sin(v * 3.14), 0.3 * sin(t * 5 + n)); }
    } else if (id === "danse" || id === "aube") {
      lieux.V.userData.loin.visible = false; lieux.V.userData.estrade.visible = true; const da = id === "danse", stop = da ? 1 : 1 - ramp(t, T.aube + 0.5, T.aube + 0.85), W: [Exclude<VivantOpts["k"], never>, number, number, number][] = [["tempura", -0.98, -1.2, 0.86], ["onigiri", 0.98, -1.2, 0.86], ["curry", 0.0, -1.25, 0.9], ["sushi", -0.78, 0.35, 0.72], ["omelette", 0.8, 0.35, 0.72], ["ramen", 0.0, 0.8, 0.8]];
      W.forEach(([k, x, z, sc], n) => { const ph = t * 2.1 + n * 0.5, h = 0.16 * Math.abs(sin(ph * 3.1416)) * stop; plat({ k, ouvre: 1, expr: da ? (n % 2 ? "laugh" : "grin") : "shock", jambes: stop > 0 ? q((ph * 1) % 1, 12) : undefined, bras: k === "sushi" || k === "curry" ? undefined : "up", armK: q(ph % 1, 10), headTilt: q(8 * sin(ph * 3.14) * stop, 1) }, x + 0.09 * sin(ph * 3.14) * stop, z, h + (z < -0.5 ? 0.8 : 0), sc, { roll: 0.09 * sin(ph * 3.1416) * stop }); });
      if (da) { carte("bou" + (tk % 6), 300, 260, boule(tk % 6), 0, 3.25, -0.9, 0.8); const v = q((t * 0.5) % 1, 60); carte("ray" + v, 1000, 1000, rayons(v * 0.785, "rgba(255,255,255,0.22)"), 0, 2.7, -1.4, 7, 1, 0, true); for (let n = 0; n < 16; n++) { const w = (lt * 0.8 + n * 0.0625) % 1; carte("cf" + (n % 4), 60, 60, (p) => p.poly([[10, 14], [50, 10], [48, 46], [14, 50]], ["#ffd23d", "#ff5a5a", "#5cc8ff", "#7be07b"][n % 4], 6), -1.4 + ((n * 0.618) % 1) * 2.8, 3.2 - 3 * w, 0.9, 0.11, 1, n + t * 5); } }
      else { const v = R(T.aube, T.aube + 0.6); carte("sol", 1000, 1000, rayons(0.2, "rgba(255,240,190,0.5)"), 1.6, 2.9, -1.0, 6 * v + 0.1, 1, 0, true); }
    } else if (id === "fige" || id === "touriste" || id === "faim") {
      const fi = id === "fige", fa = id === "faim"; if (fi) api.person({ o: PATRON, okey: "patron", x: o + mix(-1.2, 0.5, R(a, b)), y: -5.0, z: 7.4, scale: 4.9, seed: 9, view: "front", front: { expr: t > T.plusp + 0.75 ? "stern" : "nervous", mode: "stand", look: 0.95 * sin(t * 4), headTilt: 7 * sin(t * 3), blink: 0, hands: [[-0.4, 1.35], [0.4, 1.35]] }, shadow: false });
      else { const s0 = fa ? R(a, b, 5.2, 6.6) : 4.9; api.person({ o: TOURISTE, okey: "tour", x: o + (fa ? 0.1 : mix(2.6, 0.2, R(a, a + 0.8))), y: 2.05 - 1.42 * s0, z: 7.4 - (fa ? 0.6 : 0), scale: s0, seed: 11, view: "front", front: { expr: fa ? "shock" : t > a + 0.8 ? "lick" : "wow", mode: "stand", look: 0, headTilt: 5 * sin(t * 5), blink: 0, hands: [[-0.42, 1.38], [0.42, 1.38]] }, shadow: false }); if (fa) for (let n = 0; n < 4; n++) { const v = (t * 1.1 + n * 0.25) % 1; carte("go", 60, 60, flocon("goutte"), 0.45 + 0.3 * n - 0.3, 0.9 - 1.7 * v, 6.6, 0.42); } }
      if (fi) { plat({ k: "sushi", ouvre: 1, expr: "fige", blink: 0 }, -0.78, 1.9, 0, 0.5, { roll: 0.25 }); plat({ k: "tempura", expr: "flat", armK: 0.2 }, 0.05, 2.2, 0.94, 0.45, { roll: Math.PI, shadow: false }); plat({ k: "ramen", expr: "smile_closed", bras: "up" }, 0.8, 1.9, 0, 0.5); plat({ k: "omelette", ouvre: 1, expr: "fige", blink: 0 }, 0.42, 2.7, 0, 0.42); plat({ k: "curry", ouvre: 1, expr: "fige", blink: 0 }, -0.42, 2.7, 0, 0.42); }
      else if (fa) plat({ k: "ramen", expr: "shock", bras: "up", armK: q((t * 3) % 1, 8) }, 0.36, 1.9, 0, 0.62, { roll: 0.05 * sin(t * 30) }); else { plat({ k: "ramen", expr: "nervous", look: 0.8 }, 0.72, 1.9, 0, 0.55); plat({ k: "sushi", ouvre: 0 }, -0.75, 1.9, 0, 0.5); }
    } else if (id === "quel") {
      const N = ["SUSHI", "CURRY", "OMELETTE", "TEMPURA"]; (["sushi", "curry", "omelette", "tempura"] as const).forEach((k, n) => { const x = n % 2 ? 0.66 : -0.66, y = n < 2 ? 0.72 : -1.05, c = P(T.toi + n * 0.12); carte("as", 400, 400, (p) => { p.ell(200, 200, 186, 186, "#f4f8ff", 14); p.ell(200, 200, 146, 146, null, 7); }, x, y + 0.02, -0.1, 1.2, c); const v: VivantOpts = { k, ouvre: 1, expr: (["grin", "flat", "stern", "laugh"] as Expr[])[n], armK: q((t * 1.5) % 1, 8) }; carte("vq" + JSON.stringify(v), 600, 1000, vivant(v), x, y + 0.07, 0, 0.64, c, 0.06 * sin(t * 5 + n * 1.5), false, 1.2); carte("nm" + n, 460, 110, (p) => { p.poly([[10, 10], [450, 10], [450, 100], [10, 100]], ["#ff8a4a", "#9a5a22", "#f2b92c", "#e2453c"][n], 12); txt(p, N[n], 230, 58, 76, n === 2 ? INK : "#ffffff"); }, x, y - 0.62, 0.1, 0.92, c); });
    } else if (id === "dis") {
      plat({ k: "ramen", expr: "laugh", bras: "up", armK: q((t * 2) % 1, 10) }, -0.5, 0.45, 0.5 + 0.04 * Math.abs(sin(t * 8)), 0.72, { shadow: false }); plat({ k: "sushi", ouvre: 1, expr: "smile_closed", trou: true }, 0.52, 0.45, 0.5 + 0.04 * Math.abs(sin(t * 8 + 1)), 0.68, { shadow: false }); perso(PATRON, "patron", 0.05, -0.95, "shock", { arms: "cheeks", tilt: 4 * sin(t * 20) }); carte("pcom", 640, 250, panneauCom, 0, 2.32, 0.3, 1.45, P(T.dl), 0.03 * sin(t * 7));
    } else if (id === "abo") {
      const v = q((t * 0.3) % 1, 60); carte("ray" + v, 1000, 1000, rayons(v * 0.393, "rgba(255,233,168,0.55)"), 0, 2.0, -1.5, 4.6, 1, 0, true); plat({ k: "ramen", expr: "laugh", bras: "up", armK: q((t * 2) % 1, 10) }, 0, -0.85, 1.04 + 0.05 * Math.abs(sin(t * 8)), 0.8, { shadow: false }); perso(GARDIEN, "gard", 0.98, 0.1, "relief_open", { tilt: -20 - 22 * Math.abs(sin(t * 5)), facing: -1 }); perso(PATRON, "patron", -0.9, 0.1, "wow", { arms: "up", armK: t * 2 }, 0.05 * Math.abs(sin(t * 9))); const fl = (t * 2.4) % 1; if (fl < 0.35) carte("fsh" + q(fl, 20), 500, 500, (p) => fxBurst(p, fl / 0.35, "#ffffff"), Math.floor(t * 2.4) % 2 ? 0.75 : -0.7, 1.5, 0.4, 0.9); for (let n = 0; n < 16; n++) { const w = (lt * 0.8 + n * 0.0625) % 1; carte("cf" + (n % 4), 60, 60, (p) => p.poly([[10, 14], [50, 10], [48, 46], [14, 50]], ["#ffd23d", "#ff5a5a", "#5cc8ff", "#7be07b"][n % 4], 6), -1.2 + ((n * 0.618) % 1) * 2.4, 3.7 - 3.2 * w, 0.6, 0.11, 1, n + t * 5); }
    }
  };
};

const light: { f: number; mood: string; dur?: number }[] = [];
SHOTS.forEach((s, i) => { const [id, , lieu, c] = L[i]; light.push({ f: s.a, mood: c.amb ?? AMB[lieu] });
  if (id === "danse") for (let k = 1; s.a + k * 11 < s.b; k++) light.push({ f: s.a + k * 11, mood: ["disco1", "disco2", "disco3"][k % 3] });
  if (id === "saisons") ["hiver", "printemps", "ete", "automne"].forEach((m, k) => light.push({ f: Math.ceil(s.a + ((s.b - s.a) * k) / 3.999), mood: m }));
  if (id === "nuit") light.push({ f: F(T.lum + 0.12), mood: "noir" }); });
const at = (n: string) => SHOTS[L.findIndex((x) => x[0] === n)];
const say2 = (q: string) => F(say(q));
export const FAUXRAMEN: ShortDef = {
  id: "Fauxramen", frames: END, shots: SHOTS, words: words as any, audio: "fauxramen/mix.wav", capSize: 104, moods, sun: [0.45, 0.8, 0.5], light, build,
  titles: [
    { a: 0, b: at("dents").a, txt: "RAMEN 100 %\nPLASTIQUE", size: 116, y: 170 },
    { a: F(T.err + 0.35), b: at("erreur").b, txt: "ERREUR !", col: "rouge", y: 190 },
    { a: at("oeuvre").a, b: at("oeuvre").b, txt: "ŒUVRE D'ART", col: "vert", y: 110, size: 112 },
    { a: at("vitrine").a + 8, b: at("nez").b, txt: "TOUT EST FAUX", col: "vert", y: 385, size: 104 },
    { a: at("atelier").a, b: at("peint").b, txt: "FAIT MAIN", col: "vert", y: 95 },
    { a: F(T.dix), b: at("prix").b, txt: "× 10", col: "vert", y: 150, size: 150 },
    { a: at("femme").a, b: at("femme").b, txt: "LE PIONNIER", y: 180 },
    { a: F(T.cire), b: at("omelette").b, txt: "EN CIRE !", y: 330 },
    { a: at("trois").a, b: at("trois").b, txt: "3 ÉTAPES", y: 190 },
    { a: at("plein").a, b: say2("ne recrache"), txt: "ÉTAPE 1", y: 180 }, { a: say2("ne recrache"), b: at("plein").b, txt: "NE RECRACHE\nRIEN !", y: 100, size: 112 },
    { a: at("dent").a + 20, b: at("dent").b, txt: "(NE LE FAIS PAS\nEN VRAI !)", col: "blanc", y: 110, size: 84 },
    { a: at("sournois").a, b: say2("remplace"), txt: "ÉTAPE 2", y: 180 }, { a: say2("remplace"), b: at("sournois").b, txt: "REMPLACE\nLE PLAT !", y: 130 },
    { a: at("bol").a + 6, b: at("bol").b, txt: "DANS LE BOL !", y: 160, size: 112 }, { a: at("oeuf").a, b: at("oeuf").b, txt: "+ 1 ŒUF", y: 150 }, { a: at("cligne").a, b: at("cligne").b, txt: "NE CLIGNE\nPLUS !", col: "rouge", y: 130 },
    { a: at("danse").a, b: at("danse").b, txt: "MINUIT !", y: 90 }, { a: at("fige").a, b: at("fige").b, txt: "PERSONNE\nNE BOUGE", y: 110, size: 112 },
    { a: at("nuit").a, b: F(T.lum), txt: "ÉTAPE 3", y: 100 },
    { a: at("saisons").a, b: at("saisons").b, txt: "20 ANS", y: 575 },
    { a: at("epouse").a + 6, b: at("epouse").b, txt: "DEPUIS 1932", y: 170, size: 110 },
    { a: at("quel").a, b: at("quel").b, txt: "TOI, TU ES…", y: 150 },
    { a: at("abo").a, b: at("abo").b, txt: "ABONNE-TOI !", y: 170, size: 110 },
    { a: at("faim").a, b: at("faim").b, txt: "GLOUPS !", y: 180 },
  ],
};
