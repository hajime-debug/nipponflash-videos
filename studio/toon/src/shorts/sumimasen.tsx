// NipponFlash — « Appeler le serveur » (sumimasen) : format TUTO ABSURDE en 3 étapes, moteur toon, mode gratuit.
// Voix : studio/stories/sumimasen.py (OmniVoice) ; fait réel et sources dans ce même .py.
// Lieux : RESTAURANT (origine), RUE (x = 40), TOIT (x = -40).
import * as THREE from "three";
import { ShortDef, Shot, Stage, FPS, sayer, ss, pop, ramp, mix, Mood } from "../moteur/engine";
import { Batch, box, cyl, rod, ctex, mat, glow } from "../moteur/geo";
import { LIGHTS } from "../moteur/look/lights";
import { YUKI, SALARYMAN, Pen, INK, fxBurst, Outfit, SKINS, mix as cmix } from "../moteur/toon";
import { GRADES } from "../moteur/look/grade";
import words from "./sumimasen-words.json";

const say = sayer(words as any);
const F = (t: number) => Math.round(t * FPS);
const T = {
  si: say("Si tu attends"), plup: say("la plupart"), cherch: say("Ils cherchent"), dix: say("Dix minutes"), vingt: say("Puis vingt"),
  err: say("Mais c'est une"), jap: say("Au Japon, le"), att: say("Il attend que"), ici: say("Ici, on"), sumi: say("sumimasen"), bouton: say("Ou on appuie"),
  etapes: say("Donc, il y a"),
  e1: say("Premièrement"), pas: say("Pas de réponse"), fort: say("Plus fort"), chaise: say("Debout sur"), tout: say("Tout le restaurant"), salue: say("Salue-les"),
  e2: say("Deuxièmement"), eau: say("Une fois pour"), bouchee: say("par bouchée"), riz: say("chaque grain"), sonn: say("La sonnerie"), voisins: say("Les serveurs des"),
  e3: say("Troisièmement"), leve: say("Lève la main vers"), crie: say("Crie"), fuji: say("mont Fuji"),
  japon: say("Dans tout le Japon"), plateau: say("lâchent leur"), trains: say("Les trains"), chats: say("Les chats"),
  heli: say("Un serveur arrive"), verre: say("verre d'eau"), toi: say("Toi, tu"), abo: say("Abonne-toi"), surtout: say("Et surtout"),
};
const LAST = (words as any[])[(words as any[]).length - 1].b;
const END = F(LAST + 1.2);

// ---------------- personnages ----------------
const PASSANTS: Outfit[] = [
  { jacket: "#3f6fb5", pants: "#3b3f52", boots: "#4a3426", hat: "hair", hair: "#1c1820", skin: SKINS[1] },
  { jacket: "#c25a7a", pants: "#3b3f52", boots: "#4a3426", hat: "hair", hair: "#2a1a14", longHair: "#2a1a14", skin: SKINS[0] },
  { jacket: "#5d7a3a", pants: "#4a4f66", boots: "#2a2230", hat: "cap", cap: "#f0a21e", skin: SKINS[2] },
  { ...SALARYMAN, tie: "#c0353a", hair: "#3a2a20" },
] as Outfit[];
const SERVEUR: Outfit = { jacket: "#f4f1ea", pants: "#1c1820", boots: INK, hat: "hair", hair: "#1c1820", shirt: "#ffffff", tie: "#1c1820", skin: SKINS[1] } as Outfit;
const SERVEUSE: Outfit = { ...SERVEUR, hair: "#2a1a14", longHair: "#2a1a14", tie: "#c0353a", skin: SKINS[0] } as Outfit;

// ---------------- ambiances ----------------
const D = LIGHTS.day;
const dedans: Mood = { L: { ...D, lit: [1.5, 1.38, 1.2], shade: [0.46, 0.4, 0.44], lift: [0.06, 0.05, 0.07], sideK: 0.86, fogNear: 60, fogFar: 260, fog: "#e8d8c0", charTint: [1, 0.96, 0.92] }, sat: 1.12 };
const interdit: Mood = { L: { ...D, lit: [1.45, 0.82, 0.78], shade: [0.34, 0.16, 0.2], lift: [0.08, 0.03, 0.05], sideK: 0.8, fogNear: 30, fogFar: 120, fog: "#5a1e28", charTint: [1.0, 0.8, 0.78], charShade: 0.8, sideTint: [1.0, 0.75, 0.75] }, sat: 1.15, sky: ["#7a2030", "#6a1c2a", "#561624", "#44121e", "#300c16"], grade: GRADES.golden };
const rue: Mood = { L: { ...D }, sat: 1.12 };
const soir: Mood = { L: { ...D, lit: [1.5, 1.15, 0.9], shade: [0.4, 0.3, 0.42], lift: [0.07, 0.04, 0.08], fog: "#f0b890", fogNear: 60, fogFar: 220 }, sat: 1.2, sky: ["#ffb070", "#ff9a6a", "#e07a7a", "#9a5a8a", "#4a3a6a"], grade: GRADES.golden };

// ---------------- plans ----------------
const RX = 40, TX = -40;
const YX = -0.8; // Yuki assise à gauche de la table
const shot = (a: number, b: number, s: Omit<Shot, "a" | "b">): Shot => ({ a, b, ...s });
const large = { pos: [0.25, 1.35, 5.6] as [number, number, number], look: [0.3, 1.0, -0.6] as [number, number, number], fov: 50 };
const SHOTS: Shot[] = [
  // intro : Yuki attend à sa table
  shot(0, F(T.err - 0.08), { from: large, to: { ...large, pos: [0.25, 1.3, 5.0] }, blur: 3, focus: [YX, 1.0, 0] }),
  shot(F(T.err - 0.08), F(T.jap - 0.08), { from: { pos: [YX + 0.1, 1.2, 3.0], look: [YX, 1.0, 0], fov: 44 }, to: { pos: [YX + 0.1, 1.2, 2.7], look: [YX, 1.0, 0], fov: 43 }, glide: 10, blur: 5, kicks: [F(T.err) + 3] }),
  shot(F(T.jap - 0.08), F(T.etapes - 0.08), { from: { pos: [0.4, 1.4, 5.6], look: [0.35, 1.1, -0.9], fov: 50 }, to: { pos: [0.35, 1.4, 5.2], look: [0.3, 1.1, -0.9], fov: 50 }, glide: 14, blur: 3, kicks: [F(T.bouton) + 12] }),
  shot(F(T.etapes - 0.08), F(T.e1 - 0.08), { from: large, to: { ...large, pos: [0.25, 1.35, 5.2] }, glide: 12, blur: 3 }),
  // étape 1 : la main levée, debout sur la chaise
  shot(F(T.e1 - 0.08), F(T.tout - 0.08), { from: { pos: [YX + 0.3, 1.5, 3.8], look: [YX, 1.35, 0], fov: 46 }, to: { pos: [YX + 0.3, 1.55, 3.4], look: [YX, 1.45, 0], fov: 46 }, glide: 12, blur: 4, kicks: [F(T.fort) + 2] }),
  shot(F(T.tout - 0.08), F(T.e2 - 0.08), { from: { pos: [0.2, 1.9, 6.0], look: [0, 1.15, -1.5], fov: 48 }, to: { pos: [0.2, 1.85, 5.5], look: [0, 1.15, -1.5], fov: 47 }, glide: 14, blur: 2 }),
  // étape 2 : le bouton
  shot(F(T.e2 - 0.08), F(T.sonn - 0.08), { from: { pos: [-0.35, 1.45, 2.7], look: [-0.4, 1.1, 0], fov: 46 }, to: { pos: [-0.35, 1.4, 2.3], look: [-0.4, 1.1, 0], fov: 45 }, glide: 12, blur: 4, kicks: [F(T.eau) + 2, F(T.bouchee) + 2, F(T.riz) + 2] }),
  shot(F(T.sonn - 0.08), F(T.e3 - 0.08), { from: { pos: [RX + 0.2, 2.0, 9.5], look: [RX, 1.3, -2], fov: 50 }, to: { pos: [RX + 0.1, 1.8, 8.2], look: [RX, 1.2, -2], fov: 48 }, blur: 2, kicks: [F(T.voisins) + 6] }),
  // étape 3 : le toit, le mont Fuji
  shot(F(T.e3 - 0.08), F(T.japon - 0.08), { from: { pos: [TX + 0.4, 1.2, 5.0], look: [TX, 1.6, 0], fov: 50 }, to: { pos: [TX + 0.3, 1.15, 4.2], look: [TX, 1.7, 0], fov: 50 }, blur: 2, kicks: [F(T.crie) + 4] }),
  shot(F(T.japon - 0.08), F(T.heli - 0.08), { from: { pos: [RX + 0.2, 1.8, 7.4], look: [RX, 1.2, -1], fov: 50 }, to: { pos: [RX + 0.1, 1.7, 6.6], look: [RX, 1.2, -1], fov: 48 }, blur: 2, kicks: [F(T.plateau) + 6] }),
  shot(F(T.heli - 0.08), F(T.toi - 0.08), { from: { pos: [TX + 0.3, 1.7, 6.2], look: [TX + 0.3, 1.9, 0], fov: 50 }, to: { pos: [TX + 0.3, 1.6, 5.4], look: [TX + 0.3, 1.7, 0], fov: 50 }, blur: 2 }),
  // fin
  shot(F(T.toi - 0.08), F(T.surtout - 0.08), { from: { pos: [RX + 0.25, 1.55, 6.6], look: [RX, 1.6, 3.2], fov: 42 }, to: { pos: [RX + 0.15, 1.55, 6.1], look: [RX, 1.62, 3.2], fov: 40 }, glide: 12, blur: 5 }),
  shot(F(T.surtout - 0.08), END, { from: { ...large, pos: [0.25, 1.3, 5.0] }, to: large, blur: 3 }),
];

// ---------------- textures ----------------
const sol = (k: string, a: string, b: string) => ctex("sol" + k, 512, 512, (g, r) => { g.fillStyle = b; g.fillRect(0, 0, 512, 512); for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = [a, cmix(a, b, 0.15), cmix(a, "#ffffff", 0.08)][Math.floor(r() * 3)]; g.fillRect(x * 128 + 3, y * 128 + 3, 122, 122); } });
const parquet = () => ctex("parquet", 512, 512, (g, r) => { for (let y = 0; y < 8; y++) { g.fillStyle = ["#b07a4a", "#a06c40", "#bc8654"][Math.floor(r() * 3)]; g.fillRect(0, y * 64, 512, 62); g.fillStyle = "#7a4c2a"; g.fillRect(0, y * 64 + 62, 512, 2); } });
const ville = () => ctex("ville", 2048, 256, (g, r) => {
  g.fillStyle = "#f2b48a"; g.fillRect(0, 0, 2048, 256);
  for (let i = 0; i < 70; i++) { const x = r() * 2048, w = 30 + r() * 80, h = 40 + r() * 170; g.fillStyle = ["#8a6a8a", "#7a5a7a", "#9a7a90", "#6a4a6a"][Math.floor(r() * 4)]; g.fillRect(x, 256 - h, w, h); g.fillStyle = "rgba(255,230,150,0.55)"; for (let y = 256 - h + 10; y < 246; y += 18) for (let xx = x + 6; xx < x + w - 8; xx += 14) if (r() > 0.4) g.fillRect(xx, y, 6, 8); }
});
const vertSign = (k: string, txt: string, bg: string) => ctex("vs" + k, 128, 512, (g) => {
  g.fillStyle = INK; g.fillRect(0, 0, 128, 512); g.fillStyle = bg; g.fillRect(8, 8, 112, 496); g.fillStyle = "#fff6e0"; g.textAlign = "center"; g.textBaseline = "middle";
  g.font = '900 84px "Noto Sans CJK JP","Noto Sans CJK TC",sans-serif'; [...txt].forEach((c, i) => g.fillText(c, 64, 70 + i * 112));
});

// ---------------- dessins 2D ----------------
const rond = (txt: string, col: string, size = 170) => (p: Pen) => { p.ell(150, 150, 130, 130, col, 12); const g = p.g; g.fillStyle = "#fff"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = `900 ${size}px "Arial Black",sans-serif`; g.fillText(txt, 150, 160); };
const horloge = (txt: string) => (p: Pen) => {
  p.ell(150, 130, 110, 110, "#fffaf0", 12); p.line([[150, 130], [150, 55]], INK, 12); p.line([[150, 130], [205, 150]], INK, 12);
  const g = p.g; g.fillStyle = "#c0353a"; g.textAlign = "center"; g.font = '900 56px "Arial Black",sans-serif'; g.fillText(txt, 150, 290);
};
const croix = (p: Pen) => { p.line([[40, 40], [260, 260]], "#ff4a4a", 40); p.line([[260, 40], [40, 260]], "#ff4a4a", 40); };
const bulle = (txt: string, size = 92, queue = -1) => (p: Pen) => {
  p.ell(250, 130, 235, 110, "#ffffff", 10); p.poly(queue < 0 ? [[150, 225], [100, 295], [210, 232]] : [[350, 225], [400, 295], [290, 232]], "#ffffff", 0);
  const g = p.g; g.fillStyle = "#c0353a"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = `900 ${size}px "Noto Sans CJK JP","Noto Sans CJK TC",sans-serif`; g.fillText(txt, 250, 135);
};
const bouton = (on: boolean) => (p: Pen) => {
  p.poly([[50, 150], [250, 150], [250, 270], [50, 270]], "#f4f1ea", 10);
  p.ell(150, on ? 175 : 160, 72, 40, on ? "#ff7a4a" : "#d8323a", 10);
  const g = p.g; g.fillStyle = INK; g.textAlign = "center"; g.textBaseline = "middle"; g.font = '900 44px "Noto Sans CJK JP",sans-serif'; g.fillText("呼出", 150, 235);
};
const pinpon = (p: Pen) => { const g = p.g; g.fillStyle = "#ffd23a"; g.strokeStyle = INK; g.lineWidth = 12; g.textAlign = "center"; g.textBaseline = "middle"; g.font = '900 120px "Arial Black",sans-serif'; g.strokeText("PIN", 150, 90); g.fillText("PIN", 150, 90); g.strokeText("PON !", 150, 220); g.fillText("PON !", 150, 220); };
const bol = (p: Pen) => {
  p.ell(150, 150, 120, 40, "#ffffff", 10); p.ell(150, 140, 110, 30, "#fffaf0", 0);
  for (let i = 0; i < 18; i++) p.ell(70 + (i * 37) % 160, 128 + (i * 13) % 26, 7, 4, "#ffffff", 3);
  p.poly([[35, 155], [265, 155], [215, 250], [85, 250]], "#2e6e8e", 10); p.ell(150, 260, 50, 12, "#2e6e8e", 8);
};
const ondes = (p: Pen) => { for (let i = 0; i < 4; i++) { p.ell(150, 280, 60 + i * 60, 60 + i * 60, null, 12, 210, 330); } };
const fuji = (p: Pen) => {
  p.poly([[0, 300], [250, 40], [350, 40], [600, 300]], "#5a7ab5", 10);
  p.poly([[205, 87], [250, 40], [350, 40], [395, 87], [360, 110], [330, 90], [300, 115], [270, 90], [240, 110]], "#ffffff", 8);
};
const plateau = (p: Pen) => {
  p.ell(150, 200, 130, 30, "#8a5a3a", 10);
  p.poly([[110, 80], [160, 80], [155, 185], [115, 185]], "#c9ecff", 8); p.ell(210, 175, 40, 14, "#ffffff", 8);
};
const train = (p: Pen) => {
  p.poly([[20, 60], [560, 60], [600, 120], [600, 220], [20, 220]], "#f2f4f7", 10); p.line([[20, 175], [600, 175]], "#2e9e5a", 16);
  for (let i = 0; i < 5; i++) p.poly([[45 + i * 100, 85], [120 + i * 100, 85], [120 + i * 100, 140], [45 + i * 100, 140]], "#7dd3fc", 6);
  for (const x of [90, 220, 420, 540]) p.ell(x, 232, 26, 26, "#3a3f4b", 8);
  const g = p.g; g.fillStyle = "#c0353a"; g.textAlign = "center"; g.font = '900 60px "Noto Sans CJK JP",sans-serif'; g.fillText("停止", 300, 40);
};
const chat = (p: Pen) => { // chat assis, une patte levée (maneki-neko vivant)
  p.ell(150, 210, 80, 70, "#f0a21e", 10); p.ell(150, 120, 70, 60, "#f0a21e", 10);
  p.poly([[95, 85], [100, 35], [135, 70]], "#f0a21e", 8); p.poly([[165, 70], [200, 35], [205, 85]], "#f0a21e", 8);
  p.stroke([[120, 120], [135, 126]], 6); p.stroke([[165, 126], [180, 120]], 6); p.ell(150, 145, 8, 6, "#c0353a", 0);
  p.line([[210, 180], [250, 110]], "#f0a21e", 30); p.ell(255, 100, 24, 22, "#fff6e0", 8);
};
const helico = (p: Pen) => {
  p.line([[40, 40], [560, 40]], "#3a3f4b", 14); p.line([[300, 40], [300, 80]], "#3a3f4b", 14);
  p.ell(260, 150, 150, 80, "#c0353a", 10); p.ell(210, 135, 70, 45, "#9fe0ff", 8);
  p.line([[400, 140], [570, 110]], "#c0353a", 34); p.ell(575, 105, 30, 30, null, 8);
  p.line([[170, 230], [360, 230]], INK, 10); p.line([[300, 228], [300, 300]], INK, 6);
};
const verre = (p: Pen) => { p.poly([[90, 40], [210, 40], [195, 270], [105, 270]], "#c9ecff", 10); p.poly([[97, 110], [203, 110], [195, 265], [105, 265]], "#7dd3fc", 0); p.ell(150, 110, 53, 10, "#a8e2ff", 4); };

// ---------------- monde ----------------
const build = (root: THREE.Group) => {
  const b = new Batch(), nc = new Batch();
  // ===== RESTAURANT (origine) =====
  nc.add(box(0, -0.2, 0, 8, 0.2, 14), mat("rsol", () => ({ map: parquet() })));
  nc.add(box(0, 0, -4.6, 8, 3.4, 0.2), mat("rmur", { color: "#e8c89a" }));
  nc.add(box(0, 0.9, -4.48, 8, 0.12, 0.05), mat("rfrise", { color: "#7a4c2a" }));
  for (const s of [-1, 1]) nc.add(box(s * 3.6, 0, 0, 0.2, 3.4, 14), mat("rmurc", { color: "#d8b888" }));
  nc.add(box(0, 3.1, 0, 8, 0.2, 14), mat("rplaf", { color: "#5a3a26" }));
  const menus: [string, string][] = [["ラーメン", "#c0353a"], ["餃子", "#1f6fb2"], ["唐揚げ", "#e08a1e"], ["ビール", "#2a8f6a"], ["定食", "#b5417a"]];
  menus.forEach(([txt, bg], i) => { const sg = new THREE.Mesh(new THREE.BoxGeometry(0.4, 1.4, 0.05), new THREE.MeshBasicMaterial({ map: vertSign("m" + i, txt, bg), fog: false })); sg.position.set(-2.4 + i * 1.2, 2.0, -4.45); root.add(sg); });
  for (let i = 0; i < 4; i++) nc.add(cyl(-2.4 + i * 1.6, 2.55, -2.5 + (i % 2) * 2.2, 0.2, 0.42, 14), glow("lanterne", "#ffcf8a", 1.3));
  const table = (x: number, z: number) => {
    b.add(box(x, 0.7, z, 1.2, 0.06, 0.8), mat("table", { color: "#8a5a3a" }));
    for (const [dx, dz] of [[-0.52, -0.32], [0.52, -0.32], [-0.52, 0.32], [0.52, 0.32]]) b.add(box(x + dx, 0, z + dz, 0.06, 0.7, 0.06), mat("pied", { color: "#5a3a26" }));
  };
  table(0.4, 0.0); table(-2.0, -2.4); table(2.0, -3.2);
  b.add(box(YX, 0, -0.3, 0.5, 0.45, 0.4), mat("chaise", { color: "#c0353a" }));
  // ===== RUE (x = 40) =====
  nc.add(box(RX, -0.2, -10, 30, 0.2, 60, 3), mat("pave", () => ({ map: sol("p", "#d9cdb8", "#8f8676") })));
  nc.add(box(RX, -0.18, -10, 3.2, 0.2, 60), mat("route", () => ({ map: sol("r", "#c46a4e", "#8a4434") })));
  const murs = ["#f2c6a0", "#bfe0c4", "#fff0b8", "#c9dcff", "#f7c8d0", "#e3d0ff"];
  const signes: [string, string][] = [["ラーメン", "#c0353a"], ["寿司", "#1f6fb2"], ["居酒屋", "#e08a1e"], ["焼肉", "#2a8f6a"], ["喫茶", "#b5417a"], ["食堂", "#3a5fb0"]];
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
  // ===== TOIT (x = -40) =====
  nc.add(box(TX, -0.2, 0, 12, 0.2, 12), mat("beton", () => ({ map: sol("b", "#b9b4ac", "#8c8880") })));
  nc.add(box(TX, 0, -5.5, 12, 0.9, 0.2), mat("parapet", { color: "#d6d0c6" }));
  for (const s of [-1, 1]) nc.add(box(TX + s * 5.9, 0, 0, 0.2, 0.9, 12), mat("parapet", { color: "#d6d0c6" }));
  b.add(cyl(TX + 3.2, 0, -3.2, 0.8, 1.8, 18), mat("cuve", { color: "#7fa0b8" }));
  b.add(box(TX - 3.4, 0, -3.6, 1.4, 1.2, 1.0), mat("clim", { color: "#e8e8e8" }));
  const vt = ville(); vt.wrapS = THREE.RepeatWrapping; vt.repeat.set(2, 1);
  const vm = new THREE.Mesh(new THREE.PlaneGeometry(90, 9), new THREE.MeshBasicMaterial({ map: vt, fog: false })); vm.position.set(TX, -2.5, -30); root.add(vm);
  b.build(root); nc.build(root, false);

  // ---------------- mise en scène ----------------
  return (t: number, f: number, api: Stage, s: Shot) => {
    const between = (a: number, c: number) => t >= a && t < c;
    const lerpT = (a: number, c: number, v0: number, v1: number) => mix(v0, v1, ss(ramp(t, a, c)));
    const P = (o: Outfit, key: string, x: number, z: number, seed: number, front: any, y = 0) => api.person({ o, okey: key, x, y, z, seed, view: "front", front });
    const card = (key: string, draw: (p: Pen) => void, x: number, y: number, z: number, W: number, H: number, t0: number, w = 300, h = 300, roll = 0) => {
      const k = pop(ramp(t, t0, t0 + 0.3)); if (k > 0) api.card({ key, w, h, draw, x, y, z, W: W * k, H: H * k, roll });
    };
    const burst = (key: string, t0: number, x: number, y: number, z: number, W = 0.8) => { if (between(t0, t0 + 0.6)) api.card({ key: key + Math.floor((t - t0) * 10), w: 500, h: 500, draw: (p) => fxBurst(p, (t - t0) / 0.6), x, y, z, W, H: W }); };
    const enResto = t < T.sonn - 0.1 || t >= T.surtout - 0.1;

    // ===== RESTAURANT =====
    if (enResto) {
      // clients du fond (se retournent à « Tout le restaurant »)
      const tourne = between(T.tout - 0.1, T.e2);
      P(PASSANTS[0], "c0", -2.0, -2.9, 11, { expr: tourne ? "shock" : "smile", mode: "sit", facing: tourne ? 1 : 0, tilt: tourne && t >= T.salue + 0.3 ? 25 : 0 });
      P(PASSANTS[3], "c1", 2.0, -3.7, 12, { expr: tourne ? "wow" : "neutral", mode: "sit", facing: tourne ? -1 : 0, tilt: tourne && t >= T.salue + 0.3 ? -25 : 0 });
      // le serveur
      const vient = between(T.sumi, T.etapes - 0.1);
      const sx = vient ? lerpT(T.sumi, T.sumi + 0.8, 1.5, 1.0) : 1.5, sz = vient ? lerpT(T.sumi, T.sumi + 0.8, -2.0, -0.7) : -2.0;
      const sExpr = t < T.att ? "whistle" : t < T.sumi ? "nervous" : t < T.etapes ? "grin" : t < T.fort ? "whistle" : t < T.e2 ? "shock" : "smile";
      if (t < T.e2 || t >= T.surtout - 0.1) P(SERVEUR, "serveur", sx, sz, 7, { expr: sExpr, mode: "stand", facing: -1, arms: "hold", tilt: between(T.bouton, T.etapes) ? -30 : 0 });
      // Yuki
      const debout = between(T.chaise - 0.05, T.e2 - 0.1);
      const main = between(T.ici, T.bouton) || between(T.e1, T.tout + 0.2);
      const assise = !(main || debout || between(T.e2, T.sonn));
      let yExpr: any = t < T.cherch ? "smile" : t < T.dix ? "smile_closed" : t < T.err ? "nervous" : t < T.jap ? "shock" : t < T.ici ? "dazed" : t < T.etapes ? "grin" : t < T.e1 ? "smile" : t < T.fort ? "proud" : t < T.tout ? "laugh" : t < T.salue ? "nervous" : "smile";
      if (t >= T.e2 && t < T.sonn) yExpr = t < T.riz ? "grin" : "laugh";
      if (t >= T.surtout - 0.1) yExpr = "smile";
      P(YUKI, "yuki", YX, assise ? 0.05 : 0.35, 2, {
        expr: yExpr, mode: assise ? "sit" : "stand", facing: 1, look: 0.6,
        arms: main ? "up" : between(T.e2, T.sonn) ? "point" : undefined, wave: main ? t * 2 : undefined,
        tilt: debout && t >= T.salue ? 30 : 0,
      }, debout ? 0.45 : 0);
      // cartes
      if (between(T.dix, T.err)) card(t < T.vingt ? "h10" : "h20", horloge(t < T.vingt ? "10 MIN" : "20 MIN"), YX + 0.1, 1.95, 0.4, 0.42, 0.42, t < T.vingt ? T.dix : T.vingt);
      if (between(T.err, T.jap)) card("croix", croix, YX, 1.9, 0.3, 0.4, 0.4, T.err);
      if (between(T.sumi - 0.05, T.bouton)) card("bsumi", bulle("すみません！", 88), YX + 0.5, 2.0, 0.4, 0.8, 0.48, T.sumi - 0.05, 500, 300);
      if (between(T.bouton, T.etapes)) { card("btn", bouton(t > T.bouton + 0.6), 0.2, 0.92, 0.2, 0.3, 0.3, T.bouton); card("pin", pinpon, 0.1, 1.45, 0.3, 0.45, 0.45, T.bouton + 0.6); }
      if (between(T.etapes, T.e1)) [["1", "#3f6fb5"], ["2", "#2a8f6a"], ["3", "#c0353a"]].forEach(([n, c], i) => card("num" + n, rond(n, c), -0.2 + i * 0.48, 2.0, 0.5, 0.3, 0.3, T.etapes + 0.15 * i));
      if (between(T.e1 + 0.4, T.pas)) card("b1", bulle("すみません", 80), YX + 0.3, 2.0, 0.4, 0.7, 0.42, T.e1 + 0.4, 500, 300);
      if (between(T.fort, T.tout)) card("b2", bulle("すみませーん！！", 66), YX + 0.35, 2.4, 0.6, 0.9, 0.54, T.fort, 500, 300);
      if (between(T.pas, T.fort)) card("pasrep", bulle("…", 120, 1), 1.3, 2.3, -1.8, 0.6, 0.36, T.pas, 500, 300);
      // étape 2 : le bouton à chaque bouchée
      if (between(T.e2, T.sonn)) {
        const presses = [T.eau, T.bouchee, T.riz, T.riz + 0.5, T.riz + 0.9, T.riz + 1.2];
        const on = presses.some((p) => between(p, p + 0.25));
        card("btn2", bouton(on), 0.0, 0.92, 0.2, 0.3, 0.3, T.e2);
        presses.forEach((p, i) => burst("pb" + i, p, (i % 2 ? 0.3 : -0.2), 1.3 + (i % 3) * 0.12, 0.3, 0.5));
        if (t >= T.eau && t < T.bouchee) card("verre1", verre, 0.45, 0.95, 0.2, 0.18, 0.18, T.eau);
        if (t >= T.riz - 0.1) card("bol", bol, 0.45, 0.95, 0.25, 0.32, 0.32, T.riz - 0.1);
        if (t >= T.riz + 0.4) card("pin2", pinpon, 0.15, 1.6, 0.3, 0.42, 0.42, T.riz + 0.4);
      }
    }
    // ===== RUE : la sonnerie, les serveurs voisins =====
    if (between(T.sonn - 0.1, T.e3 - 0.05)) {
      for (let i = 0; i < 4; i++) { const z0 = -9 - i * 2.0, k = lerpT(T.sonn, T.e3, 0, 1);
        P(i % 2 ? SERVEUSE : SERVEUR, "sv" + i, RX + [-1.3, 1.2, -0.3, 0.6][i], z0 + k * (10 + i * 1.5), 40 + i, { expr: "shock", mode: "march", phase: t * 3 + i, arms: "hold" }); }
      P(PASSANTS[1], "pr", RX - 2.0, 1.0, 50, { expr: t > T.voisins ? "shock" : "dazed", mode: "stand", facing: 1 });
      card("ondes", ondes, RX, 3.4, -4, 2.6, 2.6, T.sonn);
      card("pinrue", pinpon, RX + 0.9, 2.6, -1, 0.9, 0.9, T.sonn + 0.3);
    }
    // ===== TOIT =====
    if (between(T.e3 - 0.1, T.japon - 0.05) || between(T.heli - 0.1, T.toi)) {
      api.card({ key: "fuji", w: 600, h: 300, draw: fuji, x: TX, y: 2.2, z: -24, W: 22, H: 11 });
      const leve = t >= T.leve - 0.1;
      P(YUKI, "yuki", TX, 0.2, 2, { expr: t < T.leve ? "proud" : t < T.heli ? "laugh" : t < T.verre ? "wow" : "grin", mode: "stand", arms: leve && t < T.heli ? "up" : t >= T.verre ? "hold" : undefined, wave: t * 2 });
      if (between(T.crie - 0.05, T.japon)) card("bfuji", bulle("すみませーん！！", 66), TX + 0.6, 2.35, 0.3, 1.2, 0.72, T.crie - 0.05, 500, 300);
      if (t >= T.heli - 0.1) {
        const hy = lerpT(T.heli - 0.1, T.heli + 1.6, 5, 3.4), py = lerpT(T.heli - 0.1, T.heli + 1.6, 4.5, 0);
        api.card({ key: "helico", w: 600, h: 300, draw: helico, x: TX + 0.9, y: hy + Math.sin(t * 9) * 0.03, z: -0.6, W: 2.6, H: 1.3 });
        P(SERVEUR, "pilote", TX + 0.9, -0.4, 60, { expr: "proud", mode: "stand", facing: -1, arms: py > 0.05 ? "up" : "hold" }, py);
        if (t >= T.verre - 0.1) card("verre2", verre, TX + 0.45, 1.15, 0.1, 0.22, 0.22, T.verre - 0.1);
      }
    }
    // ===== TOUT LE JAPON =====
    if (between(T.japon - 0.1, T.heli - 0.05)) {
      [[-1.5, 1.2], [1.4, 0.6], [-0.4, -1.0], [0.9, -2.2]].forEach(([dx, z], i) => P(i % 2 ? SERVEUSE : SERVEUR, "j" + i, RX + dx, z, 100 + i, { expr: t < T.plateau ? "nervous" : "shock", mode: "stand", arms: t < T.plateau + 0.3 ? "hold" : "up" }));
      if (t >= T.plateau) [[-1.5, 1.2], [1.4, 0.6]].forEach(([dx, z], i) => { const k = ramp(t, T.plateau + 0.2, T.plateau + 0.8);
        api.card({ key: "plat" + i, w: 300, h: 300, draw: plateau, x: RX + dx + 0.3, y: 1.2 - k * 1.0, z: z + 0.2, W: 0.45, H: 0.45, roll: k * (i ? 1.2 : -1.2) }); });
      if (t >= T.trains - 0.1) card("train", train, RX + 0.2, 3.3, -4, 2.6, 1.1, T.trains - 0.1, 620, 260, 0);
      if (t >= T.chats - 0.1) card("chat", chat, RX + 0.6, 0.35, 3.0, 0.55, 0.55, T.chats - 0.1);
    }
    // ===== FIN =====
    if (between(T.toi, T.surtout - 0.1)) {
      P(YUKI, "yuki", RX, 3.2, 2, { expr: t < T.abo ? "grin" : "laugh", mode: "stand", arms: t >= T.abo ? "up" : "point", wave: t >= T.abo ? t * 3 : undefined });
      if (t < T.abo) [["1", "#3f6fb5"], ["2", "#2a8f6a"], ["3", "#c0353a"]].forEach(([n, c], i) => card("n" + n, rond(n, c), RX - 0.5 + i * 0.5, 2.12, 3.0, 0.22, 0.26, T.toi + 0.15 * i));
    }
  };
};

export const SUMIMASEN: ShortDef = {
  id: "Sumimasen", frames: END, shots: SHOTS, words: words as any, audio: "sumimasen/mix.wav",
  moods: { rue, dedans, interdit, soir }, sun: [0.5, 0.8, 0.5], build,
  light: [
    { f: 0, mood: "dedans" }, { f: F(T.err), mood: "interdit", dur: 5 }, { f: F(T.jap), mood: "dedans", dur: 10 },
    { f: F(T.sonn - 0.08), mood: "rue" }, { f: F(T.e3 - 0.08), mood: "soir" }, { f: F(T.japon - 0.08), mood: "rue" },
    { f: F(T.heli - 0.08), mood: "soir" }, { f: F(T.toi - 0.08), mood: "rue" }, { f: F(T.surtout - 0.08), mood: "dedans" },
  ],
  titles: [
    { a: 0, b: F(T.err), txt: "APPELER LE\nSERVEUR AU JAPON", size: 96 },
    { a: F(T.err), b: F(T.jap - 0.1), txt: "ERREUR !", col: "rouge" },
    { a: F(T.jap), b: F(T.etapes - 0.1), txt: "LA VRAIE RÈGLE", col: "vert" },
    { a: F(T.etapes), b: F(T.e1), txt: "3 ÉTAPES" },
    { a: F(T.e1), b: F(T.e1 + 2.2), txt: "ÉTAPE 1" },
    { a: F(T.e2), b: F(T.e2 + 2.2), txt: "ÉTAPE 2" },
    { a: F(T.e3), b: F(T.e3 + 2.2), txt: "ÉTAPE 3" },
    { a: F(T.japon), b: F(T.heli - 0.1), txt: "TOUT LE JAPON\nT'ENTEND", size: 96 },
    { a: F(T.toi), b: F(T.abo), txt: "1, 2 OU 3 ?" },
    { a: F(T.abo), b: F(T.surtout), txt: "ABONNE-TOI !", col: "rouge" },
  ],
};
