// NipponFlash — « Si tu prends un bain au Japon le 22 décembre » : format TUTO ABSURDE en 3 étapes, moteur toon, mode gratuit.
// Voix : studio/stories/yuzuyu.py (OmniVoice) ; fait réel (yuzuyu, bain de yuzu du solstice d'hiver) et sources dans ce même .py.
// Lieux : SALLE DE BAIN de Yuki (origine), RUE (x = 40).
import * as THREE from "three";
import { ShortDef, Shot, Stage, FPS, sayer, ss, pop, ramp, mix, Mood } from "../moteur/engine";
import { Batch, box, ctex, mat, glow } from "../moteur/geo";
import { LIGHTS } from "../moteur/look/lights";
import { YUKI, SALARYMAN, Pen, INK, Outfit, SKINS, mix as cmix } from "../moteur/toon";
import { GRADES } from "../moteur/look/grade";
import words from "./yuzuyu-words.json";

const say = sayer(words as any);
const F = (t: number) => Math.round(t * FPS);
const T = {
  si: say("Si tu"), plup: say("la plupart"), err: say("Mais c'est une"), toji: say("c'est toji"), nuit: say("La nuit la"),
  met: say("Ce soir-la"), agrume: say("petit agrume"), sent: say("Ca sent"), nom: say("Ce bain s'appelle"), rhume: say("Il parait"),
  capy: say("Meme les capybaras"), etapes: say("Donc, il y a"),
  e1: say("Premierement"), dix: say("Puis dix"), cent: say("Puis cent"), fluo: say("Ta baignoire"), chat: say("Ton chat"),
  e2: say("Deuxiemement"), capy2: say("Et les capybaras"), tous: say("Tout le monde dans"), deb: say("L'eau deborde"),
  e3: say("Troisiemement"), onsen: say("Tokyo devient"), fuji: say("Le mont Fuji"), trains: say("Les trains"), aah: say("Cent vingt"),
  toi: say("Toi, tu"), abo: say("Abonne-toi"), surtout: say("Et surtout"),
};
const LAST = (words as any[])[(words as any[]).length - 1].b;
const END = F(LAST + 1.2);

// ---------------- personnages ----------------
const MERE: Outfit = { jacket: "#c25a7a", pants: "#3b3f52", boots: "#4a3426", hat: "hair", hair: "#2a1a14", longHair: "#2a1a14", skin: SKINS[0] } as Outfit;
const VOISIN: Outfit = { ...SALARYMAN, jacket: "#5d7a3a", tie: "#f0a21e", hair: "#3a2a20" } as Outfit;
const PAPY: Outfit = { jacket: "#e0e0e0", pants: "#2c3550", boots: INK, hat: "hair", hair: "#d0d0d0", glasses: true, skin: SKINS[0], build: "stout" } as Outfit;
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
const nuit: Mood = { L: { ...D, lit: [0.95, 1.0, 1.3], shade: [0.24, 0.26, 0.44], lift: [0.04, 0.05, 0.1], fog: "#2a3a6a", fogNear: 30, fogFar: 120, charTint: [0.9, 0.95, 1.1] }, sat: 1.1, sky: ["#1a2a5a", "#18264e", "#141f42", "#101836", "#0a1028"] };
const soir: Mood = { L: { ...D, lit: [1.5, 1.2, 0.85], shade: [0.4, 0.32, 0.4], lift: [0.07, 0.05, 0.06], fog: "#f0c890", fogNear: 40, fogFar: 160 }, sat: 1.2, sky: ["#ffc070", "#ffb06a", "#e8907a", "#9a6a8a", "#4a3a6a"], grade: GRADES.golden };

// ---------------- plans ----------------
const RX = 40;
const shot = (a: number, b: number, s: Omit<Shot, "a" | "b">): Shot => ({ a, b, ...s });
const large = { pos: [0, 1.5, 5.6] as [number, number, number], look: [0, 1.15, -0.5] as [number, number, number], fov: 46 };
const bain = { pos: [0.3, 1.65, 4.8] as [number, number, number], look: [0.3, 1.05, -1.0] as [number, number, number], fov: 44 };
const rueP = { pos: [RX, 1.8, 8.0] as [number, number, number], look: [RX, 1.9, -1] as [number, number, number], fov: 50 };
const SHOTS: Shot[] = [
  // intro : Yuki, son bain moussant
  shot(0, F(T.err - 0.08), { from: { ...large, pos: [0.1, 1.5, 6.0] }, to: { ...large, pos: [0.05, 1.45, 5.0], fov: 45 }, blur: 3, focus: [0, 1.2, 0.6] }),
  shot(F(T.err - 0.08), F(T.toji - 0.6), { from: { ...large, pos: [-0.4, 1.4, 3.4], look: [-0.5, 1.2, 0] }, to: { ...large, pos: [-0.4, 1.4, 3.0], look: [-0.5, 1.2, 0], fov: 43 }, glide: 10, blur: 5, kicks: [F(T.err) + 3] }),
  // la vraie règle : tōji, le yuzu
  shot(F(T.toji - 0.6), F(T.met - 0.08), { from: { ...large, pos: [0.3, 1.55, 5.6] }, to: { ...large, pos: [0.2, 1.5, 4.9] }, glide: 14, blur: 3 }),
  shot(F(T.met - 0.08), F(T.rhume - 0.08), { from: bain, to: { ...bain, pos: [0.4, 1.65, 3.1] }, glide: 12, blur: 3, kicks: [F(T.nom) + 4] }),
  shot(F(T.rhume - 0.08), F(T.etapes - 0.08), { from: { ...bain, pos: [0.5, 1.55, 4.2], fov: 44 }, to: { ...bain, pos: [0.5, 1.5, 3.8], fov: 43 }, glide: 12, blur: 4, kicks: [F(T.capy) + 4] }),
  shot(F(T.etapes - 0.08), F(T.e1 - 0.08), { from: large, to: { ...large, pos: [0, 1.5, 4.9] }, glide: 12, blur: 3 }),
  // étape 1 : un yuzu, dix, cent ; le chat
  shot(F(T.e1 - 0.08), F(T.chat - 0.08), { from: bain, to: { ...bain, pos: [0.3, 1.65, 4.3] }, glide: 12, blur: 4, kicks: [F(T.cent) + 3, F(T.fluo) + 4] }),
  shot(F(T.chat - 0.08), F(T.e2 - 0.08), { from: { ...large, pos: [-0.6, 1.3, 3.4], look: [-1.2, 1.0, 0] }, to: { ...large, pos: [-0.6, 1.3, 3.0], look: [-1.2, 1.0, 0] }, glide: 10, blur: 5 }),
  // étape 2 : tout le monde dans la baignoire
  shot(F(T.e2 - 0.08), F(T.deb - 0.08), { from: { ...bain, pos: [0.2, 1.8, 5.4], fov: 48 }, to: { ...bain, pos: [0.2, 1.75, 4.9], fov: 47 }, glide: 12, blur: 3, kicks: [F(T.capy2) + 4] }),
  // l'eau déborde dans la rue ; étape 3 : tout le Japon
  shot(F(T.deb - 0.08), F(T.fuji - 0.08), { from: rueP, to: { ...rueP, pos: [RX, 1.75, 7.0] }, blur: 2, kicks: [F(T.onsen) + 4] }),
  shot(F(T.fuji - 0.08), F(T.aah - 0.08), { from: { pos: [RX, 2.4, 9.6], look: [RX, 3.2, -1], fov: 52 }, to: { pos: [RX, 2.3, 8.6], look: [RX, 3.0, -1], fov: 50 }, glide: 12, blur: 2, kicks: [F(T.trains) + 4] }),
  shot(F(T.aah - 0.08), F(T.toi - 0.08), { from: { pos: [RX, 2.2, 9.6], look: [RX, 2.0, -1], fov: 50 }, to: { pos: [RX, 2.0, 8.2], look: [RX, 1.8, -1], fov: 48 }, blur: 2 }),
  // fin
  shot(F(T.toi - 0.08), F(T.surtout - 0.08), { from: { pos: [RX + 0.25, 1.55, 6.6], look: [RX, 1.6, 3.2], fov: 42 }, to: { pos: [RX + 0.15, 1.55, 6.1], look: [RX, 1.62, 3.2], fov: 40 }, glide: 12, blur: 5 }),
  shot(F(T.surtout - 0.08), END, { from: { ...large, pos: [0.05, 1.45, 5.0], fov: 45 }, to: { ...large, pos: [0.1, 1.5, 6.0], fov: 46 }, glide: 12, blur: 3, focus: [0, 1.2, 0.6] }),
];

// ---------------- textures ----------------
const sol = (k: string, a: string, b: string) => ctex("sol" + k, 512, 512, (g, r) => { g.fillStyle = b; g.fillRect(0, 0, 512, 512); for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = [a, cmix(a, b, 0.15), cmix(a, "#ffffff", 0.08)][Math.floor(r() * 3)]; g.fillRect(x * 128 + 3, y * 128 + 3, 122, 122); } });
const carreaux = (k: string, a: string, b: string) => ctex("car" + k, 512, 512, (g) => { g.fillStyle = b; g.fillRect(0, 0, 512, 512); g.fillStyle = a; for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) g.fillRect(x * 64 + 3, y * 64 + 3, 58, 58); });
const vertSign = (k: string, txt: string, bg: string) => ctex("vs" + k, 128, 512, (g) => {
  g.fillStyle = INK; g.fillRect(0, 0, 128, 512); g.fillStyle = bg; g.fillRect(8, 8, 112, 496); g.fillStyle = "#fff6e0"; g.textAlign = "center"; g.textBaseline = "middle";
  g.font = '900 84px "Noto Sans CJK JP","Noto Sans CJK TC",sans-serif'; [...txt].forEach((c, i) => g.fillText(c, 64, 70 + i * 112));
});

// ---------------- dessins 2D ----------------
const JP = '"Noto Sans CJK JP",sans-serif';
const txt = (p: Pen, s: string, x: number, y: number, size: number, col = "#fff", font = '"Arial Black",sans-serif') => { const g = p.g; g.fillStyle = col; g.textAlign = "center"; g.textBaseline = "middle"; g.font = `900 ${size}px ${font}`; g.fillText(s, x, y); };
const rond = (n: string, col: string) => (p: Pen) => { p.ell(150, 150, 130, 130, col, 12); txt(p, n, 150, 160, 170); };
const croix = (p: Pen) => { p.line([[40, 40], [260, 260]], "#ff4a4a", 40); p.line([[260, 40], [40, 260]], "#ff4a4a", 40); };
const cal = (j: string, m: string, col: string) => (p: Pen) => { p.poly([[14, 30], [226, 30], [226, 266], [14, 266]], "#fffaf0", 8); p.poly([[14, 30], [226, 30], [226, 96], [14, 96]], col, 0); for (const x of [70, 170]) p.ell(x, 30, 10, 18, "#888", 4); txt(p, m, 120, 64, 40); txt(p, j, 120, 182, 110, INK); };
// étiquette — toile 360 x 140
const etiq = (s: string, col: string, font?: string) => (p: Pen) => { p.poly([[10, 14], [350, 14], [350, 126], [10, 126]], col, 8); txt(p, s, 180, 74, s.length > 8 ? 40 : 52, "#fff", font); };
const bulle = (s: string) => (p: Pen) => { p.ell(150, 130, 135, 100, "#ffffff", 10); p.poly([[120, 215], [90, 285], [170, 222]], "#ffffff", 0); txt(p, s, 150, 138, s.length > 4 ? 52 : s.length > 3 ? 64 : 100, INK); };
const etin = (p: Pen) => { const pts: [number, number][] = []; for (let k = 0; k < 8; k++) { const r = k % 2 ? 12 : 54, b = k * 0.785 - 1.57; pts.push([60 + r * Math.cos(b), 60 + r * Math.sin(b)]); } p.poly(pts, "#fff3b0", 5); };
// yuzu — toile 140 x 140
const yuzu = (p: Pen) => { p.ell(70, 78, 56, 52, "#ffd21e", 7); for (let i = 0; i < 7; i++) p.ell(46 + (i * 23) % 52, 60 + (i * 17) % 44, 3, 3, "#e0a800", 0); p.ell(50, 60, 14, 9, "#fff3a0", 0); p.poly([[70, 26], [96, 10], [104, 22], [80, 32]], "#3a9a4a", 4); p.stroke([[70, 26], [70, 34]], 5, "#5a3b2a"); };
// citron — toile 180 x 120
const citron = (p: Pen) => { p.poly([[14, 60], [40, 24], [90, 14], [140, 24], [166, 60], [140, 96], [90, 106], [40, 96]], "#f6f04a", 7); };
// mousse — toile 160 x 120
const mousse = (p: Pen) => { p.ell(80, 70, 66, 42, "#ffffff", 6); p.ell(52, 46, 30, 28, "#ffffff", 5); p.ell(104, 42, 34, 30, "#ffffff", 5); p.ell(60, 50, 8, 6, "#d8f0ff", 0); };
// lune — toile 200 x 200
const lune = (p: Pen) => { p.ell(100, 100, 84, 84, "#fff6c0", 8); p.ell(70, 80, 14, 12, "#f0e09a", 0); p.ell(124, 124, 18, 14, "#f0e09a", 0); };
// microbe (rhume) — toile 200 x 200
const microbe = (p: Pen) => { for (let k = 0; k < 8; k++) { const b = k * 0.785; p.stroke([[100, 100], [100 + 86 * Math.cos(b), 100 + 86 * Math.sin(b)]], 8, "#5aa03a"); p.ell(100 + 86 * Math.cos(b), 100 + 86 * Math.sin(b), 12, 12, "#7ac04a", 4); } p.ell(100, 100, 58, 58, "#7ac04a", 8); p.ell(80, 90, 9, 11, INK, 0); p.ell(120, 90, 9, 11, INK, 0); p.stroke([[80, 128], [100, 118], [120, 128]], 6, INK); };
// capybara (de profil, tête seule hors de l'eau) — toile 300 x 220 ; avec un yuzu sur la tête
const capybara = (p: Pen) => { p.poly([[30, 120], [60, 60], [150, 40], [250, 60], [282, 110], [270, 170], [40, 180]], "#a8743e", 9); p.ell(250, 120, 34, 40, "#8a5a2a", 6); p.ell(196, 90, 10, 10, INK, 0); p.ell(270, 108, 6, 5, INK, 0); p.ell(110, 56, 16, 12, "#8a5a2a", 5); p.ell(160, 30, 30, 26, "#ffd21e", 6); p.poly([[160, 6], [178, -4], [182, 8]], "#3a9a4a", 3); };
// chat — toile 240 x 220
const chat = (p: Pen) => { p.ell(120, 150, 90, 62, "#ffe04a", 8); p.ell(120, 90, 60, 52, "#ffe04a", 8); p.poly([[70, 64], [78, 20], [104, 50]], "#ffe04a", 7); p.poly([[170, 64], [162, 20], [136, 50]], "#ffe04a", 7); p.ell(100, 88, 6, 10, INK, 0); p.ell(140, 88, 6, 10, INK, 0); p.stroke([[110, 112], [120, 118], [130, 112]], 5, INK); };
// vapeur — toile 160 x 260
const vapeur = (p: Pen) => { p.stroke([[80, 250], [50, 190], [100, 130], [60, 70], [90, 10]], 20, "#ffffff"); };
// symbole onsen ♨ — toile 260 x 260
const onsenS = (p: Pen) => { p.ell(130, 180, 110, 50, "#e8323c", 12); for (const x of [80, 130, 180]) p.stroke([[x, 150], [x - 20, 110], [x + 15, 70], [x - 10, 20]], 18, "#e8323c"); };
// train — toile 500 x 200
const train = (p: Pen) => { p.poly([[10, 40], [440, 40], [490, 110], [490, 170], [10, 170]], "#f4f4f8", 9); p.poly([[10, 130], [490, 130], [490, 150], [10, 150]], "#2a8f6a", 0); for (let i = 0; i < 5; i++) p.poly([[30 + i * 80, 60], [90 + i * 80, 60], [90 + i * 80, 110], [30 + i * 80, 110]], "#7fb3d1", 5); };
// mont Fuji canard — toile 800 x 600
const fujiD = (p: Pen) => { p.poly([[60, 520], [300, 170], [500, 170], [740, 520]], "#5a78b8", 10); p.poly([[300, 170], [500, 170], [560, 250], [500, 230], [450, 265], [400, 230], [340, 265], [290, 230], [240, 250]], "#ffffff", 8); p.poly([[640, 400], [790, 380], [790, 440], [660, 450]], "#ff9a1e", 8); p.ell(560, 300, 18, 20, INK, 0); p.ell(400, 560, 390, 40, "#ffe066", 8); };

// ---------------- monde ----------------
const build = (root: THREE.Group) => {
  const b = new Batch(), nc = new Batch();
  // ===== SALLE DE BAIN DE YUKI (origine) =====
  nc.add(box(0, -0.2, -2, 12, 0.2, 16), mat("solSDB", () => ({ map: carreaux("s", "#d8e4ea", "#9ab0bc") })));
  b.add(box(0, 0, -2.6, 12, 4.2, 0.2), mat("murSDB", () => ({ map: carreaux("m", "#bfe3ef", "#8fbccc") })));
  b.add(box(-1.9, 1.5, -2.48, 1.3, 1.1, 0.06), mat("cadre", { color: "#ffffff" }));
  nc.add(box(-1.9, 1.58, -2.42, 1.1, 0.94, 0.03), glow("vitre", "#bfe3ff", 0.9));
  b.add(box(2.6, 0, -2.2, 1.0, 0.9, 0.6), mat("lavabo", { color: "#f8f8f8" }));
  b.add(box(2.6, 1.3, -2.45, 0.8, 1.0, 0.06), mat("miroir", { color: "#dfeff6" }));
  // la baignoire (bois clair, à la japonaise) : face avant à z = -0.1, bord à y = 0.65
  b.add(box(0.5, 0, -0.65, 2.1, 0.65, 0.1), mat("bain", { color: "#e8c890" }));
  b.add(box(0.5, 0, -1.7, 2.1, 0.65, 0.1), mat("bain", { color: "#e8c890" }));
  b.add(box(-0.5, 0, -1.18, 0.1, 0.65, 1.12), mat("bain", { color: "#e8c890" }));
  b.add(box(1.5, 0, -1.18, 0.1, 0.65, 1.12), mat("bain", { color: "#e8c890" }));
  nc.add(box(0.5, 0.5, -1.18, 1.9, 0.06, 0.95), glow("eau", "#8fd0ee", 0.9));
  // ===== RUE (x = 40) =====
  nc.add(box(RX, -0.2, -10, 30, 0.2, 60, 3), mat("pave", () => ({ map: sol("p", "#d9cdb8", "#8f8676") })));
  nc.add(box(RX, -0.18, -10, 3.2, 0.2, 60), mat("route", () => ({ map: sol("r", "#8a8f98", "#5a5f68") })));
  const murs = ["#f2c6a0", "#bfe0c4", "#fff0b8", "#c9dcff", "#f7c8d0", "#e3d0ff"];
  const signes: [string, string][] = [["銭湯", "#3a5fb0"], ["柚子", "#e0a800"], ["温泉", "#c0353a"], ["本屋", "#2a8f6a"], ["喫茶", "#b5417a"], ["薬局", "#3a5fb0"]];
  for (const s of [-1, 1]) for (let i = 0; i < 6; i++) {
    const z = 6 - i * 5.2, h = 4.2 + ((i * 7 + (s > 0 ? 3 : 0)) % 4) * 0.6, x = RX + s * 5.2, c = murs[(i + (s > 0 ? 2 : 0)) % 6];
    b.add(box(x, 0, z, 3.2, h, 4.8), mat("m" + c, { color: c }));
    b.add(box(x, h, z, 3.8, 0.3, 5.3), mat("toitr", { color: "#f4f4f8" }));
    nc.add(box(x - s * 1.62, 0.1, z, 0.06, 2.0, 2.2), mat("vitrine", { color: "#7fb3d1" }));
    b.add(box(x - s * 1.7, 2.3, z, 0.5, 0.06, 3.6), mat("auvent" + (i % 2), { color: i % 2 ? "#c0353a" : "#2e6e8e" }));
    const [t, bg] = signes[(i + (s > 0 ? 3 : 0)) % 6]; const sn = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.8, 0.45), new THREE.MeshBasicMaterial({ map: vertSign(t + i + s, t, bg), fog: false })); sn.position.set(x - s * 1.9, 3.4, z + 1.6); sn.rotation.y = Math.PI / 2; root.add(sn);
  }
  b.build(root); nc.build(root, false);
  // l'inondation de yuzu (rue) : boîte translucide qui monte
  const flot = new THREE.Mesh(new THREE.BoxGeometry(14, 1, 60), new THREE.MeshBasicMaterial({ color: "#ffe066", transparent: true, opacity: 0.62, fog: false }));
  flot.position.set(RX, -0.5, -12); flot.visible = false; root.add(flot);

  // ---------------- mise en scène ----------------
  return (t: number, f: number, api: Stage, s: Shot) => {
    const between = (a: number, c: number) => t >= a && t < c;
    const P = (o: Outfit, key: string, x: number, z: number, seed: number, front: any, y = 0) => api.person({ o, okey: key, x, y, z, seed, view: "front", front });
    const card = (key: string, draw: (p: Pen) => void, x: number, y: number, z: number, W: number, H: number, t0: number, w = 300, h = 300, roll = 0) => {
      const k = pop(ramp(t, t0, t0 + 0.3)) * (w === 360 && h === 140 ? 1.5 : 1); if (k > 0) api.card({ key, w, h, draw, x, y, z, W: W * k, H: H * k, roll });
    };
    const brille = (x0: number, y0: number, z: number, n: number, sx: number, sy: number, sc = 0.18) => { for (let i = 0; i < n; i++) { const u = (t * 1.6 + i * 0.37) % 1, k = Math.sin(u * Math.PI); api.card({ key: "etin", w: 120, h: 120, draw: etin, x: x0 + ((i * 0.618) % 1 - 0.5) * sx, y: y0 + ((i * 0.381) % 1) * sy, z, W: sc * k, H: sc * k }); } };
    // yuzus qui flottent dans la baignoire (n yuzus, tombés à partir de t0)
    const yuzus = (n: number, t0: number, sc = 0.2) => { for (let i = 0; i < n; i++) { const k = ss(ramp(t, t0 + (i % 12) * 0.04, t0 + 0.45 + (i % 12) * 0.04)); const lay = Math.floor(i / 14); api.card({ key: "yz", w: 140, h: 140, draw: yuzu, x: -0.3 + ((i * 0.618) % 1) * 1.6, y: mix(2.6, 0.62 + lay * 0.1 + Math.sin(t * 2 + i) * 0.015, k), z: -0.75 - ((i * 0.37) % 1) * 0.15, W: sc, H: sc }); } };
    flot.visible = between(T.deb - 0.1, T.toi);
    if (flot.visible) { const h = t < T.e3 ? mix(0.05, 0.35, ss(ramp(t, T.deb, T.deb + 1.5))) : mix(0.35, 1.0, ss(ramp(t, T.e3, T.e3 + 2))); flot.scale.y = h; flot.position.y = -0.2 + h / 2; }

    // ===== SALLE DE BAIN : intro, vraie règle, 3 étapes, étapes 1-2, dernier plan =====
    const sdb = t < T.deb - 0.1 || t >= T.surtout - 0.1;
    if (sdb && !(t >= T.toi - 0.1 && t < T.surtout - 0.1)) {
      const fin = t >= T.surtout - 0.1;
      const intro = fin || t < T.toji - 0.6;
      const dansBain = !fin && (between(T.rhume - 0.1, T.etapes - 0.1) || between(T.e2 - 0.1, T.deb - 0.1));
      const yExpr = fin ? "smile" : t < T.err ? "smile" : t < T.toji ? "shock" : t < T.met ? "wow" : t < T.rhume ? "grin" : t < T.etapes ? "smile_closed"
        : t < T.e1 ? "proud" : t < T.fluo ? "grin" : t < T.chat ? "wow" : t < T.e2 ? "laugh" : t < T.tous ? "grin" : "smile_closed";
      if (dansBain) P(YUKI, "yuki", t >= T.e2 ? 0.0 : 0.5, -1.25, 2, { expr: yExpr, mode: "stand", facing: 0, arms: "hold" }, -0.5);
      else P(YUKI, "yuki", -0.85, 0.3, 2, { expr: yExpr, mode: "stand", facing: t >= T.e1 && t < T.chat ? 1 : 0, arms: t < T.err || fin ? "hold" : t < T.toji ? "cheeks" : t >= T.e1 && t < T.chat ? "point" : "hold" });
      // mousse (intro et dernier plan)
      if (intro) for (let i = 0; i < 7; i++) card("mo" + i, mousse, -0.2 + i * 0.25, 0.72 + (i % 2) * 0.08, -0.8 - (i % 3) * 0.12, 0.42, 0.32, fin ? T.surtout - 0.1 : 0.1 * i, 160, 120);
      if (!fin && between(T.plup, T.err)) card("bulM", bulle("MOUSSE"), -0.4, 2.1, 0.6, 0.5, 0.38, T.plup + 0.3);
      if (!fin && between(T.err, T.toji - 0.6)) card("croix", croix, -0.4, 1.3, 0.7, 0.42, 0.42, T.err + 0.1);
      // tōji : calendrier, la nuit la plus longue
      if (!fin && between(T.toji - 0.6, T.met)) {
        card("cal22", cal("22", "DÉC", "#3a5fb0"), -0.1, 2.05, 0.6, 0.36, 0.42, T.toji - 0.5, 240, 280);
        card("etoji", etiq("冬至 TŌJI", "#3a5fb0", JP), 0.7, 1.45, 0.7, 0.42, 0.16, T.toji + 0.2, 360, 140);
        if (t >= T.nuit) { card("lune", lune, -1.9, 1.6, -2.3, 0.7, 0.7, T.nuit); card("elong", etiq("NUIT MAX", "#1c2a5a"), 0.7, 1.15, 0.7, 0.42, 0.16, T.nuit + 0.3, 360, 140); }
      }
      // les yuzus dans le bain
      if (!fin && between(T.met, T.etapes)) {
        yuzus(9, T.met + 0.3);
        if (between(T.agrume, T.nom)) { card("yzG", yuzu, 0.5, 1.5, -0.3, 0.6, 0.6, T.agrume, 140, 140); card("eagr", etiq("AGRUME", "#e0a800"), 0.5, 2.0, -0.2, 0.36, 0.14, T.agrume + 0.3, 360, 140); if (t >= T.sent) { card("cit", citron, 1.4, 1.5, -0.2, 0.42, 0.28, T.sent, 180, 120); card("edoux", etiq("EN + DOUX", "#2a8f6a"), 1.4, 1.95, -0.2, 0.36, 0.14, T.sent + 0.4, 360, 140); } }
        if (between(T.nom, T.rhume)) { card("enom", etiq("柚子湯", "#e0a800", JP), 0.5, 1.75, -0.3, 0.6, 0.23, T.nom + 0.1, 360, 140); brille(0.5, 0.8, -0.6, 8, 1.8, 0.6, 0.22); }
        if (between(T.rhume, T.capy)) { card("micro", microbe, 0.95, 1.45, -0.6, 0.34, 0.34, T.rhume + 0.1, 200, 200); card("crM", croix, 0.95, 1.45, -0.5, 0.36, 0.36, T.rhume + 0.8); }
        if (t >= T.capy) { card("capy", capybara, 0.95, 0.95, -1.0, 0.6, 0.44, T.capy + 0.1, 300, 220); card("capyZ", etiq("ZOO", "#2a8f6a"), 0.95, 1.4, -0.9, 0.3, 0.12, T.capy + 0.5, 360, 140); }
      }
      if (!fin && between(T.etapes, T.e1)) [["1", "#3f6fb5"], ["2", "#2a8f6a"], ["3", "#c0353a"]].forEach(([n, c], i) => card("num" + n, rond(n, c), -0.5 + i * 0.5, 2.0, 0.6, 0.3, 0.3, T.etapes + 0.15 * i));
      // étape 1 : 1, 10, 100 yuzus ; jaune fluo ; le chat
      if (!fin && between(T.e1, T.e2)) {
        const n = t < T.dix ? 1 : t < T.cent ? 10 : 42;
        yuzus(n, t < T.dix ? T.e1 + 0.8 : t < T.cent ? T.dix : T.cent, 0.2);
        card("compte", etiq(t < T.dix ? "×1" : t < T.cent ? "×10" : "×100", "#e0a800"), 0.5, 2.2, -0.4, 0.36, 0.14, T.e1 + 0.6, 360, 140);
        if (t >= T.fluo) { api.card({ key: "fluo", w: 64, h: 64, draw: (p) => p.poly([[0, 0], [64, 0], [64, 64], [0, 64]], "#e8ff2a", 0), x: 0.5, y: 0.72, z: -0.62, W: 2.0, H: 0.16 * ss(ramp(t, T.fluo, T.fluo + 0.4)) }); brille(0.5, 0.8, -0.5, 10, 2.0, 0.8, 0.24); }
        if (t >= T.chat) { card("chat", chat, -1.35, 0.4, 0.7, 0.42, 0.38, T.chat + 0.1, 240, 220); card("echat", etiq("CITRON", "#e0a800"), -1.35, 0.78, 0.8, 0.36, 0.14, T.chat + 0.6, 360, 140); }
      }
      // étape 2 : voisins et capybaras dans la baignoire
      if (!fin && between(T.e2, T.deb)) {
        yuzus(30, T.e2, 0.18);
        if (t >= T.e2 + 0.8) { P(VOISIN, "voisin", 0.5, -1.45, 21, { expr: t >= T.tous ? "smile_closed" : "grin", mode: "stand", facing: 0, arms: "hold" }, -0.5); P(MERE, "mere", 1.0, -1.3, 22, { expr: t >= T.tous ? "smile_closed" : "smile", mode: "stand", facing: 0, arms: "hold" }, -0.5); }
        if (t >= T.capy2) { card("capyA", capybara, -0.25, 0.88, -0.72, 0.4, 0.3, T.capy2, 300, 220); card("capyB", capybara, 1.3, 0.88, -0.72, 0.4, 0.3, T.capy2 + 0.25, 300, 220); }
        if (t >= T.tous) { P(PAPY, "papy", -0.95, 0.2, 23, { expr: "smile_closed", mode: "stand", facing: 1, arms: "hold" }); card("chut", bulle("..."), 0.5, 2.0, -0.3, 0.5, 0.38, T.tous + 0.4); }
      }
    }
    // ===== RUE : l'eau déborde, étape 3 =====
    if (between(T.deb - 0.1, T.toi)) {
      const yExpr = t < T.e3 ? "shock" : t < T.fuji ? "proud" : t < T.trains ? "laugh" : t < T.aah ? "wow" : "smile_closed";
      P(YUKI, "yuki", RX - 0.5, 0.6, 2, { expr: yExpr, mode: "stand", facing: 1, arms: t < T.e3 ? "cheeks" : "up", wave: t >= T.e3 ? t * 3 : undefined });
      // yuzus qui flottent dans la rue
      const lvl = flot.scale.y - 0.2;
      for (let i = 0; i < 16; i++) api.card({ key: "yzR", w: 140, h: 140, draw: yuzu, x: RX - 4 + ((i * 0.618) % 1) * 8, y: lvl + 0.08 + Math.sin(t * 2 + i) * 0.04, z: -1 - ((i * 0.37) % 1) * 12 + ((t - T.deb) * 0.6 % 2), W: 0.3, H: 0.3 });
      if (t >= T.onsen) { card("onsenS", onsenS, RX, 4.6, -4, 1.6, 1.6, T.onsen, 260, 260); for (let i = 0; i < 6; i++) { const u = ((t - T.onsen) * 0.5 + i / 6) % 1; api.card({ key: "vap", w: 160, h: 260, draw: vapeur, x: RX - 3.5 + i * 1.4, y: 1.2 + u * 2.5, z: -3 - (i % 3) * 2, W: 0.6, H: 1.0 * Math.sin(u * Math.PI) }); } }
      if (t >= T.fuji) api.card({ key: "fuji", w: 800, h: 600, draw: fujiD, x: RX, y: 3.6 + Math.sin(t * 1.8) * 0.18, z: -7, W: 9.0 * pop(ramp(t, T.fuji - 0.1, T.fuji + 0.3)), H: 6.75 * pop(ramp(t, T.fuji - 0.1, T.fuji + 0.3)), roll: Math.sin(t * 1.4) * 0.05 });
      if (between(T.trains, T.aah)) { card("train", train, RX + 1.6, 1.3, -2.5, 2.4, 0.96, T.trains, 500, 200); card("stop", etiq("STOP", "#c0353a"), RX + 1.6, 2.2, -2.3, 0.6, 0.23, T.trains + 0.3, 360, 140); brille(RX, 2.0, -2, 8, 4, 2, 0.3); }
      if (t >= T.aah) {
        [[RX + 2.2, -1.6], [RX - 2.0, -1.8], [RX + 2.6, -3.0], [RX - 1.6, -4.2]].forEach(([x, z], i) => {
          P(PASSANTS[i], "r" + i, x, z, 40 + i, { expr: "smile_closed", mode: "stand", facing: x > RX ? -1 : 1, arms: "hold" }, -0.4);
          card("aah" + i, bulle("AAAH"), x + (x > RX ? -0.3 : 0.3), 2.0, z + 0.2, 0.55, 0.42, T.aah + 0.2 * i);
        });
        card("e120", etiq("× 120 000 000", "#c0353a"), RX, 3.0, -1, 1.2, 0.46, T.aah + 0.8, 360, 140);
      }
    }
    // ===== FIN =====
    if (between(T.toi - 0.1, T.surtout - 0.1)) {
      P(YUKI, "yuki", RX, 3.2, 2, { expr: t < T.abo ? "grin" : "laugh", mode: "stand", arms: t >= T.abo ? "up" : "point", wave: t >= T.abo ? t * 3 : undefined });
      if (t < T.abo) { card("moF", mousse, RX - 0.28, 2.12, 3.0, 0.3, 0.22, T.toi + 0.3, 160, 120); card("yzF", yuzu, RX + 0.28, 2.12, 3.0, 0.24, 0.24, T.toi + 0.5, 140, 140); }
    }
  };
};

export const YUZUYU: ShortDef = {
  id: "Yuzuyu", frames: END, shots: SHOTS, words: words as any, audio: "yuzuyu/mix.wav",
  moods: { jour, interdit, nuit, soir }, sun: [0.5, 0.8, 0.5], build,
  light: [
    { f: 0, mood: "jour" }, { f: F(T.err), mood: "interdit", dur: 5 }, { f: F(T.toji - 0.6), mood: "jour", dur: 8 },
    { f: F(T.nuit), mood: "nuit", dur: 10 }, { f: F(T.etapes - 0.08), mood: "jour", dur: 10 },
    { f: F(T.deb - 0.08), mood: "soir" }, { f: F(T.toi - 0.08), mood: "jour", dur: 10 },
  ],
  titles: [
    { a: 0, b: F(T.err), txt: "LE BAIN DU\n22 DÉCEMBRE", size: 88 },
    { a: F(T.err), b: F(T.toji - 0.6), txt: "ERREUR !", col: "rouge" },
    { a: F(T.toji - 0.6), b: F(T.rhume - 0.1), txt: "LA VRAIE RÈGLE", col: "vert" },
    { a: F(T.capy), b: F(T.etapes - 0.1), txt: "MÊME LES\nCAPYBARAS !", size: 88 },
    { a: F(T.etapes), b: F(T.e1), txt: "3 ÉTAPES" },
    { a: F(T.e1), b: F(T.e1 + 2.2), txt: "ÉTAPE 1" },
    { a: F(T.e2), b: F(T.e2 + 2.2), txt: "ÉTAPE 2" },
    { a: F(T.deb), b: F(T.e3 - 0.1), txt: "ÇA DÉBORDE !", col: "rouge" },
    { a: F(T.e3), b: F(T.e3 + 2.2), txt: "ÉTAPE 3" },
    { a: F(T.fuji), b: F(T.trains), txt: "LE FUJI\nCANARD", size: 92 },
    { a: F(T.aah), b: F(T.toi - 0.1), txt: "AAAAAH…", col: "vert", size: 92 },
    { a: F(T.toi), b: F(T.abo), txt: "MOUSSE OU YUZU ?", size: 84 },
    { a: F(T.abo), b: F(T.surtout), txt: "ABONNE-TOI !", col: "rouge" },
  ],
};
