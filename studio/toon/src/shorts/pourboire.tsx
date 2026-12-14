// NipponFlash — « Le pourboire » (pourboire) : format TUTO ABSURDE en 3 étapes, moteur toon, mode gratuit.
// Voix : studio/stories/pourboire.py (OmniVoice) ; fait réel et sources dans ce même .py.
// Lieux : TRAIN/Shinkansen (origine), RUE (x = 40), RESTAURANT (x = -40).
import * as THREE from "three";
import { ShortDef, Shot, Stage, FPS, sayer, ss, pop, ramp, mix, Mood } from "../moteur/engine";
import { Batch, box, cyl, rod, ctex, mat, glow } from "../moteur/geo";
import { LIGHTS } from "../moteur/look/lights";
import { YUKI, SALARYMAN, CHEF, Pen, INK, fxBurst, fxPuff, Outfit, SKINS, mix as cmix } from "../moteur/toon";
import { GRADES } from "../moteur/look/grade";
import words from "./pourboire-words.json";

const say = sayer(words as any);
const F = (t: number) => Math.round(t * FPS);
const T = {
  si: say("Si tu as"), plup: say("la plupart"), sort: say("Puis ils sortent"), err: say("Mais c'est une"), reg: say("Regarde"), croit: say("Il croit"),
  jap: say("Au Japon, on"), serv: say("Le service"), gene: say("Le pourboire peut"), env: say("Si tu veux"), etapes: say("Donc, il y a"),
  e1: say("Premièrement"), cours: say("Cours. Cours"), incl: say("Il s'incline"),
  e2: say("Deuxièmement"), glisse: say("Glisse-la"), trouve: say("Il la trouve"), deuxenv: say("Avec une deuxième"), dois: say("Maintenant, c'est"),
  e3: say("Troisièmement"), chef: say("Le chef"), rue: say("Puis toute la"), comm: say("Les commerçants"), shink: say("Tu sautes"), assis: say("Le serveur est"),
  japon: say("Bientôt"), pers: say("Et personne"), toi: say("Toi, tu"), abo: say("Abonne-toi"), surtout: say("Et surtout"),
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
const SERVEUR: Outfit = { jacket: "#1c1820", pants: "#1c1820", boots: INK, hat: "hair", hair: "#1c1820", shirt: "#ffffff", tie: "#c0353a", skin: SKINS[1] } as Outfit;
const MARCHAND: Outfit = { jacket: "#2e6e8e", pants: "#3b3f52", boots: INK, hat: "cap", cap: "#c0353a", skin: SKINS[2], build: "stout" } as Outfit;

// ---------------- ambiances ----------------
const D = LIGHTS.day;
const dedans: Mood = { L: { ...D, lit: [1.5, 1.42, 1.3], shade: [0.46, 0.44, 0.5], lift: [0.05, 0.05, 0.09], sideK: 0.86, fogNear: 60, fogFar: 260, fog: "#e8e0d0", charTint: [1, 0.97, 0.94] }, sat: 1.1 };
const resto: Mood = { L: { ...D, lit: [1.55, 1.3, 1.05], shade: [0.48, 0.38, 0.4], lift: [0.07, 0.05, 0.06], sideK: 0.86, fogNear: 60, fogFar: 260, fog: "#f0d8b8", charTint: [1, 0.95, 0.9] }, sat: 1.15 };
const interdit: Mood = { L: { ...D, lit: [1.45, 0.82, 0.78], shade: [0.34, 0.16, 0.2], lift: [0.08, 0.03, 0.05], sideK: 0.8, fogNear: 30, fogFar: 120, fog: "#5a1e28", charTint: [1.0, 0.8, 0.78], charShade: 0.8, sideTint: [1.0, 0.75, 0.75] }, sat: 1.15, sky: ["#7a2030", "#6a1c2a", "#561624", "#44121e", "#300c16"], grade: GRADES.golden };
const rue: Mood = { L: { ...D }, sat: 1.12 };
const soir: Mood = { L: { ...D, lit: [1.5, 1.15, 0.9], shade: [0.4, 0.3, 0.42], lift: [0.07, 0.04, 0.08], fog: "#f0b890", fogNear: 40, fogFar: 160 }, sat: 1.2, sky: ["#ffb070", "#ff9a6a", "#e07a7a", "#9a5a8a", "#4a3a6a"], grade: GRADES.golden };

// ---------------- plans ----------------
const RX = 40, RA = -40;
const shot = (a: number, b: number, s: Omit<Shot, "a" | "b">): Shot => ({ a, b, ...s });
const duo = { pos: [RX + 0.05, 1.5, 5.2] as [number, number, number], look: [RX + 0.05, 1.3, 0] as [number, number, number], fov: 44 };
const table = { pos: [RA + 0.3, 1.45, 4.2] as [number, number, number], look: [RA + 0.3, 1.05, 0] as [number, number, number], fov: 46 };
// poursuite vue de côté : caméra dans la rue (x = RX + 3.2) qui regarde -x et file vers -z
const cote = (z0: number, z1: number) => ({ from: { pos: [RX + 3.2, 1.3, z0] as [number, number, number], look: [RX - 1, 1.0, z0] as [number, number, number], fov: 58 }, to: { pos: [RX + 3.2, 1.3, z1] as [number, number, number], look: [RX - 1, 1.0, z1] as [number, number, number], fov: 58 } });
// poursuite de face : la caméra recule vers +z en regardant -z, les coureurs arrivent vers elle
const face = (z0: number, z1: number, h = 1.6, fov = 52) => ({ from: { pos: [RX, h, z0] as [number, number, number], look: [RX, 1.1, z0 - 7] as [number, number, number], fov }, to: { pos: [RX, h, z1] as [number, number, number], look: [RX, 1.1, z1 - 7] as [number, number, number], fov } });
const SHOTS: Shot[] = [
  // restaurant
  shot(0, F(T.sort - 0.08), { from: { ...table, pos: [RA + 0.35, 1.5, 4.6] }, to: { ...table, pos: [RA + 0.3, 1.45, 3.9], fov: 45 }, blur: 3, focus: [RA, 1.0, 0] }),
  shot(F(T.sort - 0.08), F(T.err - 0.08), { from: { pos: [RA + 0.9, 1.55, 5.4], look: [RA + 0.9, 1.2, 0], fov: 50 }, to: { pos: [RA + 1.3, 1.55, 5.0], look: [RA + 1.3, 1.2, 0], fov: 50 }, glide: 10, blur: 3 }),
  shot(F(T.err - 0.08), F(T.reg - 0.08), { from: { pos: [RA + 0.4, 1.25, 2.4], look: [RA + 0.4, 0.85, 0], fov: 44 }, to: { pos: [RA + 0.4, 1.2, 2.1], look: [RA + 0.4, 0.85, 0], fov: 42 }, blur: 5, kicks: [F(T.err) + 3] }),
  // poursuite 1
  shot(F(T.reg - 0.08), F(T.jap - 0.08), { ...cote(4, -10), blur: 2, kicks: [F(T.croit) + 4] }),
  // la vraie règle : face à face dans la rue
  shot(F(T.jap - 0.08), F(T.etapes - 0.08), { from: { ...duo, pos: [RX + 0.1, 1.55, 5.6] }, to: { ...duo, pos: [RX + 0.05, 1.5, 4.8], fov: 43 }, glide: 14, blur: 3, kicks: [F(T.env) + 3] }),
  shot(F(T.etapes - 0.08), F(T.e1 - 0.08), { from: { ...duo, pos: [RX, 1.6, 5.2] }, to: { ...duo, pos: [RX, 1.6, 4.8] }, glide: 12, blur: 3 }),
  // étape 1 : courir
  shot(F(T.e1 - 0.08), F(T.incl - 0.08), { ...cote(6, -12), blur: 2, kicks: [F(T.cours) + 2] }),
  shot(F(T.incl - 0.08), F(T.e2 - 0.08), { ...face(-4, 2), blur: 2 }),
  // étape 2 : l'enveloppe
  shot(F(T.e2 - 0.08), F(T.trouve - 0.08), { from: { ...duo }, to: { ...duo, pos: [RX + 0.05, 1.45, 4.2], fov: 42 }, glide: 12, blur: 3, kicks: [F(T.glisse) + 6] }),
  shot(F(T.trouve - 0.08), F(T.e3 - 0.08), { from: { ...duo, pos: [RX + 0.1, 1.5, 4.4], fov: 42 }, to: { ...duo, pos: [RX + 0.05, 1.45, 3.9], fov: 41 }, glide: 12, blur: 4, kicks: [F(T.deuxenv) + 4, F(T.dois) + 3] }),
  // étape 3 : toute la ville court
  shot(F(T.e3 - 0.08), F(T.shink - 0.08), { ...face(-10, 4, 1.9, 56), blur: 2, kicks: [F(T.chef) + 3, F(T.comm) + 3] }),
  shot(F(T.shink - 0.08), F(T.japon - 0.08), { from: { pos: [-1.1, 1.4, 3.3], look: [1.15, 0.95, 0.35], fov: 50 }, to: { pos: [-1.0, 1.35, 2.9], look: [1.15, 0.95, 0.35], fov: 44 }, glide: 12, blur: 3, kicks: [F(T.assis) + 4] }),
  // tout le Japon
  shot(F(T.japon - 0.08), F(T.toi - 0.08), { ...face(-6, 2, 3.0, 56), blur: 2 }),
  // fin
  shot(F(T.toi - 0.08), F(T.surtout - 0.08), { from: { pos: [RX + 0.25, 1.55, 6.6], look: [RX, 1.6, 3.2], fov: 42 }, to: { pos: [RX + 0.15, 1.55, 6.1], look: [RX, 1.62, 3.2], fov: 40 }, glide: 12, blur: 5 }),
  shot(F(T.surtout - 0.08), END, { from: { ...table, pos: [RA + 0.3, 1.45, 3.9], fov: 45 }, to: { ...table, pos: [RA + 0.35, 1.5, 4.6] }, glide: 12, blur: 3 }),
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

const bol = (p: Pen) => { p.ell(150, 150, 120, 30, "#f2d28a", 10); p.poly([[30, 150], [270, 150], [230, 250], [70, 250]], "#ffffff", 10); p.line([[60, 190], [240, 190]], "#c0353a", 12); p.stroke([[110, 140], [200, 40]], 10); p.stroke([[130, 140], [225, 50]], 10); for (let i = 0; i < 3; i++) p.stroke([[110 + i * 40, 110], [100 + i * 40, 80], [115 + i * 40, 50]], 8, "#d8d8e6"); };
const pieces = (p: Pen) => { for (const [x, y] of [[110, 170], [190, 160], [150, 120]] as const) { p.ell(x, y, 62, 62, "#d6d9e0", 10); p.ell(x, y, 40, 40, null, 6); const g = p.g; g.fillStyle = INK; g.textAlign = "center"; g.textBaseline = "middle"; g.font = '900 34px "Arial Black",sans-serif'; g.fillText("100", x, y + 2); } };
const grossePiece = (p: Pen) => { p.ell(150, 150, 135, 135, "#d6d9e0", 12); p.ell(150, 150, 100, 100, null, 8); const g = p.g; g.fillStyle = INK; g.textAlign = "center"; g.textBaseline = "middle"; g.font = '900 96px "Arial Black",sans-serif'; g.fillText("100", 150, 140); g.font = '900 40px "Noto Sans CJK JP",sans-serif'; g.fillText("円", 150, 215); };
const pasDePourboire = (p: Pen) => { pieces(p); p.line([[40, 40], [260, 260]], "#ff4a4a", 30); p.line([[260, 40], [40, 260]], "#ff4a4a", 30); };
const compris = (p: Pen) => { p.poly([[20, 40], [380, 40], [380, 260], [20, 260]], "#fffaf0", 10); const g = p.g; g.fillStyle = INK; g.textAlign = "center"; g.textBaseline = "middle"; g.font = '900 52px "Arial Black",sans-serif'; g.fillText("SERVICE", 200, 110); g.fillText("COMPRIS", 200, 175); p.stroke([[290, 220], [315, 245], [365, 185]], 16, "#2a8f6a"); };
const enveloppe = (txt: string) => (p: Pen) => { p.poly([[30, 60], [370, 60], [370, 240], [30, 240]], "#ffffff", 10); p.stroke([[30, 60], [200, 160], [370, 60]], 8); p.line([[200, 160], [200, 240]], "#c0353a", 14); const g = p.g; g.fillStyle = "#c0353a"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = '900 56px "Noto Sans CJK JP","Noto Sans CJK TC",sans-serif'; g.fillText(txt, 110, 205); };
const goutte = (p: Pen) => { p.poly([[150, 30], [210, 170], [150, 250], [90, 170]], "#7dd3fc", 10); };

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
    const cz = (api as any).pos.z as number;
    const stand = (o: Outfit, key: string, x: number, z: number, facing: -1 | 1, deg: number, expr: any, seed: number, extra: any = {}) =>
      api.person({ o, okey: key, x, z, seed, view: "front", front: { facing, look: 0.8 * facing, tilt: facing * deg, expr, mode: "stand", ...extra } });
    const card = (key: string, draw: (p: Pen) => void, x: number, y: number, z: number, W: number, H: number, t0: number, w = 300, h = 300, roll = 0) => {
      const k = pop(ramp(t, t0, t0 + 0.3)); if (k > 0) api.card({ key, w, h, draw, x, y, z, W: W * k, H: H * k, roll });
    };
    // coureur vu de côté (vers -z, donc vers la droite de l'écran)
    const runSide = (o: Outfit, key: string, dz: number, expr: any, seed: number, x = RX - 1.0) =>
      api.person({ o, okey: key, x, z: cz + dz, seed, view: "side", dir: [0, -1], side: { expr, mode: "march", phase: t * 3.2 + seed, stride: 1.7 } });
    // coureur de face (vers la caméra)
    const runFront = (o: Outfit, key: string, dx: number, dz: number, expr: any, seed: number, tilt = 0) =>
      api.person({ o, okey: key, x: RX + dx, z: cz - dz, seed, view: "front", front: { expr, mode: "stroll", phase: t * 3.6 + seed, tilt } });

    // ===== RESTAURANT : début et boucle =====
    if (t < T.err + 0.0 || t >= T.surtout) {
      const fin = t >= T.surtout;
      const parti = !fin && t >= T.sort + 0.3;
      if (!parti) api.person({ o: YUKI, okey: "yuki", x: RA - 0.1, z: -0.6, seed: 2, view: "front", front: { expr: fin ? "smile" : t < T.plup ? "grin" : "proud", mode: "sit" } });
      else { const k = ramp(t, T.sort + 0.3, T.err); api.person({ o: YUKI, okey: "yukiw", x: RA - 0.1 + k * 2.1, z: -1.2, seed: 2, view: "side", dir: [1, 0], side: { expr: "grin", mode: "march", phase: t * 1.4, stride: 0.8 } }); }
      if (!parti || fin) card("bol", bol, RA - 0.1, 0.6, 0.4, 0.36, 0.36, 0);
      if (!fin && t >= T.plup + 0.4) card("pieces", pieces, RA + 0.4, 0.55, 0.45, 0.26, 0.26, T.plup + 0.4);
      stand(SERVEUR, "serv", RA + 1.25, -0.9, -1, fin ? 15 : 0, fin ? "smile" : t >= T.plup + 0.6 ? "nervous" : "smile", 7);
    }
    // ===== ERREUR : gros plan sur les pièces =====
    if (between(T.err, T.reg)) {
      card("pieces", pieces, RA + 0.4, 0.55, 0.45, 0.32, 0.32, T.err - 1);
      card("croix", croix, RA + 0.4, 1.1, 0.5, 0.36, 0.36, T.err);
      stand(SERVEUR, "serv", RA + 0.8, -0.9, -1, 0, "shock", 7);
    }
    // ===== POURSUITE 1 (côté) =====
    if (between(T.reg, T.jap)) {
      runSide(YUKI, "yuki", -0.9, t < T.croit ? "grin" : "nervous", 2);
      runSide(SERVEUR, "serv", 0.8, "stern", 7);
      card("piecesR", pieces, RX - 1.0, 1.75, cz + 0.4, 0.3, 0.3, T.reg + 0.2);
    }
    // ===== LA VRAIE RÈGLE (duo) =====
    if (between(T.jap, T.e1) || between(T.e2, T.e3)) {
      for (let i = 0; i < 4; i++) { const z = -6 - i * 2.3, x = RX + (i % 2 ? 1.0 : -1.2), w = ((t * 0.5 + i * 0.37) % 1);
        api.person({ o: PASSANTS[i % 6], okey: "f" + i, x, z: z + (i % 2 ? 1 : -1) * (w * 2 - 1), seed: 30 + i, dir: [0, i % 2 ? 1 : -1], side: { expr: "neutral", mode: "march", phase: t * 1.1 + i, stride: 0.7 } }); }
    }
    if (between(T.jap, T.e1)) {
      stand(YUKI, "yuki", RX - 0.75, 0.15, 1, 0, t < T.serv ? "nervous" : t < T.env ? "shock" : "relief", 2);
      stand(SERVEUR, "serv", RX + 0.85, 0, -1, t < T.etapes ? 10 : 20, "smile", 7, { arms: "hold" });
      if (between(T.jap, T.serv)) card("pasde", pasDePourboire, RX + 0.05, 1.95, 0.6, 0.5, 0.5, T.jap);
      if (between(T.serv, T.env)) card("compris", compris, RX + 0.05, 1.95, 0.6, 0.62, 0.45, T.serv, 400, 300);
      if (between(T.gene, T.env)) card("goutte", goutte, RX + 1.15, 1.75, 0.4, 0.12, 0.14, T.gene);
      if (between(T.env, T.etapes)) card("env", enveloppe("御礼"), RX + 0.05, 1.95, 0.6, 0.6, 0.4, T.env, 400, 300);
      if (between(T.etapes, T.e1)) [["1", "#3f6fb5"], ["2", "#2a8f6a"], ["3", "#c0353a"]].forEach(([n, c], i) => card("num" + n, rond(n, c), RX - 0.48 + i * 0.48, 2.0, 0.5, 0.3, 0.3, T.etapes + 0.15 * i));
    }
    // ===== ÉTAPE 1 : courir =====
    if (between(T.e1, T.incl)) {
      runSide(YUKI, "yuki", -0.9, t < T.cours ? "nervous" : "laugh", 2);
      runSide(SERVEUR, "serv", 0.8, "stern", 7);
      card("piecesR", pieces, RX - 1.0, 1.75, cz + 0.4, 0.3, 0.3, T.e1 + 0.2);
    }
    if (between(T.incl, T.e2)) {
      runFront(YUKI, "yukif", -0.5, 3.8, "laugh", 2);
      runFront(SERVEUR, "servf", 0.5, 5.2, "smile", 7, 35 * Math.sin((t - T.incl) * 3));
      card("piecesF", pieces, RX + 0.5, 1.4, cz - 4.8, 0.3, 0.3, T.incl + 0.4);
    }
    // ===== ÉTAPE 2 : l'enveloppe =====
    if (between(T.e2, T.e3)) {
      const rendu = t >= T.trouve;
      stand(YUKI, "yuki", RX - 0.75, 0.15, 1, 0, t < T.glisse ? "grin" : !rendu ? "whistle" : t < T.dois ? "nervous" : "shock", 2);
      stand(SERVEUR, "serv", RX + 0.85, 0, -1, !rendu ? (t >= T.glisse ? 45 : 0) : t < T.deuxenv ? 0 : 50, rendu ? "smile" : "neutral", 7);
      const k = !rendu ? lerpT(T.glisse + 0.2, T.glisse + 1.0, 0, 1) : 1 - lerpT(T.trouve + 0.2, T.trouve + 0.9, 0, 1);
      card("env1", enveloppe("御礼"), mix(RX - 0.45, RX + 0.7, k), 1.1, 0.5, 0.3, 0.2, T.e2 + 0.3, 400, 300);
      if (t >= T.deuxenv) card("env2", enveloppe("お詫び"), RX - 0.45, 1.35, 0.55, 0.3, 0.2, T.deuxenv, 400, 300);
      if (between(T.dois, T.e3)) card("croixD", croix, RX - 0.75, 1.95, 0.3, 0.3, 0.3, T.dois);
    }
    // ===== ÉTAPE 3 : toute la ville court =====
    if (between(T.e3, T.shink)) {
      runFront(YUKI, "yukif", 0, 3.0, t < T.chef ? "nervous" : "shock", 2);
      runFront(SERVEUR, "servf", -0.6, 4.6, "smile", 7);
      if (t >= T.chef - 0.1) runFront(CHEF, "chef", 0.7, 5.4, "stern", 11);
      if (t >= T.rue - 0.1) [[-1.3, 6.4], [0.1, 6.8], [1.3, 6.2], [-0.6, 8.0], [0.9, 8.4]].forEach(([dx, dz], i) => runFront(PASSANTS[i], "rp" + i, dx, dz, "grin", 20 + i));
      if (t >= T.comm - 0.1) [[-1.6, 5.2], [1.6, 5.0]].forEach(([dx, dz], i) => { runFront(MARCHAND, "mc" + i, dx, dz, "laugh", 40 + i); card("pc" + i, pieces, RX + dx, 1.85, cz - dz + 0.2, 0.26, 0.26, T.comm + 0.2 * i); });
      card("piecesF", pieces, RX - 0.6, 1.3, cz - 4.2, 0.26, 0.26, T.e3 + 0.3);
    }
    // ===== SHINKANSEN =====
    if (between(T.shink, T.japon)) {
      api.person({ o: YUKI, okey: "yukis", x: 1.15, z: 0, seed: 2, view: "front", front: { expr: t < T.assis ? "relief" : "shock", mode: "sit", facing: -1 } });
      if (t >= T.assis - 0.05) {
        api.person({ o: SERVEUR, okey: "servs", x: 1.15, z: 0.75, seed: 7, view: "front", front: { expr: "smile", mode: "sit", facing: -1, arms: "hold" } });
        card("piecesS", pieces, 1.0, 1.05, 0.95, 0.24, 0.24, T.assis + 0.2);
        if (between(T.assis - 0.05, T.assis + 0.55)) api.card({ key: "burst" + Math.floor((t - T.assis) * 10), w: 500, h: 500, draw: (p) => fxBurst(p, (t - T.assis + 0.05) / 0.6), x: 1.1, y: 1.0, z: 0.8, W: 0.9, H: 0.9 });
      }
      if (t < T.assis) api.person({ o: PASSANTS[3], okey: "sp", x: -1.15, z: 0.4, seed: 12, view: "front", front: { expr: "neutral", mode: "sit", facing: 1 } });
    }
    // ===== TOUT LE JAPON =====
    if (between(T.japon, T.toi)) {
      const stop = t >= T.pers;
      const crowd: [Outfit, number, number][] = [[YUKI, 0, 4.0], [SERVEUR, -0.8, 5.2], [CHEF, 0.9, 5.6], [MARCHAND, -1.7, 6.4], [PASSANTS[0], 1.8, 6.8], [PASSANTS[1], -0.3, 7.4], [PASSANTS[2], 1.0, 8.2], [PASSANTS[3], -1.4, 8.8], [PASSANTS[4], 0.4, 9.6], [PASSANTS[5], 2.0, 10.2], [SALARYMAN, -2.1, 10.8]];
      crowd.forEach(([o, dx, dz], i) => stop ? api.person({ o, okey: "c" + i, x: RX + dx, z: cz - dz, seed: 60 + i, view: "front", front: { expr: "dazed", mode: "stand", arms: "up" } }) : runFront(o, "c" + i, dx, dz, i === 0 ? "nervous" : "grin", 60 + i));
      const hop = stop ? Math.abs(Math.sin((t - T.pers) * 4)) * 0.8 : 0;
      card("gp", grossePiece, RX, 2.15 + hop, cz - 6, 1.1, 1.1, T.japon + 0.2);
    }
    // ===== FIN =====
    if (between(T.toi, T.surtout)) {
      api.person({ o: YUKI, okey: "yuki", x: RX, z: 3.2, seed: 2, front: { expr: t < T.abo ? "grin" : "laugh", mode: "stand", arms: t >= T.abo ? "up" : "point", wave: t >= T.abo ? t * 3 : undefined } });
      if (t < T.abo) [["1", "#3f6fb5"], ["2", "#2a8f6a"], ["3", "#c0353a"]].forEach(([n, c], i) => card("n" + n, rond(n, c), RX - 0.5 + i * 0.5, 2.12, 3.0, 0.22, 0.26, T.toi + 0.15 * i));
    }
  };
};

export const POURBOIRE: ShortDef = {
  id: "Pourboire", frames: END, shots: SHOTS, words: words as any, audio: "pourboire/mix.wav",
  moods: { rue, dedans, resto, interdit, soir }, sun: [0.5, 0.8, 0.5], build,
  light: [
    { f: 0, mood: "resto" }, { f: F(T.err - 0.08), mood: "interdit", dur: 5 }, { f: F(T.reg - 0.08), mood: "rue", dur: 6 },
    { f: F(T.shink - 0.08), mood: "dedans" }, { f: F(T.japon - 0.08), mood: "soir" }, { f: F(T.toi - 0.08), mood: "rue", dur: 10 }, { f: F(T.surtout - 0.08), mood: "resto" },
  ],
  titles: [
    { a: 0, b: F(T.err), txt: "SI TU LAISSES\nUN POURBOIRE…", size: 100 },
    { a: F(T.err), b: F(T.jap - 0.1), txt: "ERREUR !", col: "rouge" },
    { a: F(T.jap), b: F(T.etapes - 0.1), txt: "PAS DE POURBOIRE\nAU JAPON", col: "vert", size: 88 },
    { a: F(T.etapes), b: F(T.e1), txt: "3 ÉTAPES" },
    { a: F(T.e1), b: F(T.e1 + 2.2), txt: "ÉTAPE 1" },
    { a: F(T.e2), b: F(T.e2 + 2.2), txt: "ÉTAPE 2" },
    { a: F(T.e3), b: F(T.e3 + 2.2), txt: "ÉTAPE 3" },
    { a: F(T.japon), b: F(T.toi - 0.1), txt: "TOUT LE JAPON\nCOURT", size: 96 },
    { a: F(T.toi), b: F(T.abo), txt: "1, 2 OU 3 ?" },
    { a: F(T.abo), b: F(T.surtout), txt: "ABONNE-TOI !", col: "rouge" },
  ],
};
