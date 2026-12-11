// NipponFlash — « La guerre des révérences » (reverence) : format TUTO ABSURDE en 3 étapes, moteur toon, mode gratuit.
// Voix : studio/stories/reverence.py (OmniVoice) ; fait réel et sources dans ce même .py. Lieux : TRAIN (origine), RUE (x = 40).
import * as THREE from "three";
import { ShortDef, Shot, Stage, FPS, sayer, ss, pop, ramp, mix, Mood } from "../moteur/engine";
import { Batch, box, cyl, rod, ctex, mat, glow } from "../moteur/geo";
import { LIGHTS } from "../moteur/look/lights";
import { YUKI, SALARYMAN, Pen, INK, fxBurst, fxPuff, Outfit, SKINS, mix as cmix } from "../moteur/toon";
import { GRADES } from "../moteur/look/grade";
import words from "./reverence-words.json";

const say = sayer(words as any);
const F = (t: number) => Math.round(t * FPS);
const T = {
  si: say("Si un Japonais"), plup: say("la plupart"), rel: say("Puis ils se"), err: say("Mais c'est une"), reg: say("Regarde"), jam: say("Il ne se"),
  jap: say("Au Japon, plus"), d15: say("degrés pour dire"), d30: say("pour un client"), d45: say("pour s'excuser"), etapes: say("Donc, il y a"),
  e1: say("Premièrement"), desc: say("Descends doucement"), dix: say("Dix degrés"), encore: say("Puis dix encore"), sil: say("S'il te demande"), hai: say("réponds juste"),
  e2: say("Deuxièmement"), cont: say("continue"), creuse: say("Creuse"), sous: say("Passe sous"), ress: say("Ressors"), mons: say("Un monsieur"), deux: say("deux mains"),
  appl: say("Les passants"), salue: say("Salue-les"),
  e3: say("Troisièmement"), metro: say("Incline-toi dans"), cafe: say("machine à café"), patron: say("Ton patron"), entr: say("toute l'entreprise"),
  tokyo: say("Bientôt"), trains: say("Les trains"), chats: say("Les chats"), pers: say("Et personne"), toi: say("Toi, tu"), abo: say("Abonne-toi"), surtout: say("Et surtout"),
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
const PATRON: Outfit = { ...SALARYMAN, jacket: "#2a2a34", tie: "#f0a21e", hair: "#bdbdbd", glasses: true, build: "stout" } as Outfit;

// ---------------- ambiances ----------------
const D = LIGHTS.day;
const dedans: Mood = { L: { ...D, lit: [1.5, 1.42, 1.3], shade: [0.46, 0.44, 0.5], lift: [0.05, 0.05, 0.09], sideK: 0.86, fogNear: 60, fogFar: 260, fog: "#e8e0d0", charTint: [1, 0.97, 0.94] }, sat: 1.1 };
const interdit: Mood = { L: { ...D, lit: [1.45, 0.82, 0.78], shade: [0.34, 0.16, 0.2], lift: [0.08, 0.03, 0.05], sideK: 0.8, fogNear: 30, fogFar: 120, fog: "#5a1e28", charTint: [1.0, 0.8, 0.78], charShade: 0.8, sideTint: [1.0, 0.75, 0.75] }, sat: 1.15, sky: ["#7a2030", "#6a1c2a", "#561624", "#44121e", "#300c16"], grade: GRADES.golden };
const rue: Mood = { L: { ...D }, sat: 1.12 };
const soir: Mood = { L: { ...D, lit: [1.5, 1.15, 0.9], shade: [0.4, 0.3, 0.42], lift: [0.07, 0.04, 0.08], fog: "#f0b890", fogNear: 40, fogFar: 160 }, sat: 1.2, sky: ["#ffb070", "#ff9a6a", "#e07a7a", "#9a5a8a", "#4a3a6a"], grade: GRADES.golden };

// ---------------- plans ----------------
const RX = 40;
const shot = (a: number, b: number, s: Omit<Shot, "a" | "b">): Shot => ({ a, b, ...s });
const duo = { pos: [RX + 0.05, 1.5, 5.2] as [number, number, number], look: [RX + 0.05, 1.3, 0] as [number, number, number], fov: 44 };
const SHOTS: Shot[] = [
  // intro : les deux face à face
  shot(0, F(T.err - 0.08), { from: { ...duo, pos: [RX + 0.1, 1.55, 5.8] }, to: { ...duo, pos: [RX + 0.05, 1.5, 5.0], fov: 43 }, blur: 3, focus: [RX, 1.2, 0] }),
  shot(F(T.err - 0.08), F(T.jap - 0.08), { from: { pos: [RX + 0.6, 1.4, 4.4], look: [RX + 0.5, 1.15, 0], fov: 44 }, to: { pos: [RX + 0.55, 1.4, 4.0], look: [RX + 0.5, 1.1, 0], fov: 43 }, glide: 10, blur: 5, kicks: [F(T.err) + 3] }),
  shot(F(T.jap - 0.08), F(T.etapes - 0.08), { from: { pos: [RX + 0.4, 1.5, 5.2], look: [RX + 0.3, 1.3, 0], fov: 44 }, to: { pos: [RX + 0.35, 1.5, 4.8], look: [RX + 0.3, 1.3, 0], fov: 43 }, glide: 14, blur: 3 }),
  shot(F(T.etapes - 0.08), F(T.e1 - 0.08), { from: { ...duo, pos: [RX, 1.6, 5.2] }, to: { ...duo, pos: [RX, 1.6, 4.8] }, glide: 12, blur: 3 }),
  // étape 1
  shot(F(T.e1 - 0.08), F(T.sil - 0.08), { from: { pos: [RX - 0.4, 1.35, 4.4], look: [RX - 0.3, 1.05, 0], fov: 44 }, to: { pos: [RX - 0.35, 1.3, 4.0], look: [RX - 0.3, 1.0, 0], fov: 43 }, glide: 12, blur: 4, kicks: [F(T.dix) + 2, F(T.encore) + 2] }),
  shot(F(T.sil - 0.08), F(T.e2 - 0.08), { from: { ...duo }, to: { ...duo, pos: [RX + 0.05, 1.45, 4.0], fov: 41 }, glide: 12, blur: 3, kicks: [F(T.hai) + 10] }),
  // étape 2 : sous la rue
  shot(F(T.e2 - 0.08), F(T.ress - 0.08), { from: { pos: [RX - 0.1, 1.6, 4.8], look: [RX - 0.1, 0.7, 0], fov: 46 }, to: { pos: [RX, 1.7, 4.4], look: [RX, 0.4, 0], fov: 48 }, glide: 12, blur: 3, kicks: [F(T.creuse) + 2] }),
  shot(F(T.ress - 0.08), F(T.appl - 0.08), { from: { pos: [RX + 1.3, 1.5, 4.0], look: [RX + 1.4, 1.1, 0], fov: 44 }, to: { pos: [RX + 1.2, 1.45, 3.6], look: [RX + 1.3, 1.1, 0], fov: 42 }, glide: 12, blur: 4, kicks: [F(T.ress) + 6] }),
  shot(F(T.appl - 0.08), F(T.e3 - 0.08), { from: { pos: [RX + 1.0, 1.7, 6.4], look: [RX + 1.2, 1.2, 0], fov: 48 }, to: { pos: [RX + 1.0, 1.65, 5.8], look: [RX + 1.2, 1.2, 0], fov: 46 }, glide: 14, blur: 2 }),
  // étape 3 : train
  shot(F(T.e3 - 0.08), F(T.patron - 0.08), { from: { pos: [0.1, 1.55, 5.5], look: [0, 1.0, -1], fov: 50 }, to: { pos: [0.1, 1.5, 4.4], look: [0, 1.0, -1], fov: 48 }, blur: 3 }),
  shot(F(T.patron - 0.08), F(T.tokyo - 0.08), { from: { pos: [-0.3, 1.5, 3.4], look: [0.1, 1.1, -1.6], fov: 46 }, to: { pos: [-0.3, 1.5, 3.0], look: [0.1, 1.1, -1.6], fov: 50 }, glide: 12, blur: 3, kicks: [F(T.entr) + 4] }),
  // tout Tokyo
  shot(F(T.tokyo - 0.08), F(T.toi - 0.08), { from: { pos: [RX + 0.2, 2.4, 9.0], look: [RX, 1.2, -2], fov: 50 }, to: { pos: [RX + 0.1, 2.1, 7.6], look: [RX, 1.2, -2], fov: 48 }, blur: 2 }),
  // fin
  shot(F(T.toi - 0.08), F(T.surtout - 0.08), { from: { pos: [RX + 0.25, 1.55, 6.6], look: [RX, 1.6, 3.2], fov: 42 }, to: { pos: [RX + 0.15, 1.55, 6.1], look: [RX, 1.62, 3.2], fov: 40 }, glide: 12, blur: 5 }),
  shot(F(T.surtout - 0.08), END, { from: { ...duo, pos: [RX + 0.05, 1.5, 4.5], fov: 42 }, to: { ...duo, pos: [RX + 0.1, 1.55, 5.4], fov: 44 }, glide: 12, blur: 3 }),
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
const angle = (deg: number, col: string) => (p: Pen) => { // rapporteur : un trait couché de deg degrés
  p.ell(150, 220, 130, 130, "#fffaf0", 10, 180, 360); p.line([[20, 220], [280, 220]], INK, 10);
  const a = (deg * Math.PI) / 180; p.line([[150, 220], [150 + 125 * Math.cos(-Math.PI / 2 + a), 220 + 125 * Math.sin(-Math.PI / 2 + a)]], col, 16);
  const g = p.g; g.fillStyle = col; g.textAlign = "center"; g.font = '900 64px "Arial Black",sans-serif'; g.fillText(deg + "°", 150, 290);
};
const carteVisite = (p: Pen) => {
  p.poly([[20, 20], [380, 20], [380, 230], [20, 230]], "#fffaf0", 10);
  const g = p.g; g.fillStyle = INK; g.textAlign = "center"; g.textBaseline = "middle";
  g.font = '900 64px "Noto Sans CJK JP","Noto Sans CJK TC",sans-serif'; g.fillText("山田 太郎", 200, 110);
  g.font = '700 28px "Noto Sans CJK JP",sans-serif'; g.fillStyle = "#555"; g.fillText("株式会社 さくら", 200, 175);
  p.ell(60, 60, 18, 18, "#c0353a", 0);
};
const mains = (p: Pen) => { carteVisite(p); for (const s of [-1, 1]) p.ell(200 + s * 175, 200, 38, 30, "#ffe2c2", 9); };
const croix = (p: Pen) => { p.line([[40, 40], [260, 260]], "#ff4a4a", 40); p.line([[260, 40], [40, 260]], "#ff4a4a", 40); };
const bulleHai = (p: Pen) => { p.ell(150, 130, 135, 100, "#ffffff", 10); p.poly([[120, 215], [90, 285], [170, 222]], "#ffffff", 0); const g = p.g; g.fillStyle = INK; g.textAlign = "center"; g.textBaseline = "middle"; g.font = '900 110px "Noto Sans CJK JP",sans-serif'; g.fillText("はい", 150, 135); };
const bulleOk = (p: Pen) => { p.ell(150, 130, 135, 100, "#ffffff", 10); p.poly([[180, 215], [210, 285], [130, 222]], "#ffffff", 0); const g = p.g; g.fillStyle = INK; g.textAlign = "center"; g.textBaseline = "middle"; g.font = '900 120px "Arial Black",sans-serif'; g.fillText("?", 150, 135); };
const tasse = (p: Pen) => { p.poly([[70, 110], [230, 110], [210, 270], [90, 270]], "#ffffff", 10); p.ell(248, 180, 36, 44, null, 10); p.ell(150, 112, 80, 16, "#6b3e22", 6); for (let i = 0; i < 3; i++) p.stroke([[110 + i * 40, 90], [100 + i * 40, 60], [115 + i * 40, 25]], 8, "#c9c9d6"); };
const train = (p: Pen) => { // rame vue de côté
  p.poly([[20, 60], [560, 60], [600, 120], [600, 220], [20, 220]], "#f2f4f7", 10); p.line([[20, 175], [600, 175]], "#2e9e5a", 16);
  for (let i = 0; i < 5; i++) p.poly([[45 + i * 100, 85], [120 + i * 100, 85], [120 + i * 100, 140], [45 + i * 100, 140]], "#7dd3fc", 6);
  for (const x of [90, 220, 420, 540]) p.ell(x, 232, 26, 26, "#3a3f4b", 8);
};
const chat = (p: Pen) => { // chat qui s'incline
  p.ell(170, 200, 110, 60, "#f0a21e", 10); p.stroke([[270, 190], [300, 120], [280, 90]], 14, "#f0a21e");
  p.ell(70, 235, 52, 46, "#f0a21e", 10); p.poly([[30, 205], [38, 165], [62, 195]], "#f0a21e", 8); p.poly([[80, 195], [104, 168], [110, 205]], "#f0a21e", 8);
  p.stroke([[45, 238], [60, 244]], 6); p.stroke([[80, 244], [95, 238]], 6);
};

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
  b.build(root); nc.build(root, false);

  // ---------------- mise en scène ----------------
  return (t: number, f: number, api: Stage, s: Shot) => {
    if (vitreTex) vitreTex.offset.x = (t * 0.35) % 1;
    const between = (a: number, c: number) => t >= a && t < c;
    const lerpT = (a: number, c: number, v0: number, v1: number) => mix(v0, v1, ss(ramp(t, a, c)));
    // une personne qui s'incline vers l'autre (facing +1 = vers la droite)
    const bow = (o: Outfit, key: string, x: number, z: number, facing: -1 | 1, deg: number, expr: any, seed: number, y = 0, extra: any = {}) =>
      api.person({ o, okey: key, x, y, z, seed, view: "front", front: { facing, look: 0.8 * facing, tilt: facing * deg, expr, mode: "stand", ...extra } });
    const card = (key: string, draw: (p: Pen) => void, x: number, y: number, z: number, W: number, H: number, t0: number, w = 300, h = 300, roll = 0) => {
      const k = pop(ramp(t, t0, t0 + 0.3)); if (k > 0) api.card({ key, w, h, draw, x, y, z, W: W * k, H: H * k, roll });
    };

    // ===== RUE : face à face (intro, étapes 1 et 2, boucle finale) =====
    const enRue = t < T.e3 - 0.1 || t >= T.tokyo - 0.1;
    if (enRue) {
      for (let i = 0; i < 4; i++) { const z = -6 - i * 2.3, x = RX + (i % 2 ? 1.0 : -1.2), w = ((t * 0.5 + i * 0.37) % 1), gens = t >= T.tokyo - 0.1;
        api.person({ o: PASSANTS[i % 6], okey: "f" + i, x, z: z + (i % 2 ? 1 : -1) * (w * 2 - 1), seed: 30 + i, view: gens ? "front" : undefined, dir: [0, i % 2 ? 1 : -1], side: { expr: "neutral", mode: "march", phase: t * 1.1 + i, stride: 0.7 }, front: { expr: gens ? "dazed" : "neutral", mode: "stroll", phase: t * 1.1 + i, tilt: gens ? (i % 2 ? 80 : -80) : 0 } }); }
    }
    if (t < T.e3 - 0.1) {
      // angle du monsieur (salaryman, à droite, s'incline vers la gauche)
      let sDeg = lerpT(0, 0.8, 5, 30);
      sDeg = t < T.rel ? sDeg : t < T.reg ? lerpT(T.rel, T.rel + 0.5, 30, 0) : lerpT(T.reg, T.reg + 0.6, 0, 60);
      if (t >= T.jap) sDeg = t < T.d15 ? 0 : t < T.d30 ? 15 : t < T.d45 ? 30 : t < T.etapes ? 45 : 50;
      if (t >= T.e1) sDeg = lerpT(T.e1, T.desc, 50, 60);
      if (t >= T.desc) sDeg = 65;
      if (t >= T.e2) sDeg = 70;
      // angle de Yuki (à gauche, s'incline vers la droite)
      let yDeg = t < T.plup ? lerpT(0.6, T.plup, 0, 15) : t < T.rel ? lerpT(T.plup, T.plup + 0.4, 15, 50) : t < T.reg ? lerpT(T.rel, T.rel + 0.5, 50, 0) : 0;
      if (t >= T.jap) yDeg = 0;
      if (t >= T.e1) yDeg = t < T.desc ? lerpT(T.e1, T.desc, 0, 30) : t < T.dix ? lerpT(T.desc, T.dix, 30, 45) : t < T.encore ? lerpT(T.dix, T.dix + 0.3, 45, 55) : lerpT(T.encore, T.encore + 0.3, 55, 65);
      if (t >= T.e2) yDeg = lerpT(T.e2, T.cont, 65, 90);
      const sous = t >= T.creuse - 0.1 && t < T.ress, sorti = t >= T.ress;
      const yy = t < T.creuse - 0.1 ? 0 : sous ? lerpT(T.creuse - 0.1, T.sous, 0, -1.9) : lerpT(T.ress, T.ress + 0.5, -1.9, 0);
      const yx = sorti ? RX + 1.6 : RX - 0.75;
      const yExpr = t < T.plup ? "smile" : t < T.rel ? "nervous" : t < T.err ? "relief" : t < T.jam ? "shock" : t < T.e1 ? "dazed" : t < T.sil ? "flat" : t < T.e2 ? (t > T.hai ? "grin" : "nervous") : sous ? "flat" : t < T.appl ? "proud" : "laugh";
      if (!(sous && t > T.sous)) bow(YUKI, "yuki", yx, 0.15, sorti ? -1 : 1, sorti ? (t >= T.salue ? 75 : 85) : yDeg, yExpr, 2, yy);
      const sExpr = t < T.rel ? "smile" : t < T.reg ? "neutral" : t < T.jap ? "stern" : t < T.e1 ? "smile" : t < T.sil ? "nervous" : t < T.e2 ? "nervous" : "shock";
      if (!sorti) bow(SALARYMAN, "sal", RX + 0.85, 0, -1, sDeg, sExpr, 7);
      // cartes
      if (between(T.err, T.jap)) card("croix", croix, RX - 0.75, 1.9, 0.3, 0.4, 0.4, T.err);
      if (between(T.d15 - 0.1, T.etapes)) [15, 30, 45].forEach((d, i) => { const t0 = [T.d15, T.d30, T.d45][i]; if (t >= t0 - 0.1) card("ang" + d, angle(d, ["#2a8f6a", "#e08a1e", "#c0353a"][i]), RX - 0.3 + i * 0.55, 1.95, 0.6, 0.48, 0.48, t0 - 0.1); });
      if (between(T.etapes, T.e1)) [["1", "#3f6fb5"], ["2", "#2a8f6a"], ["3", "#c0353a"]].forEach(([n, c], i) => card("num" + n, rond(n, c), RX - 0.48 + i * 0.48, 2.0, 0.5, 0.3, 0.3, T.etapes + 0.15 * i));
      if (between(T.sil, T.hai)) card("bok", bulleOk, RX + 0.95, 1.75, 0.3, 0.42, 0.42, T.sil);
      if (between(T.hai + 0.3, T.e2)) card("bhai", bulleHai, RX - 0.95, 1.75, 0.3, 0.42, 0.42, T.hai + 0.3);
      if (between(T.creuse - 0.1, T.sous + 0.8)) api.card({ key: "puff" + Math.floor((t - T.creuse) * 10), w: 300, h: 300, draw: (p) => fxPuff(p, ((t - T.creuse + 0.1) % 0.6) / 0.6), x: RX - 0.75, y: 0.25, z: 0.3, W: 0.9, H: 0.9, soft: true });
      if (between(T.ress, T.ress + 0.6)) api.card({ key: "burst" + Math.floor((t - T.ress) * 10), w: 500, h: 500, draw: (p) => fxBurst(p, (t - T.ress) / 0.6), x: RX + 1.6, y: 0.4, z: 0.2, W: 1.0, H: 1.0 });
      // le monsieur à la carte, puis les passants qui applaudissent
      if (t >= T.mons - 0.1) {
        const k = lerpT(T.mons - 0.1, T.mons + 0.4, 0, 1);
        bow(PASSANTS[5], "mons", RX + 2.6 + (1 - k) * 1.5, 0.3, -1, t < T.deux ? 20 : 45, t < T.appl ? "smile" : "grin", 70);
        if (between(T.mons + 0.2, T.appl)) card("carte", t < T.deux ? carteVisite : mains, t < T.deux ? RX + 2.25 : RX + 1.9, t < T.deux ? 1.05 : 1.9, 0.5, t < T.deux ? 0.28 : 0.7, t < T.deux ? 0.175 : 0.44, t < T.deux ? T.mons + 0.2 : T.deux - 0.15, 400, 250);
      }
      if (t >= T.appl - 0.1) [[PASSANTS[0], RX + 0.2, -1.2], [PASSANTS[1], RX + 1.1, -1.8], [PASSANTS[2], RX + 2.2, -1.5]].forEach(([o, x, z], i) =>
        api.person({ o: o as Outfit, okey: "a" + i, x: x as number, z: z as number, seed: 80 + i, view: "front", front: { expr: t >= T.salue ? "relief" : "laugh", mode: "stand", arms: t >= T.salue ? undefined : "up", wave: t * 4 + i, tilt: t >= T.salue ? (i === 2 ? -40 : 40) : 0 } }));
      if (between(T.appl, T.appl + 1.2)) api.card({ key: "bravo" + Math.floor((t - T.appl) * 8), w: 500, h: 500, draw: (p) => fxBurst(p, ((t - T.appl) % 0.6) / 0.6), x: RX + 1.1, y: 2.0, z: -1.0, W: 1.2, H: 1.2 });
    }
    // ===== TRAIN : étape 3 =====
    if (between(T.e3 - 0.1, T.tokyo - 0.1)) {
      const tous = t >= T.entr;
      const sp = [[-1.15, -2.2, 0], [-1.15, 1.6, 1], [1.15, -0.6, 2], [1.15, 1.7, 3], [1.15, -3.4, 4], [-1.15, -4.6, 5]] as const;
      sp.forEach(([x, z, v], i) => api.person({ o: PASSANTS[v], okey: "p" + i, x, z, seed: 10 + i, view: "front", front: { expr: tous ? "dazed" : t > T.metro ? "shock" : "neutral", mode: "sit", tilt: tous ? (x > 0 ? -55 : 55) : 0, facing: x > 0 ? -1 : 1 } }));
      bow(YUKI, "yuki", 0.1, 0.2, -1, t < T.metro ? lerpT(T.e3, T.metro, 0, 60) : 70 + 5 * Math.sin(t * 2), "proud", 2);
      if (t >= T.patron - 0.1) bow(PATRON, "patron", -0.4, -1.5, 1, lerpT(T.patron, T.patron + 0.5, 0, 70), t < T.entr ? "nervous" : "dazed", 90);
      if (between(T.cafe - 0.1, T.patron)) card("tasse", tasse, -0.5, 1.75, 0.6, 0.4, 0.4, T.cafe - 0.1);
    }
    // ===== TOUT TOKYO =====
    if (between(T.tokyo - 0.1, T.toi)) {
      [[-1.6, 1.5], [1.6, 1.0], [-0.6, -0.5], [0.8, -1.5], [-1.8, -3]].forEach(([dx, z], i) => bow(PASSANTS[i % 6], "t" + i, RX + dx, z, dx > 0 ? -1 : 1, 85, "dazed", 100 + i));
      bow(YUKI, "yuki", RX, 3.0, 1, 88, t >= T.pers ? "nervous" : "proud", 2);
      if (t >= T.trains - 0.1) card("train", train, RX + 0.2, 3.3, -3, 2.4, 1.0, T.trains - 0.1, 620, 260, -0.35);
      if (t >= T.chats - 0.1) card("chat", chat, RX + 0.9, 0.35, 3.6, 0.6, 0.6, T.chats - 0.1);
    }
    // ===== FIN =====
    if (between(T.toi, T.surtout)) {
      api.person({ o: YUKI, okey: "yuki", x: RX, z: 3.2, seed: 2, front: { expr: t < T.abo ? "grin" : "laugh", mode: "stand", arms: t >= T.abo ? "up" : "point", wave: t >= T.abo ? t * 3 : undefined } });
      if (t < T.abo) [["1", "#3f6fb5"], ["2", "#2a8f6a"], ["3", "#c0353a"]].forEach(([n, c], i) => card("n" + n, rond(n, c), RX - 0.5 + i * 0.5, 2.12, 3.0, 0.22, 0.26, T.toi + 0.15 * i));
    }
    if (t >= T.surtout) { // retour au début : la boucle
      bow(YUKI, "yuki", RX - 0.75, 0.15, 1, 0, "smile", 2);
      bow(SALARYMAN, "sal", RX + 0.85, 0, -1, lerpT(T.surtout + 0.4, END / FPS, 0, 25), "smile", 7);
    }
  };
};

export const REVERENCE: ShortDef = {
  id: "Reverence", frames: END, shots: SHOTS, words: words as any, audio: "reverence/mix.wav",
  moods: { rue, dedans, interdit, soir }, sun: [0.5, 0.8, 0.5], build,
  light: [
    { f: 0, mood: "rue" }, { f: F(T.err), mood: "interdit", dur: 5 }, { f: F(T.jap), mood: "rue", dur: 10 },
    { f: F(T.e3 - 0.08), mood: "dedans" }, { f: F(T.tokyo - 0.08), mood: "soir" }, { f: F(T.toi - 0.08), mood: "rue", dur: 10 },
  ],
  titles: [
    { a: 0, b: F(T.err), txt: "SI UN JAPONAIS\nTE SALUE…", size: 104 },
    { a: F(T.err), b: F(T.jap - 0.1), txt: "ERREUR !", col: "rouge" },
    { a: F(T.jap), b: F(T.etapes - 0.1), txt: "LA VRAIE RÈGLE", col: "vert" },
    { a: F(T.etapes), b: F(T.e1), txt: "3 ÉTAPES" },
    { a: F(T.e1), b: F(T.e1 + 2.2), txt: "ÉTAPE 1" },
    { a: F(T.e2), b: F(T.e2 + 2.2), txt: "ÉTAPE 2" },
    { a: F(T.e3), b: F(T.e3 + 2.2), txt: "ÉTAPE 3" },
    { a: F(T.tokyo), b: F(T.toi - 0.1), txt: "TOUT TOKYO\nPLIÉ EN DEUX", size: 96 },
    { a: F(T.toi), b: F(T.abo), txt: "1, 2 OU 3 ?" },
    { a: F(T.abo), b: F(T.surtout), txt: "ABONNE-TOI !", col: "rouge" },
  ],
};
