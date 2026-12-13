// NipponFlash — « Combien ça coûte au Japon ? » (combien) : format PRIX, moteur toon (skill shorts-animes), mode gratuit.
// Voix : studio/stories/combien.py (OmniVoice) ; faits et sources dans ce même fichier .py.
// Trois lieux : HÔTEL CAPSULE (origine), RUE + gachapons (x = 40), MARCHÉ aux enchères (x = 80).
import * as THREE from "three";
import { ShortDef, Shot, Stage, FPS, sayer, ss, pop, ramp, mix, Mood } from "../moteur/engine";
import { Batch, box, cyl, rod, ctex, mat, glow } from "../moteur/geo";
import { LIGHTS } from "../moteur/look/lights";
import { YUKI, SALARYMAN, Pen, INK, fxBurst, fxStars, Outfit, SKINS, mix as cmix } from "../moteur/toon";
import { GRADES } from "../moteur/look/grade";
import words from "./combien-words.json";

const say = sayer(words as any);
const F = (t: number) => Math.round(t * FPS);
const T = {
  au: say("Au Japon, deux"), avant: say("Avant de"), n1: say("Prix numéro un"), tourne: say("On tourne"), jouet: say("jouet surprise"),
  app: say("Ça s'appelle"), comb1: say("Alors, combien"), rep1: say("Entre 300"), soit: say("Soit deux"),
  n2: say("Prix numéro deux"), lit: say("Ton lit"), mais: say("Mais il y a"), lampe: say("lampe"), prise: say("une prise"), rideau: say("rideau"),
  dirais: say("Tu dirais"), rep2: say("Souvent entre"), vingt: say("Vingt à"),
  n3: say("Prix numéro trois"), yub: say("Des melons de"), ronds: say("Bien ronds"), alors: say("Alors ? Dix"), fait: say("En fait"), ench: say("enchères"),
  rep3: say("5 800 000"), plus: say("Plus de trente"), pourq: say("Pourquoi"), achet: say("L'acheteur"), pub: say("publicité"),
  moi: say("Moi, avec"), achete: say("j'achète"), toi: say("Et toi"), abo: say("Abonne-toi"),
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
const CRIEUR: Outfit = { ...SALARYMAN, jacket: "#f4f1ea", pants: "#3b3f52", hat: "cap", cap: "#2e6e8e", tie: null as any };

// ---------------- ambiances ----------------
const D = LIGHTS.day;
const dedans: Mood = { L: { ...D, lit: [1.45, 1.38, 1.3], shade: [0.44, 0.44, 0.52], lift: [0.05, 0.05, 0.1], sideK: 0.86, fogNear: 50, fogFar: 220, fog: "#dfe4ea", charTint: [1, 0.97, 0.96] }, sat: 1.1 };
const choc: Mood = { L: { ...D, lit: [1.6, 1.3, 0.85], shade: [0.36, 0.24, 0.16], lift: [0.08, 0.05, 0.02], sideK: 0.8, fogNear: 30, fogFar: 140, fog: "#6a4a18", charTint: [1.05, 0.95, 0.8], charShade: 0.8, sideTint: [1.0, 0.9, 0.7] }, sat: 1.2, sky: ["#a87a20", "#8a6018", "#6a4812", "#4a320c", "#2e1f08"], grade: GRADES.golden };
const rue: Mood = { L: { ...D }, sat: 1.12 };

// ---------------- lieux ----------------
const RX = 40, KX = 80; // rue, marché
const shot = (a: number, b: number, s: Omit<Shot, "a" | "b">): Shot => ({ a, b, ...s });
const SHOTS: Shot[] = [
  // intro : rue
  shot(0, F(T.avant - 0.1), { from: { pos: [RX + 0.3, 1.7, 9.5], look: [RX, 1.5, 2], fov: 46 }, to: { pos: [RX + 0.2, 1.6, 7.4], look: [RX, 1.5, 2], fov: 44 }, blur: 3, focus: [RX, 1.3, 3.2] }),
  shot(F(T.avant - 0.1), F(T.n1 - 0.1), { from: { pos: [RX + 1.0, 1.6, 6.8], look: [RX, 1.7, 3.2], fov: 42 }, to: { pos: [RX + 0.7, 1.6, 6.2], look: [RX, 1.72, 3.2], fov: 41 }, glide: 14, blur: 6 }),
  // 1. gachapon (rue)
  shot(F(T.n1 - 0.1), F(T.app - 0.08), { from: { pos: [RX + 0.35, 1.3, 4.8], look: [RX + 0.35, 1.0, -0.3], fov: 48 }, to: { pos: [RX + 0.35, 1.25, 4.1], look: [RX + 0.35, 1.0, -0.3], fov: 46 }, blur: 3, kicks: [F(T.jouet) + 2] }),
  shot(F(T.app - 0.08), F(T.rep1 - 0.08), { from: { pos: [RX - 1.2, 1.5, 4.2], look: [RX + 0.4, 1.2, -0.3], fov: 46 }, to: { pos: [RX - 0.9, 1.5, 3.7], look: [RX + 0.4, 1.25, -0.3], fov: 44 }, glide: 12, blur: 4 }),
  shot(F(T.rep1 - 0.08), F(T.n2 - 0.1), { from: { pos: [RX + 0.3, 1.5, 4.0], look: [RX + 0.2, 1.4, 0], fov: 44 }, to: { pos: [RX + 0.25, 1.5, 3.5], look: [RX + 0.2, 1.42, 0], fov: 42 }, glide: 12, blur: 5, kicks: [F(T.rep1) + 2] }),
  // 2. hôtel capsule (origine)
  shot(F(T.n2 - 0.1), F(T.lit - 0.08), { from: { pos: [0.6, 1.7, 6.0], look: [0, 1.2, -1.2], fov: 48 }, to: { pos: [0.4, 1.6, 4.8], look: [0, 1.2, -1.2], fov: 46 }, blur: 3 }),
  shot(F(T.lit - 0.08), F(T.dirais - 0.08), { from: { pos: [-0.2, 1.25, 3.6], look: [-0.65, 1.0, -0.4], fov: 46 }, to: { pos: [-0.3, 1.25, 3.1], look: [-0.65, 1.02, -0.4], fov: 44 }, glide: 12, blur: 5, kicks: [F(T.lampe) + 1, F(T.prise) + 1, F(T.rideau) + 1] }),
  shot(F(T.dirais - 0.08), F(T.n3 - 0.1), { from: { pos: [0.5, 1.5, 4.2], look: [0.2, 1.3, -0.5], fov: 44 }, to: { pos: [0.4, 1.5, 3.6], look: [0.2, 1.32, -0.5], fov: 42 }, glide: 14, blur: 4, kicks: [F(T.rep2) + 2] }),
  // 3. marché aux enchères
  shot(F(T.n3 - 0.1), F(T.alors - 0.08), { from: { pos: [KX + 0.35, 1.7, 4.8], look: [KX + 0.3, 1.2, -0.6], fov: 48 }, to: { pos: [KX + 0.3, 1.6, 3.9], look: [KX + 0.3, 1.2, -0.6], fov: 46 }, blur: 3 }),
  shot(F(T.alors - 0.08), F(T.fait - 0.08), { from: { pos: [KX + 1.9, 1.5, 3.4], look: [KX + 0.9, 1.3, 0.3], fov: 44 }, to: { pos: [KX + 1.8, 1.5, 3.0], look: [KX + 0.9, 1.32, 0.3], fov: 42 }, glide: 12, blur: 5 }),
  shot(F(T.fait - 0.08), F(T.rep3 - 0.08), { from: { pos: [KX - 0.3, 1.8, 5.2], look: [KX, 1.3, -0.6], fov: 50 }, to: { pos: [KX - 0.2, 1.75, 4.4], look: [KX, 1.3, -0.6], fov: 48 }, blur: 2, kicks: [F(T.ench) + 3] }),
  shot(F(T.rep3 - 0.08), F(T.pourq - 0.08), { from: { pos: [KX, 1.4, 2.7], look: [KX, 1.3, -0.6], fov: 40 }, to: { pos: [KX, 1.4, 2.2], look: [KX, 1.32, -0.6], fov: 38 }, glide: 10, blur: 6, kicks: [F(T.rep3) + 1, F(T.plus) + 1] }),
  shot(F(T.pourq - 0.08), F(T.moi - 0.1), { from: { pos: [KX + 1.8, 1.6, 4.4], look: [KX + 0.3, 1.25, -0.3], fov: 46 }, to: { pos: [KX + 1.2, 1.55, 3.8], look: [KX + 0.3, 1.25, -0.3], fov: 44 }, glide: 14, blur: 4 }),
  // fin : rue
  shot(F(T.moi - 0.1), F(T.toi - 0.08), { from: { pos: [RX + 0.2, 1.7, 7.5], look: [RX, 1.4, 2], fov: 46 }, to: { pos: [RX + 0.1, 1.6, 6.6], look: [RX, 1.4, 2], fov: 44 }, blur: 3, kicks: [F(T.achete) + 2] }),
  shot(F(T.toi - 0.08), F(T.abo - 0.1), { from: { pos: [RX + 0.25, 1.6, 6.6], look: [RX, 1.7, 3.2], fov: 42 }, to: { pos: [RX + 0.15, 1.6, 6.1], look: [RX, 1.72, 3.2], fov: 41 }, glide: 14, blur: 6 }),
  shot(F(T.abo - 0.1), END, { from: { pos: [RX + 0.3, 1.6, 7.0], look: [RX, 1.4, 3.0], fov: 44 }, to: { pos: [RX + 0.2, 1.7, 8.0], look: [RX, 1.45, 3.0], fov: 46 }, glide: 12, blur: 3 }),
];

// ---------------- textures ----------------
const sol = (k: string, a: string, b: string) => ctex("sol" + k, 512, 512, (g, r) => { g.fillStyle = b; g.fillRect(0, 0, 512, 512); for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = [a, cmix(a, b, 0.15), cmix(a, "#ffffff", 0.08)][Math.floor(r() * 3)]; g.fillRect(x * 128 + 3, y * 128 + 3, 122, 122); } });
const vertSign = (k: string, txt: string, bg: string) => ctex("vs" + k, 128, 512, (g) => {
  g.fillStyle = INK; g.fillRect(0, 0, 128, 512); g.fillStyle = bg; g.fillRect(8, 8, 112, 496); g.fillStyle = "#fff6e0"; g.textAlign = "center"; g.textBaseline = "middle";
  g.font = '900 84px "Noto Sans CJK JP","Noto Sans CJK TC",sans-serif'; [...txt].forEach((c, i) => g.fillText(c, 64, 70 + i * 112));
});
const banniere = (k: string, txt: string, bg: string, fg = "#fff6e0", w = 1024, h = 256, size = 150) => ctex("ban" + k, w, h, (g) => {
  g.fillStyle = INK; g.fillRect(0, 0, w, h); g.fillStyle = bg; g.fillRect(10, 10, w - 20, h - 20); g.fillStyle = fg; g.textAlign = "center"; g.textBaseline = "middle";
  g.font = `900 ${size}px "Noto Sans CJK JP","Noto Sans CJK TC",sans-serif`; g.fillText(txt, w / 2, h / 2 + 8);
});

// ---------------- dessins 2D ----------------
const BOULES = ["#ff5a5a", "#3f9fe0", "#ffd935", "#5cc46a", "#c77dff", "#ff9a3c"];
const machine = (p: Pen) => { // gachapon
  p.poly([[40, 300], [260, 300], [260, 540], [40, 540]], "#e2453c", 10);
  p.ell(150, 170, 120, 125, "#dff3ff", 10);
  for (let i = 0; i < 16; i++) { const a = i * 2.4, r = 20 + (i % 4) * 22; p.ell(150 + r * Math.cos(a), 205 + 0.6 * r * Math.sin(a) - (i % 3) * 18, 24, 24, BOULES[i % 6], 6); }
  p.ell(150, 380, 38, 38, "#f4f1ea", 8); p.line([[122, 380], [178, 380]], INK, 12);
  p.poly([[100, 450], [200, 450], [200, 510], [100, 510]], "#3a2418", 8);
  p.poly([[200, 320], [245, 320], [245, 350], [200, 350]], "#ffd935", 6);
};
const capsule = (k: number) => (p: Pen) => { p.ell(150, 150, 110, 110, "#f4f1ea", 10); p.arc(150, 150, 110, 110, 180, 360, 0, BOULES[k % 6]); p.ell(150, 150, 110, 110, null, 10); p.line([[40, 150], [260, 150]], INK, 9); };
const question = (col: string) => (p: Pen) => { p.ell(150, 150, 130, 130, col, 12); const g = p.g; g.fillStyle = "#fff"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = '900 200px "Arial Black",sans-serif'; g.fillText("?", 150, 162); };
const etiquette = (l1: string, l2: string, col: string) => (p: Pen) => {
  p.poly([[20, 30], [560, 30], [560, 270], [20, 270]], col, 12);
  const g = p.g; g.fillStyle = "#fff"; g.textAlign = "center"; g.textBaseline = "middle";
  const fit = (txt: string, sz: number) => { g.font = `900 ${sz}px "Arial Black",sans-serif`; const w = g.measureText(txt).width; if (w > 500) g.font = `900 ${Math.floor(sz * 500 / w)}px "Arial Black",sans-serif`; };
  fit(l1, 92); g.fillText(l1, 290, 115); fit(l2, 62); g.fillStyle = "#fff3b0"; g.fillText(l2, 290, 215);
};
const melons = (p: Pen) => {
  p.poly([[20, 230], [480, 230], [450, 290], [50, 290]], "#f4f1ea", 9); // coussin / boîte
  for (const cx of [140, 360]) {
    p.ell(cx, 150, 100, 95, "#b9cf8a", 10);
    for (let i = -2; i <= 2; i++) { p.stroke([[cx + i * 36 - 30, 70], [cx + i * 36 + 30, 230]], 4, "#eef3d8"); p.stroke([[cx + i * 36 + 30, 70], [cx + i * 36 - 30, 230]], 4, "#eef3d8"); }
    p.ell(cx, 150, 100, 95, null, 10);
    p.line([[cx, 55], [cx, 20]], "#5a7a2a", 12); p.line([[cx - 30, 20], [cx + 30, 20]], "#5a7a2a", 12); // tige en T
  }
};
const demiMelon = (p: Pen) => { p.ell(150, 150, 130, 120, "#b9cf8a", 10); p.ell(150, 150, 105, 95, "#ff9a3c", 0); p.ell(150, 150, 45, 40, "#ffd9a0", 0); p.ell(150, 150, 130, 120, null, 10); };
const voiture = (p: Pen) => {
  p.poly([[20, 200], [60, 130], [130, 70], [300, 70], [370, 130], [420, 150], [420, 230], [20, 230]], "#3f6fb5", 10);
  p.poly([[150, 90], [230, 90], [230, 135], [110, 135]], "#bfe6ff", 6); p.poly([[250, 90], [295, 90], [340, 135], [250, 135]], "#bfe6ff", 6);
  for (const x of [110, 330]) { p.ell(x, 235, 42, 42, "#2b2b36", 9); p.ell(x, 235, 16, 16, "#c4ccd6", 5); }
};
const signe = (txt: string, col: string) => (p: Pen) => { const g = p.g; g.fillStyle = col; g.strokeStyle = INK; g.lineWidth = 14; g.textAlign = "center"; g.textBaseline = "middle"; g.font = '900 220px "Arial Black",sans-serif'; g.strokeText(txt, 150, 160); g.fillText(txt, 150, 160); };
const lampe = (p: Pen) => { p.ell(150, 120, 90, 70, "#fff3b0", 9); p.poly([[130, 180], [170, 180], [175, 260], [125, 260]], "#9aa3ad", 8); for (let i = 0; i < 6; i++) { const a = -2.6 + i * 0.45; p.line([[150 + 110 * Math.cos(a), 120 + 95 * Math.sin(a)], [150 + 140 * Math.cos(a), 120 + 125 * Math.sin(a)]], "#ffd935", 9); } };
const prise = (p: Pen) => { p.poly([[50, 50], [250, 50], [250, 250], [50, 250]], "#f4f1ea", 10); p.poly([[105, 110], [125, 110], [125, 170], [105, 170]], INK, 0); p.poly([[175, 110], [195, 110], [195, 170], [175, 170]], INK, 0); p.ell(150, 210, 14, 12, INK, 0); };
const rideau = (p: Pen) => { p.line([[30, 40], [270, 40]], "#9aa3ad", 14); for (let i = 0; i < 5; i++) p.poly([[40 + i * 46, 45], [86 + i * 46, 45], [80 + i * 46, 270], [46 + i * 46, 270]], i % 2 ? "#2e6e8e" : "#3f86ab", 7); };
const yens = (p: Pen) => { for (let i = 0; i < 3; i++) { const x = 70 + i * 80, y = 60 + i * 50; p.poly([[x, y], [x + 200, y], [x + 200, y + 110], [x, y + 110]], "#e8dcc0", 8); const g = p.g; g.fillStyle = "#5a7a2a"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = '900 64px "Arial Black",sans-serif'; g.fillText("¥", x + 100, y + 58); } };

// ---------------- monde ----------------
const build = (root: THREE.Group) => {
  const b = new Batch(), nc = new Batch();
  // ===== HÔTEL CAPSULE (origine) =====
  nc.add(box(0, -0.2, 0, 10, 0.2, 10), mat("hsol", () => ({ map: sol("h", "#b8bcc6", "#8a8f9c") })));
  nc.add(box(0, 0, -2.6, 10, 2.9, 0.2), mat("hmur", { color: "#e8eaee" }));
  nc.add(box(-4.9, 0, 0, 0.2, 2.9, 10), mat("hmur2", { color: "#dfe2e8" }));
  nc.add(box(0, 2.9, 0, 10, 0.15, 10), mat("hplaf", { color: "#f4f4f6" }));
  for (let r = 0; r < 2; r++) for (let i = -3; i <= 3; i++) {
    const x = i * 1.3 - 0.65 + 0.65, y = 0.1 + r * 1.15;
    b.add(box(x, y, -1.5, 1.25, 1.08, 2.0), mat("caps", { color: "#f6f3ea" }));
    nc.add(box(x, y + 0.14, -0.49, 0.95, 0.8, 0.02), mat("trou", { color: "#3a3550" }));
    nc.add(box(x + 0.3, y + 0.75, -0.47, 0.14, 0.1, 0.02), glow("lampecap", "#fff1c0", 1.3));
    b.add(box(x - 0.36, y + 0.14, -0.46, 0.22, 0.8, 0.02), mat("rid" + (i % 2), { color: i % 2 ? "#2e6e8e" : "#3f86ab" }));
    const nm = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.13), new THREE.MeshBasicMaterial({ map: banniere("n" + r + i, String(r * 100 + 101 + i + 3), "#241726", "#ffd935", 256, 128, 80), fog: false })); nm.position.set(x, y + 1.0, -0.47); root.add(nm);
  }
  b.add(rod([-3.5, 0.1 + 1.15, 0.0], [3.5, 0.1 + 1.15, 0.0], 0.02), mat("inox", { color: "#c4ccd6" }));
  for (let x = -3; x <= 3; x += 2) nc.add(box(x, 2.84, 0.6, 0.8, 0.05, 0.3), glow("neon", "#fff8e8", 1.4));
  // ===== RUE (x = 40) =====
  nc.add(box(RX, -0.2, -10, 30, 0.2, 60, 3), mat("pave", () => ({ map: sol("p", "#d9cdb8", "#8f8676") })));
  nc.add(box(RX, -0.18, -10, 3.2, 0.2, 60), mat("route", () => ({ map: sol("r", "#c46a4e", "#8a4434") })));
  const murs = ["#f2c6a0", "#bfe0c4", "#fff0b8", "#c9dcff", "#f7c8d0", "#e3d0ff"];
  const signes: [string, string][] = [["ガチャ", "#c0353a"], ["寿司", "#1f6fb2"], ["居酒屋", "#e08a1e"], ["本屋", "#2a8f6a"], ["喫茶", "#b5417a"], ["薬", "#3a5fb0"]];
  for (const s of [-1, 1]) for (let i = 0; i < 6; i++) {
    const z = 6 - i * 5.2, h = 4.2 + ((i * 7 + (s > 0 ? 3 : 0)) % 4) * 0.6, x = RX + s * 5.2, c = murs[(i + (s > 0 ? 2 : 0)) % 6];
    b.add(box(x, 0, z, 3.2, h, 4.8), mat("m" + c, { color: c }));
    b.add(box(x, h, z, 3.8, 0.3, 5.3), mat("toit", { color: "#3a3f4b" }));
    nc.add(box(x - s * 1.62, 0.1, z, 0.06, 2.0, 2.2), mat("vitrine", { color: "#7fb3d1" }));
    b.add(box(x - s * 1.7, 2.3, z, 0.5, 0.06, 3.6), mat("auvent" + (i % 2), { color: i % 2 ? "#c0353a" : "#2e6e8e" }));
    const [txt, bg] = signes[(i + (s > 0 ? 3 : 0)) % 6]; const sg = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.8, 0.45), new THREE.MeshBasicMaterial({ map: vertSign(txt, txt, bg), fog: false })); sg.position.set(x - s * 1.9, 3.4, z + 1.6); sg.rotation.y = Math.PI / 2; root.add(sg);
    nc.add(cyl(x - s * 1.85, 2.6, z - 1.6, 0.18, 0.4, 12), glow("lant" + (i % 2), i % 2 ? "#ffefd0" : "#ff6a4a", 1.2));
  }
  // coin gachapon : mur du fond derrière les machines
  b.add(box(RX + 0.6, 0, -1.4, 3.4, 2.6, 0.3), mat("gmur", { color: "#fff0b8" }));
  { const m = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.6), new THREE.MeshBasicMaterial({ map: banniere("g", "ガチャガチャ", "#c0353a"), fog: false })); m.position.set(RX + 0.6, 2.2, -1.22); root.add(m); }
  for (let z = 4; z > -24; z -= 6) nc.add(rod([RX - 3.4, 3.6, z], [RX + 3.4, 3.6, z], 0.01), mat("fil", { color: "#333" }));
  // ===== MARCHÉ (x = 80) =====
  nc.add(box(KX, -0.2, 0, 10, 0.2, 10), mat("ksol", () => ({ map: sol("k", "#a9b0b8", "#7a828c") })));
  nc.add(box(KX, 0, -3.2, 10, 3.4, 0.2), mat("kmur", { color: "#e6e0d2" }));
  nc.add(box(KX - 4.9, 0, 0, 0.2, 3.4, 10), mat("kmur2", { color: "#dcd4c4" }));
  nc.add(box(KX, 3.4, 0, 10, 0.15, 10), mat("kplaf", { color: "#4a4f5a" }));
  { const m = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 0.9), new THREE.MeshBasicMaterial({ map: banniere("ha", "初競り 夕張メロン", "#c0353a", "#fff6e0", 1024, 256, 120), fog: false })); m.position.set(KX, 2.5, -3.08); root.add(m); }
  b.add(box(KX, 0, -0.7, 3.2, 1.0, 0.8), mat("estrade", { color: "#8b5a2b" }));
  b.add(box(KX, 1.0, -0.7, 3.4, 0.06, 0.9), mat("plan", { color: "#d8b98a" }));
  for (let i = 0; i < 6; i++) b.add(box(KX - 3.5 + i * 0.3, 0, -2.4, 0.28, 0.5 + (i % 3) * 0.25, 0.5), mat("caisse", { color: "#c9a77a" }));
  for (let i = 0; i < 6; i++) b.add(box(KX + 2.0 + (i % 3) * 0.35, Math.floor(i / 3) * 0.35, -2.4, 0.32, 0.32, 0.5), mat("caisse2", { color: "#e8d6b4" }));
  for (let i = 0; i < 4; i++) nc.add(cyl(KX - 1.5 + i, 3.0, -1.0, 0.25, 0.3, 12), glow("lampm", "#fff1d0", 1.2));
  b.build(root); nc.build(root, false);

  // ---------------- mise en scène ----------------
  return (t: number, f: number, api: Stage, s: Shot) => {
    const between = (a: number, c: number) => t >= a && t < c;
    const devine = (a: number, c: number, x: number, y: number, z: number, col: string) => { if (between(a, c)) { const k = pop(ramp(t, a, a + 0.3)) * (1 + 0.06 * Math.sin(t * 9)); api.card({ key: "q" + col, w: 300, h: 300, draw: question(col), x, y, z, W: 0.4 * k, H: 0.4 * k }); } };
    const prix = (a: number, c: number, l1: string, l2: string, col: string, x: number, y: number, z: number, W = 0.9) => { if (between(a, c)) { const k = pop(ramp(t, a, a + 0.35)); api.card({ key: "e" + l1, w: 580, h: 300, draw: etiquette(l1, l2, col), x, y, z, W: W * k, H: W * 0.517 * k }); } };
    // ===== RUE =====
    const enRue = t < T.n2 + 0.2 || t >= T.moi - 0.2;
    if (enRue) {
      for (let i = 0; i < 5; i++) { const z = -6 - i * 2.3, x = RX + (i % 2 ? 1.0 : -1.2), w = ((t * 0.55 + i * 0.37) % 1); api.person({ o: PASSANTS[i % 6], okey: "f" + i, x, z: z + (i % 2 ? 1 : -1) * (w * 2 - 1), seed: 30 + i, dir: [0, i % 2 ? 1 : -1], side: { expr: "neutral", mode: "march", phase: t * 1.1 + i, stride: 0.7 }, front: { expr: "neutral", mode: "stroll", phase: t * 1.1 + i } }); }
      if (t < T.n1 + 0.2) { // intro
        const z = mix(0.5, 3.2, ss(ramp(t, 0, T.avant)));
        api.person({ o: YUKI, okey: "yuki", x: RX, z, seed: 2, front: { expr: t < T.au + 1.2 ? "grin" : t < T.avant ? "shock" : "sly", mode: t < T.avant ? "stroll" : "stand", phase: t * 1.2, arms: t > T.avant ? "point" : undefined } });
        if (between(T.au + 0.9, T.avant)) { const k = pop(ramp(t, T.au + 0.9, T.au + 1.25)); api.card({ key: "melons", w: 500, h: 300, draw: melons, x: RX - 0.62, y: 2.25, z: 3.3, W: 0.75 * k, H: 0.45 * k }); api.card({ key: "sup", w: 300, h: 300, draw: signe(">", "#ff4a4a"), x: RX + 0.05, y: 2.25, z: 3.3, W: 0.36 * k, H: 0.36 * k }); api.card({ key: "voit", w: 440, h: 290, draw: voiture, x: RX + 0.65, y: 2.22, z: 3.3, W: 0.66 * k, H: 0.44 * k }); }
        if (t > T.avant) { const cols = ["#3f6fb5", "#2a8f6a", "#c0353a"]; cols.forEach((c, i) => { const k = pop(ramp(t, T.avant + 0.4 + 0.15 * i, T.avant + 0.7 + 0.15 * i)); api.card({ key: "q" + c, w: 300, h: 300, draw: question(c), x: RX - 0.48 + i * 0.48, y: 2.2, z: 3.0, W: 0.28 * k, H: 0.28 * k }); }); }
      } else if (t < T.n2 + 0.2) { // gachapon
        for (let i = 0; i < 4; i++) api.card({ key: "mach", w: 300, h: 560, draw: machine, x: RX + 0.05 + i * 0.48, y: 0.62, z: -1.0, W: 0.46, H: 0.86 });
        const tourne = between(T.tourne, T.jouet + 0.3);
        api.person({ o: YUKI, okey: "yuki", x: RX - 0.2, z: -0.2, seed: 2, view: "front", front: { facing: t < T.comb1 ? 1 : 0, look: t < T.comb1 ? 0.8 : 0, expr: t < T.jouet ? "grin" : t < T.comb1 ? "laugh" : t < T.rep1 ? "sly" : "proud", mode: "stand", arms: tourne ? "point" : t >= T.rep1 ? "hips" : t >= T.comb1 ? "point" : undefined } });
        if (between(T.jouet, T.comb1)) { const u = ss(ramp(t, T.jouet, T.jouet + 0.45)); api.card({ key: "cap", w: 300, h: 300, draw: capsule(0), x: RX + 0.05 + mix(0, -0.15, u), y: mix(0.3, 1.35, u), z: -0.6, W: 0.24, H: 0.24, roll: u * 6 }); if (t < T.jouet + 0.5) api.card({ key: "burst" + Math.floor((t - T.jouet) * 10), w: 500, h: 500, draw: (p) => fxBurst(p, (t - T.jouet) / 0.5), x: RX - 0.1, y: 1.3, z: -0.5, W: 0.6, H: 0.6 }); }
        devine(T.comb1 + 0.1, T.rep1, RX + 0.2, 1.95, 0.2, "#3f6fb5");
        prix(T.rep1 - 0.05, T.n2, "300-500 ¥", "≈ 2 à 3 €", "#2a8f6a", RX + 0.25, 1.95, 0.2);
      } else { // fin
        api.person({ o: YUKI, okey: "yuki", x: RX, z: 3.2, seed: 2, front: { expr: t < T.toi ? "laugh" : t < T.abo ? "grin" : "laugh", mode: "stand", arms: t >= T.abo ? "up" : t >= T.toi ? "point" : "hips", wave: t >= T.abo ? t * 3 : undefined } });
        if (between(T.achete, T.toi)) { const k = pop(ramp(t, T.achete, T.achete + 0.3)); api.card({ key: "voit", w: 440, h: 290, draw: voiture, x: RX - 0.4, y: 2.15, z: 3.0, W: 0.5 * k, H: 0.33 * k }); api.card({ key: "plus", w: 300, h: 300, draw: signe("+", "#ffd935"), x: RX + 0.05, y: 2.15, z: 3.0, W: 0.22 * k, H: 0.22 * k }); api.card({ key: "melons", w: 500, h: 300, draw: melons, x: RX + 0.45, y: 2.15, z: 3.0, W: 0.4 * k, H: 0.24 * k }); }
        if (between(T.toi, T.abo)) ([[capsule(2), "1"], [lampe, "2"], [melons, "3"]] as const).forEach(([d, n], i) => { const kk = pop(ramp(t, T.toi + 0.15 * i, T.toi + 0.15 * i + 0.3)); api.card({ key: "c" + n, w: i === 2 ? 500 : 300, h: 300, draw: d as any, x: RX - 0.5 + i * 0.5, y: 2.15, z: 3.0, W: (i === 2 ? 0.36 : 0.24) * kk, H: (i === 2 ? 0.22 : 0.24) * kk }); });
      }
    }
    // ===== HÔTEL CAPSULE =====
    if (between(T.n2 - 0.2, T.n3 + 0.2)) {
      const dedansCap = between(T.lit - 0.1, T.dirais);
      api.person({ o: PASSANTS[3], okey: "h1", x: 2.6, y: 0.0, z: 0.3, seed: 70, dir: [-1, 0.2], front: { expr: "neutral", mode: "stand" }, side: { expr: "neutral", mode: "march", phase: t * 1.2, stride: 0.6 } });
      if (dedansCap) api.person({ o: YUKI, okey: "yuki", x: -0.65, y: 0.25, z: -0.3, seed: 2, view: "front", front: { expr: t < T.mais ? "nervous" : "laugh", mode: "sit", arms: t >= T.mais ? "cheeks" : undefined, armK: 0.5 } });
      else api.person({ o: YUKI, okey: "yuki", x: t < T.lit ? mix(1.8, 0.2, ss(ramp(t, T.n2, T.lit))) : 0.2, z: 0.4, seed: 2, view: t < T.lit ? undefined : "front", dir: t < T.lit ? [-1, 0.1] : undefined, front: { expr: t < T.rep2 ? "sly" : "proud", mode: "stand", arms: t >= T.rep2 ? "hips" : t >= T.dirais ? "point" : undefined }, side: { expr: "grin", mode: "march", phase: t * 1.3, stride: 0.7 } });
      const ic: [number, (p: Pen) => void, string][] = [[T.lampe, lampe, "la"], [T.prise, prise, "pr"], [T.rideau, rideau, "ri"]];
      if (between(T.lampe - 0.1, T.dirais)) ic.forEach(([a, d, k], i) => { const kk = pop(ramp(t, a - 0.1, a + 0.2)); if (kk > 0) api.card({ key: k, w: 300, h: 300, draw: d, x: -1.0 + i * 0.35, y: 1.42, z: -0.1, W: 0.3 * kk, H: 0.3 * kk }); });
      devine(T.dirais + 0.1, T.rep2, 0.25, 2.05, 0.5, "#2a8f6a");
      prix(T.rep2 - 0.05, T.n3, "3000-6000 ¥", "≈ 20 à 35 €", "#2a8f6a", 0.25, 2.05, 0.5);
    }
    // ===== MARCHÉ AUX ENCHÈRES =====
    if (between(T.n3 - 0.2, T.moi + 0.1)) {
      const hausse = between(T.ench, T.pourq);
      api.person({ o: CRIEUR, okey: "crieur", x: KX - 0.9, z: -1.6, seed: 61, view: "front", front: { expr: hausse ? "laugh" : "grin", mode: "stand", arms: hausse ? "up" : "point", wave: hausse ? t * 4 : undefined } });
      [[-2.2, 0, 0.6], [-1.5, 3, 1.0], [1.6, 5, 0.9], [2.3, 1, 0.5]].forEach(([dx, v, z], i) => api.person({ o: PASSANTS[v], okey: "a" + i, x: KX + dx, z, seed: 80 + i, view: "front", front: { facing: dx > 0 ? -1 : 1, look: dx > 0 ? -0.7 : 0.7, expr: hausse ? (i % 2 ? "shock" : "grin") : "neutral", mode: "stand", arms: hausse && (Math.floor(t * 2 + i) % 2 === 0) ? "up" : undefined } }));
      const yx = KX + 0.75;
      api.person({ o: YUKI, okey: "yuki", x: yx, z: 0.6, seed: 2, view: "front", front: { facing: t < T.alors ? -1 : 0, look: t < T.alors ? -0.8 : 0, expr: t < T.alors ? "smile" : t < T.fait ? "sly" : t < T.rep3 ? "nervous" : t < T.pourq ? "shock" : "smile", mode: "stand", arms: between(T.rep3, T.pourq) ? "cheeks" : t >= T.alors && t < T.fait ? "point" : undefined } });
      api.card({ key: "melonsM", w: 500, h: 300, draw: melons, x: KX, y: 1.22, z: -0.6, W: 0.62, H: 0.37 });
      if (between(T.ronds, T.alors)) { const k = pop(ramp(t, T.ronds, T.ronds + 0.3)); api.card({ key: "demi", w: 300, h: 300, draw: demiMelon, x: KX + 0.45, y: 1.95, z: -0.2, W: 0.42 * k, H: 0.4 * k }); }
      if (between(T.alors, T.fait)) { const k = pop(ramp(t, T.alors, T.alors + 0.3)); api.card({ key: "dix", w: 580, h: 300, draw: etiquette("10 € ?", "100 € ?", "#3f6fb5"), x: KX + 0.9, y: 1.98, z: 0.6, W: 0.6 * k, H: 0.31 * k }); }
      if (between(T.ench, T.rep3)) api.card({ key: "yens" + (Math.floor(t * 6) % 2), w: 400, h: 330, draw: yens, x: KX + 0.0, y: 2.0 + 0.04 * Math.sin(t * 12), z: -0.3, W: 0.6, H: 0.5 });
      prix(T.rep3 - 0.05, T.pourq, "5 800 000 ¥", "+ DE 30 000 € !", "#c0353a", KX, 1.72, -0.3, 1.1);
      if (between(T.rep3, T.rep3 + 1.0)) api.card({ key: "st" + Math.floor((t - T.rep3) * 10), w: 500, h: 500, draw: (p) => fxStars(p, (t - T.rep3) / 1.0), x: KX, y: 1.95, z: -0.25, W: 1.2, H: 1.2, soft: true });
      if (between(T.pub, T.moi)) { const k = pop(ramp(t, T.pub, T.pub + 0.3)); api.card({ key: "tv", w: 580, h: 300, draw: etiquette("À LA TÉLÉ", "PUB GÉANTE !", "#e08a1e"), x: KX - 0.1, y: 1.98, z: -0.2, W: 0.7 * k, H: 0.36 * k }); }
    }
  };
};

export const COMBIEN: ShortDef = {
  id: "Combien", frames: END, shots: SHOTS, words: words as any, audio: "combien/mix.wav",
  moods: { rue, dedans, choc }, sun: [0.5, 0.8, 0.5], build,
  light: [
    { f: 0, mood: "rue" }, { f: F(T.n2 - 0.1), mood: "dedans" }, { f: F(T.n3 - 0.1), mood: "dedans" },
    { f: F(T.fait), mood: "choc", dur: 8 }, { f: F(T.pourq), mood: "dedans", dur: 10 }, { f: F(T.moi - 0.1), mood: "rue" },
  ],
  titles: [
    { a: 0, b: F(T.avant), txt: "COMBIEN ÇA COÛTE\nAU JAPON ?", size: 100 },
    { a: F(T.n1), b: F(T.n1 + 2.4), txt: "N°1 : LE GACHAPON", size: 84 },
    { a: F(T.comb1), b: F(T.rep1), txt: "DEVINE LE PRIX !", size: 84 },
    { a: F(T.rep1), b: F(T.n2 - 0.1), txt: "RÉPONSE", col: "vert" },
    { a: F(T.n2), b: F(T.n2 + 2.4), txt: "N°2 : HÔTEL CAPSULE", size: 80 },
    { a: F(T.dirais), b: F(T.rep2), txt: "DEVINE LE PRIX !", size: 84 },
    { a: F(T.rep2), b: F(T.n3 - 0.1), txt: "RÉPONSE", col: "vert" },
    { a: F(T.n3), b: F(T.n3 + 2.4), txt: "N°3 : DEUX MELONS", size: 84 },
    { a: F(T.alors), b: F(T.fait), txt: "DEVINE LE PRIX !", size: 84 },
    { a: F(T.rep3), b: F(T.pourq), txt: "RECORD !", col: "rouge" },
    { a: F(T.pourq), b: F(T.moi), txt: "1RE VENTE DE LA SAISON", col: "vert", size: 76 },
    { a: F(T.toi), b: F(T.abo), txt: "TU AVAIS DEVINÉ ?", size: 84 },
    { a: F(T.abo), b: END, txt: "ABONNE-TOI !", col: "rouge" },
  ],
};
