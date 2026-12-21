// NipponFlash — « 3 petits-déjeuners japonais qui choquent » (petitdej) : format LISTE, moteur toon (skill shorts-animes), mode gratuit.
// Voix : studio/stories/petitdej.py (OmniVoice) ; faits et sources dans ce même fichier .py.
// Trois lieux : SALLE TATAMI d'auberge (origine), RUE (x = 40), COMPTOIR du matin (x = 80).
import * as THREE from "three";
import { ShortDef, Shot, Stage, DAY, FPS, sayer, ss, pop, ramp, mix, Mood } from "../moteur/engine";
import { Batch, box, cyl, rod, ctex, mat, glow } from "../moteur/geo";
import { LIGHTS } from "../moteur/look/lights";
import { YUKI, SALARYMAN, CHEF, Pen, INK, fxBurst, fxPuff, Outfit, SKINS, mix as cmix } from "../moteur/toon";
import { GRADES } from "../moteur/look/grade";
import words from "./petitdej-words.json";

const say = sayer(words as any);
const F = (t: number) => Math.round(t * FPS);
const T = {
  au: say("Au Japon, le"), moi: say("Moi, j'ai testé"), choc: say("vrai choc"),
  n1: say("Numéro un"), oeuf: say("œuf cru"), pas: say("Pas cuit"), soja: say("sauce soja"), appelle: say("Ça s'appelle"), dang: say("dangereux"),
  fait: say("En fait"), date: say("Leur date"), crus: say("crus"),
  n2: say("Numéro deux"), pois: say("poisson grillé"), avec: say("Avec du riz"), classe: say("classique"), crois: say("croissant"),
  n3: say("Numéro trois"), boss: say("boss"), grain: say("graines"), leve: say("Je lève"), glu: say("gluants"), sent: say("Ça sent"),
  mons: say("Le monsieur"), gour: say("Un grand gourmet"), fois: say("fois"), plus: say("Plus on"), dix: say("dix tours"), aband: say("abandonné"),
  bilan: say("Bilan"), toi: say("Et toi"), comm: say("commentaire"), abo: say("Abonne-toi"),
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
const YUKATA: Outfit = { ...YUKI, jacket: "#3a5fb0" };

// ---------------- ambiances ----------------
const D = LIGHTS.day;
const dedans: Mood = { L: { ...D, lit: [1.5, 1.42, 1.3], shade: [0.46, 0.44, 0.5], lift: [0.05, 0.05, 0.09], sideK: 0.86, fogNear: 60, fogFar: 260, fog: "#e8e0d0", charTint: [1, 0.97, 0.94] }, sat: 1.1 };
const interdit: Mood = { L: { ...D, lit: [1.45, 0.82, 0.78], shade: [0.34, 0.16, 0.2], lift: [0.08, 0.03, 0.05], sideK: 0.8, fogNear: 30, fogFar: 120, fog: "#5a1e28", charTint: [1.0, 0.8, 0.78], charShade: 0.8, sideTint: [1.0, 0.75, 0.75] }, sat: 1.15, sky: ["#7a2030", "#6a1c2a", "#561624", "#44121e", "#300c16"], grade: GRADES.golden };
const rue: Mood = { L: { ...D }, sat: 1.12 };

// ---------------- plans ----------------
const RX = 40, KX = 80; // rue, comptoir
const shot = (a: number, b: number, s: Omit<Shot, "a" | "b">): Shot => ({ a, b, ...s });
const SHOTS: Shot[] = [
  // intro : rue
  shot(0, F(T.moi - 0.1), { from: { pos: [RX + 0.3, 1.7, 9.5], look: [RX, 1.4, 2], fov: 46 }, to: { pos: [RX + 0.2, 1.6, 7.2], look: [RX, 1.4, 2], fov: 44 }, blur: 3, focus: [RX, 1.3, 3.2] }),
  shot(F(T.moi - 0.1), F(T.n1 - 0.1), { from: { pos: [RX + 1.0, 1.6, 6.6], look: [RX, 1.6, 3.2], fov: 40 }, to: { pos: [RX + 0.7, 1.6, 6.0], look: [RX, 1.62, 3.2], fov: 39 }, glide: 14, blur: 6, kicks: [F(T.choc) + 2] }),
  // 1. comptoir : œuf cru
  shot(F(T.n1 - 0.1), F(T.pas - 0.08), { from: { pos: [KX + 3.6, 1.6, 3.2], look: [KX + 0.6, 1.0, -0.5], fov: 46 }, to: { pos: [KX + 3.1, 1.55, 2.6], look: [KX + 0.8, 1.0, -0.5], fov: 44 }, blur: 3 }),
  shot(F(T.pas - 0.08), F(T.appelle - 0.08), { from: { pos: [KX + 2.2, 1.3, 2.9], look: [KX + 1.5, 1.05, 0], fov: 42 }, to: { pos: [KX + 2.1, 1.3, 2.5], look: [KX + 1.5, 1.07, 0], fov: 40 }, glide: 12, blur: 6, kicks: [F(T.pas) + 1] }),
  shot(F(T.appelle - 0.08), F(T.fait - 0.08), { from: { pos: [KX + 1.2, 1.5, 3.8], look: [KX + 1.4, 1.25, 0], fov: 44 }, to: { pos: [KX + 1.4, 1.5, 3.4], look: [KX + 1.5, 1.25, 0], fov: 42 }, glide: 14, blur: 4 }),
  shot(F(T.fait - 0.08), F(T.n2 - 0.1), { from: { pos: [KX + 1.6, 1.55, 4.0], look: [KX + 1.6, 1.4, 0], fov: 44 }, to: { pos: [KX + 1.7, 1.55, 3.5], look: [KX + 1.6, 1.45, 0], fov: 42 }, glide: 14, blur: 4 }),
  // 2. salle tatami : poisson grillé
  shot(F(T.n2 - 0.1), F(T.avec - 0.08), { from: { pos: [0.35, 1.05, 2.5], look: [0, 0.72, -0.9], fov: 44 }, to: { pos: [0.25, 1.0, 2.05], look: [0, 0.72, -0.9], fov: 42 }, blur: 3 }),
  shot(F(T.avec - 0.08), F(T.crois - 0.1), { from: { pos: [0.55, 1.1, 1.45], look: [0, 0.62, -0.5], fov: 44 }, to: { pos: [0.4, 1.05, 1.25], look: [0, 0.62, -0.5], fov: 42 }, glide: 12, blur: 5 }),
  shot(F(T.crois - 0.1), F(T.n3 - 0.1), { from: { pos: [0.2, 1.0, 1.9], look: [0, 0.9, -1.1], fov: 40 }, to: { pos: [0.15, 1.0, 1.6], look: [0, 0.92, -1.1], fov: 38 }, glide: 12, blur: 6 }),
  // 3. comptoir : natto
  shot(F(T.n3 - 0.1), F(T.leve - 0.08), { from: { pos: [KX + 3.6, 1.6, 3.2], look: [KX + 0.6, 1.0, -0.5], fov: 46 }, to: { pos: [KX + 3.1, 1.55, 2.6], look: [KX + 0.8, 1.0, -0.5], fov: 44 }, blur: 3 }),
  shot(F(T.leve - 0.08), F(T.mons - 0.08), { from: { pos: [KX + 2.2, 1.3, 2.9], look: [KX + 1.5, 1.05, 0], fov: 42 }, to: { pos: [KX + 2.1, 1.3, 2.5], look: [KX + 1.5, 1.07, 0], fov: 40 }, glide: 12, blur: 6, kicks: [F(T.glu) + 1, F(T.sent) + 2] }),
  shot(F(T.mons - 0.08), F(T.gour - 0.08), { from: { pos: [KX + 0.9, 1.3, 2.7], look: [KX + 0.5, 1.05, 0], fov: 42 }, to: { pos: [KX + 0.8, 1.3, 2.3], look: [KX + 0.5, 1.07, 0], fov: 40 }, glide: 12, blur: 5 }),
  shot(F(T.gour - 0.08), F(T.dix - 0.08), { from: { pos: [KX + 1.0, 1.6, 4.0], look: [KX + 1.0, 1.35, 0], fov: 46 }, to: { pos: [KX + 1.0, 1.6, 3.5], look: [KX + 1.0, 1.4, 0], fov: 44 }, glide: 14, blur: 3, kicks: [F(T.fois) + 1] }),
  shot(F(T.dix - 0.08), F(T.bilan - 0.1), { from: { pos: [KX + 2.2, 1.3, 2.9], look: [KX + 1.5, 1.05, 0], fov: 42 }, to: { pos: [KX + 2.1, 1.3, 2.5], look: [KX + 1.5, 1.07, 0], fov: 40 }, glide: 12, blur: 6 }),
  // fin : rue
  shot(F(T.bilan - 0.1), F(T.toi - 0.08), { from: { pos: [RX + 0.2, 1.7, 7.5], look: [RX, 1.5, 2], fov: 46 }, to: { pos: [RX + 0.1, 1.6, 6.6], look: [RX, 1.5, 2], fov: 44 }, blur: 3 }),
  shot(F(T.toi - 0.08), F(T.abo - 0.1), { from: { pos: [RX + 0.25, 1.55, 6.6], look: [RX, 1.6, 3.2], fov: 42 }, to: { pos: [RX + 0.15, 1.55, 6.1], look: [RX, 1.62, 3.2], fov: 40 }, glide: 14, blur: 6 }),
  shot(F(T.abo - 0.1), END, { from: { pos: [RX + 0.3, 1.6, 7.0], look: [RX, 1.4, 3.0], fov: 44 }, to: { pos: [RX + 0.2, 1.7, 8.0], look: [RX, 1.45, 3.0], fov: 46 }, glide: 12, blur: 3 }),
];

// ---------------- textures ----------------
const sol = (k: string, a: string, b: string) => ctex("sol" + k, 512, 512, (g, r) => { g.fillStyle = b; g.fillRect(0, 0, 512, 512); for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = [a, cmix(a, b, 0.15), cmix(a, "#ffffff", 0.08)][Math.floor(r() * 3)]; g.fillRect(x * 128 + 3, y * 128 + 3, 122, 122); } });
const tatami = () => ctex("tatami", 512, 512, (g, r) => {
  g.fillStyle = "#2f4a2a"; g.fillRect(0, 0, 512, 512);
  for (const [x, y, w, h] of [[4, 4, 248, 504], [260, 4, 248, 248], [260, 260, 248, 248]]) { g.fillStyle = "#cfc483"; g.fillRect(x, y, w, h); g.strokeStyle = "rgba(120,110,50,0.35)"; g.lineWidth = 2; for (let k = 0; k < (w > h ? h : w); k += 6) { g.beginPath(); if (w < h) { g.moveTo(x + k, y); g.lineTo(x + k, y + h); } else { g.moveTo(x, y + k); g.lineTo(x + w, y + k); } g.stroke(); } }
});
const shoji = () => ctex("shoji", 1024, 512, (g) => {
  g.fillStyle = "#fbf6e8"; g.fillRect(0, 0, 1024, 512); g.fillStyle = "#8a5a32";
  for (let x = 0; x <= 1024; x += 64) g.fillRect(x - 3, 0, 6, 512); for (let y = 0; y <= 512; y += 85) g.fillRect(0, y - 3, 1024, 6);
  g.fillRect(0, 0, 1024, 14); g.fillRect(0, 498, 1024, 14); for (let x = 0; x <= 1024; x += 256) g.fillRect(x - 8, 0, 16, 512);
});
const menuTex = () => ctex("menu", 1024, 256, (g) => {
  g.fillStyle = "#3a2418"; g.fillRect(0, 0, 1024, 256);
  const items = [["朝定食", "650円"], ["納豆", "100円"], ["卵", "60円"], ["味噌汁", "150円"]];
  items.forEach(([a, b], i) => { g.fillStyle = "#f6ecd8"; g.fillRect(16 + i * 252, 16, 236, 224); g.fillStyle = "#241726"; g.textAlign = "center"; g.font = '900 64px "Noto Sans CJK JP","Noto Sans CJK TC",sans-serif'; g.fillText(a, 134 + i * 252, 120); g.font = '900 52px "Noto Sans CJK JP",sans-serif'; g.fillStyle = "#c0353a"; g.fillText(b, 134 + i * 252, 200); });
});
const vertSign = (k: string, txt: string, bg: string) => ctex("vs" + k, 128, 512, (g) => {
  g.fillStyle = INK; g.fillRect(0, 0, 128, 512); g.fillStyle = bg; g.fillRect(8, 8, 112, 496); g.fillStyle = "#fff6e0"; g.textAlign = "center"; g.textBaseline = "middle";
  g.font = '900 84px "Noto Sans CJK JP","Noto Sans CJK TC",sans-serif'; [...txt].forEach((c, i) => g.fillText(c, 64, 70 + i * 112));
});

// ---------------- dessins 2D ----------------
const txt = (p: Pen, s: string, x: number, y: number, px: number, col: string) => { const g = p.g; g.fillStyle = col; g.textAlign = "center"; g.textBaseline = "middle"; g.font = `900 ${px}px "Arial Black","Noto Sans CJK JP",sans-serif`; g.lineWidth = px / 6; g.strokeStyle = INK; g.strokeText(s, x, y); g.fillText(s, x, y); };
const bolRiz = (egg: boolean) => (p: Pen) => {
  p.ell(150, 150, 112, 62, "#ffffff", 8);
  for (let i = 0; i < 9; i++) p.ell(80 + (i * 37) % 150, 120 + (i * 23) % 50, 9, 5, "#f1ede4", 3);
  if (egg) { p.ell(150, 128, 62, 40, "#fff7d6", 6); p.ell(150, 126, 30, 26, "#ffa41c", 6); p.ell(140, 117, 8, 6, "#ffe08a", 0); }
  p.poly([[34, 160], [266, 160], [226, 262], [74, 262]], "#2e6e8e", 9); p.stroke([[60, 200], [240, 200]], 6, "#f6ecd8");
};
const oeufCru = (p: Pen) => {
  p.ell(150, 140, 82, 108, "#fff8ec", 9); p.stroke([[72, 130], [100, 112], [120, 138], [150, 110], [180, 140], [205, 114], [228, 130]], 7);
  txt(p, "CRU !", 150, 262, 64, "#ff4a4a");
};
const soja = (p: Pen) => {
  p.poly([[110, 290], [190, 290], [190, 130], [165, 90], [165, 50], [135, 50], [135, 90], [110, 130]], "#3a2418", 9);
  p.poly([[128, 50], [172, 50], [172, 20], [128, 20]], "#c0353a", 7); p.poly([[118, 170], [182, 170], [182, 240], [118, 240]], "#f6ecd8", 5);
  const g = p.g; g.fillStyle = INK; g.textAlign = "center"; g.textBaseline = "middle"; g.font = '900 40px "Noto Sans CJK JP",sans-serif'; g.fillText("醤油", 150, 206);
};
const question = (p: Pen) => txt(p, "?", 150, 160, 230, "#ffd935");
const boiteOeufs = (p: Pen) => {
  p.poly([[20, 90], [480, 90], [460, 280], [40, 280]], "#c9ccd4", 9);
  for (let i = 0; i < 5; i++) p.ell(75 + i * 87, 95, 38, 46, "#fff3e0", 7);
  p.poly([[70, 160], [430, 160], [430, 260], [70, 260]], "#ffffff", 6);
  const g = p.g; g.fillStyle = INK; g.textAlign = "center"; g.textBaseline = "middle"; g.font = '900 44px "Noto Sans CJK JP",sans-serif'; g.fillText("賞味期限 12.30", 230, 192);
  g.font = '900 30px "Arial Black",sans-serif'; g.fillStyle = "#2a8f6a"; g.fillText("CRU : OK", 230, 236);
  p.stroke([[392, 205], [416, 236], [470, 150]], 18, "#2ad46a");
};
const plateau = (p: Pen) => {
  p.poly([[10, 120], [490, 120], [470, 290], [30, 290]], "#8a4a22", 9);
  // poisson grillé sur assiette
  p.ell(150, 170, 120, 40, "#ffffff", 7);
  p.poly([[50, 165], [90, 140], [170, 138], [215, 160], [250, 140], [250, 195], [215, 178], [170, 196], [90, 194]], "#c98a4a", 7);
  for (let i = 0; i < 4; i++) p.stroke([[100 + i * 28, 145], [90 + i * 28, 190]], 6, "#6a3a1a"); p.dot(78, 160, 6);
  // soupe miso
  p.poly([[300, 175], [400, 175], [385, 250], [315, 250]], "#5a1e18", 8); p.ell(350, 175, 50, 18, "#b5783a", 6); p.ell(340, 172, 8, 5, "#3f7a3a", 0);
  // riz
  p.poly([[410, 205], [480, 205], [470, 262], [420, 262]], "#2e6e8e", 7); p.ell(445, 205, 35, 18, "#ffffff", 6);
  // légumes marinés
  p.ell(260, 250, 30, 16, "#ffe26a", 6); p.ell(230, 258, 22, 12, "#c25a7a", 5);
};
const horloge = (p: Pen) => {
  p.ell(150, 150, 120, 120, "#fffaf0", 12);
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; p.dot(150 + 98 * Math.sin(a), 150 - 98 * Math.cos(a), 7); }
  p.line([[150, 150], [150, 62]], INK, 12); const a = 7 / 12 * Math.PI * 2; p.line([[150, 150], [150 + 62 * Math.sin(a), 150 - 62 * Math.cos(a)]], INK, 18); p.dot(150, 150, 14, "#c0353a");
};
const croissant = (p: Pen) => {
  const pts: [number, number][] = [];
  for (let i = 0; i <= 16; i++) { const a = Math.PI * (0.1 + 0.8 * i / 16); pts.push([150 - 120 * Math.cos(a), 190 - 110 * Math.sin(a)]); }
  for (let i = 16; i >= 0; i--) { const a = Math.PI * (0.15 + 0.7 * i / 16); pts.push([150 - 70 * Math.cos(a), 190 - 50 * Math.sin(a)]); }
  p.poly(pts, "#e0a040", 9); for (const x of [100, 150, 200]) p.stroke([[x, 90], [x + (x - 150) * 0.2, 140]], 5, "#a86a20");
  txt(p, "?", 250, 70, 110, "#ffd935");
};
const natto = (k: number, w = 0) => (p: Pen) => {
  // fils gluants (k = 0..1) entre le bol et les baguettes
  const top = mix(190, 30, k);
  if (k > 0.02) for (let i = 0; i < 7; i++) { const x0 = 100 + i * 17, x1 = 150 + (i - 3) * 6 + 18 * Math.sin(w * 6 + i); p.stroke([[x0, 190], [mix(x0, x1, 0.5) + 10 * Math.sin(w * 9 + i * 2), mix(190, top, 0.5)], [x1, top]], 4, "#fff4d0"); }
  p.poly([[40, 200], [260, 200], [222, 290], [78, 290]], "#3a2418", 9);
  for (let i = 0; i < 14; i++) p.ell(70 + (i * 41) % 160, 195 + (i % 3) * 6 - 8, 14, 10, "#a8743a", 4);
  if (k > 0.02) { p.line([[110, top - 10], [230, top - 140]], "#c08a4a", 12); p.line([[150, top - 6], [250, top - 110]], "#c08a4a", 12); }
};
const puant = (t: number) => (p: Pen) => { for (let i = 0; i < 3; i++) { const pts: [number, number][] = []; for (let y = 0; y < 8; y++) pts.push([70 + i * 80 + 20 * Math.sin(y * 1.3 + t * 8 + i), 280 - y * 34]); p.stroke(pts, 12, "#8fd14a"); } };
const compteur = (s: string, col: string, barre = false) => (p: Pen) => {
  p.poly([[20, 40], [480, 40], [480, 260], [20, 260]], "#fffaf0", 12); txt(p, s, 250, 150, s.length > 3 ? 120 : 150, col);
  if (barre) { p.line([[60, 60], [440, 240]], "#ff4a4a", 34); p.line([[440, 60], [60, 240]], "#ff4a4a", 34); }
};
const numero = (n: string, col: string) => (p: Pen) => { p.ell(150, 150, 130, 130, col, 12); const g = p.g; g.fillStyle = "#fff"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = '900 170px "Arial Black",sans-serif'; g.fillText(n, 150, 160); };

// ---------------- monde ----------------
const build = (root: THREE.Group) => {
  const b = new Batch(), nc = new Batch();
  // ===== SALLE TATAMI (origine) =====
  nc.add(box(0, -0.2, 0, 8, 0.2, 8), mat("tatami", () => ({ map: tatami() })));
  { const m = new THREE.Mesh(new THREE.PlaneGeometry(8, 2.8), new THREE.MeshBasicMaterial({ map: shoji(), fog: false })); m.position.set(0, 1.4, -2.6); root.add(m); }
  for (const s of [-1, 1]) nc.add(box(s * 3.6, 0, 0, 0.2, 2.8, 8), mat("tmur", { color: "#e8d6b4" }));
  nc.add(box(0, 2.8, 0, 8, 0.15, 8), mat("tplaf", { color: "#5a3a22" }));
  b.add(box(0, 0, -0.3, 1.9, 0.33, 0.9), mat("table", { color: "#5a2e18" }));
  b.add(box(0, 0, -1.15, 0.7, 0.06, 0.6), mat("zabuton", { color: "#b5417a" }));
  b.add(box(-2.4, 0, -2.2, 1.2, 0.5, 0.5), mat("tokonoma", { color: "#7a4a28" }));
  b.add(cyl(-2.4, 0.5, -2.2, 0.12, 0.35, 12), mat("vase", { color: "#2e6e8e" }));
  nc.add(cyl(1.8, 2.2, -1.5, 0.28, 0.5, 14), glow("lampe", "#ffe7b8", 1.2));
  // ===== RUE (x = 40) =====
  nc.add(box(RX, -0.2, -10, 30, 0.2, 60, 3), mat("pave", () => ({ map: sol("p", "#d9cdb8", "#8f8676") })));
  nc.add(box(RX, -0.18, -10, 3.2, 0.2, 60), mat("route", () => ({ map: sol("r", "#c46a4e", "#8a4434") })));
  const murs = ["#f2c6a0", "#bfe0c4", "#fff0b8", "#c9dcff", "#f7c8d0", "#e3d0ff"];
  const signes: [string, string][] = [["ラーメン", "#c0353a"], ["寿司", "#1f6fb2"], ["定食", "#e08a1e"], ["本屋", "#2a8f6a"], ["喫茶", "#b5417a"], ["薬", "#3a5fb0"]];
  for (const s of [-1, 1]) for (let i = 0; i < 6; i++) {
    const z = 6 - i * 5.2, h = 4.2 + ((i * 7 + (s > 0 ? 3 : 0)) % 4) * 0.6, x = RX + s * 5.2, c = murs[(i + (s > 0 ? 2 : 0)) % 6];
    b.add(box(x, 0, z, 3.2, h, 4.8), mat("m" + c, { color: c }));
    b.add(box(x, h, z, 3.8, 0.3, 5.3), mat("toit", { color: "#3a3f4b" }));
    nc.add(box(x - s * 1.62, 0.1, z, 0.06, 2.0, 2.2), mat("vitrine", { color: "#7fb3d1" }));
    b.add(box(x - s * 1.7, 2.3, z, 0.5, 0.06, 3.6), mat("auvent" + (i % 2), { color: i % 2 ? "#c0353a" : "#2e6e8e" }));
    const [tx, bg] = signes[(i + (s > 0 ? 3 : 0)) % 6]; const sg = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.8, 0.45), new THREE.MeshBasicMaterial({ map: vertSign(tx, tx, bg), fog: false })); sg.position.set(x - s * 1.9, 3.4, z + 1.6); sg.rotation.y = Math.PI / 2; root.add(sg);
    nc.add(cyl(x - s * 1.85, 2.6, z - 1.6, 0.18, 0.4, 12), glow("lant" + (i % 2), i % 2 ? "#ffefd0" : "#ff6a4a", 1.2));
  }
  for (let z = 4; z > -24; z -= 6) nc.add(rod([RX - 3.4, 3.6, z], [RX + 3.4, 3.6, z], 0.01), mat("fil", { color: "#333" }));
  // ===== COMPTOIR DU MATIN (x = 80) =====
  nc.add(box(KX, -0.2, 0, 10, 0.2, 10), mat("ksol", () => ({ map: sol("k", "#c9a77a", "#8a6a48") })));
  nc.add(box(KX, 0, -3.2, 10, 3.2, 0.2), mat("kmur", { color: "#f1e4c8" }));
  nc.add(box(KX - 4.9, 0, 0, 0.2, 3.2, 10), mat("kmur2", { color: "#e8d6b4" }));
  nc.add(box(KX, 3.2, 0, 10, 0.15, 10), mat("kplaf", { color: "#5a3a22" }));
  { const m = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 1.1), new THREE.MeshBasicMaterial({ map: menuTex(), fog: false })); m.position.set(KX, 2.35, -3.08); root.add(m); }
  b.add(box(KX, 0, -0.7, 5.6, 1.0, 0.7), mat("comptoir", { color: "#8b5a2b" }));
  b.add(box(KX, 1.0, -0.7, 5.8, 0.06, 0.8), mat("plan", { color: "#d8b98a" }));
  b.add(box(KX, 0, -2.6, 5.6, 0.95, 0.7), mat("cuisine", { color: "#9aa3ad" }));
  for (let i = 0; i < 4; i++) { const x = KX - 1.5 + i; b.add(cyl(x, 0, 0.05, 0.05, 0.6, 10), mat("pied", { color: "#444" })); b.add(cyl(x, 0.6, 0.05, 0.2, 0.08, 16), mat("assise", { color: "#c0353a" })); }
  for (let i = 0; i < 5; i++) nc.add(cyl(KX - 2 + i, 2.6, -1.4, 0.2, 0.45, 12), glow("lanterne", "#ffd9a0", 1.2));
  { const nr = ctex("noren", 512, 256, (g) => { for (let i = 0; i < 4; i++) { g.fillStyle = "#1f3a6a"; g.fillRect(i * 128 + 4, 0, 120, 256); } g.fillStyle = "#fff"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = '900 96px "Noto Sans CJK JP",sans-serif'; ["朝", "ご", "は", "ん"].forEach((c, i) => g.fillText(c, 64 + i * 128, 110)); });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.0), new THREE.MeshBasicMaterial({ map: nr, side: THREE.DoubleSide, fog: false })); m.position.set(KX + 4.0, 2.6, -1.0); m.rotation.y = -Math.PI / 2; root.add(m); }
  b.build(root); nc.build(root, false);

  // ---------------- mise en scène ----------------
  return (t: number, f: number, api: Stage, s: Shot) => {
    const between = (a: number, c: number) => t >= a && t < c;
    const pk = (a: number, d = 0.3) => pop(ramp(t, a, a + d));
    // ===== COMPTOIR (scènes 1 et 3) =====
    const sc1 = between(T.n1 - 0.2, T.n2 + 0.1), sc3 = between(T.n3 - 0.2, T.bilan + 0.1);
    if (sc1 || sc3) {
      const remue = sc3 && t >= T.mons - 0.1;
      [[-1.5, 0], [-0.5, 4]].forEach(([dx, v], i) => api.person({ o: PASSANTS[v], okey: "k" + i, x: KX + dx, y: 0.3, z: 0.3, seed: 50 + i, dir: [0, -1], front: { expr: "lick", mode: "sit", arms: "rub", armK: t * 3 }, side: { expr: "lick", mode: "stand" } }));
      // voisin : le monsieur qui remue son natto
      api.person({ o: PASSANTS[3], okey: "voisin", x: KX + 0.5, y: 0.3, z: 0.3, seed: 57, view: "front", front: { expr: remue ? (t > T.plus ? "laugh" : "grin") : "neutral", mode: "sit", arms: remue ? "rub" : undefined, armK: t * 7, facing: remue ? 0 : -1, look: remue ? 0 : 0.6, blink: f % 80 < 4 } });
      const sert = sc1 && t < T.pas;
      api.person({ o: CHEF, okey: "chef", x: KX + (sert ? 1.4 : -0.3), z: -1.7, seed: 60, dir: [0, 1], front: { expr: sc1 && between(T.fait, T.n2) ? "proud" : "grin", mode: "stand", arms: sert ? "hold" : undefined } });
      let ex = "smile", arms: string | undefined;
      if (sc1) {
        ex = t < T.oeuf ? "smile" : t < T.pas ? "shock" : t < T.soja ? "nervous" : t < T.dang ? "grin" : t < T.fait ? "nervous" : t < T.date ? "wow" : "proud";
        arms = between(T.dang, T.fait) ? "cheeks" : between(T.soja, T.dang) ? "rub" : undefined;
      } else {
        ex = t < T.boss ? "smile" : t < T.leve ? "sly" : t < T.glu ? "grin" : t < T.sent ? "shock" : t < T.mons ? "pained" : t < T.dix ? "dazed" : t < T.aband ? "nervous" : "pained";
        arms = between(T.leve, T.mons) || between(T.dix, T.aband) ? "rub" : between(T.sent, T.mons) ? "cheeks" : undefined;
      }
      api.person({ o: YUKI, okey: "yuki", x: KX + 1.5, y: 0.3, z: 0.3, seed: 2, view: "front", front: { expr: ex as any, mode: "sit", arms: arms as any, armK: t * 5, blink: f % 95 < 4 } });
      if (sc1) {
        if (t >= T.n1 + 0.3) { const k = pk(T.oeuf - 0.25); api.card({ key: "riz" + (t >= T.oeuf - 0.05 ? 1 : 0), w: 300, h: 300, draw: bolRiz(t >= T.oeuf - 0.05), x: KX + 1.5, y: 0.98, z: 0.75, W: 0.3, H: 0.3 * Math.max(k, 0.01) }); }
        if (between(T.pas, T.soja)) { const k = pk(T.pas); api.card({ key: "cru", w: 300, h: 300, draw: oeufCru, x: KX + 1.5, y: 1.95, z: 0.4, W: 0.5 * k, H: 0.5 * k }); }
        if (between(T.soja - 0.1, T.dang)) { const k = pk(T.soja - 0.1); api.card({ key: "soja", w: 300, h: 300, draw: soja, x: KX + 1.82, y: 1.05, z: 0.7, W: 0.2 * k, H: 0.2 * k }); }
        if (between(T.dang, T.fait)) { const k = pk(T.dang); api.card({ key: "q", w: 300, h: 300, draw: question, x: KX + 1.5, y: 1.95, z: 0.4, W: 0.4 * k, H: 0.4 * k }); }
        if (between(T.fait + 0.2, T.n2)) { const k = pk(T.fait + 0.2, 0.35); api.card({ key: "boite", w: 500, h: 300, draw: boiteOeufs, x: KX + 1.6, y: 2.0, z: 0.4, W: 0.75 * k, H: 0.45 * k }); }
      } else {
        const fils = t < T.leve ? 0 : t < T.mons ? ss(ramp(t, T.leve, T.glu + 0.2)) : 1;
        if (t < T.dix) api.card({ key: "natto" + Math.floor(t * 12), w: 300, h: 300, draw: natto(fils, t), x: KX + 1.5, y: 0.98 + 0.06 * fils, z: 0.75, W: 0.3, H: 0.3 });
        if (between(T.grain, T.leve)) { const k = pk(T.grain); api.card({ key: "nat-zoom", w: 300, h: 300, draw: natto(0), x: KX + 1.5, y: 1.95, z: 0.4, W: 0.45 * k, H: 0.45 * k }); }
        if (between(T.sent, T.mons)) api.card({ key: "puant" + Math.floor(t * 12), w: 300, h: 300, draw: puant(t), x: KX + 1.5, y: 1.55, z: 0.8, W: 0.35, H: 0.35, soft: true });
        if (between(T.glu, T.glu + 0.5)) api.card({ key: "burst" + Math.floor((t - T.glu) * 10), w: 500, h: 500, draw: (p) => fxBurst(p, (t - T.glu) / 0.5), x: KX + 1.5, y: 1.35, z: 0.7, W: 0.6, H: 0.6 });
        if (remue && t < T.dix) api.card({ key: "nv" + Math.floor(t * 12), w: 300, h: 300, draw: natto(0.6, t * 2), x: KX + 0.5, y: 1.05, z: 0.75, W: 0.26, H: 0.26 });
        if (between(T.gour, T.dix)) { const k = pk(T.fois - 0.15); api.card({ key: "424", w: 500, h: 300, draw: compteur("424", "#ff4a4a"), x: KX + 1.0, y: 2.05, z: 0.4, W: 0.7 * k, H: 0.42 * k }); }
        if (between(T.dix, T.bilan)) { const k = pk(T.dix - 0.1); api.card({ key: "dix" + (t > T.aband ? 1 : 0), w: 500, h: 300, draw: compteur("10", "#3f6fb5", t > T.aband), x: KX + 1.5, y: 1.95, z: 0.4, W: 0.5 * k, H: 0.3 * k }); }
        if (between(T.aband, T.aband + 0.6)) api.card({ key: "puff" + Math.floor((t - T.aband) * 12), w: 300, h: 300, draw: (p) => fxPuff(p, (t - T.aband) / 0.6), x: KX + 1.5, y: 1.0, z: 0.8, W: 0.5, H: 0.5, soft: true });
      }
    }
    // ===== SALLE TATAMI (scène 2) =====
    if (between(T.n2 - 0.2, T.n3 + 0.1)) {
      const ex = t < T.pois ? "smile" : t < T.avec ? "shock" : t < T.crois ? "wow" : "sad";
      api.person({ o: YUKATA, okey: "yukiT", x: 0, y: -0.32, z: -1.15, seed: 2, view: "front", front: { expr: ex as any, mode: "sit", arms: t >= T.crois ? "cheeks" : undefined, armK: 0.6, blink: f % 90 < 4 } });
      if (t >= T.pois - 0.2) { const k = pk(T.pois - 0.2); api.card({ key: "plateau", w: 500, h: 300, draw: plateau, x: 0, y: 0.5, z: 0.0, W: 0.85, H: 0.51 * Math.max(k, 0.01) }); }
      if (between(T.pois, T.avec)) { const k = pk(T.pois + 0.4); api.card({ key: "horloge", w: 300, h: 300, draw: horloge, x: 0.55, y: 1.35, z: -0.9, W: 0.4 * k, H: 0.4 * k }); }
      if (t >= T.crois - 0.1) { const k = pk(T.crois - 0.1); api.card({ key: "crois", w: 300, h: 300, draw: croissant, x: 0.42, y: 1.22, z: -0.8, W: 0.32 * k, H: 0.32 * k }); }
    }
    // ===== RUE =====
    if (t < T.n1 + 0.2 || t >= T.bilan - 0.2) {
      for (let i = 0; i < 5; i++) { const z = -6 - i * 2.3, x = RX + (i % 2 ? 1.0 : -1.2), w = ((t * 0.55 + i * 0.37) % 1); api.person({ o: PASSANTS[i % 6], okey: "f" + i, x, z: z + (i % 2 ? 1 : -1) * (w * 2 - 1), seed: 30 + i, dir: [0, i % 2 ? 1 : -1], side: { expr: "neutral", mode: "march", phase: t * 1.1 + i, stride: 0.7 }, front: { expr: "neutral", mode: "stroll", phase: t * 1.1 + i } }); }
      if (t < T.n1 + 0.2) {
        const z = mix(0.5, 3.2, ss(ramp(t, 0, T.moi)));
        api.person({ o: YUKI, okey: "yuki", x: RX, z, seed: 2, front: { expr: t < T.moi ? "grin" : t < T.choc ? "sly" : "shock", mode: t < T.moi ? "stroll" : "stand", phase: t * 1.2, arms: t > T.choc ? "cheeks" : undefined } });
        if (t > T.moi + 0.3) [[bolRiz(true), 300, 300], [plateau, 500, 300], [natto(0.7, 0), 300, 300]].forEach(([d, w, h], i) => { const k = pk(T.moi + 0.3 + 0.18 * i); api.card({ key: "i" + i, w: w as number, h: h as number, draw: d as any, x: RX - 0.5 + i * 0.5, y: 2.05, z: 3.0, W: (i === 1 ? 0.38 : 0.26) * k, H: (i === 1 ? 0.23 : 0.26) * k }); });
      } else {
        api.person({ o: YUKI, okey: "yuki", x: RX, z: 3.2, seed: 2, front: { expr: t < T.toi ? "nervous" : t < T.abo ? "grin" : "laugh", mode: "stand", arms: t >= T.abo ? "up" : t >= T.toi ? "point" : "cheeks", wave: t >= T.abo ? t * 3 : undefined } });
        if (t < T.abo) [[bolRiz(true), "#3f6fb5"], [plateau, "#2a8f6a"], [natto(0.7, 0), "#c0353a"]].forEach(([d, c], i) => { const kk = pk(T.bilan + 0.15 * i); api.card({ key: "n" + i, w: 300, h: 300, draw: numero(String(i + 1), c as string), x: RX - 0.5 + i * 0.5, y: 2.16, z: 3.0, W: 0.2 * kk, H: 0.2 * kk }); api.card({ key: "c" + i, w: i === 1 ? 500 : 300, h: 300, draw: d as any, x: RX - 0.5 + i * 0.5, y: 1.9, z: 3.0, W: (i === 1 ? 0.36 : 0.24) * kk, H: (i === 1 ? 0.22 : 0.24) * kk }); });
      }
    }
  };
};

export const PETITDEJ: ShortDef = {
  id: "Petitdej", frames: END, shots: SHOTS, words: words as any, audio: "petitdej/mix.wav",
  moods: { rue, dedans, interdit }, sun: [0.5, 0.8, 0.5], build,
  light: [
    { f: 0, mood: "rue" }, { f: F(T.n1 - 0.1), mood: "dedans" }, { f: F(T.pas), mood: "interdit", dur: 6 }, { f: F(T.soja), mood: "dedans", dur: 10 },
    { f: F(T.n2 - 0.1), mood: "dedans" }, { f: F(T.n3 - 0.1), mood: "dedans" }, { f: F(T.sent), mood: "interdit", dur: 6 }, { f: F(T.mons), mood: "dedans", dur: 10 },
    { f: F(T.bilan - 0.1), mood: "rue" },
  ],
  titles: [
    { a: 0, b: F(T.moi), txt: "3 PETITS-DÉJ\nQUI CHOQUENT", size: 104 },
    { a: F(T.n1), b: F(Math.min(T.n1 + 2.2, T.appelle - 0.1)), txt: "N°1 : L'ŒUF CRU" },
    { a: F(T.appelle), b: F(T.dang - 0.1), txt: "TAMAGO KAKE GOHAN" },
    { a: F(T.fait), b: F(T.n2 - 0.1), txt: "LE SECRET", col: "vert" },
    { a: F(T.n2), b: F(T.n2 + 2.2), txt: "N°2 : LE POISSON" },
    { a: F(T.n3), b: F(T.n3 + 2.2), txt: "N°3 : LE NATTO" },
    { a: F(T.gour), b: F(T.dix - 0.1), txt: "424 FOIS !", col: "rouge" },
    { a: F(T.toi), b: F(T.abo), txt: "1, 2 OU 3 ?" },
    { a: F(T.abo), b: END, txt: "ABONNE-TOI !", col: "rouge" },
  ],
};
