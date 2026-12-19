// NipponFlash — HISTOIRE « Dans ce train, tout le monde porte un masque… sauf moi » (masques) : moteur toon, mode gratuit.
// Voix : studio/stories/masques.py (OmniVoice) ; faits et sources dans ce même fichier .py.
// Deux lieux : TRAIN (origine), RUE + konbini (x = 40).
import * as THREE from "three";
import { ShortDef, Shot, Stage, FPS, sayer, ss, pop, ramp, mix, Mood } from "../moteur/engine";
import { Batch, box, cyl, rod, ctex, mat, glow } from "../moteur/geo";
import { LIGHTS } from "../moteur/look/lights";
import { YUKI, SALARYMAN, Pen, INK, fxBurst, fxPuff, Outfit, SKINS, mix as cmix } from "../moteur/toon";
import { GRADES } from "../moteur/look/grade";
import words from "./masques-words.json";

const say = sayer(words as any);
const F = (t: number) => Math.round(t * FPS);
const T = {
  pq: say("Pourquoi"), matin: say("Ce matin"), regarde: say("Je regarde"), tout: say("Tout le monde"), nez: say("chatouiller"),
  atch: say("Atchoum"), main: say("dans ma main"), silence: say("Silence"), recule: say("recule"), deux: say("Deuxième"), ech: say("mon écharpe"),
  tombe: say("tombe"), rate: say("Encore raté"), dame: say("Une dame"), nu: say("tout nu"), station: say("À la station"), paquet: say("Un paquet"),
  enfile: say("Je l'enfile"), pers: say("plus personne"), fait: say("En fait"), polit: say("politesse"), quand: say("Quand on"), autres: say("les autres"),
  habit: say("Cette habitude"), hiver: say("En hiver"), print: say("printemps"), certains: say("Certains"), depuis: say("Depuis mars"),
  pourtant: say("Pourtant"), moi: say("Et moi"), sac: say("sac"), toi: say("Et toi"), comm: say("commentaire"), abo: say("Abonne-toi"),
};
const LAST = (words as any[])[(words as any[]).length - 1].b;
const END = F(LAST + 1.4);
const ATCH2 = say("Atchoum", 2); // 2e « Atchoum ! »

// ---------------- personnages ----------------
const MASK = "#f4f6fa";
const PASSANTS: Outfit[] = ([
  { jacket: "#3f6fb5", pants: "#3b3f52", boots: "#4a3426", hat: "hair", hair: "#1c1820", skin: SKINS[1] },
  { jacket: "#c25a7a", pants: "#3b3f52", boots: "#4a3426", hat: "hair", hair: "#2a1a14", longHair: "#2a1a14", skin: SKINS[0] },
  { jacket: "#5d7a3a", pants: "#4a4f66", boots: "#2a2230", hat: "cap", cap: "#f0a21e", skin: SKINS[2] },
  { ...SALARYMAN, tie: "#c0353a", hair: "#3a2a20" },
  { jacket: "#7b5ac9", pants: "#3b3f52", boots: "#5a3b2a", hat: "hair", hair: "#5a3b2a", longHair: "#5a3b2a", skin: SKINS[1] },
  { jacket: "#e0e0e0", pants: "#2c3550", boots: INK, hat: "hair", hair: "#d0d0d0", glasses: true, skin: SKINS[0], build: "stout" },
] as Outfit[]).map((o, i) => ({ ...o, mask: i === 2 ? "#cfd8e8" : MASK }));
const YUKI_M: Outfit = { ...YUKI, mask: MASK };

// ---------------- ambiances ----------------
const D = LIGHTS.day;
const dedans: Mood = { L: { ...D, lit: [1.5, 1.42, 1.3], shade: [0.46, 0.44, 0.5], lift: [0.05, 0.05, 0.09], sideK: 0.86, fogNear: 60, fogFar: 260, fog: "#e8e0d0", charTint: [1, 0.97, 0.94] }, sat: 1.1 };
const interdit: Mood = { L: { ...D, lit: [1.45, 0.82, 0.78], shade: [0.34, 0.16, 0.2], lift: [0.08, 0.03, 0.05], sideK: 0.8, fogNear: 30, fogFar: 120, fog: "#5a1e28", charTint: [1.0, 0.8, 0.78], charShade: 0.8, sideTint: [1.0, 0.75, 0.75] }, sat: 1.15, sky: ["#7a2030", "#6a1c2a", "#561624", "#44121e", "#300c16"], grade: GRADES.golden };
const rue: Mood = { L: { ...D }, sat: 1.12 };

// ---------------- plans ----------------
const RX = 40;
const shot = (a: number, b: number, s: Omit<Shot, "a" | "b">): Shot => ({ a, b, ...s });
const WIDE = { from: { pos: [0.1, 1.55, 6.5], look: [-0.3, 1.0, -2], fov: 50 }, to: { pos: [0.1, 1.5, 4.8], look: [-0.4, 1.0, -2], fov: 48 } } as const;
const CLOSE = (z0 = 2.7, z1 = 2.3) => ({ from: { pos: [0.7, 1.3, z0], look: [-1.1, 1.0, 0], fov: 42 }, to: { pos: [0.55, 1.25, z1], look: [-1.1, 1.02, 0], fov: 40 } }) as any;
const FACE_A = { from: { pos: [-0.5, 1.35, 2.4], look: [0.6, 1.0, -1.5], fov: 50 }, to: { pos: [-0.5, 1.4, 2.0], look: [0.6, 1.0, -1.5], fov: 48 } } as any;
const SHOTS: Shot[] = [
  shot(0, F(T.matin - 0.1), { ...(WIDE as any), blur: 3, focus: [-1.1, 1.0, 0] }),
  shot(F(T.matin - 0.1), F(T.regarde - 0.08), { ...CLOSE(3.2, 2.8), glide: 12, blur: 4 }),
  shot(F(T.regarde - 0.08), F(T.tout - 0.08), { from: { pos: [-0.6, 1.35, 3.4], look: [0.9, 1.0, -2.5], fov: 48 }, to: { pos: [-0.6, 1.35, 2.2], look: [0.9, 1.0, 1.5], fov: 46 }, glide: 14, blur: 2 }),
  shot(F(T.tout - 0.08), F(T.nez - 0.6), { ...CLOSE(3.0, 2.6), glide: 12, blur: 5, kicks: [F(T.tout) + 30] }),
  shot(F(T.nez - 0.6), F(T.silence - 0.08), { ...CLOSE(), glide: 12, blur: 6, kicks: [F(T.atch) + 1] }),
  shot(F(T.silence - 0.08), F(T.deux - 0.08), { from: { pos: [0.6, 1.4, 4.2], look: [-1.1, 1.0, 0.8], fov: 46 }, to: { pos: [0.5, 1.4, 3.8], look: [-1.1, 1.0, 1.0], fov: 44 }, blur: 3, kicks: [F(T.recule) + 2] }),
  shot(F(T.deux - 0.08), F(T.dame - 0.08), { ...CLOSE(2.5, 2.2), glide: 10, blur: 6, kicks: [F(ATCH2) + 1] }),
  shot(F(T.dame - 0.08), F(T.station - 0.08), { ...FACE_A, blur: 3, kicks: [F(T.nu)] }),
  shot(F(T.station - 0.08), F(T.paquet - 0.08), { from: { pos: [RX + 0.3, 1.7, 9.5], look: [RX, 1.4, 1.5], fov: 46 }, to: { pos: [RX + 0.2, 1.6, 7.6], look: [RX, 1.4, 1.5], fov: 44 }, blur: 3, focus: [RX, 1.3, 2.4] }),
  shot(F(T.paquet - 0.08), F(T.enfile - 0.08), { from: { pos: [RX + 0.9, 1.6, 6.4], look: [RX, 1.5, 2.4], fov: 40 }, to: { pos: [RX + 0.6, 1.6, 5.8], look: [RX, 1.55, 2.4], fov: 38 }, glide: 12, blur: 5 }),
  shot(F(T.enfile - 0.08), F(T.fait - 0.1), { ...(WIDE as any), glide: 14, blur: 3 }),
  shot(F(T.fait - 0.1), F(T.habit - 0.08), { from: { pos: [RX + 0.25, 1.55, 6.8], look: [RX, 1.6, 3.2], fov: 42 }, to: { pos: [RX + 0.15, 1.55, 6.1], look: [RX, 1.62, 3.2], fov: 40 }, glide: 14, blur: 5 }),
  shot(F(T.habit - 0.08), F(T.certains - 0.08), { from: { pos: [RX - 0.6, 1.6, 7.0], look: [RX, 1.55, 3.2], fov: 44 }, to: { pos: [RX - 0.4, 1.6, 6.3], look: [RX, 1.58, 3.2], fov: 42 }, glide: 14, blur: 5 }),
  shot(F(T.certains - 0.08), F(T.pourtant - 0.1), { from: { pos: [RX + 0.6, 1.6, 6.6], look: [RX, 1.58, 3.2], fov: 42 }, to: { pos: [RX + 0.4, 1.6, 6.0], look: [RX, 1.6, 3.2], fov: 40 }, glide: 14, blur: 5 }),
  shot(F(T.pourtant - 0.1), F(T.moi - 0.08), { ...FACE_A, glide: 12, blur: 2 }),
  shot(F(T.moi - 0.08), F(T.toi - 0.08), { ...CLOSE(2.9, 2.5), glide: 12, blur: 6 }),
  shot(F(T.toi - 0.08), F(T.abo - 0.1), { from: { pos: [RX + 0.25, 1.55, 6.6], look: [RX, 1.6, 3.2], fov: 42 }, to: { pos: [RX + 0.15, 1.55, 6.1], look: [RX, 1.62, 3.2], fov: 40 }, glide: 14, blur: 6 }),
  shot(F(T.abo - 0.1), END, { from: { pos: [RX + 0.3, 1.6, 7.0], look: [RX, 1.4, 3.0], fov: 44 }, to: { pos: [RX + 0.2, 1.7, 8.0], look: [RX, 1.45, 3.0], fov: 46 }, glide: 12, blur: 3 }),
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
const croix = (p: Pen) => { p.line([[40, 40], [260, 260]], "#ff4a4a", 40); p.line([[260, 40], [40, 260]], "#ff4a4a", 40); };
const regard = (p: Pen) => { for (const s of [-1, 1]) { p.ell(150 + s * 60, 110, 50, 34, "#ffffff", 8); p.dot(150 + s * 60 + 14, 118, 16); p.stroke([[150 + s * 60 - 50, 64 - (s > 0 ? 0 : 0)], [150 + s * 60 + 40, 76]], 12); } };
const texte = (txt: string, bg: string, fg = "#ffffff", size = 150) => (p: Pen) => { p.poly([[14, 60], [586, 60], [586, 240], [14, 240]], bg, 12); const g = p.g; g.fillStyle = fg; g.textAlign = "center"; g.textBaseline = "middle"; g.font = `900 ${size}px "Arial Black",sans-serif`; g.fillText(txt, 300, 158); };
const masque = (p: Pen) => { p.poly([[30, 90], [270, 90], [255, 200], [150, 235], [45, 200]], MASK, 10); for (const y of [130, 165]) p.stroke([[60, y], [240, y]], 6, "#c9ccd6"); for (const s of [-1, 1]) p.arc(150 + s * 135, 120, 30, 40, s > 0 ? -90 : 90, s > 0 ? 90 : 270, 7); };
const boite = (p: Pen) => { p.poly([[30, 40], [270, 40], [270, 260], [30, 260]], "#e8f2ff", 10); p.poly([[30, 40], [270, 40], [270, 95], [30, 95]], "#2f7fd0", 0); const g = p.g; g.fillStyle = "#fff"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = '900 52px "Noto Sans CJK JP",sans-serif'; g.fillText("マスク", 150, 70); g.save(); g.translate(0, 70); masque(p); g.restore(); };
const bouclier = (p: Pen) => { p.poly([[150, 20], [270, 60], [255, 180], [150, 280], [45, 180], [30, 60]], "#2a8f6a", 12); p.stroke([[95, 150], [135, 195], [210, 105]], 22, "#ffffff"); };
const flocon = (p: Pen) => { p.ell(150, 150, 130, 130, "#7fc4ff", 10); for (let i = 0; i < 3; i++) { const a = (i * Math.PI) / 3; p.stroke([[150 - 95 * Math.cos(a), 150 - 95 * Math.sin(a)], [150 + 95 * Math.cos(a), 150 + 95 * Math.sin(a)]], 14, "#ffffff"); } };
const cedre = (p: Pen) => { p.poly([[150, 20], [235, 160], [195, 160], [255, 250], [45, 250], [105, 160], [65, 160]], "#3f7a3a", 10); p.poly([[135, 250], [165, 250], [165, 290], [135, 290]], "#6a4a2a", 6); for (let i = 0; i < 9; i++) p.dot(40 + ((i * 97) % 230), 40 + ((i * 61) % 200), 11, "#f2d23a"); };
const rouge = (p: Pen) => { p.poly([[110, 140], [190, 140], [190, 280], [110, 280]], "#2b2b36", 9); p.poly([[120, 50], [180, 80], [180, 140], [120, 140]], "#e0405a", 9); p.line([[40, 270], [260, 40]], "#ff4a4a", 22); };
const echarpe = (p: Pen) => { p.poly([[10, 60], [290, 60], [290, 170], [10, 170]], "#d23b3b", 10); for (const x of [60, 120, 180, 240]) p.stroke([[x, 64], [x, 166]], 10, "#ffd24a"); };
const sac = (p: Pen) => { p.arc(150, 110, 70, 70, 180, 360, 14); p.poly([[40, 110], [260, 110], [245, 270], [55, 270]], "#c25a7a", 10); p.g.save(); p.g.translate(25, 80); p.g.scale(0.85, 0.85); masque(p); p.g.restore(); };
const konbini = (p: Pen) => {
  p.poly([[0, 0], [900, 0], [900, 600], [0, 600]], "#f4f4f0", 10);
  for (const [y, c] of [[40, "#2f9e5a"], [80, "#2f7fd0"]] as const) p.poly([[0, y], [900, y], [900, y + 34], [0, y + 34]], c, 0);
  const g = p.g; g.fillStyle = INK; g.textAlign = "center"; g.textBaseline = "middle"; g.font = '900 64px "Noto Sans CJK JP",sans-serif'; g.fillText("コンビニ", 450, 170);
  for (const x of [60, 480]) p.poly([[x, 230], [x + 360, 230], [x + 360, 600], [x, 600]], "#9fd0ec", 8);
  for (let i = 0; i < 5; i++) p.poly([[90 + i * 60, 330], [130 + i * 60, 330], [130 + i * 60, 520], [90 + i * 60, 520]], ["#ffd24a", "#e0405a", "#7fc47a", "#ffffff", "#f29a3a"][i], 4);
};

// ---------------- monde ----------------
let vitreTex: THREE.Texture | null = null;
const build = (root: THREE.Group) => {
  const b = new Batch(), nc = new Batch();
  // ===== TRAIN (origine), voiture le long de z =====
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
    const pc = (txt: string, bg: string, a: number, b: number, x: number, y: number, z: number, W = 0.55) => { if (between(a, b)) { const k = pop(ramp(t, a, a + 0.3)); api.card({ key: "t" + txt, w: 600, h: 300, draw: texte(txt, bg), x, y, z, W: W * k, H: W * 0.5 * k }); } };
    const ico = (key: string, d: (p: Pen) => void, a: number, b: number, x: number, y: number, z: number, W = 0.42) => { if (between(a, b)) { const k = pop(ramp(t, a, a + 0.3)); api.card({ key, w: 300, h: 300, draw: d, x, y, z, W: W * k, H: W * k }); } };
    const masquee = t >= T.enfile;
    // ===== TRAIN =====
    const enTrain = t < T.station + 0.2 || between(T.enfile - 0.2, T.fait + 0.2) || between(T.pourtant - 0.2, T.toi + 0.2);
    if (enTrain) {
      const fache = between(T.silence - 0.05, T.station) && !between(T.deux, T.dame - 0.05);
      const sp = [[-1.15, -2.2, 0], [1.15, -0.6, 1], [1.15, 1.7, 2], [1.15, -3.4, 4], [-1.15, -4.6, 5], [1.15, 3.9, 0], [-1.15, 3.4, 2]] as const;
      sp.forEach(([x, z, v], i) => api.person({ o: PASSANTS[v], okey: "p" + i, x, z, seed: 10 + i, view: "front", front: { expr: fache ? (i === 1 ? "stern" : "flat") : (i % 3 ? "neutral" : "dazed"), mode: "sit", blink: (f + i * 17) % 90 < 4, look: fache ? (x > 0 ? -0.8 : 0.8) : 0, facing: fache ? (x > 0 ? -1 : 1) : 0 }, side: { expr: "neutral", mode: "stand" } }));
      // voisin qui recule
      const zs = mix(1.0, 2.0, ss(ramp(t, T.recule - 0.1, T.recule + 0.4)));
      api.person({ o: PASSANTS[3], okey: "sal", x: -1.15, z: t < T.enfile ? zs : 1.0, seed: 7, view: "front", front: { expr: between(T.atch, T.enfile) ? "shock" : "neutral", mode: "sit", facing: between(T.silence, T.enfile) ? 1 : 0, look: between(T.silence, T.enfile) ? -0.8 : 0 } });
      const eter = between(T.atch - 0.05, T.atch + 0.5) || between(ATCH2 - 0.05, ATCH2 + 0.5);
      const yExpr = masquee ? (t >= T.moi ? "proud" : "smile_closed") : eter ? "pained" : t > T.dame ? "nervous" : t > T.nez ? "dazed" : t > T.tout ? "nervous" : "smile";
      api.person({ o: masquee ? YUKI_M : YUKI, okey: "yuki", x: -1.15, z: 0, seed: 2, view: "front", front: { expr: yExpr, mode: "sit", arms: between(T.atch - 0.1, T.silence) ? "cheeks" : undefined, armK: 0.6, look: t > T.dame && t < T.station ? 0.6 : 0 } });
      if (between(T.atch, T.atch + 0.6)) api.card({ key: "puff" + Math.floor((t - T.atch) * 12), w: 300, h: 300, draw: (p) => fxPuff(p, (t - T.atch) / 0.6), x: -0.85, y: 0.97, z: 0.4, W: 0.6, H: 0.6, soft: true });
      if (between(ATCH2, ATCH2 + 0.6)) api.card({ key: "puff2" + Math.floor((t - ATCH2) * 12), w: 300, h: 300, draw: (p) => fxPuff(p, (t - ATCH2) / 0.6), x: -0.85, y: 0.97, z: 0.4, W: 0.6, H: 0.6, soft: true });
      if (between(T.atch, T.atch + 0.4)) api.card({ key: "burst" + Math.floor((t - T.atch) * 10), w: 500, h: 500, draw: (p) => fxBurst(p, (t - T.atch) / 0.4), x: -1.0, y: 0.95, z: 0.3, W: 0.7, H: 0.7 });
      // écharpe : sur le nez puis tombe
      if (between(T.ech - 0.2, T.dame)) { const fall = ss(ramp(t, ATCH2 + 0.1, ATCH2 + 0.6)); api.card({ key: "ech", w: 300, h: 230, draw: echarpe, x: -1.06, y: mix(0.86, 0.5, fall), z: 0.32, W: 0.32, H: 0.25, roll: fall * 0.6 }); }
      if (between(T.silence + 0.2, T.deux)) api.card({ key: "regard", w: 300, h: 160, draw: regard, x: -1.15, y: 1.75, z: 2.0, W: 0.3, H: 0.16, soft: true });
      if (between(T.dame, T.station)) for (const [x, z] of [[1.15, -0.6], [1.15, 1.7]] as const) api.card({ key: "regard", w: 300, h: 160, draw: regard, x, y: 1.75, z, W: 0.3, H: 0.16, soft: true });
      if (between(T.tout + 0.6, T.nez - 0.6)) { const k = pop(ramp(t, T.tout + 0.6, T.tout + 0.9)); api.card({ key: "x", w: 300, h: 300, draw: croix, x: -1.1, y: 1.3, z: 0.3, W: 0.3 * k, H: 0.3 * k }); }
      ico("sac", sac, T.sac - 0.2, T.toi, -0.55, 0.72, 0.45, 0.28);
    }
    // ===== RUE =====
    if (!enTrain) {
      for (let i = 0; i < 5; i++) { const z = -6 - i * 2.3, x = RX + (i % 2 ? 1.0 : -1.2), w = ((t * 0.55 + i * 0.37) % 1); api.person({ o: PASSANTS[i % 6], okey: "f" + i, x, z: z + (i % 2 ? 1 : -1) * (w * 2 - 1), seed: 30 + i, dir: [0, i % 2 ? 1 : -1], side: { expr: "neutral", mode: "march", phase: t * 1.1 + i, stride: 0.7 }, front: { expr: "neutral", mode: "stroll", phase: t * 1.1 + i } }); }
      if (t < T.enfile) { // konbini
        api.card({ key: "konbini", w: 900, h: 600, draw: konbini, x: RX, y: 1.3, z: -0.6, W: 3.6, H: 2.4 });
        const z = mix(1.0, 2.6, ss(ramp(t, T.station, T.paquet)));
        api.person({ o: YUKI, okey: "yuki", x: RX + 0.2, z, seed: 2, front: { expr: t < T.paquet ? "nervous" : "grin", mode: t < T.paquet ? "stroll" : "stand", phase: t * 1.2, arms: t >= T.paquet ? "up" : undefined } });
        ico("boite", boite, T.paquet + 0.1, T.enfile, RX + 0.65, 1.55, 2.7, 0.36);
      } else { // explications
        const ex = t < T.toi ? (t >= T.certains ? "sly" : "proud") : t < T.abo ? "grin" : "laugh";
        api.person({ o: YUKI_M, okey: "yuki", x: RX, z: 3.2, seed: 2, front: { expr: ex, mode: "stand", arms: t >= T.abo ? "up" : t >= T.toi ? "point" : t >= T.quand ? "hold" : "hips", wave: t >= T.abo ? t * 3 : undefined } });
        ico("bouclier", bouclier, T.quand, T.habit, RX, 2.15, 3.0);
        pc("1918", "#7b5ac9", T.habit, T.hiver, RX, 2.15, 3.0);
        ico("flocon", flocon, T.hiver, T.print, RX, 2.15, 3.0);
        ico("cedre", cedre, T.print, T.certains, RX, 2.15, 3.0);
        ico("rouge", rouge, T.certains, T.depuis, RX, 2.15, 3.0);
        pc("2023", "#2f7fd0", T.depuis, T.pourtant, RX, 2.15, 3.0);
        ico("masqueF", masque, T.toi + 0.1, T.abo, RX, 2.15, 3.0, 0.4);
      }
    }
  };
};

export const MASQUES: ShortDef = {
  id: "Masques", frames: END, shots: SHOTS, words: words as any, audio: "masques/mix.wav",
  moods: { rue, dedans, interdit }, sun: [0.5, 0.8, 0.5], build,
  light: [
    { f: 0, mood: "dedans" }, { f: F(T.silence), mood: "interdit", dur: 6 }, { f: F(T.deux - 0.08), mood: "dedans", dur: 8 },
    { f: F(T.dame), mood: "interdit", dur: 6 }, { f: F(T.station - 0.08), mood: "rue" }, { f: F(T.enfile - 0.08), mood: "dedans" },
    { f: F(T.fait - 0.1), mood: "rue" }, { f: F(T.pourtant - 0.1), mood: "dedans" }, { f: F(T.toi - 0.08), mood: "rue" },
  ],
  titles: [
    { a: 0, b: F(T.matin), txt: "TOUT LE MONDE\nMASQUÉ… SAUF MOI", size: 96 },
    { a: F(T.nez), b: F(T.silence), txt: "ESSAI N°1" },
    { a: F(T.deux), b: F(T.dame), txt: "ESSAI N°2" },
    { a: F(T.station), b: F(T.enfile), txt: "PLAN C : LE KONBINI" },
    { a: F(T.fait), b: F(T.habit - 0.1), txt: "EN FAIT…", col: "vert" },
    { a: F(T.habit), b: F(T.hiver - 0.1), txt: "DEPUIS 1918" },
    { a: F(T.depuis), b: F(T.pourtant - 0.1), txt: "LIBRE DEPUIS 2023", col: "vert" },
    { a: F(T.toi), b: F(T.abo), txt: "ET TOI ?" },
    { a: F(T.abo), b: END, txt: "ABONNE-TOI !", col: "rouge" },
  ],
};
