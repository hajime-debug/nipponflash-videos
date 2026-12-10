// NipponFlash — « Ne fais JAMAIS ça au Japon » (troiserreurs) : moteur toon (skill shorts-animes), mode gratuit.
// Voix : studio/stories/troiserreurs.py (OmniVoice) ; faits et sources dans ce même fichier .py.
// Trois lieux dans le même monde : TRAIN (origine), RUE (x = 40), RAMEN (x = 80).
import * as THREE from "three";
import { ShortDef, Shot, Stage, V3, DAY, FPS, sayer, ss, pop, ramp, mix, Mood } from "../moteur/engine";
import { Batch, box, cyl, rod, ctex, mat, glow, signTex } from "../moteur/geo";
import { LIGHTS } from "../moteur/look/lights";
import { YUKI, SALARYMAN, CHEF, Pen, INK, fxNote, fxBurst, fxPuff, Outfit, SKINS, mix as cmix } from "../moteur/toon";
import { GRADES } from "../moteur/look/grade";
import words from "./troiserreurs-words.json";

const say = sayer(words as any);
const F = (t: number) => Math.round(t * FPS);
const T = {
  trois: say("Trois gestes"), choq: say("choquent"), moi: say("Moi, je les"), meme: say("Le même jour"),
  n1: say("Numéro un"), sonne: say("sonne"), decro: say("Je décroche"), fort: say("bien fort"), wagon: say("Tout le wagon"), pers: say("Personne"),
  jap1: say("Au Japon, le"), silen: say("silencieux"), onne: say("Et on ne parle"), rapp: say("On rappelle"),
  n2: say("Numéro deux"), carte: say("carte de visite"), attr: say("Moi, je l'attrape"), hop: say("hop"), pale: say("pâle"),
  labas: say("Là-bas"), deux: say("deux mains"), lit: say("On la lit"), etui: say("étui"),
  n3: say("Numéro trois"), nez: say("nez qui coule"), sors: say("Je sors"), mouche: say("je me mouche"), tres: say("Très fort"), compt: say("Tout le comptoir"),
  fait: say("En fait"), reni: say("On renifle"), ecart: say("l'écart"),
  bilan: say("Bilan"), regards: say("regards"), toi: say("Et toi"), comm: say("commentaire"), abo: say("Abonne-toi"),
};
const LAST = (words as any[])[(words as any[]).length - 1].b;
const END = F(LAST + 1.4);

// ---------------- personnages ----------------
const PASSANTS: Outfit[] = [
  { jacket: "#3f6fb5", pants: "#3b3f52", boots: "#4a3426", hat: "hair", hair: "#1c1820", skin: SKINS[1] },
  { jacket: "#c25a7a", pants: "#3b3f52", boots: "#4a3426", hat: "hair", hair: "#2a1a14", longHair: "#2a1a14", skin: SKINS[0] },
  { jacket: "#5d7a3a", pants: "#4a4f66", boots: "#2a2230", hat: "cap", cap: "#f0a21e", skin: SKINS[2] },
  { ...SALARYMAN, tie: "#c0353a", hair: "#3a2a20" },
  { jacket: "#7b5ac9", pants: "#3b3f52", boots: "#5a3b2a", hat: "hair", hair: "#5a3b2a", longHair: "#5a3b2a", skin: SKINS[1] },
  { jacket: "#e0e0e0", pants: "#2c3550", boots: INK, hat: "hair", hair: "#d0d0d0", glasses: true, skin: SKINS[0], build: "stout" },
];
const pale = (o: Outfit, k: number): Outfit => ({ ...o, skin: cmix(o.skin ?? "#f5c9a0", "#dfe8f0", k) });

// ---------------- ambiances ----------------
const D = LIGHTS.day;
const dedans: Mood = { L: { ...D, lit: [1.5, 1.42, 1.3], shade: [0.46, 0.44, 0.5], lift: [0.05, 0.05, 0.09], sideK: 0.86, fogNear: 60, fogFar: 260, fog: "#e8e0d0", charTint: [1, 0.97, 0.94] }, sat: 1.1 };
const interdit: Mood = { L: { ...D, lit: [1.45, 0.82, 0.78], shade: [0.34, 0.16, 0.2], lift: [0.08, 0.03, 0.05], sideK: 0.8, fogNear: 30, fogFar: 120, fog: "#5a1e28", charTint: [1.0, 0.8, 0.78], charShade: 0.8, sideTint: [1.0, 0.75, 0.75] }, sat: 1.15, sky: ["#7a2030", "#6a1c2a", "#561624", "#44121e", "#300c16"], grade: GRADES.golden };
const rue: Mood = { L: { ...D }, sat: 1.12 };

// ---------------- lieux ----------------
const RX = 40, KX = 80; // rue, ramen
const shot = (a: number, b: number, s: Omit<Shot, "a" | "b">): Shot => ({ a, b, ...s });
const SHOTS: Shot[] = [
  // intro : rue
  shot(0, F(T.moi - 0.1), { from: { pos: [RX + 0.3, 1.7, 9.5], look: [RX, 1.4, 2], fov: 46 }, to: { pos: [RX + 0.2, 1.6, 7.2], look: [RX, 1.4, 2], fov: 44 }, blur: 3, focus: [RX, 1.3, 3.2] }),
  shot(F(T.moi - 0.1), F(T.n1 - 0.1), { from: { pos: [RX + 1.0, 1.6, 6.6], look: [RX, 1.6, 3.2], fov: 40 }, to: { pos: [RX + 0.7, 1.6, 6.0], look: [RX, 1.62, 3.2], fov: 39 }, glide: 14, blur: 6, kicks: [F(T.meme) + 2] }),
  // 1. train
  shot(F(T.n1 - 0.1), F(T.decro - 0.08), { from: { pos: [0.1, 1.55, 6.5], look: [-0.3, 1.0, -2], fov: 50 }, to: { pos: [0.1, 1.5, 4.8], look: [-0.4, 1.0, -2], fov: 48 }, blur: 3, focus: [-1.1, 1.0, 0] }),
  shot(F(T.decro - 0.08), F(T.wagon - 0.08), { from: { pos: [0.7, 1.3, 2.7], look: [-1.1, 1.0, 0], fov: 42 }, to: { pos: [0.55, 1.25, 2.3], look: [-1.1, 1.02, 0], fov: 40 }, glide: 12, blur: 6, kicks: [F(T.fort) + 1] }),
  shot(F(T.wagon - 0.08), F(T.jap1 - 0.08), { from: { pos: [-0.5, 1.35, 2.4], look: [0.6, 1.0, -1.5], fov: 50 }, to: { pos: [-0.5, 1.4, 2.0], look: [0.6, 1.0, -1.5], fov: 48 }, blur: 2, kicks: [F(T.wagon) + 4] }),
  shot(F(T.jap1 - 0.08), F(T.n2 - 0.1), { from: { pos: [0.2, 1.5, 5.5], look: [-0.3, 1.2, -1], fov: 46 }, to: { pos: [0.1, 1.45, 4.2], look: [-0.4, 1.2, -1], fov: 44 }, glide: 14, blur: 4 }),
  // 2. rue : carte de visite
  shot(F(T.n2 - 0.1), F(T.attr - 0.08), { from: { pos: [RX + 0.1, 1.5, 4.9], look: [RX + 0.05, 1.35, 0], fov: 44 }, to: { pos: [RX + 0.05, 1.5, 4.3], look: [RX + 0.05, 1.35, 0], fov: 42 }, blur: 4 }),
  shot(F(T.attr - 0.08), F(T.pale - 0.1), { from: { pos: [RX - 0.1, 1.4, 4.0], look: [RX - 0.1, 1.25, 0], fov: 42 }, to: { pos: [RX - 0.15, 1.4, 3.6], look: [RX - 0.15, 1.2, 0], fov: 40 }, glide: 12, blur: 5, kicks: [F(T.hop) + 1] }),
  shot(F(T.pale - 0.1), F(T.labas - 0.08), { from: { pos: [RX + 0.7, 1.55, 2.9], look: [RX + 0.65, 1.45, 0], fov: 36 }, to: { pos: [RX + 0.68, 1.55, 2.4], look: [RX + 0.65, 1.5, 0], fov: 34 }, blur: 7 }),
  shot(F(T.labas - 0.08), F(T.n3 - 0.1), { from: { pos: [RX - 1.8, 1.5, 3.6], look: [RX + 0.1, 1.3, 0], fov: 44 }, to: { pos: [RX - 1.4, 1.45, 3.0], look: [RX + 0.1, 1.3, 0], fov: 42 }, glide: 14, blur: 4 }),
  // 3. ramen
  shot(F(T.n3 - 0.1), F(T.sors - 0.08), { from: { pos: [KX + 3.6, 1.6, 3.2], look: [KX + 0.4, 1.0, -0.5], fov: 46 }, to: { pos: [KX + 3.1, 1.55, 2.6], look: [KX + 0.6, 1.0, -0.5], fov: 44 }, blur: 3 }),
  shot(F(T.sors - 0.08), F(T.compt - 0.08), { from: { pos: [KX + 2.2, 1.3, 2.9], look: [KX + 1.4, 1.0, 0], fov: 42 }, to: { pos: [KX + 2.1, 1.3, 2.5], look: [KX + 1.4, 1.02, 0], fov: 40 }, glide: 12, blur: 6, kicks: [F(T.tres) + 1] }),
  shot(F(T.compt - 0.08), F(T.fait - 0.08), { from: { pos: [KX + 3.4, 1.5, 2.4], look: [KX + 0.2, 1.0, -0.4], fov: 50 }, to: { pos: [KX + 3.1, 1.55, 2.1], look: [KX + 0.2, 1.0, -0.4], fov: 48 }, blur: 2, kicks: [F(T.compt) + 4] }),
  shot(F(T.fait - 0.08), F(T.bilan - 0.1), { from: { pos: [KX + 1.6, 1.5, 4.0], look: [KX + 1.6, 1.15, 0], fov: 44 }, to: { pos: [KX + 3.0, 1.5, 3.9], look: [KX + 3.1, 1.15, 0.4], fov: 42 }, glide: 14, blur: 4 }),
  // fin : rue
  shot(F(T.bilan - 0.1), F(T.toi - 0.08), { from: { pos: [RX + 0.2, 1.7, 7.5], look: [RX, 1.3, 2], fov: 46 }, to: { pos: [RX + 0.1, 1.6, 6.6], look: [RX, 1.3, 2], fov: 44 }, blur: 3 }),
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
const menuTex = () => ctex("menu", 1024, 256, (g) => {
  g.fillStyle = "#3a2418"; g.fillRect(0, 0, 1024, 256);
  const items = [["ラーメン", "800円"], ["味噌", "900円"], ["餃子", "400円"], ["ビール", "550円"]];
  items.forEach(([a, b], i) => { g.fillStyle = "#f6ecd8"; g.fillRect(16 + i * 252, 16, 236, 224); g.fillStyle = "#241726"; g.textAlign = "center"; g.font = '900 70px "Noto Sans CJK JP","Noto Sans CJK TC",sans-serif'; g.fillText(a, 134 + i * 252, 120); g.font = '900 52px "Noto Sans CJK JP",sans-serif'; g.fillStyle = "#c0353a"; g.fillText(b, 134 + i * 252, 200); });
});
const vertSign = (k: string, txt: string, bg: string) => ctex("vs" + k, 128, 512, (g) => {
  g.fillStyle = INK; g.fillRect(0, 0, 128, 512); g.fillStyle = bg; g.fillRect(8, 8, 112, 496); g.fillStyle = "#fff6e0"; g.textAlign = "center"; g.textBaseline = "middle";
  g.font = '900 84px "Noto Sans CJK JP","Noto Sans CJK TC",sans-serif'; [...txt].forEach((c, i) => g.fillText(c, 64, 70 + i * 112));
});

// ---------------- dessins 2D ----------------
const telephone = (ring: number, slash = false) => (p: Pen) => {
  p.poly([[90, 40], [210, 40], [210, 300], [90, 300]], "#2b2b36", 9); p.poly([[104, 62], [196, 62], [196, 262], [104, 262]], "#7dd3fc", 5);
  p.dot(150, 282, 9, "#555");
  if (ring > 0) for (const s of [-1, 1]) for (let k = 0; k < 2; k++) p.arc(150 + s * (95 + k * 28), 140, 26 + k * 14, 60 + k * 20, s > 0 ? -50 : 130, s > 0 ? 50 : 230, 9);
  if (slash) { p.line([[40, 300], [260, 40]], "#ff4a4a", 26); }
};
const cloche = (p: Pen) => { // mode silencieux
  p.poly([[150, 40], [210, 80], [225, 190], [250, 220], [50, 220], [75, 190], [90, 80]], "#ffd935", 10); p.ell(150, 238, 26, 20, "#ffd935", 9);
  p.line([[50, 270], [255, 30]], "#ff4a4a", 24);
};
const carteVisite = (p: Pen) => {
  p.poly([[20, 20], [380, 20], [380, 230], [20, 230]], "#fffaf0", 10);
  const g = p.g; g.fillStyle = INK; g.textAlign = "center"; g.textBaseline = "middle";
  g.font = '900 64px "Noto Sans CJK JP","Noto Sans CJK TC",sans-serif'; g.fillText("山田 太郎", 200, 110);
  g.font = '700 28px "Noto Sans CJK JP",sans-serif'; g.fillStyle = "#555"; g.fillText("株式会社 さくら", 200, 175);
  p.ell(60, 60, 18, 18, "#c0353a", 0);
};
const mains = (p: Pen) => { // deux mains qui tiennent la carte
  carteVisite(p);
  for (const s of [-1, 1]) p.ell(200 + s * 175, 200, 38, 30, "#ffe2c2", 9);
};
const mouchoir = (k: number) => (p: Pen) => {
  const pts: [number, number][] = []; for (let i = 0; i < 14; i++) { const a = (i / 14) * Math.PI * 2, r = 110 + (i % 2 ? 22 : -6) + 10 * Math.sin(i * 3.1 + k * 6); pts.push([150 + r * Math.cos(a), 150 + r * 0.85 * Math.sin(a)]); }
  p.poly(pts, "#ffffff", 9); p.stroke([[100, 130], [150, 160], [200, 120]], 5, "#c9c9d6");
};
const croix = (p: Pen) => { p.line([[40, 40], [260, 260]], "#ff4a4a", 40); p.line([[260, 40], [40, 260]], "#ff4a4a", 40); };
const regard = (p: Pen) => { for (const s of [-1, 1]) { p.ell(150 + s * 60, 110, 50, 34, "#ffffff", 8); p.dot(150 + s * 60 + 14, 118, 16); p.stroke([[150 + s * 60 - 50, 64 - (s > 0 ? 0 : 0)], [150 + s * 60 + 40, 76]], 12); } };
const bol = (p: Pen) => { p.ell(150, 150, 120, 50, "#f6d48a", 8); p.ell(150, 150, 120, 50, null, 8, 0, 180); p.poly([[30, 150], [270, 150], [230, 250], [70, 250]], "#c0353a", 9); for (let i = 0; i < 4; i++) p.arc(110 + i * 26, 140, 20, 10, 180, 360, 5, "#e8c45a"); };
const numero = (n: string, col: string) => (p: Pen) => { p.ell(150, 150, 130, 130, col, 12); const g = p.g; g.fillStyle = "#fff"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = '900 170px "Arial Black",sans-serif'; g.fillText(n, 150, 160); };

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
  // ===== RAMEN (x = 80) =====
  nc.add(box(KX, -0.2, 0, 10, 0.2, 10), mat("ksol", () => ({ map: sol("k", "#c9a77a", "#8a6a48") })));
  nc.add(box(KX, 0, -3.2, 10, 3.2, 0.2), mat("kmur", { color: "#f1e4c8" }));
  nc.add(box(KX - 4.9, 0, 0, 0.2, 3.2, 10), mat("kmur2", { color: "#e8d6b4" }));
  nc.add(box(KX, 3.2, 0, 10, 0.15, 10), mat("kplaf", { color: "#5a3a22" }));
  { const m = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 1.1), new THREE.MeshBasicMaterial({ map: menuTex(), fog: false })); m.position.set(KX, 2.35, -3.08); root.add(m); }
  b.add(box(KX, 0, -0.7, 5.6, 1.0, 0.7), mat("comptoir", { color: "#8b5a2b" }));
  b.add(box(KX, 1.0, -0.7, 5.8, 0.06, 0.8), mat("plan", { color: "#d8b98a" }));
  b.add(box(KX, 0, -2.6, 5.6, 0.95, 0.7), mat("cuisine", { color: "#9aa3ad" }));
  for (let i = 0; i < 4; i++) { const x = KX - 1.5 + i; b.add(cyl(x, 0, 0.05, 0.05, 0.6, 10), mat("pied", { color: "#444" })); b.add(cyl(x, 0.6, 0.05, 0.2, 0.08, 16), mat("assise", { color: "#c0353a" })); b.add(cyl(x, 1.06, -0.65, 0.17, 0.12, 16, 0.2), mat("bol", { color: "#c0353a" })); }
  for (let i = 0; i < 5; i++) nc.add(cyl(KX - 2 + i, 2.6, -1.4, 0.2, 0.45, 12), glow("lanterne", "#ffd9a0", 1.2));
  { const nr = ctex("noren", 512, 256, (g) => { for (let i = 0; i < 4; i++) { g.fillStyle = "#1f3a6a"; g.fillRect(i * 128 + 4, 0, 120, 256); } g.fillStyle = "#fff"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = '900 96px "Noto Sans CJK JP",sans-serif'; ["ら", "ー", "め", "ん"].forEach((c, i) => g.fillText(c, 64 + i * 128, 110)); });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.0), new THREE.MeshBasicMaterial({ map: nr, side: THREE.DoubleSide, fog: false })); m.position.set(KX + 4.0, 2.6, -1.0); m.rotation.y = -Math.PI / 2; root.add(m); }
  b.build(root); nc.build(root, false);

  // ---------------- mise en scène ----------------
  return (t: number, f: number, api: Stage, s: Shot) => {
    if (vitreTex) vitreTex.offset.x = (t * 0.35) % 1;
    const between = (a: number, c: number) => t >= a && t < c;
    // ===== TRAIN =====
    if (t < T.n2 + 0.2) {
      const fache = t >= T.wagon - 0.05;
      const sp = [[-1.15, -2.2, 0], [-1.15, 2.0, 1], [1.15, -0.6, 2], [1.15, 1.7, 3], [1.15, -3.4, 4], [-1.15, -4.6, 5], [1.15, 3.9, 1]] as const;
      sp.forEach(([x, z, v], i) => api.person({ o: PASSANTS[v], okey: "p" + i, x, z, seed: 10 + i, view: "front", front: { expr: fache ? (i % 2 ? "stern" : "shock") : (i % 3 ? "neutral" : "dazed"), mode: "sit", blink: (f + i * 17) % 90 < 4, look: fache ? (x > 0 ? -0.8 : 0.8) : 0, facing: fache ? (x > 0 ? -1 : 1) : 0 }, side: { expr: fache ? "stern" : "neutral", mode: "stand" } }));
      const parle = between(T.decro, T.jap1), gene = t >= T.jap1;
      api.person({ o: YUKI, okey: "yuki", x: -1.15, z: 0, seed: 2, view: "front", front: { expr: parle ? (t > T.wagon + 0.4 ? "nervous" : "laugh") : gene ? (t > T.rapp ? "smile" : "nervous") : t > T.sonne ? "shock" : "smile", mode: "sit", arms: parle ? "cheeks" : undefined, armK: 0.5, look: parle ? 0.4 : 0 } });
      const ring = between(T.sonne - 0.1, T.decro);
      if (ring || parle) api.card({ key: "tel" + (ring ? Math.floor(t * 8) % 2 : 9), w: 300, h: 340, draw: telephone(ring ? 1 : 0), x: -0.7, y: ring ? 0.72 + 0.02 * Math.sin(t * 50) : 0.93, z: 0.25, W: 0.2, H: 0.23 });
      if (ring) api.card({ key: "note" + (Math.floor(t * 4) % 2), w: 220, h: 260, draw: (p) => fxNote(p, Math.floor(t * 4) % 2, "#ffd935"), x: -0.6, y: 1.05 + 0.1 * Math.sin(t * 6), z: 0.25, W: 0.2, H: 0.24 });
      if (between(T.wagon + 0.2, T.jap1)) for (const [x, z] of [[-1.15, -2.2], [1.15, -0.6], [1.15, 1.7]] as const) api.card({ key: "regard", w: 300, h: 160, draw: regard, x, y: 1.75, z, W: 0.3, H: 0.16, soft: true });
      if (between(T.jap1 + 0.1, T.onne)) { const k = pop(ramp(t, T.jap1 + 0.1, T.jap1 + 0.45)); api.card({ key: "cloche", w: 300, h: 300, draw: cloche, x: -0.2, y: 1.75, z: 0.4, W: 0.55 * k, H: 0.55 * k }); }
      if (between(T.onne, T.n2)) { const k = pop(ramp(t, T.onne, T.onne + 0.35)); api.card({ key: "telx", w: 300, h: 340, draw: telephone(1, true), x: -0.2, y: 1.7, z: 0.4, W: 0.45 * k, H: 0.5 * k }); }
    }
    // ===== RUE =====
    const enRue = t < T.n1 + 0.2 || between(T.n2 - 0.2, T.n3 + 0.2) || t >= T.bilan - 0.2;
    if (enRue) {
      // passants au fond
      for (let i = 0; i < 5; i++) { const z = -6 - i * 2.3, x = RX + (i % 2 ? 1.0 : -1.2), w = ((t * 0.55 + i * 0.37) % 1); api.person({ o: PASSANTS[i % 6], okey: "f" + i, x, z: z + (i % 2 ? 1 : -1) * (w * 2 - 1), seed: 30 + i, dir: [0, i % 2 ? 1 : -1], side: { expr: "neutral", mode: "march", phase: t * 1.1 + i, stride: 0.7 }, front: { expr: "neutral", mode: "stroll", phase: t * 1.1 + i } }); }
      if (t < T.n1 + 0.2) { // intro : Yuki arrive
        const z = mix(0.5, 3.2, ss(ramp(t, 0, T.moi)));
        api.person({ o: YUKI, okey: "yuki", x: RX, z, seed: 2, front: { expr: t < T.moi ? "grin" : t < T.meme ? "sly" : "laugh", mode: t < T.moi ? "stroll" : "stand", phase: t * 1.2, arms: t > T.meme ? "hips" : undefined } });
        if (t > T.meme) { const k = pop(ramp(t, T.meme, T.meme + 0.3)); [["1", "#3f6fb5"], ["2", "#2a8f6a"], ["3", "#c0353a"]].forEach(([n, c], i) => api.card({ key: "num" + n, w: 300, h: 300, draw: numero(n, c), x: RX - 0.48 + i * 0.48, y: 2.0, z: 3.0, W: 0.28 * k, H: 0.3 * k })); }
      } else if (t < T.n3 + 0.2) { // carte de visite
        const dans = t >= T.hop;
        const sal = pale(SALARYMAN, ss(ramp(t, T.pale - 0.2, T.pale + 0.3)) * (t < T.labas ? 1 : 1 - ss(ramp(t, T.labas, T.labas + 0.5))));
        const salExpr = t < T.attr ? "smile" : t < T.pale - 0.1 ? "nervous" : t < T.labas ? "shock" : "smile";
        api.person({ o: sal, okey: "sal", x: RX + 0.65, z: 0, seed: 7, view: "front", front: { facing: between(T.pale - 0.15, T.labas) ? 0 : -1, look: between(T.pale - 0.15, T.labas) ? 0 : -0.8, expr: salExpr, mode: "stand", arms: t < T.attr + 0.3 ? "hold" : undefined, tilt: t < T.attr ? 12 : 0 } });
        const explique = t >= T.labas;
        api.person({ o: YUKI, okey: "yuki", x: RX - 0.55, z: 0, seed: 2, view: "front", front: { facing: explique ? 0 : 1, look: explique ? 0 : 0.8, expr: explique ? (t > T.lit ? "proud" : "smile") : t < T.attr ? "smile" : t < T.pale ? "grin" : "nervous", mode: "stand", arms: explique ? "hold" : between(T.attr, T.hop + 0.3) ? "point" : undefined, tilt: explique && t > T.deux ? 8 : 0 } });
        if (t < T.attr + 0.35) api.card({ key: "carte", w: 400, h: 250, draw: carteVisite, x: RX + mix(0.32, -0.2, ss(ramp(t, T.attr, T.attr + 0.35))), y: 1.05, z: 0.15, W: 0.28, H: 0.175 });
        else if (!explique) api.card({ key: "carte", w: 400, h: 250, draw: carteVisite, x: RX - 0.55 + mix(0.1, -0.28, ss(ramp(t, T.hop - 0.25, T.hop))), y: mix(1.0, 0.72, ss(ramp(t, T.hop - 0.25, T.hop))), z: mix(0.15, -0.12, ss(ramp(t, T.hop - 0.1, T.hop))), W: 0.2, H: 0.125, roll: mix(0, 1.2, ss(ramp(t, T.hop - 0.25, T.hop))) });
        if (between(T.hop, T.hop + 0.5)) api.card({ key: "burst" + Math.floor((t - T.hop) * 10), w: 500, h: 500, draw: (p) => fxBurst(p, (t - T.hop) / 0.5), x: RX - 0.75, y: 0.8, z: 0.1, W: 0.6, H: 0.6 });
        if (explique) { const k = pop(ramp(t, T.deux - 0.2, T.deux + 0.15)); if (k > 0) api.card({ key: "mains", w: 400, h: 250, draw: mains, x: RX - 0.15, y: 1.95, z: 0.3, W: 0.85 * k, H: 0.53 * k }); }
        if (between(T.etui - 0.1, T.n3)) { const k = pop(ramp(t, T.etui - 0.1, T.etui + 0.2)); api.card({ key: "x", w: 300, h: 300, draw: croix, x: RX - 0.75, y: 0.75, z: 0.3, W: 0.35 * k, H: 0.35 * k }); }
      } else { // fin
        const k = ss(ramp(t, T.bilan, T.bilan + 0.6));
        api.person({ o: YUKI, okey: "yuki", x: RX, z: 3.2, seed: 2, front: { expr: t < T.toi ? "nervous" : t < T.abo ? "grin" : "laugh", mode: "stand", arms: t >= T.abo ? "up" : t >= T.toi ? "point" : "cheeks", wave: t >= T.abo ? t * 3 : undefined } });
        if (t < T.toi) [[PASSANTS[3], -1.2, 1.0], [SALARYMAN, 0, 0.5], [CHEF, 1.2, 1.0]].forEach(([o, dx, dz], i) => api.person({ o: o as Outfit, okey: "b" + i, x: RX + (dx as number), z: (dz as number) - (1 - k) * 2, seed: 40 + i, dir: [RX - (RX + (dx as number)), 3.2 - (dz as number)], front: { expr: "stern", mode: "stand", arms: "hips" } }));
        if (between(T.toi, T.abo)) [[telephone(0), "#3f6fb5"], [carteVisite, "#2a8f6a"], [mouchoir(0), "#c0353a"]].forEach(([d, c], i) => { const kk = pop(ramp(t, T.toi + 0.15 * i, T.toi + 0.15 * i + 0.3)); api.card({ key: "n" + i, w: 300, h: 300, draw: numero(String(i + 1), c as string), x: RX - 0.5 + i * 0.5, y: 2.12, z: 3.0, W: 0.22 * kk, H: 0.26 * kk }); api.card({ key: "c" + i, w: i === 1 ? 400 : 300, h: i === 1 ? 250 : 340, draw: d as any, x: RX - 0.5 + i * 0.5, y: 1.88, z: 3.0, W: (i === 1 ? 0.3 : 0.2) * kk, H: (i === 1 ? 0.19 : 0.23) * kk }); });
      }
    }
    // ===== RAMEN =====
    if (between(T.n3 - 0.2, T.bilan + 0.1)) {
      const stare = t >= T.compt - 0.05 && t < T.fait + 0.6;
      [[-1.5, 0], [-0.5, 3], [0.5, 4]].forEach(([dx, v], i) => api.person({ o: PASSANTS[v], okey: "k" + i, x: KX + dx, y: 0.3, z: 0.3, seed: 50 + i, view: stare ? "front" : undefined, dir: stare ? undefined : [0, -1], front: { expr: stare ? (i === 1 ? "shock" : "stern") : "lick", mode: "sit", arms: stare ? undefined : "rub", armK: t * 3, facing: stare ? 1 : 0, look: stare ? 0.8 : 0 }, side: { expr: stare ? "stern" : "lick", mode: "stand" } }));
      api.person({ o: CHEF, okey: "chef", x: KX - 0.3, z: -1.7, seed: 60, dir: stare ? [1.8, 1.5] : [0, 1], front: { expr: stare ? "shock" : "grin", mode: "stand", arms: stare ? "hips" : undefined } });
      const part = t >= T.reni + 0.3;
      const yx = part ? mix(KX + 1.5, KX + 3.2, ss(ramp(t, T.reni + 0.3, T.ecart + 0.3))) : KX + 1.5;
      const mouche = between(T.mouche - 0.05, T.compt + 0.3);
      api.person({ o: YUKI, okey: "yuki", x: yx, y: part ? 0 : 0.3, z: part ? 0.6 : 0.3, seed: 2, view: part ? undefined : "front", dir: part ? [1, 0.3] : undefined, front: { expr: mouche ? (t > T.tres ? "pained" : "nervous") : t >= T.fait ? (part ? "smile" : "nervous") : t > T.nez ? "sad" : "smile", mode: part ? "stand" : "sit", arms: between(T.sors, T.compt + 0.5) ? "cheeks" : undefined, armK: 0.8 }, side: { expr: "smile", mode: "march", phase: t * 1.3, stride: 0.7 } });
      if (between(T.sors, T.compt + 0.5)) api.card({ key: "mouchoir", w: 300, h: 300, draw: mouchoir(mouche ? Math.floor(t * 12) % 3 : 0), x: KX + 1.5 + 0.02, y: 1.1 + (mouche ? 0.01 * Math.sin(t * 70) : 0), z: 0.5, W: 0.24, H: 0.24 });
      if (between(T.tres, T.tres + 0.6)) api.card({ key: "puff" + Math.floor((t - T.tres) * 12), w: 300, h: 300, draw: (p) => fxPuff(p, (t - T.tres) / 0.6), x: KX + 1.55, y: 1.15, z: 0.55, W: 0.6, H: 0.6, soft: true });
      if (between(T.compt + 0.2, T.fait + 0.6)) for (const dx of [-1.5, -0.5, 0.5]) api.card({ key: "regard", w: 300, h: 160, draw: regard, x: KX + dx, y: 1.85, z: 0.2, W: 0.3, H: 0.16, soft: true });
      if (between(T.fait + 0.6, T.reni)) { const k = pop(ramp(t, T.fait + 0.6, T.fait + 0.95)); api.card({ key: "mx", w: 300, h: 300, draw: (p) => { mouchoir(0)(p); croix(p); }, x: KX + 0.6, y: 1.9, z: 0.4, W: 0.5 * k, H: 0.5 * k }); }
      if (t < T.sors) api.card({ key: "bol", w: 300, h: 300, draw: bol, x: KX + 1.5, y: 1.16, z: -0.45, W: 0.32, H: 0.32 });
    }
  };
};

export const TROISERREURS: ShortDef = {
  id: "Troiserreurs", frames: END, shots: SHOTS, words: words as any, audio: "troiserreurs/mix.wav",
  moods: { rue, dedans, interdit }, sun: [0.5, 0.8, 0.5], build,
  light: [
    { f: 0, mood: "rue" }, { f: F(T.n1 - 0.1), mood: "dedans" }, { f: F(T.wagon), mood: "interdit", dur: 6 }, { f: F(T.jap1), mood: "dedans", dur: 10 },
    { f: F(T.n2 - 0.1), mood: "rue" }, { f: F(T.pale - 0.1), mood: "interdit", dur: 6 }, { f: F(T.labas), mood: "rue", dur: 10 },
    { f: F(T.n3 - 0.1), mood: "dedans" }, { f: F(T.compt), mood: "interdit", dur: 6 }, { f: F(T.fait), mood: "dedans", dur: 10 }, { f: F(T.bilan - 0.1), mood: "rue" },
  ],
  titles: [
    { a: 0, b: F(T.moi), txt: "NE FAIS JAMAIS\nÇA AU JAPON", size: 104 },
    { a: F(T.n1), b: F(T.n1 + 2.2), txt: "N°1 : LE TRAIN" },
    { a: F(T.jap1), b: F(T.n2 - 0.1), txt: "LA VRAIE RÈGLE", col: "vert" },
    { a: F(T.n2), b: F(T.n2 + 2.2), txt: "N°2 : LA CARTE" },
    { a: F(T.labas), b: F(T.n3 - 0.1), txt: "LA VRAIE RÈGLE", col: "vert" },
    { a: F(T.n3), b: F(T.n3 + 2.2), txt: "N°3 : LE NEZ" },
    { a: F(T.fait), b: F(T.bilan - 0.1), txt: "LA VRAIE RÈGLE", col: "vert" },
    { a: F(T.toi), b: F(T.abo), txt: "1, 2 OU 3 ?" },
    { a: F(T.abo), b: END, txt: "ABONNE-TOI !", col: "rouge" },
  ],
};
