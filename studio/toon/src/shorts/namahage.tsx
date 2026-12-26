// NipponFlash — HISTOIRE « Un démon frappe à la porte… et mamie lui ouvre » (namahage), moteur toon.
// Voix et sources : studio/stories/namahage.py. Décors réutilisables : ../decors/ (village_neige, maison_irori, lieux_divers, namahage).
// Lieux : VILLAGE (x = 0), MAISON au foyer (40), PLACARD (80), CHAMBRE de Yuki (120), MONTAGNE (160), SALLE D'EXAMEN (200).
import * as THREE from "three";
import { ShortDef, Shot, Stage, V3, FPS, sayer, ss, pop, ramp, mix, Mood } from "../moteur/engine";
import { instances, M4, mat, rng, glow, rod } from "../moteur/geo";
import { LIGHTS } from "../moteur/look/lights";
import { GRADES } from "../moteur/look/grade";
import { YUKI, Pen, INK, fxBurst, fxPuff, Outfit, SKINS, Expr, FrontOpts, SideOpts } from "../moteur/toon";
import { village, FACADE } from "../decors/village_neige";
import { maisonIrori } from "../decors/maison_irori";
import { placard, chambreNuit, montagne, salleExamen, MARCHE } from "../decors/lieux_divers";
import { nam, NamOpts, couteauDessin, carnetDessin, masque, criniere, lisse } from "../decors/namahage";
import { txt, JP } from "../decors/commun";
import words from "./namahage-words.json";

const say = sayer(words as any), F = (t: number) => Math.round(t * FPS);
const T = {
  par: say("mamie"), arr: say("Ça arrive"), chq: say("chaque"), moi: say("Moi, je"), deh: say("Dehors"), ded: say("Dedans"), sou: say("Soudain"), bam: say("bam"),
  gea: say("Deux géants"), msq: say("Masques"), mant: say("manteaux"), main: say("Et dans leur"), cout: say("énorme couteau"), vite: say("Vite"), pla: say("placard"),
  ple: say("Il y a des"), ici: say("ici"), tro: say("Il me trouve"), alo: say("Alors"), car: say("carnet"), bet: say("Toutes mes"), yuk: say("Yuki"), joue: say("Tu joues"), h3: say("trois heures"),
  mais: say("Mais comment"), papi: say("Et papi"), sert: say("lui sert"), sake: say("saké"), fait: say("En fait"), dieu: say("Ce sont des"), nama: say("Namahage"), nom: say("Leur nom"), arra: say("arracher"), cel: say("Celles"), col: say("collés"),
  sous: say("Et sous"), vois: say("Un voisin"), voi: say("Voilà"), pro: say("Je promets"), rep: say("Et ils repartent"), pai: say("La paille"), porte: say("porte bonheur"), fou: say("Et le plus"), exi: say("Il existe"), cou: say("Avec des cours"), heu: say("soixante minutes"),
  toi: say("Et toi"), com: say("en commentaire"), abo: say("Abonne-toi"),
};
const END = F((words as any[])[(words as any[]).length - 1].b + 1.3);

// ---------------- personnages ----------------
const MAMIE: Outfit = { jacket: "#8a5aa8", pants: "#5a3f70", boots: "#f4f1ea", hat: "hair", hair: "#b4aec4", glasses: true, skin: SKINS[0], buttons: "#f2c230" };
const PAPI: Outfit = { jacket: "#2f5f8a", pants: "#3b3f52", boots: "#f4f1ea", hat: "hair", hair: "#c4c0ce", moustache: "#cfccd6", skin: SKINS[1], buttons: "#e8c45a", build: "stout" };
const KENTA: Outfit = { jacket: "#3f9a6a", pants: "#3b5b9a", boots: "#f4f1ea", hat: "hair", hair: "#1c1820", skin: SKINS[0], build: "kid", buttons: "#ffe14a" };
const FLEMME: Outfit = { jacket: "#8a7a5a", pants: "#4a4433", boots: "#d9b25a", hat: "hair", hair: "#2a1a14", skin: SKINS[1], buttons: "#5a4a34" };
const BONNET: Outfit = { ...YUKI };

// ---------------- ambiances ----------------
const D = LIGHTS.day;
const nuit: Mood = { L: { ...D, lit: [0.92, 1.02, 1.42], shade: [0.36, 0.42, 0.74], lift: [0.03, 0.04, 0.11], sideK: 0.84, fogNear: 26, fogFar: 90, fog: "#4a63a8", charTint: [0.94, 0.95, 1.05], charShade: 0.86, sideTint: [0.8, 0.84, 1.05] }, sat: 1.12, sky: ["#5a74bc", "#4159a6", "#2c4190", "#1f3078", "#16235e"] };
const foyer: Mood = { L: { ...D, lit: [1.5, 1.24, 0.92], shade: [0.52, 0.38, 0.34], lift: [0.07, 0.035, 0.03], sideK: 0.86, fogNear: 60, fogFar: 260, fog: "#e8c890", charTint: [1.0, 0.94, 0.85], charShade: 0.9 }, sat: 1.12 };
const peur: Mood = { L: { ...foyer.L, lit: [1.2, 0.74, 0.66], shade: [0.32, 0.17, 0.27], lift: [0.07, 0.03, 0.06], charTint: [1.0, 0.86, 0.82], charShade: 0.8, fog: "#5a1e28" }, sat: 1.18, grade: GRADES.golden };
const noir: Mood = { L: { ...D, lit: [0.62, 0.62, 1.05], shade: [0.26, 0.24, 0.5], lift: [0.03, 0.03, 0.09], fogNear: 30, fogFar: 90, fog: "#1c1c40", charTint: [0.8, 0.82, 1.02], charShade: 0.8, sideTint: [0.7, 0.7, 1.0] }, sat: 1.1 };
const divin: Mood = { L: { ...D, lit: [1.5, 1.12, 0.82], shade: [0.5, 0.42, 0.66], lift: [0.06, 0.05, 0.12], sideK: 0.86, fogNear: 26, fogFar: 80, fog: "#c98fa6", charTint: [1.0, 0.95, 0.88], charShade: 0.92 }, sat: 1.14, sky: ["#ffce8a", "#f2a386", "#b0709a", "#5f4c96", "#2f2f78"] };
const jadis: Mood = { L: { ...foyer.L, lit: [1.42, 1.22, 0.78], shade: [0.5, 0.39, 0.26], charTint: [1.0, 0.93, 0.76] }, sat: 0.8, grade: GRADES.golden };
const classe: Mood = { L: { ...D, lit: [1.5, 1.46, 1.36], shade: [0.52, 0.5, 0.56], lift: [0.05, 0.05, 0.08], sideK: 0.88, fogNear: 60, fogFar: 260, fog: "#e8e8e0", charTint: [1, 0.98, 0.95] }, sat: 1.12 };
const aube: Mood = { L: { ...D, lit: [1.5, 1.2, 1.06], shade: [0.52, 0.5, 0.78], lift: [0.05, 0.05, 0.11], sideK: 0.86, fogNear: 28, fogFar: 95, fog: "#f0b8a8", charTint: [1.0, 0.95, 0.92], charShade: 0.92 }, sat: 1.12, sky: ["#ffd7a0", "#ffb796", "#e896a8", "#9a86c8", "#5f74c4"] };

// ---------------- plans ----------------
const HX = 40, PX = 80, CX = 120, MX = 160, EX = 200;
type Def = Omit<Shot, "a" | "b">;
const ID = new Map<Shot, string>(); const SHOTS: Shot[] = [];
const plan = (id: string, a: number, d: Def) => { const s: Shot = { a: F(a), b: END, ...d }; if (SHOTS.length) SHOTS[SHOTS.length - 1].b = s.a; SHOTS.push(s); ID.set(s, id); };
const mv = (p0: V3, l0: V3, f0: number, p1: V3, l1: V3 = l0, f1 = f0): Def => ({ from: { pos: p0, look: l0, fov: f0 }, to: { pos: p1, look: l1, fov: f1 } });
const COUPS = [0.16, 0.56, 0.96]; // le poing frappe
plan("cogne", 0, { ...mv([0.12, 1.5, FACADE + 0.35], [0.0, 1.62, -1.9], 48, [0.02, 1.62, FACADE + 0.75], [0, 1.72, -1.9], 44), kicks: COUPS.map(F), capY: 1480 });
plan("ouvre", T.par - 0.12, { ...mv([0.5, 1.7, 1.0], [-0.02, 1.35, FACADE], 41, [0.2, 1.6, 0.0], [0, 1.3, FACADE], 40), capY: 1440 });
plan("village", T.arr - 0.08, { ...mv([1.6, 7.6, 17.5], [0, 0.6, 3], 44, [1.0, 5.4, 14.6], [0, 0.7, 3], 44), capY: 1600 });
plan("defile", T.chq - 0.05, { ...mv([-0.8, 0.45, 9.0], [0.05, 1.35, 3], 48, [-0.6, 0.55, 8.4], [0.05, 1.4, 3], 48), capY: 1500 });
plan("soiree", T.moi - 0.08, { ...mv([HX + 0.9, 1.75, 4.7], [HX, 1.0, -0.8], 53, [HX + 0.35, 1.5, 3.7], [HX, 0.95, -0.8], 51) });
plan("dehors", T.deh - 0.06, mv([-0.9, 2.5, 3.0], [-1.45, 1.45, FACADE], 46, [-1.1, 2.2, 1.6], [-1.5, 1.4, FACADE], 45));
plan("poisson", T.ded - 0.05, { ...mv([HX + 0.5, 0.5, 2.0], [HX - 0.05, 0.55, 0.1], 38, [HX + 0.12, 0.62, 1.95], [HX - 0.2, 0.62, -0.3], 38), capY: 1500 });
plan("bam", T.sou - 0.06, { ...mv([HX - 0.5, 1.25, 2.9], [HX - 0.15, 0.95, -0.9], 42, [HX - 0.55, 1.05, 1.15], [HX - 0.36, 0.9, -0.9], 40), kicks: [F(T.bam), F(T.bam + 0.34)], capY: 1420 });
plan("entree", T.gea - 0.06, { ...mv([HX + 0.25, 0.75, 3.1], [HX, 1.25, -2.4], 48, [HX + 0.1, 0.62, 2.5], [HX, 1.4, -2.4], 50), kicks: [F(T.gea + 0.12)], capY: 1500 });
plan("masques", T.msq - 0.08, { from: { pos: [HX - 0.62, 1.55, 0.2], look: [HX - 0.6, 1.82, -1.9] }, path: (u) => { const k = ss((u - 0.38) / 0.3); return { pos: [HX - 0.62 + 1.24 * k, 1.5 - 0.1 * k, 0.25 + 0.1 * u], look: [HX - 0.6 + 1.2 * k, 1.8 - 0.5 * ss((u - 0.62) / 0.35), -1.9], fov: 40, roll: 0.05 - 0.1 * k }; }, capY: 1500 });
plan("couteau", T.main - 0.08, { ...mv([HX + 0.2, 1.25, 1.75], [HX, 1.38, -1.0], 44, [HX + 0.05, 1.3, 1.35], [HX - 0.02, 1.42, -1.0], 42), kicks: [F(T.cout + 0.25)], capY: 1530 });
plan("plonge", T.vite - 0.08, { from: { pos: [HX + 0.5, 1.2, 2.4], look: [HX, 0.9, -1.5] }, path: (_u, t) => { const k = ss(ramp(t, T.vite, T.pla + 0.1)); return { pos: [mix(HX - 0.1, HX + 1.15, k), 1.3, mix(2.4, 1.35, k)], look: [mix(HX + 0.1, HX + 1.85, k), 0.95, -2.0], fov: 48 }; }, kicks: [F(T.pla + 0.38)] });
plan("pleure", T.ple - 0.08, { ...mv([HX + 0.5, 0.65, 2.1], [HX + 0.05, 1.2, -1.3], 50, [HX + 0.35, 0.55, 1.6], [HX + 0.08, 1.28, -1.3], 50), kicks: [F(T.ici)], capY: 1530 });
plan("trouve", T.tro - 0.08, { ...mv([PX + 0.12, 0.98, -1.68], [PX, 1.0, 0.1], 46, [PX - 0.05, 0.95, -1.6], [PX, 1.08, 0.3], 48), kicks: [F(T.tro + 0.62)], capY: 1500 });
plan("carnet", T.alo - 0.08, { ...mv([HX + 0.6, 1.45, 2.7], [HX - 0.02, 1.12, -1.0], 48, [HX + 0.35, 1.35, 2.15], [HX, 1.18, -1.0], 47), capY: 1470 });
plan("page", T.bet - 0.08, { ...mv([HX, 1.55, 2.62], [HX, 1.42, 0], 41, [HX, 1.52, 2.45], [HX, 1.42, 0], 41), capY: 1600 });
plan("accuse", T.yuk - 0.08, { ...mv([HX + 0.3, 1.35, 0.55], [HX + 0.32, 1.62, -1.2], 46, [HX + 0.3, 1.4, 0.35], [HX + 0.32, 1.66, -1.2], 45), kicks: [F(T.yuk + 0.05)], capY: 1500 });
plan("chambre", T.joue - 0.06, { ...mv([CX + 0.75, 2.6, 2.9], [CX - 0.24, 0.85, -0.6], 45, [CX + 0.45, 2.2, 2.5], [CX - 0.24, 0.92, -0.6], 45), capY: 1600 });
plan("comment", T.mais - 0.08, { ...mv([HX - 0.45, 1.0, 1.35], [HX - 0.6, 0.92, -0.55], 32, [HX - 0.55, 0.98, 1.0], [HX - 0.6, 0.94, -0.55], 30), capY: 1530 });
plan("papi", T.papi - 0.08, { ...mv([HX - 0.45, 1.55, 3.0], [HX - 0.22, 1.15, -1.0], 50, [HX - 0.3, 1.5, 2.5], [HX - 0.2, 1.18, -1.0], 49), capY: 1520 });
plan("verse", T.sert - 0.05, { ...mv([HX + 0.05, 1.42, 1.3], [HX + 0.02, 1.34, -1.0], 42, [HX, 1.4, 1.0], [HX, 1.36, -1.0], 42), glide: 10, capY: 1600 });
plan("escalier", T.fait - 0.1, { ...mv([MX + 0.5, 0.7, 6.2], [MX, 2.3, -3], 54, [MX + 0.15, 1.0, 4.6], [MX, 2.6, -3.4], 50) });
plan("dieux", T.dieu - 0.05, { ...mv([MX - 0.35, 1.5, 1.9], [MX, 2.75, -3.2], 50, [MX, 1.7, 1.2], [MX, 2.8, -3.2], 48), glide: 12, capY: 1540 });
plan("cloque", T.nom - 0.08, { ...mv([HX + 0.75, 1.1, 2.2], [HX + 0.02, 0.82, -0.55], 44, [HX + 0.45, 1.05, 1.75], [HX, 0.85, -0.55], 42), kicks: [F(T.arra + 0.18)], capY: 1500 });
plan("colle", T.cel - 0.06, { ...mv([HX - 0.3, 2.7, 2.6], [HX, 0.55, -0.35], 44, [HX - 0.1, 2.45, 2.25], [HX, 0.6, -0.4], 44), capY: 1540 });
plan("voisin", T.sous - 0.08, { ...mv([-0.6, 1.6, 7.0], [0.05, 1.72, 3.6], 42, [-0.25, 1.66, 6.3], [0.05, 1.8, 3.6], 41), kicks: [F(T.vois + 0.1)], capY: 1480 });
plan("espion", T.voi - 0.08, { ...mv([0.7, 1.6, 0.7], [1.62, 1.5, FACADE], 45, [1.0, 1.55, 0.1], [1.66, 1.5, FACADE], 45), capY: 1480 });
plan("promets", T.pro - 0.08, { ...mv([HX + 0.35, 1.95, -3.35], [HX, 0.75, 0.8], 50, [HX + 0.1, 1.8, -3.1], [HX, 0.75, 0.9], 48), capY: 1540 });
plan("partent", T.rep - 0.06, { ...mv([-0.35, 1.72, FACADE + 0.45], [0.05, 1.15, 3], 50, [-0.15, 1.62, FACADE + 0.75], [0.05, 1.12, 4], 47), capY: 1600 });
plan("paille", T.pai - 0.08, { ...mv([HX - 1.0, 0.3, 2.95], [HX - 1.0, 0.72, 1.3], 48, [HX - 1.05, 0.5, 2.9], [HX - 1.02, 0.86, 1.3], 46), capY: 1560 });
plan("bonheur", T.porte - 0.5, { ...mv([HX + 0.3, 1.5, 3.1], [HX, 1.2, -0.9], 45, [HX + 0.1, 1.4, 2.55], [HX, 1.22, -0.9], 44), capY: 1500 });
plan("examen", T.fou - 0.08, { from: { pos: [EX, 1.5, -3.0], look: [EX, 1.2, 1] }, path: (u) => ({ pos: [EX - 0.25 + 0.3 * u, 2.15 - 0.25 * u, -3.1 + 0.45 * u], look: [EX, 0.95, 1.1], fov: 50 - 2 * u }), kicks: [F(T.exi + 0.05)], capY: 1540 });
plan("prof", T.cou - 0.06, { ...mv([EX + 0.45, 1.75, 3.0], [EX - 0.05, 1.5, -3.3], 48, [EX + 0.25, 1.7, 2.3], [EX - 0.1, 1.52, -3.3], 47), capY: 1540 });
plan("copie", T.heu - 0.05, { ...mv([EX + 0.4, 1.85, -3.25], [EX + 0.03, 1.0, -1.0], 46, [EX + 0.25, 1.7, -3.1], [EX + 0.03, 1.04, -1.0], 45), capY: 1600 });
plan("ettoi", T.toi - 0.08, { ...mv([0.12, 1.4, 6.5], [0.02, 1.62, 3.6], 44, [0, 1.5, 5.85], [0, 1.66, 3.6], 43), kicks: [F(T.toi + 0.06)], capY: 1480 });
plan("com", T.com - 0.42, { ...mv([0.7, 1.5, 7.6], [0, 1.2, 3.3], 46, [0.45, 1.45, 7.0], [0, 1.22, 3.3], 45), capY: 1520 });
plan("abo", T.abo - 0.08, { ...mv([0.35, 1.5, 6.8], [0, 1.25, 3.3], 46, [0.1, 2.0, 8.6], [0, 1.45, 3.3], 48), glide: 12, capY: 1520 });
export const PLANS = SHOTS.map((s) => [ID.get(s)!, s.a, s.b] as const);

// ---------------- dessins 2D ----------------
const TI = '"Titre","Arial Black",sans-serif';
const page = (n: number) => (p: Pen) => { // la page du carnet : trois bêtises
  const g = p.g; p.poly([[40, 30], [860, 14], [872, 1060], [30, 1078]], "#fff4d8", 16); p.clip([[40, 30], [860, 14], [872, 1060], [30, 1078]], () => { for (let i = 0; i < 9; i++) p.stroke([[40, 250 + i * 98], [870, 246 + i * 98]], 4, "#d8c496"); p.stroke([[140, 20], [134, 1080]], 6, "#e89a8a"); });
  g.save(); g.translate(490, 125); g.rotate(-0.025); txt(g, "BÊTISES DE YUKI", 0, 0, 82, "#d8322c", TI); g.restore(); p.stroke([[180, 186], [810, 172]], 10, "#d8322c");
  const L: [string, (x: number, y: number) => void][] = [
    ["brocolis cachés", (x, y) => { p.poly([[x - 18, y + 10], [x + 18, y + 10], [x + 14, y + 74], [x - 14, y + 74]], "#a9cf6f", 8); for (const [a, b, r] of [[-38, 0, 32], [38, 0, 32], [0, -30, 42]] as const) p.ell(x + a, y + b, r, r * 0.9, "#4c9c46", 8); }],
    ["chambre en bazar", (x, y) => { p.poly([[x - 60, y + 60], [x - 20, y - 40], [x + 10, y + 60]], "#3f6fb5", 8); p.poly([[x - 10, y + 62], [x + 66, y + 62], [x + 56, y + 10], [x + 4, y + 6]], "#ff9f5a", 8); p.ell(x + 26, y - 26, 24, 24, "#ffd23d", 8); }],
    ["au lit à 3 h !", (x, y) => { p.ell(x, y + 14, 60, 60, "#ffffff", 10); p.stroke([[x, y + 14], [x, y - 28]], 9); p.stroke([[x, y + 14], [x + 30, y + 14]], 11); p.dot(x, y + 14, 8, "#d8322c"); }],
  ];
  L.slice(0, n).forEach(([s, d], i) => { const y = 300 + i * 225; d(222, y); txt(g, s, 306, y + 14, 60, INK, TI, "left"); p.stroke([[306, y + 64], [306 + s.length * 30, y + 57]], 7, "#e88a5a"); });
  for (const s of [-1, 1]) for (let i = 0; i < 1; i++) p.ell(450 + s * 418, 640, 46, 74, "#f0bd92", 14);
};
const grandCouteau = (refl: boolean) => (p: Pen) => { // couteau géant, le visage de Yuki se reflète dans la lame
  couteauDessin(p, 290, 780, 0.1, 2.55, true);
  if (refl) { const x = 330, y = 505; p.g.save(); p.g.globalAlpha = 0.9; p.poly([[x - 66, y - 20], [x + 66, y - 20], [x + 78, y + 96], [x + 30, y + 100], [x - 30, y + 100], [x - 78, y + 96]], "#2a1a14", 7); p.ell(x, y, 62, 58, "#ffe2c2", 7); p.poly(lisse([[x - 62, y - 6], [x - 50, y - 58], [x, y - 74], [x + 50, y - 58], [x + 62, y - 6], [x + 30, y - 28], [x - 30, y - 28]]), "#2a1a14", 6); for (const s of [-1, 1]) { p.ell(x + s * 23, y + 4, 16, 17, "#ffffff", 5); p.dot(x + s * 23, y + 6, 5); } p.ell(x, y + 36, 11, 13, "#5a1e28", 4); p.g.restore(); }
};
const larmes = (k: number) => (p: Pen) => { for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const u = (k + i / 3) % 1; p.ell(150 + s * (40 + 70 * u), 90 + 150 * u * u - 40 * u, 13, 17, "#8fd3ff", 6); } };
const cloque = (e: number) => (p: Pen) => { p.ell(150, 150, 78 * (1 + 0.06 * Math.sin(e * 6.3)), 64, "#ff8a7a", 11); p.ell(125, 128, 22, 13, "#ffd0c4", 0); };
const zzz = (k: number) => (p: Pen) => [[70, 230, 74], [150, 150, 100], [232, 62, 124]].forEach(([x, y, s], i) => { txt(p.g, "Z", x + 5, y + 6 + 8 * Math.sin(k * 6.3 + i), s, INK, TI); txt(p.g, "Z", x, y + 8 * Math.sin(k * 6.3 + i), s, "#ffffff", TI); });
const etoile = (p: Pen) => p.poly([[60, 4], [72, 46], [116, 60], [72, 74], [60, 116], [48, 74], [4, 60], [48, 46]], "#fff3b0", 7);
const rayons = (a: number) => (p: Pen) => { for (let i = 0; i < 14; i++) { const t = a + (i * 6.283) / 14; p.poly([[500, 500], [500 + 700 * Math.cos(t - 0.1), 500 + 700 * Math.sin(t - 0.1)], [500 + 700 * Math.cos(t + 0.1), 500 + 700 * Math.sin(t + 0.1)]], "#ffe9a0", 0); } };
const gerbe = (p: Pen) => { for (let i = 0; i < 13; i++) { const u = i / 12 - 0.5; p.line([[150 + u * 40, 250], [150 + u * 60, 150], [150 + u * 230, 30 + Math.abs(u) * 60]], i % 2 ? "#e3b75c" : "#f6dc93", 9); } p.line([[118, 168], [182, 168]], "#d8322c", 20); };
const bandeau = (p: Pen) => { p.line([[24, 78], [90, 56], [200, 48], [310, 56], [376, 78]], "#e3b75c", 26); for (let i = 0; i < 11; i++) p.stroke([[44 + i * 32, 70 - 16 * Math.sin((i / 10) * 3.14)], [58 + i * 32, 48 - 14 * Math.sin((i / 10) * 3.14)]], 6, "#b98534"); p.line([[330, 60], [366, 20]], "#f6dc93", 10); p.line([[326, 58], [392, 38]], "#e3b75c", 10); p.line([[70, 60], [40, 18]], "#f6dc93", 10); };
const console_ = (p: Pen) => { p.poly(lisse([[30, 60], [150, 44], [270, 60], [284, 150], [230, 176], [70, 176], [16, 150]]), "#f58aa6", 12); p.poly([[92, 68], [208, 68], [208, 148], [92, 148]], "#9af0ff", 8); p.dot(60, 108, 13); p.dot(240, 96, 10, "#ffd23d"); p.dot(248, 128, 10, "#3f6fb5"); };
const reveil = (p: Pen) => { for (const s of [-1, 1]) p.ell(200 + s * 92, 74, 46, 36, "#ffd23d", 14); p.poly([[30, 90], [370, 90], [370, 300], [30, 300]], "#d8322c", 16); p.poly([[56, 116], [344, 116], [344, 274], [56, 274]], "#1f1a2e", 8); txt(p.g, "3:00", 200, 200, 118, "#7dff8a", TI); for (const s of [-1, 1]) p.line([[200 + s * 120, 300], [200 + s * 140, 330]], INK, 14); };
const tokkuri = (p: Pen) => { p.g.save(); p.g.translate(170, 150); p.g.rotate(-2.05); p.poly(lisse([[-18, -120], [18, -120], [22, -62], [62, -10], [66, 70], [40, 110], [-40, 110], [-66, 70], [-62, -10], [-22, -62]]), "#f3efe6", 12); p.g.rotate(0); p.g.rotate(2.05); txt(p.g, "酒", -34, 18, 74, "#2e6e8e", JP); p.g.restore(); };
const coupe = (plein: number) => (p: Pen) => { p.poly(lisse([[30, 70], [370, 70], [330, 190], [250, 236], [150, 236], [70, 190]]), "#d8322c", 15); p.ell(200, 72, 168, 40, "#a5241f", 13); if (plein > 0.03) p.ell(200, 78, 40 + 112 * plein, 8 + 22 * plein, "#fff6dc", 5); };
const filet = (k: number) => (p: Pen) => { p.line([[60, 10], [56 + 4 * Math.sin(k * 6.3), 120], [60, 290]], "#fff6dc", 22); };
const carnetVide = (k: number) => (p: Pen) => { carnetDessin(p, 200, 150, 1.5); txt(p.g, "?", 95, 150, 130 + 14 * Math.sin(k * 6.3), "#d8322c", TI); };
const chat = (peur: number) => (p: Pen) => { const c = "#f0a050"; if (peur > 0.5) { p.poly([[70, 270], [60, 180], [90, 110], [120, 70], [150, 100], [180, 66], [205, 96], [240, 110], [246, 190], [232, 270]], c, 11); p.line([[62, 220], [30, 130], [44, 50]], c, 40); } else { p.ell(150, 200, 116, 72, c, 11); p.line([[44, 214], [30, 160], [70, 140]], c, 22); }
  const hx = peur > 0.5 ? 205 : 212, hy = peur > 0.5 ? 120 : 160; p.ell(hx, hy, 58, 50, c, 11); for (const s of [-1, 1]) p.poly([[hx + s * 46, hy - 26], [hx + s * 40, hy - 84], [hx + s * 6, hy - 46]], c, 9); if (peur > 0.5) { for (const s of [-1, 1]) { p.ell(hx + s * 21, hy - 2, 16, 17, "#ffffff", 6); p.dot(hx + s * 21, hy, 5); } p.ell(hx, hy + 28, 10, 11, "#5a1e28", 4); } else { for (const s of [-1, 1]) p.arc(hx + s * 21, hy + 2, 11, 7, 20, 160, 7); p.ell(hx, hy + 17, 6, 5, "#ff7a8a", 0); } };
const ombreYuki = (k: number) => (p: Pen) => { const c = "#5a3524"; p.ell(150, 120, 62, 58, c, 0); p.poly([[88, 110], [212, 110], [222, 214], [182, 218], [176, 150], [124, 150], [118, 218], [78, 214]], c, 0); p.poly([[132, 170], [168, 170], [168, 214], [132, 214]], c, 0); p.poly([[70, 300], [86, 210], [214, 210], [230, 300]], c, 0); p.poly([[104, 214 + 5 * k], [196, 214 + 5 * k], [196, 262 + 5 * k], [104, 262 + 5 * k]], "#8af0ff", 6); };
const bulleMain = (s: string) => (p: Pen) => { p.poly(lisse([[30, 60], [130, 20], [330, 16], [470, 60], [480, 150], [420, 200], [200, 210], [150, 262], [140, 206], [40, 160]]), "#ffffff", 12); txt(p.g, s, 252, 116, 78, "#d8322c", TI); };

// ---------------- monde ----------------
const build = (root: THREE.Group) => {
  const V = village(root, 0), H = maisonIrori(root, HX), P = placard(root, PX); chambreNuit(root, CX); const M = montagne(root, MX); const S = salleExamen(root, EX);
  // brins de paille tombés sur les tatamis
  const R = rng(17), brin = rod([-0.09, 0, 0], [0.09, 0, 0], 0.009, 5);
  const brins = instances(brin, mat("brin", { color: "#ffffff" }), Array.from({ length: 130 }, (_, i) => { const pres = i < 60; const x = pres ? HX - 1.05 + (R() - 0.5) * 1.5 : HX + (R() - 0.5) * 3.4, z = pres ? 1.75 + (R() - 0.5) * 1.3 : -1.7 + R() * 1.2; return M4(x, 0.02 + R() * 0.02, z, 1 + R(), R() * 6.28); }), root, ["#e3b75c", "#f6dc93", "#c9973c"]);
  const vol = instances(brin, mat("brinv", { color: "#ffffff" }), Array.from({ length: 46 }, () => M4(0, -9, 0)), root, ["#e3b75c", "#f6dc93", "#c9973c"]), m4 = new THREE.Matrix4(), qe = new THREE.Euler(), qq = new THREE.Quaternion(), un = new THREE.Vector3(1, 1, 1), pv = new THREE.Vector3();
  const pluie = (cx: number, z: number, t: number, l = 1.6, h = 2.1) => { for (let i = 0; i < 46; i++) { const a = Math.sin(i * 12.99) * 43758.5, u = a - Math.floor(a), b = Math.sin(i * 78.2) * 12578.1, w = b - Math.floor(b), y = h - ((t * (0.55 + 0.5 * w) + u * h) % h); pv.set(cx + (w - 0.5) * l + 0.1 * Math.sin(t * 3 + i), y, z + (u - 0.5) * 0.9); qe.set(t * 2 + i, t * 1.5 + i * 2, t * 2.4 + i); m4.compose(pv, qq.setFromEuler(qe), un); vol.setMatrixAt(i, m4); } vol.instanceMatrix.needsUpdate = true; };
  const cl = (f: number, s: number) => { const c = (f + s * 37) % 83; return c < 4 ? [0.5, 1, 1, 0.5][c] : 0; };

  return (t: number, f: number, api: Stage, s: Shot) => {
    const id = ID.get(s)!, u = (f - s.a) / Math.max(1, s.b - s.a), bt = (a: number, c: number) => t >= a && t < c;
    const N = (o: NamOpts, x: number, z: number, e: { y?: number; scale?: number; mirror?: boolean; roll?: number } = {}) => api.person({ ...nam({ sway: Math.sin(t * 4 + x), cligne: cl(f, Math.round(x * 3)) > 0, ...o }), x, z, scale: 1.12, ...e });
    const Q = (o: Outfit, okey: string, seed: number, x: number, z: number, fr: FrontOpts, e: { y?: number; scale?: number; dir?: [number, number]; side?: SideOpts; view?: "front" | "side"; roll?: number } = {}) => api.person({ o, okey, x, z, y: e.y, scale: e.scale, roll: e.roll, seed, dir: e.dir, view: e.view ?? "front", front: { blink: cl(f, seed), ...fr }, side: e.side });
    const Y = (x: number, z: number, expr: Expr, fr: FrontOpts = {}, e = {}) => Q(BONNET, "yuki", 2, x, z, { expr, mode: "stand", ...fr }, e);
    const C = (key: string, draw: (p: Pen) => void, x: number, y: number, z: number, W: number, H2: number, w = 300, h = 300, e: { roll?: number; soft?: boolean; top?: boolean; opacity?: number } = {}) => { if (W > 0.004) api.card({ key, w, h, draw, x, y, z, W, H: H2, ...e }); };
    const puff = (k0: number, x: number, y: number, z: number, W: number, d = 0.5) => { if (bt(k0, k0 + d)) C("puff" + Math.floor(((t - k0) / d) * 14), (p) => fxPuff(p, (t - k0) / d), x, y, z, W, W, 300, 300, { soft: true }); };
    const burst = (k0: number, x: number, y: number, z: number, W: number, d = 0.4) => { if (bt(k0, k0 + d)) C("burst" + Math.floor(((t - k0) / d) * 12), (p) => fxBurst(p, (t - k0) / d), x, y, z, W, W, 500, 500); };
    const parle = (a: number, c: number) => (bt(a, c) ? 0.45 + 0.45 * Math.abs(Math.sin(t * 13)) : 0.1);
    // ---- décor vivant
    V.flocons.move(t); M.flocons.move(t, 0.15); V.flocons.im.visible = s.from.pos[0] < 20; M.flocons.im.visible = id === "escalier" || id === "dieux";
    const ouvert = id === "ouvre" ? ss(ramp(t, T.par - 0.05, T.par + 0.3)) : ["partent"].includes(id) ? 1 : 0; V.ouvre(ouvert);
    const apres = t >= T.gea; brins.visible = apres && !["cloque", "colle"].includes(id); vol.visible = ["entree", "masques", "couteau", "carnet"].includes(id); if (vol.visible) pluie(id === "carnet" ? HX + 0.35 : HX, id === "carnet" ? -0.7 : -1.6, t, 2.4);
    H.ouvre(id === "entree" ? pop(ramp(t, T.gea - 0.02, T.gea + 0.16)) : ["masques", "couteau", "pleure", "carnet", "accuse", "promets"].includes(id) ? 1 : id === "bam" && t > T.bam ? 0.05 * Math.abs(Math.sin(t * 40)) : 0);
    H.placard(id === "plonge" ? ss(ramp(t, T.vite - 0.05, T.vite + 0.3)) * (1 - ss(ramp(t, T.pla + 0.2, T.pla + 0.38))) : 0);
    const sec = id === "bam" && t > T.bam ? Math.exp(-(t - T.bam) * 1.4) : id === "entree" ? 0.4 : 0; H.marmite.rotation.z = 0.02 * Math.sin(t * 1.6) + 0.3 * sec * Math.sin((t - T.bam) * 9); H.poissons.position.y = 0.05 * sec * Math.abs(Math.sin(t * 24));
    H.poissons.visible = ["soiree", "poisson", "bam", "colle", "promets"].includes(id); H.marmite.visible = id === "soiree" || id === "bam"; H.marmite.position.set(HX + (id === "bam" ? 0.42 : 0.02), 3.62, 0.3);
    H.braises.forEach((m, i) => m.scale.setScalar(1 + 0.14 * Math.sin(t * 7 + i * 1.7)));
    // ---- famille autour du foyer
    const famille = (em: Expr, ep: Expr, ek: Expr, o: { kArms?: FrontOpts["arms"]; mArms?: FrontOpts["arms"]; papi?: boolean; kenta?: boolean; mamie?: boolean } = {}) => {
      if (o.mamie !== false) Q(MAMIE, "mamie", 21, HX - 0.98, -0.5, { expr: em, mode: "sit", arms: o.mArms, armK: t * 2, headTilt: 3 * Math.sin(t * 2) });
      if (o.papi !== false) Q(PAPI, "papi", 22, HX + 1.0, -0.5, { expr: ep, mode: "sit", headTilt: 3 * Math.sin(t * 1.7 + 1) });
      if (o.kenta !== false) Q(KENTA, "kenta", 23, HX + 0.45, -0.95, { expr: ek, mode: "sit", arms: o.kArms, armK: t * 3, headTilt: 5 * Math.sin(t * 3) });
    };
    const fumee = (n = 3) => { for (let i = 0; i < n; i++) { const k = (t * 0.45 + i / n) % 1; C("fum" + i, (p) => { const g = p.g.createRadialGradient(150, 150, 10, 150, 150, 140); g.addColorStop(0, "rgba(255,255,255,0.7)"); g.addColorStop(1, "rgba(255,255,255,0)"); p.g.fillStyle = g; p.g.fillRect(0, 0, 300, 300); }, HX + 0.1 * Math.sin(k * 6 + i), 0.45 + k * 0.95, 0.3, 0.16 + 0.24 * k, 0.16 + 0.24 * k, 300, 300, { soft: true, opacity: 0.32 * Math.sin(k * Math.PI) }); } };
    const chatC = (x: number, z: number, peur_: boolean) => C("chat" + +peur_, chat(+peur_), x, peur_ ? 0.28 + 0.1 * Math.abs(Math.sin(t * 16)) : 0.2, z, 0.5, 0.5);

    switch (id) {
      case "cogne": { // le démon cogne à la porte (la caméra EST la porte)
        const e = COUPS.map((c) => t - c), k = Math.max(0, ...e.map((x) => (x > -0.16 && x <= 0 ? (x + 0.16) / 0.16 : x > 0 && x < 0.2 ? 1 - x / 0.2 : 0)));
        N({ c: "rouge", expr: "crie", bouche: 0.35 + 0.6 * k, bras: "cogne", k, tilt: -3 + 6 * k, cligne: false }, 0.02, -1.95 - 0.28 * k, { scale: 1.1 });
        N({ c: "bleu", expr: "crie", bouche: parle(0, 9), bras: "couteau", k: t * 1.2, cligne: false }, 1.05, 0.2); COUPS.forEach((c) => burst(c, -0.12, 1.35, -3.1, 0.75, 0.24));
        break; }
      case "ouvre": {
        const k = ss(ramp(t, T.par + 0.05, T.par + 0.4)), h = 0.06 * Math.abs(Math.sin(t * 9));
        Q(MAMIE, "mamie", 21, -0.36, FACADE - 0.35, { expr: "laugh", mode: "stand", arms: "up", armK: t * 2.2 }, { y: h * k }); Q(PAPI, "papi", 22, 0.42, FACADE - 0.6, { expr: "grin", mode: "stand", wave: Math.sin(t * 12) }, { y: 0.06 * Math.abs(Math.cos(t * 9)) * k });
        N({ c: "rouge", dos: true, bras: "repos", tilt: 4 * Math.sin(t * 5) }, -1.02, -3.0, { scale: 1.04 }); N({ c: "bleu", dos: true, bras: "couteau", k: t }, 1.12, -2.8, { scale: 1.04, mirror: false });
        break; }
      case "village": case "defile": {
        const v = id === "village"; for (let i = 0; i < 6; i++) { const z = (v ? 0.5 : -1.2) + i * 1.75 + (t - T.arr) * 0.9 - (v ? 0 : 1.1), x = (i % 2 ? 0.62 : -0.58), last = 5 - i; if (z > (v ? 7.6 : 4.5)) continue; N({ c: (["rouge", "bleu", "vert"] as const)[i % 3], expr: "crie", bouche: 0.3 + 0.5 * Math.abs(Math.sin(t * 6 + i)), bras: last % 3 === 0 ? "couteau" : last % 3 === 1 ? "salut" : "repos", k: t + i * 0.3, pas: t * 1.15 + i * 0.4 }, x, z); if (i % 2) C("lan", (p) => { p.line([[150, 10], [150, 60]], "#5a3b28", 10); p.poly(lisse([[90, 80], [210, 80], [226, 170], [200, 250], [100, 250], [74, 170]]), "#ffb14a", 12); txt(p.g, "祭", 150, 168, 92, "#c0281f", JP); }, x + 0.5, 0.95 + 0.03 * Math.sin(t * 7 + i), z + 0.12, 0.36, 0.36); }
        break; }
      case "soiree": famille("smile_closed", "smile", "grin", { kArms: "up" }); Y(HX - 0.42, -0.95, t < T.moi + 0.9 ? "laugh" : "grin", { mode: "sit", arms: t < T.moi + 1.2 ? "up" : "rub", armK: t * 2.4, headTilt: 5 * Math.sin(t * 4) }); fumee(); chatC(HX - 1.0, 1.0, false); break;
      case "dehors": { const k = pop(ramp(t, T.deh + 0.35, T.deh + 0.65)); N({ c: "rouge", expr: "fier", bras: "repos", look: 0.8, cligne: false }, -2.12, -3.1, { y: -1.75 + 1.12 * k, roll: 0.08 * k }); for (const [x, q] of [[-2.66, 0], [-2.1, 1]] as const) C("omb" + q + (Math.floor(t * 3) % 2), ombreYuki(Math.floor(t * 3) % 2), x, 1.35, FACADE + 0.12, 0.62, 0.68, 300, 320, { soft: true, opacity: 0.55 }); break; }
      case "poisson": { const m = Math.floor(t * 5) % 2; famille("smile_closed", "smile", "lick", { papi: false, mamie: false }); Y(HX - 0.4, -0.85, t < T.ded + 0.9 ? "lick" : "wow", { mode: "sit", arms: "rub", armK: t * 3, headTilt: -6 + 3 * m, look: 0.3 }); fumee(5); break; }
      case "bam": { const c = t > T.bam - 0.02; const j = c ? 0.13 * Math.abs(Math.sin((t - T.bam) * 11)) * Math.exp(-(t - T.bam) * 1.1) : 0; famille(c ? "smile" : "smile_closed", "smile", c ? "shock" : "grin", { papi: false }); Y(HX - 0.42, -0.95, c ? "shock" : "lick", { mode: "sit", arms: c ? "cheeks" : "rub", armK: t * 3, headTilt: c ? 7 * Math.sin(t * 30) * Math.exp(-(t - T.bam) * 2) : 0 }, { y: j }); burst(T.bam, HX + 0.1, 1.55, -1.4, 1.5, 0.35); fumee(2); break; }
      case "entree": { const k = ss(ramp(t, T.gea - 0.05, T.gea + 0.75)); famille("smile_closed", "grin", "shock", { kArms: "cheeks" }); N({ c: "rouge", expr: "crie", bouche: 0.9, bras: "couteau", k: t * 1.3, pas: k < 1 ? t * 2 : undefined }, HX - 0.52, mix(-4.4, -1.75, k)); N({ c: "bleu", expr: "crie", bouche: 0.4 + 0.5 * Math.abs(Math.sin(t * 9)), bras: "salut", k: t * 1.6, pas: k < 1 ? t * 2 + 0.3 : undefined }, HX + 0.62, mix(-4.7, -1.95, k)); Y(HX - 0.32, -0.95, "nervous", { mode: "sit", arms: "cheeks", armK: t * 4, look: 0.6 }, { y: -0.1 }); puff(T.gea, HX, 0.7, -2.2, 2.6, 0.6); break; }
      case "masques": N({ c: "rouge", expr: "crie", bouche: 0.4 + 0.5 * Math.abs(Math.sin(t * 9)), bras: "repos", tilt: 4 * Math.sin(t * 5), cligne: false }, HX - 0.6, -1.9); N({ c: "bleu", expr: "crie", bouche: 0.3 + 0.4 * Math.abs(Math.sin(t * 7)), bras: "repos", tilt: 5 * Math.sin(t * 6), sway: 1.6 * Math.sin(t * 7), cligne: false }, HX + 0.62, -1.9); break;
      case "couteau": { const k = pop(ramp(t, T.main + 0.1, T.main + 0.5)); N({ c: "rouge", expr: "crie", bouche: 0.5 + 0.4 * Math.abs(Math.sin(t * 8)), bras: "repos", cligne: false }, HX - 0.28, -1.45); C("gc" + +(t > T.cout), grandCouteau(t > T.cout - 0.1), HX + mix(1.3, 0.1, k), 1.35, 0.0, 0.78, 1.18, 600, 900, { roll: mix(-1.2, 0.06, k) + 0.05 * Math.sin(t * 6) }); if (t > T.cout + 0.2) { const q = ramp(t, T.cout + 0.2, T.cout + 0.75); C("eti", etoile, HX + 0.14, 1.7, 0.12, 0.3 * Math.sin(q * Math.PI), 0.3 * Math.sin(q * Math.PI), 120, 120, { roll: q * 2 }); } break; }
      case "plonge": { const k = ss(ramp(t, T.vite - 0.02, T.pla + 0.12)), fin = t > T.pla + 0.22; if (!fin) Y(mix(HX - 0.5, HX + 1.55, k), mix(-1.0, -2.2, k), "shock", {}, { view: "side", dir: [1, 0], roll: -0.28 * ss(ramp(t, T.pla - 0.15, T.pla + 0.1)), y: 0.16 * Math.sin(Math.PI * ramp(t, T.pla - 0.2, T.pla + 0.2)), side: { expr: "shock", mode: "march", phase: t * 3.2, stride: 1.1 } }); if (t < T.pla - 0.3) N({ c: "rouge", expr: "crie", bouche: 0.6, bras: "couteau", k: t }, HX - 0.75, -1.9); puff(T.pla + 0.3, HX + 1.6, 0.6, -2.2, 1.6, 0.5); if (fin) C("dep", (p) => p.poly([[20, 40], [250, 20], [270, 150], [150, 170], [40, 280]], "#ffc928", 11), HX + 1.98, 0.12, -2.34, 0.2, 0.2, 300, 300); break; }
      case "pleure": { const b = parle(T.ple, T.tro - 0.15); Q(MAMIE, "mamie", 21, HX - 0.82, -0.25, { expr: "smile_closed", mode: "sit", facing: 1, look: 0.8 }); Q(KENTA, "kenta", 23, HX + 0.36, -0.35, { expr: "pained", mode: "sit", arms: "cheeks", headTilt: 5 * Math.sin(t * 16) }, { y: 0.05 }); C("lar" + Math.floor(((t * 1.6) % 1) * 10), larmes(Math.floor(((t * 1.6) % 1) * 10) / 10), HX + 0.36, 0.86, -0.25, 0.62, 0.62); N({ c: "rouge", expr: "crie", bouche: b, bras: "couteau", k: t * 1.1, tilt: 7 + 3 * Math.sin(t * 4), look: 0.5, cligne: false }, HX - 0.1, -1.4, { scale: 1.2 }); N({ c: "bleu", expr: "fier", bras: "repos" }, HX + 0.95, -2.2); break; }
      case "trouve": { const o = T.tro + 0.55, k = pop(ramp(t, o, o + 0.16)); P.ouvre(ss(ramp(t, o - 0.02, o + 0.14))); Y(PX - (k > 0 ? 0.15 : 0), -0.1, k > 0 ? "shock" : t < T.tro + 0.25 ? "nervous" : "sly", { mode: "sit", arms: "cheeks", armK: t * 5, look: k > 0 ? 1 : 0.6 * Math.sin(t * 7), facing: k > 0 ? 1 : 0 }, { y: 0.02 + (k > 0 ? 0.05 * Math.abs(Math.sin(t * 18)) : 0) }); if (k > 0) N({ c: "rouge", expr: "crie", bouche: 0.8, bras: "repos", tilt: -8, cligne: false }, PX + 0.2, 1.0, { y: -0.3 + 0.12 * k, scale: 1.1 }); break; }
      case "carnet": { const k = t > T.car - 0.35; N({ c: "rouge", expr: k ? "fier" : "doux", bouche: 0.15, bras: "carnet", look: -0.6, tilt: -3 }, HX + 0.36, -1.0); N({ c: "bleu", expr: "fier", bras: "repos", look: -0.5 }, HX - 0.75, -2.2); Y(HX - 0.35, -0.45, k ? "shock" : "nervous", { mode: "sit", arms: k ? "cheeks" : "rub", armK: t * 4, facing: 1, look: 0.8 }); Q(MAMIE, "mamie", 21, HX - 1.12, -1.5, { expr: "smile", mode: "sit", facing: 1 }); if (k) burst(T.car - 0.3, HX + 0.42, 0.9, -0.6, 1.0); break; }
      case "page": { const n = t < T.bet + 0.35 ? 1 : t < T.bet + 0.95 ? 2 : 3; N({ c: "rouge", expr: "fier", bouche: 0.1, bras: "repos", look: 0, cligne: Math.sin(t * 5) > 0.93 }, HX + 0.02, -0.75, { y: 0.24, scale: 1.12 }); C("page" + n, page(n), HX, 1.33 + 0.01 * Math.sin(t * 5), 0.9, 0.62, 0.76, 900, 1100, { roll: 0.015 * Math.sin(t * 4) }); break; }
      case "accuse": N({ c: "rouge", expr: "crie", bouche: parle(T.yuk, T.joue), bras: "pointe", k: t * 2, tilt: 5, cligne: false }, HX + 0.32, -1.25, { scale: 1.18 }); N({ c: "bleu", expr: "crie", bouche: 0.4, bras: "repos" }, HX - 0.75, -2.1); break;
      case "chambre": { const h = t > T.h3 - 0.15, k = pop(ramp(t, T.h3 - 0.15, T.h3 + 0.12)); Y(CX, -0.5, h ? "dazed" : "grin", { mode: "sit", arms: "hold", headTilt: 4 * Math.sin(t * 7), look: 0 }, { y: 0.14 }); C("cons", console_, CX + 0.02 + 0.012 * Math.sin(t * 30), 0.58, -0.2, 0.36, 0.26, 300, 220); C("halo", (p) => { const g = p.g.createRadialGradient(150, 150, 10, 150, 150, 150); g.addColorStop(0, "rgba(150,240,255,0.7)"); g.addColorStop(1, "rgba(150,240,255,0)"); p.g.fillStyle = g; p.g.fillRect(0, 0, 300, 300); }, CX, 0.72, -0.15, 1.2, 1.2, 300, 300, { soft: true, opacity: 0.45 + 0.15 * Math.sin(t * 11) }); C("rev", reveil, CX + 0.33, 0.7 + (h ? 0.03 * Math.sin(t * 40) : 0), 0.35, 0.52 * (0.55 + 0.45 * k), 0.45 * (0.55 + 0.45 * k), 400, 345, { roll: h ? 0.1 * Math.sin(t * 38) : 0 }); C("mf", (p) => { criniere(p, 210, 230, 0.95, 0, false); masque(p, 210, 226, 0.94, { c: "rouge", expr: "fier", look: 0.8 }); }, CX - 0.82, 1.5 + 0.16 * k, -1.42, 0.8, 0.875, 420, 460); break; }
      case "comment": { const g = Math.sin(t * 9); Y(HX - 0.6, -0.55, t < T.mais + 0.7 ? "nervous" : "pained", { mode: "sit", arms: "cheeks", look: g > 0 ? 1 : -1, facing: 0, headTilt: 6 * Math.sin(t * 4.5) }); N({ c: "bleu", expr: "rit", bras: "repos" }, HX + 0.15, -2.0); for (let i = 0; i < 2; i++) { const k = (t * 1.3 + i * 0.5) % 1; C("gou", (p) => p.poly(lisse([[60, 8], [96, 78], [60, 112], [24, 78]]), "#8fd3ff", 9), HX - 0.6 + (i ? 0.31 : -0.31), 1.12 - 0.35 * k, -0.45, 0.07, 0.085, 120, 120); } break; }
      case "papi": case "verse": { const v = id === "verse", k = ss(ramp(t, T.papi, T.papi + 0.5)); N({ c: "rouge", expr: v || t > T.papi + 1.1 ? "rit" : "fier", bouche: v ? 0.3 : 0.15, bras: v ? "repos" : "coupe", look: 0.7, tilt: v ? 2 * Math.sin(t * 6) : 0 }, HX - (v ? 0.26 : 0.42), -1.15); Q(PAPI, "papi", 22, HX + mix(1.2, v ? 0.54 : 0.48, k), -1.0, { expr: "grin", mode: k < 1 ? "stroll" : "stand", phase: t * 1.4, arms: "hold", facing: -1, look: -0.8, tilt: -4 * k }); if (!v) { Y(HX - 0.72, -0.1, "flat", { mode: "sit", facing: 1, look: 1 }); C("bq", bulleMain("QUOI ?!"), HX - 0.55, 1.27, 0.0, 0.62 * pop(ramp(t, T.papi + 0.9, T.papi + 1.15)), 0.34 * pop(ramp(t, T.papi + 0.9, T.papi + 1.15)), 500, 275); C("tok", tokkuri, HX + mix(1.0, 0.24, k), 1.02, -0.85, 0.26, 0.26, 340, 340, { roll: 0.75 }); }
        else { const q = ramp(t, T.sert + 0.1, T.sake + 0.35); C("cp" + Math.round(q * 8), coupe(Math.round(q * 8) / 8), HX - 0.08, 0.98, -0.5, 0.42, 0.25, 400, 245); C("tok", tokkuri, HX + 0.076, 1.32 + 0.008 * Math.sin(t * 9), -0.52, 0.42, 0.42, 340, 340, { roll: 0.02 * Math.sin(t * 8) }); if (bt(T.sert + 0.05, T.sake + 0.42)) C("fil" + (Math.floor(t * 12) % 4), filet((Math.floor(t * 12) % 4) / 4), HX - 0.055, 1.165, -0.47, 0.07, 0.24, 120, 300); } break; }
      case "escalier": case "dieux": { const d = id === "dieux", y = (z: number) => Math.max(0, Math.floor(-z / MARCHE.d + 0.5) + 1) * MARCHE.h; const k = ss(ramp(t, T.fait, T.dieu + 0.3)), z1 = mix(-6.6, -3.35, k); const o: NamOpts = { expr: d ? "doux" : "fier", bouche: 0.15, bras: d && t > T.nama - 0.15 ? "salut" : "repos", k: t * 0.8, pas: k < 1 ? t * 1.2 : undefined };
        C("ray" + Math.round(t * 30), rayons(t * 0.35), MX, y(z1) + 1.5, z1 - 1.6, 9, 9, 1000, 1000, { soft: true, opacity: 0.42 * (0.4 + 0.6 * k) }); N({ ...o, c: "rouge" }, MX - 0.62, z1, { y: y(z1) }); N({ ...o, c: "bleu" }, MX + 0.62, z1, { y: y(z1), mirror: true }); for (let i = 0; i < 12; i++) { const q = (t * 0.5 + i * 0.31) % 1; C("et", etoile, MX + Math.sin(i * 2.3) * 1.7, y(z1) + 0.3 + q * 2.6, z1 + 0.5, 0.2 * Math.sin(q * Math.PI), 0.2 * Math.sin(q * Math.PI), 120, 120, { soft: true }); }
        if (d) { Y(MX - 0.36, -1.3, "wow", { arms: "up", armK: t * 1.5, facing: 1 }, { y: y(-1.3) - 0.2, scale: 0.8 }); } break; }
      case "cloque": case "colle": { const c2 = id === "colle", hop = T.arra + 0.16, pris = !c2 && t > hop; Q(FLEMME, "flem", 31, HX + 0.05, -0.55, { expr: pris ? "shock" : "smile_closed", mode: "sit", arms: pris ? "up" : c2 ? "rub" : undefined, armK: t * 3, headTilt: pris ? 6 * Math.sin(t * 25) : 13 + 4 * Math.sin(t * 2), blink: false }, { y: pris ? 0.12 * Math.abs(Math.sin((t - hop) * 9)) * Math.exp(-(t - hop)) : 0 }); if (!pris) { C("z" + Math.floor((t * 1.5) % 1 * 6), zzz(Math.floor((t * 1.5) % 1 * 6) / 6), HX + 0.52, c2 ? 0.95 : 1.32, -0.5, 0.42, 0.42); }
        for (const [i, dx, dy, w] of [[0, -0.18, 0.68, 0.13], [1, 0.17, 0.7, 0.14], [2, -0.02, 1.04, 0.1]] as const) { const q = !c2 && i === 1 && pris ? ramp(t, hop, hop + 0.8) : 0; C("clq" + (Math.floor(t * 6) % 3), cloque((Math.floor(t * 6) % 3) / 3), HX + 0.05 + dx + q * 1.1, dy + 0.12 + q * 1.3 - q * q * 0.6, -0.42 + 0.3 * q, w * 1.25 * (1 + q), w * 1.25 * (1 + q), 300, 300, { roll: q * 7 }); }
        if (!c2) { const kk = ss(ramp(t, T.nom + 0.35, T.arra)); N({ c: "bleu", expr: "crie", bouche: 0.35 + 0.4 * Math.abs(Math.sin(t * 7)), bras: "couteau", k: t }, HX - 0.55, mix(-2.4, -1.35, kk)); if (kk > 0) C("pc", (p) => couteauDessin(p, 170, 330, 0.0, 1.15, true), HX + mix(1.15, pris ? 0.62 : 0.42, kk), mix(1.3, 0.92, kk), -0.3, 0.36, 0.48, 330, 440, { roll: 1.15 + 0.35 * Math.sin(t * 20) * (pris ? 0 : 1) }); burst(hop, HX + 0.3, 0.86, -0.2, 0.8); } else { for (const [x, z, sd] of [[-0.95, 0.2, 32], [0.98, 0.1, 33]] as const) Q({ ...FLEMME, jacket: sd === 32 ? "#a8604a" : "#5f7a8a", hair: sd === 32 ? "#4a2f1e" : "#1c1820" }, "fl" + sd, sd, HX + x, z, { expr: "smile_closed", mode: "sit", headTilt: (sd === 32 ? 12 : -12) + 3 * Math.sin(t * 2 + sd), blink: false }); } fumee(3); break; }
      case "voisin": { const k = pop(ramp(t, T.vois - 0.28, T.vois + 0.02)); N({ c: "rouge", expr: "fier", bras: k > 0 || t > T.vois - 0.6 ? "masque" : "repos", leve: k, tilt: 3 * Math.sin(t * 5) }, 0, 3.6); if (k > 0) C("bv", bulleMain("SALUT !"), 0.27, 2.36, 3.8, 0.58 * k, 0.32 * k, 500, 275); break; }
      case "espion": { C("om" + (Math.floor(t * 5) % 2), ombreYuki(Math.floor(t * 5) % 2), 2.32, 1.42, FACADE + 0.12, 0.85, 0.94, 300, 320, { soft: true, opacity: 0.95 }); N({ c: "rouge", expr: "fier", bras: "carnet", leve: 1, look: 1, tilt: 6 + 2 * Math.sin(t * 6) }, 0.98, FACADE + 1.25, { scale: 1.04 }); C("h3" , (p) => { p.poly(lisse([[30, 60], [130, 24], [300, 24], [372, 80], [360, 170], [250, 206], [110, 200], [36, 150]]), "#ffffff", 12); txt(p.g, "3 H !", 200, 116, 90, INK, TI); }, 1.72, 2.14, FACADE + 1.8, 0.6 * pop(ramp(t, T.voi + 0.4, T.voi + 0.65)), 0.345 * pop(ramp(t, T.voi + 0.4, T.voi + 0.65)), 400, 230); break; }
      case "promets": { const b = ss(ramp(t, T.pro + 0.1, T.pro + 0.5)); N({ c: "rouge", dos: true, bras: "repos", tilt: 3 * Math.sin(t * 3) }, HX - 0.72, -1.55); N({ c: "bleu", dos: true, bras: "repos", tilt: -3 * Math.sin(t * 3) }, HX + 0.82, -1.5); Y(HX, 0.75, b > 0.5 ? "smile_closed" : "nervous", { mode: "sit", arms: "rub", armK: 0.25, headTilt: 9 * Math.sin(b * Math.PI) }, { y: 0.05 - 0.06 * Math.sin(b * Math.PI) }); Q(KENTA, "kenta", 23, HX - 0.78, 1.35, { expr: "smile_closed", mode: "sit", arms: "rub", armK: 0.25 }); Q(MAMIE, "mamie", 21, HX + 0.85, 1.5, { expr: "proud", mode: "sit" }); break; }
      case "partent": { const k = t - T.rep; N({ c: "rouge", dos: true, bras: "repos", pas: t * 1.2, tilt: 3 * Math.sin(t * 7) }, -0.62, -0.9 + k * 1.5); N({ c: "bleu", dos: true, bras: "salut", k: t * 1.4, pas: t * 1.2 + 0.4 }, 0.62, -0.3 + k * 1.5); Y(0.02, -2.6, t < T.rep + 0.9 ? "relief_open" : "relief", { arms: "hips", headTilt: 4 * Math.sin(t * 3) }, { y: -0.27 }); break; }
      case "paille": { const k = ss(ramp(t, T.pai + 0.3, T.pai + 0.8)); Y(HX - 1.12, 1.15, k > 0.5 ? "wow" : "smile", { mode: "sit", arms: k > 0.4 ? "up" : "hold", armK: 0.2, look: k > 0.5 ? 0.7 : 0 }, { y: 0.02 }); C("ger", gerbe, HX - 1.0 + 0.24 * k, mix(0.55, 0.98, k), 1.32, 0.32, 0.32, 300, 300, { roll: 0.25 * Math.sin(t * 5) }); if (k > 0) for (let i = 0; i < 7; i++) { const q = (t * 0.9 + i * 0.29) % 1; C("et", etoile, HX - 0.62 + 0.34 * Math.sin(i * 2.4), 1.0 + q * 0.6, 1.36, 0.12 * Math.sin(q * Math.PI), 0.12 * Math.sin(q * Math.PI), 120, 120, { soft: true }); } break; }
      case "bonheur": { const h = 0.05 * Math.abs(Math.sin(t * 8)); Q(MAMIE, "mamie", 21, HX - 0.62, -1.05, { expr: "laugh", mode: "stand", arms: "hips" }); Q(KENTA, "kenta", 23, HX + 0.55, -0.75, { expr: "laugh", mode: "stand", arms: "up", armK: t * 2 }, { y: h * 1.6 }); Y(HX - 0.05, -0.85, "proud", { arms: "hips", headTilt: -4 }, { y: h }); C("ban", bandeau, HX - 0.05 + 0.02, 1.585 + h, -0.72, 0.5, 0.14, 400, 110, { roll: 0.05 }); C("ban", bandeau, HX - 0.62, 1.585, -0.92, 0.5, 0.14, 400, 110); C("ban", bandeau, HX + 0.55, 1.21 + h * 1.6, -0.62, 0.48, 0.135, 400, 110); for (let i = 0; i < 10; i++) { const q = (t * 0.8 + i * 0.27) % 1; C("et", etoile, HX + 0.95 * Math.sin(i * 2.1), 1.2 + q * 0.9, -0.5, 0.15 * Math.sin(q * Math.PI), 0.15 * Math.sin(q * Math.PI), 120, 120, { soft: true }); } break; }
      case "examen": case "copie": case "prof": { const pr = id === "prof", co = id === "copie";
        S.P.forEach(([x, z], i) => { if (pr && (z > 0 || i === 0)) return; const yk = i === 1; if (yk) { Y(x, z + 0.1, co ? (t > T.heu + 1.0 ? "dazed" : "nervous") : pr ? "dazed" : t < T.exi ? "nervous" : "shock", { mode: "sit", arms: "hold", look: co ? 0.8 * Math.sin(t * 6) : 0, headTilt: 4 * Math.sin(t * 5) }, { y: 0.4 }); return; } const o: NamOpts = { c: (["rouge", "bleu", "vert"] as const)[(i + (i > 2 ? 1 : 0)) % 3], expr: "fier", bouche: 0.12, bras: "crayon", k: t * 1.6 + i * 0.37, assis: true, look: co && i === 0 ? 1 : 0, tilt: co && i === 0 ? 9 : 0, dos: pr }; N(o, x, z + 0.14, { y: 0.12, scale: 0.92 }); });
        if (pr) { N({ c: "vert", expr: "doux", bouche: parle(T.cou, T.heu), bras: "baguette", lunettes: true, k: t, tilt: 3 * Math.sin(t * 5) }, EX - 0.95, -2.7, { scale: 1.05 }); }
        if (co) { C("cp", (p) => { p.poly([[20, 20], [280, 20], [280, 380], [20, 380]], "#ffffff", 10); txt(p.g, "試験", 150, 74, 60, "#d8322c", JP); for (let i = 0; i < 4; i++) { p.ell(56, 146 + i * 60, 15, 15, "#fff", 6); p.stroke([[92, 146 + i * 60], [246 - (i % 2) * 40, 146 + i * 60]], 9, "#8a8fa0"); } txt(p.g, "?", 236, 330, 84, "#3f6fb5", TI); }, EX + 0.3, 1.03, -1.85, 0.24, 0.32, 300, 400, { roll: -0.16 }); C("hor" + (Math.floor(t * 4) % 8), (p) => { const a = ((Math.floor(t * 4) % 8) / 8) * 6.283; p.ell(150, 150, 122, 122, "#ffffff", 18); for (let i = 0; i < 12; i++) p.dot(150 + 96 * Math.cos(i * 0.5236), 150 + 96 * Math.sin(i * 0.5236), 7); p.dot(150 + 122 * Math.cos(a - 1.57), 150 + 122 * Math.sin(a - 1.57), 17, "#d8322c"); txt(p.g, "60", 150, 134, 108, "#d8322c", TI); txt(p.g, "MIN", 150, 208, 46, INK, TI); }, EX + 0.37, 1.36, -1.15, 0.34 * pop(ramp(t, T.heu, T.heu + 0.25)), 0.34 * pop(ramp(t, T.heu, T.heu + 0.25))); }
        break; }
      case "ettoi": case "com": case "abo": { const a = id === "abo", c = id === "com"; if (id === "ettoi") { N({ c: "rouge", expr: t < T.toi + 1.1 ? "crie" : "fier", bouche: 0.25 + 0.3 * Math.abs(Math.sin(t * 6)), bras: t < T.toi + 1.0 ? "pointe" : "carnet", k: t * 2, tilt: 4 * Math.sin(t * 4), cligne: false }, 0, 3.6, { scale: 1.12 }); break; }
        const h = a ? 0.09 * Math.abs(Math.sin(t * 9)) : 0; N({ c: "rouge", expr: a ? "rit" : "doux", bouche: a ? 0.5 : 0.2, bras: a ? "salut" : "carnet", k: t * 1.6 }, -0.66, 2.5, { mirror: false, scale: 1.22, y: h * 0.6 }); N({ c: "bleu", expr: "rit", bouche: 0.4, bras: "salut", k: t * 1.5 + 0.4 }, 0.68, 2.4, { scale: 1.22, y: h * 0.8 }); Y(0, 3.3, a ? "laugh" : t < T.com + 0.8 ? "sly" : "grin", { arms: a ? "hips" : "hold", armK: t * 2.4, headTilt: 4 * Math.sin(t * 5) }, { y: h }); C("ban", bandeau, 0.02, 1.585 + h, 3.42, 0.5, 0.14, 400, 110, { roll: 0.05 }); if (a) { Q(KENTA, "kenta", 23, 0.55, 4.0, { expr: "laugh", mode: "stand", arms: "up", armK: t * 2 + 0.5 }, { y: h * 1.3 }); Q(MAMIE, "mamie", 21, -0.62, 3.75, { expr: "laugh", mode: "stand", arms: "hips" }, { y: h * 0.7 }); } if (c) C("cv" + (Math.floor(t * 4) % 3), carnetVide((Math.floor(t * 4) % 3) / 3), 0, 2.28, 3.5, 0.62 * pop(ramp(t, T.com, T.com + 0.3)), 0.46 * pop(ramp(t, T.com, T.com + 0.3)), 400, 300); break; }
    }
    void glow; void carnetDessin;
  };
};

const LU: [string, string, number?][] = [["cogne", "nuit"], ["soiree", "foyer"], ["dehors", "nuit"], ["poisson", "foyer"], ["entree", "peur", 6], ["plonge", "foyer", 6], ["pleure", "peur"], ["trouve", "noir"], ["carnet", "foyer"], ["accuse", "peur"], ["chambre", "noir"], ["comment", "foyer"], ["escalier", "divin"], ["cloque", "jadis"], ["voisin", "nuit"], ["promets", "foyer"], ["partent", "nuit"], ["paille", "foyer"], ["examen", "classe"], ["ettoi", "aube"]];
const deb = (id: string) => PLANS.find((p) => p[0] === id)![1];
export const NAMAHAGE: ShortDef = {
  id: "Namahage", frames: END, shots: SHOTS, words: words as any, audio: "namahage/mix.wav",
  moods: { nuit, foyer, peur, noir, divin, jadis, classe, aube }, sun: [0.45, 0.8, 0.5], build,
  light: LU.map(([id, mood, dur]) => ({ f: deb(id), mood, dur })),
  titles: [
    { a: F(T.arr), b: F(T.chq - 0.05), txt: "OGA, AKITA", size: 116 },
    { a: F(T.chq), b: deb("soiree"), txt: "31 DÉCEMBRE", size: 112 },
    { a: F(T.dieu + 0.1), b: F(T.nama - 0.05), txt: "DES DIEUX !", size: 120 },
    { a: F(T.nama), b: deb("cloque"), txt: "NAMAHAGE", size: 126 },
    { a: F(T.cel), b: deb("voisin"), txt: "NAMOMI = CLOQUE", size: 88, y: 190 },
    { a: F(T.porte), b: deb("examen"), txt: "PORTE-BONHEUR", size: 96, col: "vert" },
    { a: F(T.exi + 0.3), b: deb("prof"), txt: "EXAMEN\nOFFICIEL", y: 150, size: 112, col: "rouge" },
    { a: F(T.toi), b: deb("com"), txt: "ET TOI ?", size: 126 },
    { a: F(T.abo), b: END, txt: "ABONNE-TOI !", size: 112, col: "rouge" },
  ],
};
