// NipponFlash — « La file d'attente » (fileattente) : format TUTO ABSURDE en 3 étapes, moteur toon, mode gratuit.
// Voix : studio/stories/fileattente.py (OmniVoice) ; fait réel et sources dans ce même .py.
// Lieux : TRAIN/Shinkansen (origine), RUE (x = 40) avec la file, RESTAURANT vide (x = -40).
import * as THREE from "three";
import { ShortDef, Shot, Stage, FPS, sayer, ss, pop, ramp, mix, Mood } from "../moteur/engine";
import { Batch, box, cyl, rod, ctex, mat, glow } from "../moteur/geo";
import { LIGHTS } from "../moteur/look/lights";
import { YUKI, SALARYMAN, CHEF, Pen, INK, fxBurst, Outfit, SKINS, mix as cmix } from "../moteur/toon";
import { GRADES } from "../moteur/look/grade";
import words from "./fileattente-words.json";

const say = sayer(words as any);
const F = (t: number) => Math.round(t * FPS);
const T = {
  si: say("Si tu vois"), plup: say("la plupart"), cherch: say("Ils cherchent"), err: say("Mais c'est une"), reg: say("Regarde"), chef: say("Même le chef"),
  jap: say("Au Japon, une"), gyo: say("Ça s'appelle"), heures: say("Certains attendent"), quai: say("Même sur le"), etapes: say("Donc, il y a"),
  e1: say("Premièrement"), dem: say("Ne demande"), derr: say("Derrière toi"),
  e2: say("Deuxièmement"), ret: say("Retourne"), suiv: say("Les gens te"), tour: say("La file fait"),
  e3: say("Troisièmement"), shink: say("La file monte"), osaka: say("Elle descend"), mer: say("jusqu'à la mer"),
  japon: say("Bientôt"), pers: say("Et plus personne"), toi: say("Toi, tu"), abo: say("Abonne-toi"), surtout: say("Et surtout"),
};
const LAST = (words as any[])[(words as any[]).length - 1].b;
const END = F(LAST + 1.2);

// ---------------- personnages ----------------
const BASE: Outfit[] = [
  { jacket: "#3f6fb5", pants: "#3b3f52", boots: "#4a3426", hat: "hair", hair: "#1c1820", skin: SKINS[1] },
  { jacket: "#c25a7a", pants: "#3b3f52", boots: "#4a3426", hat: "hair", hair: "#2a1a14", longHair: "#2a1a14", skin: SKINS[0] },
  { jacket: "#5d7a3a", pants: "#4a4f66", boots: "#2a2230", hat: "cap", cap: "#f0a21e", skin: SKINS[2] },
  { ...SALARYMAN, tie: "#c0353a", hair: "#3a2a20" },
  { jacket: "#7b5ac9", pants: "#3b3f52", boots: "#5a3b2a", hat: "hair", hair: "#5a3b2a", longHair: "#5a3b2a", skin: SKINS[1] },
  { jacket: "#e0e0e0", pants: "#2c3550", boots: INK, hat: "hair", hair: "#d0d0d0", glasses: true, skin: SKINS[0], build: "stout" },
  { jacket: "#e07a3a", pants: "#2c3550", boots: INK, hat: "hair", hair: "#1c1820", glasses: true, skin: SKINS[2] },
  { ...SALARYMAN, tie: "#f0a21e" },
] as Outfit[];
const P = (i: number) => BASE[(i * 5 + 3) % BASE.length];

// ---------------- ambiances ----------------
const D = LIGHTS.day;
const dedans: Mood = { L: { ...D, lit: [1.5, 1.42, 1.3], shade: [0.46, 0.44, 0.5], lift: [0.05, 0.05, 0.09], sideK: 0.86, fogNear: 60, fogFar: 260, fog: "#e8e0d0", charTint: [1, 0.97, 0.94] }, sat: 1.1 };
const resto: Mood = { L: { ...D, lit: [1.55, 1.3, 1.05], shade: [0.48, 0.38, 0.4], lift: [0.07, 0.05, 0.06], sideK: 0.86, fogNear: 60, fogFar: 260, fog: "#f0d8b8", charTint: [1, 0.95, 0.9] }, sat: 1.15 };
const interdit: Mood = { L: { ...D, lit: [1.45, 0.82, 0.78], shade: [0.34, 0.16, 0.2], lift: [0.08, 0.03, 0.05], sideK: 0.8, fogNear: 30, fogFar: 120, fog: "#5a1e28", charTint: [1.0, 0.8, 0.78], charShade: 0.8, sideTint: [1.0, 0.75, 0.75] }, sat: 1.15, sky: ["#7a2030", "#6a1c2a", "#561624", "#44121e", "#300c16"], grade: GRADES.golden };
const rue: Mood = { L: { ...D }, sat: 1.12 };
const soir: Mood = { L: { ...D, lit: [1.5, 1.15, 0.9], shade: [0.4, 0.3, 0.42], lift: [0.07, 0.04, 0.08], fog: "#f0b890", fogNear: 40, fogFar: 160 }, sat: 1.2, sky: ["#ffb070", "#ff9a6a", "#e07a7a", "#9a5a8a", "#4a3a6a"], grade: GRADES.golden };


// ---------------- plans ----------------
const RX = 40, RA = -40;
const QX = RX + 1.2, QZ = (i: number) => 1.5 - i * 0.9; // la file : x fixe, de z = 1,5 vers -z
type V3 = [number, number, number];
const shot = (a: number, b: number, s: Omit<Shot, "a" | "b">): Shot => ({ a, b, ...s });
const large = { pos: [RX - 0.8, 1.7, 6.2] as V3, look: [RX + 0.6, 1.1, -4] as V3, fov: 50 };
const table = { pos: [RA + 0.3, 1.45, 4.2] as V3, look: [RA + 0.3, 1.05, 0] as V3, fov: 46 };
const SHOTS: Shot[] = [
  shot(0, F(T.err - 0.08), { from: { ...large, pos: [RX - 0.8, 1.75, 6.8] }, to: { ...large }, glide: 10, blur: 2, focus: [RX - 0.6, 1.2, 2] }),
  shot(F(T.err - 0.08), F(T.reg - 0.08), { from: { pos: [RX - 1.6, 1.45, 3.2], look: [RX - 1.6, 1.25, 0], fov: 44 }, to: { pos: [RX - 1.6, 1.45, 2.9], look: [RX - 1.6, 1.25, 0], fov: 42 }, blur: 5, kicks: [F(T.err) + 3] }),
  shot(F(T.reg - 0.08), F(T.jap - 0.08), { from: { ...table, pos: [RA + 0.35, 1.55, 5.0], fov: 50 }, to: { ...table, pos: [RA + 0.3, 1.5, 4.4], fov: 48 }, glide: 10, blur: 3 }),
  shot(F(T.jap - 0.08), F(T.etapes - 0.08), { from: { ...large, pos: [RX - 0.6, 1.9, 7.4] }, to: { ...large, pos: [RX - 0.7, 1.8, 6.4] }, glide: 14, blur: 2, kicks: [F(T.quai) + 3] }),
  shot(F(T.etapes - 0.08), F(T.e1 - 0.08), { from: { ...large }, to: { ...large, pos: [RX - 0.8, 1.7, 5.8] }, glide: 12, blur: 2 }),
  // étape 1 : Yuki dans la file (place 6)
  shot(F(T.e1 - 0.08), F(T.e2 - 0.08), { from: { pos: [RX - 1.0, 1.9, 0.2], look: [QX - 0.4, 1.15, QZ(7)] as V3, fov: 46 }, to: { pos: [RX - 1.1, 2.0, 0.8], look: [QX - 0.4, 1.15, QZ(8)] as V3, fov: 48 }, glide: 12, blur: 3, kicks: [F(T.derr) + 4] }),
  // étape 2 : en tête, puis retour au bout
  shot(F(T.e2 - 0.08), F(T.tour - 0.08), { from: { ...large, pos: [RX - 0.6, 1.6, 5.2] }, to: { ...large, pos: [RX - 0.9, 1.8, 6.6] }, glide: 12, blur: 2, kicks: [F(T.ret) + 3] }),
  shot(F(T.tour - 0.08), F(T.e3 - 0.08), { from: { pos: [RX, 6.5, 9], look: [RX, 0, -6] as V3, fov: 52 }, to: { pos: [RX, 8.5, 11], look: [RX, 0, -8] as V3, fov: 54 }, blur: 1 }),
  // étape 3 : Shinkansen
  shot(F(T.e3 - 0.08), F(T.japon - 0.08), { from: { pos: [-0.5, 2.3, 5.4], look: [0.1, 0.9, -3] as V3, fov: 50 }, to: { pos: [-0.5, 2.2, 4.8], look: [0.1, 0.9, -3] as V3, fov: 50 }, glide: 12, blur: 2, kicks: [F(T.osaka) + 3, F(T.mer) + 3] }),
  // tout le Japon
  shot(F(T.japon - 0.08), F(T.toi - 0.08), { from: { pos: [RX, 3.4, 8.5], look: [RX, 0.8, -6] as V3, fov: 54 }, to: { pos: [RX, 3.0, 7.5], look: [RX, 0.9, -6] as V3, fov: 52 }, blur: 2 }),
  // fin
  shot(F(T.toi - 0.08), F(T.surtout - 0.08), { from: { pos: [RX + 0.25, 1.55, 6.6], look: [RX, 1.6, 3.2] as V3, fov: 42 }, to: { pos: [RX + 0.15, 1.55, 6.1], look: [RX, 1.62, 3.2] as V3, fov: 40 }, glide: 12, blur: 5 }),
  shot(F(T.surtout - 0.08), END, { from: { ...large }, to: { ...large, pos: [RX - 0.8, 1.75, 6.8] }, glide: 12, blur: 2 }),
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

// ---------------- dessins 2D ----------------
const rond = (txt: string, col: string, size = 170) => (p: Pen) => { p.ell(150, 150, 130, 130, col, 12); const g = p.g; g.fillStyle = "#fff"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = `900 ${size}px "Arial Black",sans-serif`; g.fillText(txt, 150, 160); };
const croix = (p: Pen) => { p.line([[40, 40], [260, 260]], "#ff4a4a", 40); p.line([[260, 40], [40, 260]], "#ff4a4a", 40); };


const panneau = (txt: string, bg: string, size = 110) => (p: Pen) => { p.poly([[20, 40], [380, 40], [380, 260], [20, 260]], bg, 10); const g = p.g; g.fillStyle = "#fff6e0"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = `900 ${size}px "Noto Sans CJK JP","Noto Sans CJK TC","Arial Black",sans-serif`; g.fillText(txt, 200, 155); };
const horloge = (p: Pen) => { p.ell(150, 150, 130, 130, "#fffaf0", 12); p.line([[150, 150], [150, 50]], INK, 14); p.line([[150, 150], [225, 190]], "#c0353a", 14); const g = p.g; g.fillStyle = "#c0353a"; g.textAlign = "center"; g.font = '900 60px "Arial Black",sans-serif'; g.fillText("3h", 150, 250); };
const quai = (p: Pen) => { p.poly([[20, 20], [380, 20], [380, 280], [20, 280]], "#9aa0aa", 10); p.poly([[20, 20], [380, 20], [380, 60], [20, 60]], "#f2c230", 0); for (const x of [110, 290]) { for (let k = 0; k < 4; k++) p.poly([[x - 40, 90 + k * 45], [x + 40, 90 + k * 45], [x + 40, 110 + k * 45], [x - 40, 110 + k * 45]], "#f4f1ea", 0); p.poly([[x - 25, 270], [x + 25, 270], [x, 245]], "#3f6fb5", 0); } };
const question = (p: Pen) => { p.ell(150, 150, 120, 120, "#ffffff", 10); const g = p.g; g.fillStyle = INK; g.textAlign = "center"; g.textBaseline = "middle"; g.font = '900 170px "Arial Black",sans-serif'; g.fillText("?", 150, 160); };
const zzz = (p: Pen) => { const g = p.g; g.fillStyle = "#3f6fb5"; g.font = '900 90px "Arial Black",sans-serif'; g.fillText("z", 40, 250); g.font = '900 120px "Arial Black",sans-serif'; g.fillText("z", 110, 190); g.font = '900 150px "Arial Black",sans-serif'; g.fillText("Z", 180, 130); };
const vague = (p: Pen) => { p.poly([[10, 150], [390, 150], [390, 290], [10, 290]], "#3f8fd5", 8); for (let k = 0; k < 4; k++) p.stroke([[10 + k * 95, 150], [40 + k * 95, 110], [80 + k * 95, 120], [100 + k * 95, 150]], 10, "#ffffff"); };

// ---------------- monde ----------------
let vitreTex: THREE.Texture | null = null;
const build = (root: THREE.Group) => {
  const b = new Batch(), nc = new Batch();
  // ===== TRAIN (origine) =====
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
  }
  for (let z = -10; z <= 10; z += 2.5) nc.add(box(0, 2.38, z, 0.6, 0.06, 1.6), glow("neon", "#fff8e8", 1.4));
  vitreTex = paysage(); vitreTex.wrapS = THREE.RepeatWrapping; vitreTex.repeat.set(1.5, 1);
  for (const s of [-1, 1]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(22, 1.0), new THREE.MeshBasicMaterial({ map: vitreTex, fog: false })); m.position.set(s * 1.59, 1.45, 0); m.rotation.y = -s * Math.PI / 2; root.add(m); }
  // ===== RUE (x = 40) =====
  nc.add(box(RX, -0.2, -10, 30, 0.2, 60, 3), mat("pave", () => ({ map: sol("p", "#d9cdb8", "#8f8676") })));
  nc.add(box(RX, -0.18, -10, 3.2, 0.2, 60), mat("route", () => ({ map: sol("r", "#c46a4e", "#8a4434") })));
  const murs = ["#f2c6a0", "#bfe0c4", "#fff0b8", "#c9dcff", "#f7c8d0", "#e3d0ff"];
  const signes: [string, string][] = [["ラーメン", "#c0353a"], ["寿司", "#1f6fb2"], ["居酒屋", "#e08a1e"], ["本屋", "#2a8f6a"], ["喫茶", "#b5417a"], ["薬", "#3a5fb0"]];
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

  // ===== RESTAURANT (x = -40) =====
  nc.add(box(RA, -0.2, 0, 8, 0.2, 10), mat("rsol", () => ({ map: sol("w", "#c89a6a", "#8a6440") })));
  nc.add(box(RA, 0, -2.4, 8, 3.2, 0.2), mat("rmur", { color: "#f4e4c8" }));
  nc.add(box(RA, 0, -2.3, 8, 0.9, 0.1), mat("rlambris", { color: "#9a6a40" }));
  nc.add(box(RA - 3.2, 0, 0, 0.2, 3.2, 10), mat("rmur", { color: "#f4e4c8" }));
  nc.add(box(RA + 3.6, 0, 0, 0.2, 3.2, 10), mat("rmur", { color: "#f4e4c8" }));
  b.add(box(RA, 0.4, 0.2, 1.4, 0.06, 0.8), mat("rtable", { color: "#6b3e22" }));
  for (const [dx, dz] of [[-0.6, -0.3], [0.6, -0.3], [-0.6, 0.3], [0.6, 0.3]]) b.add(box(RA + dx, 0, dz + 0.2, 0.06, 0.4, 0.06), mat("rpied", { color: "#4a2a16" }));
  b.add(box(RA, 0, -0.75, 1.3, 0.3, 0.4), mat("rbanc", { color: "#8a3030" }));
  // porte avec noren à droite
  nc.add(box(RA + 1.9, 0, -2.25, 1.0, 2.2, 0.06), mat("rporte", { color: "#7fb3d1" }));
  nc.add(box(RA + 1.9, 1.6, -2.18, 1.1, 0.6, 0.04), mat("rnoren", { color: "#1f3f7a" }));
  for (const [i, [txt, bg]] of ([["ラーメン", "#c0353a"], ["餃子", "#2a8f6a"], ["ビール", "#e08a1e"]] as [string, string][]).entries()) {
    const sg = new THREE.Mesh(new THREE.BoxGeometry(0.4, 1.3, 0.05), new THREE.MeshBasicMaterial({ map: vertSign("r" + txt, txt, bg), fog: false }));
    sg.position.set(RA - 2.2 + i * 0.6, 2.0, -2.28); root.add(sg);
  }
  for (const x of [-1.5, 0.3, 2.0]) nc.add(cyl(RA + x, 2.6, -1.0, 0.2, 0.4, 12), glow("rlant", "#ff6a4a", 1.2));
  b.build(root); nc.build(root, false);


  // ---------------- mise en scène ----------------
  return (t: number, f: number, api: Stage, s: Shot) => {
    if (vitreTex) vitreTex.offset.x = (t * 1.2) % 1;
    const between = (a: number, c: number) => t >= a && t < c;
    const lerpT = (a: number, c: number, v0: number, v1: number) => mix(v0, v1, ss(ramp(t, a, c)));
    const card = (key: string, draw: (p: Pen) => void, x: number, y: number, z: number, W: number, H: number, t0: number, w = 300, h = 300, roll = 0) => {
      const k = pop(ramp(t, t0, t0 + 0.3)); if (k > 0) api.card({ key, w, h, draw, x, y, z, W: W * k, H: H * k, roll });
    };
    const debout = (o: Outfit, key: string, x: number, z: number, expr: any, seed: number, extra: any = {}) =>
      api.person({ o, okey: key, x, z, seed, view: "front", front: { expr, mode: "stand", look: 0.3 * Math.sin(seed), ...extra } });
    const marche = (o: Outfit, key: string, x: number, z: number, d: [number, number], expr: any, seed: number) =>
      api.person({ o, okey: key, x, z, seed, view: "side", dir: d, side: { expr, mode: "march", phase: t * 1.4 + seed, stride: 0.8 } });
    const enseigne = () => card("ens", panneau("ラーメン", "#c0353a", 76), QX, 2.6, 2.4, 0.9, 0.65, 0, 400, 300);

    // ===== RUE : la file (intro, règle, étapes 1-2, boucle) =====
    const rueFile = t < T.err || between(T.jap, T.e3) || t >= T.surtout;
    if (rueFile) {
      enseigne();
      const intro = t < T.err || t >= T.surtout;
      if (intro || t < T.e1) {
        for (let i = 0; i < 12; i++) debout(P(i), "q" + i, QX, QZ(i), i % 3 ? "neutral" : "smile", 10 + i);
        if (intro) {
          const part = t >= T.cherch && t < T.err;
          if (!part) debout(YUKI, "yuki", RX - 0.6, 2.0, t < T.plup ? "shock" : "nervous", 2, { look: 0.8 });
          else marche(YUKI, "yukiw", RX - 0.6 - lerpT(T.cherch, T.err, 0, 2.2), 2.0, [-1, 0], "grin", 2);
        }
        if (between(T.heures, T.quai)) card("horl", horloge, RX - 0.2, 2.2, 2.0, 0.6, 0.6, T.heures);
        if (between(T.gyo, T.heures)) card("gyo", panneau("行列", "#2a8f6a"), RX - 0.2, 2.2, 2.0, 0.8, 0.6, T.gyo, 400, 300);
        if (between(T.quai, T.etapes)) card("quai", quai, RX - 0.2, 2.1, 2.0, 0.9, 0.7, T.quai, 400, 300);
        if (between(T.etapes, T.e1)) [["1", "#3f6fb5"], ["2", "#2a8f6a"], ["3", "#c0353a"]].forEach(([n, c], i) => card("num" + n, rond(n, c), RX - 0.9 + i * 0.5, 2.3, 2.0, 0.34, 0.34, T.etapes + 0.15 * i));
      } else if (t < T.e2) {
        // étape 1 : Yuki à la place 6, la file grandit derrière
        for (let i = 0; i < 6; i++) debout(P(i), "q" + i, QX, QZ(i), "neutral", 10 + i);
        const yk = lerpT(T.e1, T.e1 + 0.8, 0, 1);
        debout(YUKI, "yuki", mix(RX - 0.6, QX - 0.45, yk), QZ(6), t < T.dem ? "grin" : "smile", 2, { look: -0.6 });
        for (let i = 7; i < 16; i++) { const t0 = T.derr + (i - 7) * 0.22; if (t >= t0) debout(P(i), "q" + i, QX, QZ(i), "smile", 10 + i); }
        if (between(T.dem, T.derr)) card("q?", question, QX - 0.1, 2.15, QZ(6) + 0.2, 0.32, 0.32, T.dem);
      } else {
        // étape 2 : Yuki en tête, puis elle retourne au bout et tout le monde suit
        const go = t >= T.ret, suit = t >= T.suiv;
        if (!go) debout(YUKI, "yuki", QX, QZ(0), "proud", 2, { look: 0.8 });
        else marche(YUKI, "yukiw", QX - 0.55, QZ(0) - (t - T.ret) * 1.6, [0, -1], "whistle", 2);
        for (let i = 1; i < 14; i++) {
          if (!suit) debout(P(i), "q" + i, QX, QZ(i), go ? "shock" : "neutral", 10 + i, { look: 0.6 });
          else marche(P(i), "q" + i, QX + (i % 2 ? 0.08 : -0.08), QZ(i) - (t - T.suiv) * 1.6, [0, -1], "grin", 10 + i);
        }
        if (between(T.e2, T.ret)) card("porte", panneau("営業中", "#2a8f6a", 90), QX, 1.9, QZ(0) + 1.0, 0.55, 0.42, T.e2 + 0.3, 400, 300);
      }
    }
    // ===== ERREUR =====
    if (between(T.err, T.reg)) { debout(YUKI, "yuki", RX - 1.6, 0.4, "shock", 2); card("croix", croix, RX - 1.6, 2.05, 0.7, 0.42, 0.42, T.err); }
    // ===== RESTAURANT VIDE =====
    if (between(T.reg, T.jap)) {
      debout(CHEF, "chef", RA + 0.9, -1.3, t >= T.chef ? "dazed" : "neutral", 30, { tilt: t >= T.chef ? -12 : 0 });
      if (t >= T.chef + 0.3) card("zzz", zzz, RA + 1.4, 2.15, -1.1, 0.45, 0.45, T.chef + 0.3);
      card("vide", rond("0", "#c0353a"), RA - 0.1, 1.05, -0.4, 0.3, 0.3, T.reg + 0.4);
    }
    // ===== LE TOUR DE LA VILLE (vue haute) =====
    if (between(T.tour, T.e3)) {
      for (let i = 0; i < 26; i++) { const x = RX + (i < 13 ? 1.2 : -1.2), z = i < 13 ? 2 - i * 1.0 : -11 + (i - 13) * 1.0;
        api.person({ o: P(i), okey: "v" + i, x, z, seed: 50 + i, view: "front", front: { expr: "smile", mode: "stand" } }); }
      if (t >= T.tour + 0.2) debout(YUKI, "yukiv", RX - 1.2, 1.0, "laugh", 2);
    }
    // ===== SHINKANSEN : la file dans l'allée =====
    if (between(T.e3, T.japon)) {
      debout(YUKI, "yuki", 0, 1.6, t < T.shink ? "proud" : "grin", 2);
      for (let i = 0; i < 8; i++) { const t0 = T.shink + i * 0.18; if (t >= t0) debout(P(i), "tq" + i, 0.3 + (i % 2 ? 0.06 : -0.06), 0.6 - i * 0.95, "smile", 70 + i); }
      if (between(T.osaka, T.mer)) card("osaka", panneau("大阪", "#3f6fb5", 130), 0.45, 2.2, 1.0, 0.6, 0.45, T.osaka, 400, 300);
      if (t >= T.mer) card("mer", vague, -0.45, 2.2, 1.0, 0.6, 0.45, T.mer, 400, 300);
    }
    // ===== TOUT LE JAPON =====
    if (between(T.japon, T.toi)) {
      const perdu = t >= T.pers;
      for (let i = 0; i < 30; i++) { const lane = i % 3, x = RX + [-1.3, 0, 1.3][lane], z = 2.5 - Math.floor(i / 3) * 1.1;
        api.person({ o: i === 4 ? YUKI : P(i), okey: "j" + i, x, z, seed: 90 + i, view: "front", front: { expr: perdu ? "dazed" : "smile", mode: "stand" } }); }
      if (perdu) [[-1.3, 1.6], [1.3, 0.5], [0, -1.2]].forEach(([dx, z], i) => card("jq" + i, question, RX + dx, 2.3, z, 0.4, 0.4, T.pers + 0.15 * i));
    }
    // ===== FIN =====
    if (between(T.toi, T.surtout)) {
      api.person({ o: YUKI, okey: "yuki", x: RX, z: 3.2, seed: 2, front: { expr: t < T.abo ? "grin" : "laugh", mode: "stand", arms: t >= T.abo ? "up" : "point", wave: t >= T.abo ? t * 3 : undefined } });
      if (t < T.abo) [["1", "#3f6fb5"], ["2", "#2a8f6a"], ["3", "#c0353a"]].forEach(([n, c], i) => card("n" + n, rond(n, c), RX - 0.5 + i * 0.5, 2.12, 3.0, 0.22, 0.26, T.toi + 0.15 * i));
    }
  };
};

export const FILEATTENTE: ShortDef = {
  id: "Fileattente", frames: END, shots: SHOTS, words: words as any, audio: "fileattente/mix.wav",
  moods: { rue, dedans, resto, interdit, soir }, sun: [0.5, 0.8, 0.5], build,
  light: [
    { f: 0, mood: "rue" }, { f: F(T.err - 0.08), mood: "interdit", dur: 5 }, { f: F(T.reg - 0.08), mood: "resto", dur: 6 }, { f: F(T.jap - 0.08), mood: "rue", dur: 6 },
    { f: F(T.e3 - 0.08), mood: "dedans" }, { f: F(T.japon - 0.08), mood: "soir" }, { f: F(T.toi - 0.08), mood: "rue", dur: 10 },
  ],
  titles: [
    { a: 0, b: F(T.err), txt: "SI TU VOIS\nUNE LONGUE FILE…", size: 96 },
    { a: F(T.err), b: F(T.jap - 0.1), txt: "ERREUR !", col: "rouge" },
    { a: F(T.jap), b: F(T.etapes - 0.1), txt: "LA FILE =\nLA QUALITÉ", col: "vert", size: 96 },
    { a: F(T.etapes), b: F(T.e1), txt: "3 ÉTAPES" },
    { a: F(T.e1), b: F(T.e1 + 2.2), txt: "ÉTAPE 1" },
    { a: F(T.e2), b: F(T.e2 + 2.2), txt: "ÉTAPE 2" },
    { a: F(T.e3), b: F(T.e3 + 2.2), txt: "ÉTAPE 3" },
    { a: F(T.japon), b: F(T.toi - 0.1), txt: "TOUT LE JAPON\nFAIT LA QUEUE", size: 90 },
    { a: F(T.toi), b: F(T.abo), txt: "1, 2 OU 3 ?" },
    { a: F(T.abo), b: F(T.surtout), txt: "ABONNE-TOI !", col: "rouge" },
  ],
};
