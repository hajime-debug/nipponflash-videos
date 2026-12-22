// NipponFlash — « Ne fais JAMAIS ça avec l'argent au Japon » (argent) : moteur toon (skill shorts-animes), mode gratuit.
// Voix : studio/stories/argent.py (OmniVoice) ; faits et sources dans ce même fichier .py.
// Trois lieux dans le même monde : SALLE DE MARIAGE (origine), RUE (x = 40), RAMEN (x = 80).
import * as THREE from "three";
import { ShortDef, Shot, Stage, FPS, sayer, ss, pop, ramp, mix, Mood } from "../moteur/engine";
import { Batch, box, cyl, ctex, mat, glow } from "../moteur/geo";
import { LIGHTS } from "../moteur/look/lights";
import { YUKI, SALARYMAN, CHEF, Pen, INK, fxBurst, Outfit, SKINS, mix as cmix } from "../moteur/toon";
import { GRADES } from "../moteur/look/grade";
import words from "./argent-words.json";

const say = sayer(words as any);
const F = (t: number) => Math.round(t * FPS);
const T = {
  moi: say("Et moi"), sem: say("semaine"),
  n1: say("Numéro un"), tends: say("Je tends"), tendue: say("main tendue"), prend: say("Il ne le"), plat: say("petit plateau"),
  jap1: say("Au Japon, on pose"), compte: say("Et le chef"), piece: say("pièce par"),
  n2: say("Numéro deux"), offre: say("Au Japon, on offre"), env: say("belle enveloppe"), glisse: say("Moi, j'y"), froi: say("froissés"),
  mariee: say("La mariée"), tremble: say("tremble"), pour: say("Pour un mariage"), neufs: say("billets neufs"), banque: say("banque", 2),
  n3: say("Numéro trois"), vingt: say("vingt mille"), rond: say("chiffre rond"), table: say("Toute la table"), coupe: say("coupe"), separe: say("sépare"),
  impair: say("montant impair"), trente: say("trente"),
  donc: say("Donc"), non: say("Non"), fait: say("En fait"), fune: say("funérailles"), prep: say("préparé"), deces: say("décès"), plies: say("plies"),
  bilan: say("Bilan"), pieges: say("pièges"), toi: say("Et toi"), abo: say("Abonne-toi"),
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
const INVITES: Outfit[] = [
  { jacket: "#2a6f8e", pants: "#2a6f8e", boots: INK, hat: "hair", hair: "#1c1820", longHair: "#1c1820", dress: "#2a6f8e", skin: SKINS[1] },
  { ...SALARYMAN, jacket: "#1d1d24", pants: "#1d1d24", tie: "#e8e8e8", hair: "#3a2a20" },
  { jacket: "#c25a7a", pants: "#c25a7a", boots: INK, hat: "hair", hair: "#5a3b2a", longHair: "#5a3b2a", dress: "#c25a7a", skin: SKINS[0] },
  { ...SALARYMAN, jacket: "#2c3550", tie: "#e8e8e8", hair: "#d0d0d0", glasses: true, build: "stout" },
];
const MARIEE: Outfit = { jacket: "#fbf8f2", pants: "#fbf8f2", boots: "#fbf8f2", hat: "hair", hair: "#2a1a14", longHair: "#2a1a14", dress: "#fbf8f2", skin: SKINS[0] };
const MARIE: Outfit = { ...SALARYMAN, jacket: "#1d1d24", pants: "#1d1d24", tie: "#e8e8e8", shirt: "#ffffff" };
const pale = (o: Outfit, k: number): Outfit => ({ ...o, skin: cmix(o.skin ?? "#f5c9a0", "#dfe8f0", k) });

// ---------------- ambiances ----------------
const D = LIGHTS.day;
const dedans: Mood = { L: { ...D, lit: [1.5, 1.42, 1.3], shade: [0.46, 0.44, 0.5], lift: [0.05, 0.05, 0.09], sideK: 0.86, fogNear: 60, fogFar: 260, fog: "#e8e0d0", charTint: [1, 0.97, 0.94] }, sat: 1.1 };
const interdit: Mood = { L: { ...D, lit: [1.45, 0.82, 0.78], shade: [0.34, 0.16, 0.2], lift: [0.08, 0.03, 0.05], sideK: 0.8, fogNear: 30, fogFar: 120, fog: "#5a1e28", charTint: [1.0, 0.8, 0.78], charShade: 0.8, sideTint: [1.0, 0.75, 0.75] }, sat: 1.15, sky: ["#7a2030", "#6a1c2a", "#561624", "#44121e", "#300c16"], grade: GRADES.golden };
const deuil: Mood = { L: { ...D, lit: [0.85, 0.95, 1.35], shade: [0.2, 0.24, 0.4], lift: [0.03, 0.05, 0.1], sideK: 0.8, fogNear: 30, fogFar: 140, fog: "#1e2a4a", charTint: [0.86, 0.92, 1.05], charShade: 0.8, sideTint: [0.75, 0.85, 1.0] }, sat: 0.95, sky: ["#1a2240", "#18203a", "#141a32", "#10162a", "#0a0e1e"] };
const rue: Mood = { L: { ...D }, sat: 1.12 };

// ---------------- plans ----------------
const MX = 0, RX = 40, KX = 80; // salle, rue, ramen
const shot = (a: number, b: number, s: Omit<Shot, "a" | "b">): Shot => ({ a, b, ...s });
const SHOTS: Shot[] = [
  // intro : rue
  shot(0, F(T.moi - 0.1), { from: { pos: [RX + 0.3, 1.7, 9.5], look: [RX, 1.4, 2], fov: 46 }, to: { pos: [RX + 0.2, 1.6, 7.2], look: [RX, 1.4, 2], fov: 44 }, blur: 3, focus: [RX, 1.3, 3.2] }),
  shot(F(T.moi - 0.1), F(T.n1 - 0.1), { from: { pos: [RX + 1.0, 1.6, 6.6], look: [RX, 1.6, 3.2], fov: 40 }, to: { pos: [RX + 0.7, 1.6, 6.0], look: [RX, 1.62, 3.2], fov: 39 }, glide: 14, blur: 6, kicks: [F(T.sem) + 2] }),
  // 1. ramen : le plateau
  shot(F(T.n1 - 0.1), F(T.tends - 0.08), { from: { pos: [KX + 3.0, 1.6, 4.0], look: [KX + 1.1, 1.15, -0.6], fov: 46 }, to: { pos: [KX + 2.7, 1.55, 3.4], look: [KX + 1.1, 1.15, -0.6], fov: 44 }, blur: 3 }),
  shot(F(T.tends - 0.08), F(T.plat - 0.1), { from: { pos: [KX + 1.05, 1.45, 3.1], look: [KX + 1.15, 1.3, -0.4], fov: 44 }, to: { pos: [KX + 1.05, 1.43, 2.8], look: [KX + 1.15, 1.3, -0.4], fov: 42 }, glide: 12, blur: 5, kicks: [F(T.tendue) + 1] }),
  shot(F(T.plat - 0.1), F(T.jap1 - 0.08), { from: { pos: [KX + 1.3, 1.6, 1.1], look: [KX + 1.15, 1.1, -0.5], fov: 40 }, to: { pos: [KX + 1.25, 1.55, 0.85], look: [KX + 1.15, 1.08, -0.5], fov: 38 }, glide: 12, blur: 6 }),
  shot(F(T.jap1 - 0.08), F(T.n2 - 0.1), { from: { pos: [KX + 1.0, 1.5, 3.6], look: [KX + 1.1, 1.2, -0.5], fov: 44 }, to: { pos: [KX + 1.1, 1.45, 2.9], look: [KX + 1.1, 1.2, -0.5], fov: 42 }, glide: 14, blur: 4 }),
  // 2. salle de mariage : les billets
  shot(F(T.n2 - 0.1), F(T.offre - 0.08), { from: { pos: [MX, 1.9, 8.0], look: [MX, 1.4, -2.5], fov: 50 }, to: { pos: [MX, 1.8, 6.6], look: [MX, 1.4, -2.5], fov: 48 }, blur: 3 }),
  shot(F(T.offre - 0.08), F(T.glisse - 0.08), { from: { pos: [MX - 1.2, 1.5, 4.2], look: [MX - 1.2, 1.3, -0.2], fov: 44 }, to: { pos: [MX - 1.2, 1.45, 3.6], look: [MX - 1.2, 1.3, -0.2], fov: 42 }, glide: 14, blur: 4 }),
  shot(F(T.glisse - 0.08), F(T.mariee - 0.08), { from: { pos: [MX - 1.1, 1.4, 3.0], look: [MX - 1.2, 1.25, -0.2], fov: 40 }, to: { pos: [MX - 1.1, 1.4, 2.6], look: [MX - 1.2, 1.25, -0.2], fov: 38 }, glide: 12, blur: 6, kicks: [F(T.froi) + 1] }),
  shot(F(T.mariee - 0.08), F(T.pour - 0.08), { from: { pos: [MX - 0.25, 1.62, -0.6], look: [MX - 0.35, 1.45, -2.75], fov: 40 }, to: { pos: [MX - 0.28, 1.62, -0.9], look: [MX - 0.35, 1.47, -2.75], fov: 38 }, blur: 7, kicks: [F(T.tremble) + 1] }),
  shot(F(T.pour - 0.08), F(T.n3 - 0.1), { from: { pos: [MX - 0.6, 1.6, 4.6], look: [MX - 0.6, 1.3, -0.8], fov: 46 }, to: { pos: [MX - 0.6, 1.55, 4.0], look: [MX - 0.6, 1.3, -0.8], fov: 44 }, glide: 14, blur: 4 }),
  // 3. salle : le montant
  shot(F(T.n3 - 0.1), F(T.table - 0.08), { from: { pos: [MX - 1.1, 1.4, 3.0], look: [MX - 1.2, 1.3, -0.2], fov: 40 }, to: { pos: [MX - 1.1, 1.4, 2.7], look: [MX - 1.2, 1.3, -0.2], fov: 39 }, glide: 12, blur: 5 }),
  shot(F(T.table - 0.08), F(T.impair - 0.08), { from: { pos: [MX - 1.2, 1.7, 4.3], look: [MX - 1.2, 1.15, -0.2], fov: 48 }, to: { pos: [MX - 1.2, 1.7, 3.9], look: [MX - 1.2, 1.15, -0.2], fov: 46 }, blur: 3, kicks: [F(T.table) + 4, F(T.separe) + 2] }),
  shot(F(T.impair - 0.08), F(T.donc - 0.1), { from: { pos: [MX - 0.6, 1.6, 4.6], look: [MX - 0.6, 1.3, -0.8], fov: 46 }, to: { pos: [MX - 0.6, 1.55, 4.0], look: [MX - 0.6, 1.3, -0.8], fov: 44 }, glide: 14, blur: 4 }),
  // bascule : rue, funérailles
  shot(F(T.donc - 0.1), F(T.fait - 0.08), { from: { pos: [RX + 0.3, 1.75, 7.4], look: [RX + 0.1, 1.5, 3.2], fov: 42 }, to: { pos: [RX + 0.2, 1.75, 6.9], look: [RX + 0.1, 1.5, 3.2], fov: 41 }, blur: 6, kicks: [F(T.non) + 1] }),
  shot(F(T.fait - 0.08), F(T.prep - 0.1), { from: { pos: [RX + 0.4, 1.7, 8.0], look: [RX + 0.2, 1.5, 2.8], fov: 46 }, to: { pos: [RX + 0.3, 1.65, 7.2], look: [RX + 0.2, 1.5, 2.8], fov: 44 }, glide: 14, blur: 3 }),
  shot(F(T.prep - 0.1), F(T.plies - 0.1), { from: { pos: [RX + 0.45, 1.75, 7.2], look: [RX + 0.25, 1.5, 3.2], fov: 42 }, to: { pos: [RX + 0.35, 1.75, 6.7], look: [RX + 0.25, 1.5, 3.2], fov: 41 }, glide: 12, blur: 6, kicks: [F(T.deces) + 1] }),
  shot(F(T.plies - 0.1), F(T.bilan - 0.1), { from: { pos: [RX + 0.4, 1.7, 7.5], look: [RX + 0.2, 1.45, 2.8], fov: 44 }, to: { pos: [RX + 0.3, 1.65, 6.8], look: [RX + 0.2, 1.45, 2.8], fov: 43 }, glide: 14, blur: 4 }),
  // fin : rue
  shot(F(T.bilan - 0.1), F(T.toi - 0.08), { from: { pos: [RX + 0.2, 1.7, 7.5], look: [RX, 1.3, 2], fov: 46 }, to: { pos: [RX + 0.1, 1.6, 6.6], look: [RX, 1.3, 2], fov: 44 }, glide: 12, blur: 3 }),
  shot(F(T.toi - 0.08), F(T.abo - 0.1), { from: { pos: [RX + 0.25, 1.55, 6.6], look: [RX, 1.6, 3.2], fov: 42 }, to: { pos: [RX + 0.15, 1.55, 6.1], look: [RX, 1.62, 3.2], fov: 40 }, glide: 14, blur: 6 }),
  shot(F(T.abo - 0.1), END, { from: { pos: [RX + 0.3, 1.6, 7.0], look: [RX, 1.4, 3.0], fov: 44 }, to: { pos: [RX + 0.2, 1.7, 8.0], look: [RX, 1.45, 3.0], fov: 46 }, glide: 12, blur: 3 }),
];

// ---------------- textures ----------------
const sol = (k: string, a: string, b: string) => ctex("sol" + k, 512, 512, (g, r) => { g.fillStyle = b; g.fillRect(0, 0, 512, 512); for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = [a, cmix(a, b, 0.15), cmix(a, "#ffffff", 0.08)][Math.floor(r() * 3)]; g.fillRect(x * 128 + 3, y * 128 + 3, 122, 122); } });
const menuTex = () => ctex("menu", 1024, 256, (g) => {
  g.fillStyle = "#3a2418"; g.fillRect(0, 0, 1024, 256);
  const items = [["ラーメン", "800円"], ["味噌", "900円"], ["餃子", "400円"], ["ビール", "550円"]];
  items.forEach(([a, b], i) => { g.fillStyle = "#f6ecd8"; g.fillRect(16 + i * 252, 16, 236, 224); g.fillStyle = "#241726"; g.textAlign = "center"; g.font = '900 70px "Noto Sans CJK JP","Noto Sans CJK TC",sans-serif'; g.fillText(a, 134 + i * 252, 120); g.font = '900 52px "Noto Sans CJK JP",sans-serif'; g.fillStyle = "#c0353a"; g.fillText(b, 134 + i * 252, 200); });
});
const vertSign = (k: string, txt: string, bg: string) => ctex("vs" + k, 128, 512, (g) => {
  g.fillStyle = INK; g.fillRect(0, 0, 128, 512); g.fillStyle = bg; g.fillRect(8, 8, 112, 496); g.fillStyle = "#fff6e0"; g.textAlign = "center"; g.textBaseline = "middle";
  g.font = '900 84px "Noto Sans CJK JP","Noto Sans CJK TC",sans-serif'; [...txt].forEach((c, i) => g.fillText(c, 64, 70 + i * 112));
});
const kotobukiTex = () => ctex("kotobuki", 512, 512, (g) => {
  g.fillStyle = "#b8202c"; g.fillRect(0, 0, 512, 512);
  g.beginPath(); g.arc(256, 256, 220, 0, Math.PI * 2); g.fillStyle = "#e8b931"; g.fill();
  g.beginPath(); g.arc(256, 256, 190, 0, Math.PI * 2); g.fillStyle = "#fff6e0"; g.fill();
  g.fillStyle = "#b8202c"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = '900 260px "Noto Sans CJK JP","Noto Sans CJK TC",sans-serif'; g.fillText("寿", 256, 270);
});

// ---------------- dessins 2D ----------------
const billet = (etat: "neuf" | "froisse" | "plie", k = 0) => (p: Pen) => {
  const fr = etat === "froisse";
  const pts: [number, number][] = fr ? [[24, 34], [120, 20], [210, 40], [300, 18], [380, 36], [372, 120], [384, 200], [290, 186], [200, 204], [110, 182], [20, 200], [30, 110]] : [[20, 20], [380, 20], [380, 200], [20, 200]];
  p.poly(pts, fr ? "#cfc6a8" : "#efe6c8", 9);
  p.ell(300, 110, 52, 62, fr ? "#b8ae8e" : "#dccfa6", 5);
  const g = p.g; g.fillStyle = fr ? "#6b6450" : "#5a4a2a"; g.textAlign = "center"; g.textBaseline = "middle";
  g.font = '900 64px "Arial Black",sans-serif'; g.fillText("10000", 150, 95); g.font = '900 40px "Noto Sans CJK JP",sans-serif'; g.fillText("円", 150, 160);
  if (fr) { p.stroke([[60, 40], [140, 180]], 5, "#9a9278"); p.stroke([[230, 30], [200, 200]], 5, "#9a9278"); p.stroke([[30, 120], [370, 90]], 5, "#9a9278"); }
  if (etat === "neuf") for (const [x, y, r] of [[40, 30, 26], [360, 190, 22], [380, 40, 16]] as const) { p.line([[x - r, y], [x + r, y]], "#fff7a8", 8); p.line([[x, y - r], [x, y + r]], "#fff7a8", 8); }
  if (etat === "plie") p.stroke([[200, 14], [200, 206]], 6 + 4 * k, "#8a7a50");
};
const pieces = (n: number) => (p: Pen) => {
  for (let i = 0; i < n; i++) { const x = 70 + (i % 3) * 90, y = 80 + Math.floor(i / 3) * 90; p.ell(x, y, 38, 38, i % 2 ? "#d9dde3" : "#e8b931", 7); const g = p.g; g.fillStyle = INK; g.textAlign = "center"; g.textBaseline = "middle"; g.font = '900 28px "Arial Black",sans-serif'; g.fillText(i % 2 ? "100" : "500", x, y + 2); }
};
const fleche = (p: Pen) => { p.poly([[110, 20], [190, 20], [190, 150], [250, 150], [150, 270], [50, 150], [110, 150]], "#ffd935", 10); };
const enveloppe = (deuil: boolean) => (p: Pen) => {
  p.poly([[60, 20], [240, 20], [240, 380], [60, 380]], "#fffdf6", 10);
  const g = p.g; g.fillStyle = INK; g.textAlign = "center"; g.textBaseline = "middle"; g.font = '900 64px "Noto Sans CJK JP","Noto Sans CJK TC",sans-serif';
  if (!deuil) { g.fillText("寿", 150, 90); p.poly([[60, 220], [240, 220], [240, 250], [60, 250]], "#c0353a", 5); p.poly([[60, 250], [240, 250], [240, 280], [60, 280]], "#f4f1ea", 5); p.ell(150, 250, 44, 30, "#e8b931", 7); p.ell(115, 270, 22, 30, "#e8b931", 6); p.ell(185, 270, 22, 30, "#e8b931", 6); }
  else { g.font = '900 46px "Noto Sans CJK JP","Noto Sans CJK TC",sans-serif'; ["御", "霊", "前"].forEach((c, i) => g.fillText(c, 150, 70 + i * 56)); p.poly([[60, 250], [240, 250], [240, 275], [60, 275]], "#1d1d24", 5); p.poly([[60, 275], [240, 275], [240, 300], [60, 300]], "#f4f1ea", 5); p.ell(150, 275, 36, 24, "#1d1d24", 6); }
};
const montant = (txt: string, col: string) => (p: Pen) => { p.poly([[14, 20], [386, 20], [386, 180], [14, 180]], col, 10); const g = p.g; g.fillStyle = "#fff"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = '900 84px "Arial Black",sans-serif'; g.fillText(txt, 200, 104); };
const coeur = (casse: boolean, side = 0) => (p: Pen) => {
  const pts: [number, number][] = []; for (let i = 0; i < 40; i++) { const a = (i / 40) * Math.PI * 2, x = 16 * Math.pow(Math.sin(a), 3), y = 13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a); pts.push([150 + x * 8, 140 - y * 8]); }
  p.poly(pts.filter(([x]) => side === 0 || (side < 0 ? x <= 152 : x >= 148)), "#ff4a6a", 10);
  if (casse && side === 0) p.stroke([[150, 50], [130, 100], [165, 140], [135, 190], [150, 250]], 10, INK);
};
const croix = (p: Pen) => { p.line([[40, 40], [260, 260]], "#ff4a4a", 40); p.line([[260, 40], [40, 260]], "#ff4a4a", 40); };
const regard = (p: Pen) => { for (const s of [-1, 1]) { p.ell(150 + s * 60, 110, 50, 34, "#ffffff", 8); p.dot(150 + s * 60 + 14, 118, 16); p.stroke([[150 + s * 60 - 50, 64], [150 + s * 60 + 40, 76]], 12); } };
const question = (p: Pen) => { const g = p.g; g.fillStyle = "#ffd935"; g.strokeStyle = INK; g.lineWidth = 14; g.textAlign = "center"; g.textBaseline = "middle"; g.font = '900 240px "Arial Black",sans-serif'; g.strokeText("?", 150, 160); g.fillText("?", 150, 160); };
const numero = (n: string, col: string) => (p: Pen) => { p.ell(150, 150, 130, 130, col, 12); const g = p.g; g.fillStyle = "#fff"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = '900 170px "Arial Black",sans-serif'; g.fillText(n, 150, 160); };

// ---------------- monde ----------------
const build = (root: THREE.Group) => {
  const b = new Batch(), nc = new Batch();
  // ===== SALLE DE MARIAGE (origine) =====
  nc.add(box(MX, -0.2, 0, 14, 0.2, 14), mat("tapis", () => ({ map: sol("m", "#9a3a3a", "#6e2828") })));
  nc.add(box(MX, 0, -4, 14, 3.8, 0.2), mat("smur", { color: "#f3e8d2" }));
  for (const s of [-1, 1]) nc.add(box(MX + s * 7, 0, 0, 0.2, 3.8, 14), mat("smur2", { color: "#eadcc0" }));
  nc.add(box(MX, 3.8, 0, 14, 0.15, 14), mat("splaf", { color: "#fbf4e6" }));
  nc.add(box(MX, 0.9, -3.86, 4.2, 2.6, 0.06), mat("fond", { color: "#b8202c" }));
  for (const s of [-1, 1]) nc.add(box(MX + s * 2.15, 0.9, -3.84, 0.12, 2.6, 0.08), mat("or", { color: "#e8b931" }));
  { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.0), new THREE.MeshBasicMaterial({ map: kotobukiTex(), fog: false })); m.position.set(MX, 2.85, -3.8); root.add(m); }
  b.add(box(MX, 0, -2.2, 3.0, 0.9, 0.7), mat("nappe", { color: "#fbf8f2" }));
  b.add(box(MX, 0, -1.84, 3.0, 0.5, 0.02), mat("jupe", { color: "#f7c8d0" }));
  for (const s of [-1, 1]) nc.add(cyl(MX + s * 1.1, 0.9, -2.2, 0.16, 0.2, 12), glow("fleurs", "#ff8fb0", 1.1));
  for (const [x, z] of [[MX - 1.2, 0.8], [MX + 2.2, 0.6], [MX + 4.6, -1.2], [MX - 4.4, -1.0]] as const) {
    b.add(cyl(x, 0, z, 0.08, 0.72, 10), mat("pied", { color: "#444" }));
    b.add(cyl(x, 0.72, z, 0.85, 0.06, 28), mat("nappe", { color: "#fbf8f2" }));
    b.add(cyl(x, 0.3, z, 0.86, 0.42, 28), mat("nappe2", { color: "#f4ede0" }));
    for (let i = 0; i < 5; i++) { const a = i * 1.26; b.add(cyl(x + 0.55 * Math.cos(a), 0.78, z + 0.55 * Math.sin(a), 0.04, 0.16, 8), mat("verre", { color: "#cfe6f2" })); }
    nc.add(cyl(x, 0.78, z, 0.12, 0.18, 12), glow("bougie", "#ffd9a0", 1.2));
  }
  for (let i = 0; i < 3; i++) nc.add(cyl(MX - 3 + i * 3, 3.3, 0, 0.35, 0.4, 16), glow("lustre", "#fff1cc", 1.4));
  // ===== RUE (x = 40) =====
  nc.add(box(RX, -0.2, -10, 30, 0.2, 60, 3), mat("pave", () => ({ map: sol("p", "#d9cdb8", "#8f8676") })));
  nc.add(box(RX, -0.18, -10, 3.2, 0.2, 60), mat("route", () => ({ map: sol("r", "#c46a4e", "#8a4434") })));
  const murs = ["#f2c6a0", "#bfe0c4", "#fff0b8", "#c9dcff", "#f7c8d0", "#e3d0ff"];
  const signes: [string, string][] = [["ラーメン", "#c0353a"], ["銀行", "#1f6fb2"], ["居酒屋", "#e08a1e"], ["本屋", "#2a8f6a"], ["喫茶", "#b5417a"], ["薬", "#3a5fb0"]];
  for (const s of [-1, 1]) for (let i = 0; i < 6; i++) {
    const z = 6 - i * 5.2, h = 4.2 + ((i * 7 + (s > 0 ? 3 : 0)) % 4) * 0.6, x = RX + s * 5.2, c = murs[(i + (s > 0 ? 2 : 0)) % 6];
    b.add(box(x, 0, z, 3.2, h, 4.8), mat("m" + c, { color: c }));
    b.add(box(x, h, z, 3.8, 0.3, 5.3), mat("toit", { color: "#3a3f4b" }));
    nc.add(box(x - s * 1.62, 0.1, z, 0.06, 2.0, 2.2), mat("vitrine", { color: "#7fb3d1" }));
    b.add(box(x - s * 1.7, 2.3, z, 0.5, 0.06, 3.6), mat("auvent" + (i % 2), { color: i % 2 ? "#c0353a" : "#2e6e8e" }));
    const [txt, bg] = signes[(i + (s > 0 ? 3 : 0)) % 6]; const sg = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.8, 0.45), new THREE.MeshBasicMaterial({ map: vertSign(txt, txt, bg), fog: false })); sg.position.set(x - s * 1.9, 3.4, z + 1.6); sg.rotation.y = Math.PI / 2; root.add(sg);
    nc.add(cyl(x - s * 1.85, 2.6, z - 1.6, 0.18, 0.4, 12), glow("lant" + (i % 2), i % 2 ? "#ffefd0" : "#ff6a4a", 1.2));
  }
  // ===== RAMEN (x = 80) =====
  nc.add(box(KX, -0.2, 0, 10, 0.2, 10), mat("ksol", () => ({ map: sol("k", "#c9a77a", "#8a6a48") })));
  nc.add(box(KX, 0, -3.2, 10, 3.2, 0.2), mat("kmur", { color: "#f1e4c8" }));
  nc.add(box(KX - 4.9, 0, 0, 0.2, 3.2, 10), mat("kmur2", { color: "#e8d6b4" }));
  nc.add(box(KX, 3.2, 0, 10, 0.15, 10), mat("kplaf", { color: "#5a3a22" }));
  { const m = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 1.1), new THREE.MeshBasicMaterial({ map: menuTex(), fog: false })); m.position.set(KX, 2.35, -3.08); root.add(m); }
  b.add(box(KX, 0, -0.7, 5.6, 1.0, 0.7), mat("comptoir", { color: "#8b5a2b" }));
  b.add(box(KX, 1.0, -0.7, 5.8, 0.06, 0.8), mat("plan", { color: "#d8b98a" }));
  b.add(box(KX, 0, -2.6, 5.6, 0.95, 0.7), mat("cuisine", { color: "#9aa3ad" }));
  b.add(box(KX + 1.15, 1.06, -0.5, 0.36, 0.03, 0.24), mat("plateau", { color: "#2e4a7a" }));
  for (let i = 0; i < 3; i++) { const x = KX - 1.5 + i; b.add(cyl(x, 0, 0.05, 0.05, 0.6, 10), mat("pied", { color: "#444" })); b.add(cyl(x, 0.6, 0.05, 0.2, 0.08, 16), mat("assise", { color: "#c0353a" })); b.add(cyl(x, 1.06, -0.65, 0.17, 0.12, 16, 0.2), mat("bol", { color: "#c0353a" })); }
  for (let i = 0; i < 5; i++) nc.add(cyl(KX - 2 + i, 2.6, -1.4, 0.2, 0.45, 12), glow("lanterne", "#ffd9a0", 1.2));
  b.build(root); nc.build(root, false);

  // ---------------- mise en scène ----------------
  return (t: number, f: number, api: Stage, s: Shot) => {
    const between = (a: number, c: number) => t >= a && t < c;
    const pc = (key: string, draw: (p: Pen) => void, a: number, x: number, y: number, z: number, W: number, H: number, w = 300, h = 300) => { const k = pop(ramp(t, a, a + 0.35)); if (k > 0) api.card({ key, w, h, draw, x, y, z, W: W * k, H: H * k }); };
    // ===== RUE =====
    const enRue = t < T.n1 + 0.2 || t >= T.donc - 0.2;
    if (enRue) {
      for (let i = 0; i < 5; i++) { const z = -6 - i * 2.3, x = RX + (i % 2 ? 1.0 : -1.2), w = ((t * 0.55 + i * 0.37) % 1); api.person({ o: PASSANTS[i % 6], okey: "f" + i, x, z: z + (i % 2 ? 1 : -1) * (w * 2 - 1), seed: 30 + i, dir: [0, i % 2 ? 1 : -1], side: { expr: "neutral", mode: "march", phase: t * 1.1 + i, stride: 0.7 }, front: { expr: "neutral", mode: "stroll", phase: t * 1.1 + i } }); }
      if (t < T.n1 + 0.2) { // intro
        const z = mix(0.5, 3.2, ss(ramp(t, 0, T.moi)));
        api.person({ o: YUKI, okey: "yuki", x: RX, z, seed: 2, front: { expr: t < T.moi ? "grin" : t < T.sem ? "nervous" : "pained", mode: t < T.moi ? "stroll" : "stand", phase: t * 1.2, arms: t > T.sem ? "cheeks" : undefined } });
        if (t < T.moi) { const k = pop(ramp(t, 0.3, 0.7)); api.card({ key: "billet0", w: 400, h: 220, draw: billet("neuf"), x: RX + 0.45, y: 1.55 + 0.04 * Math.sin(t * 4), z: mix(0.5, 3.2, ss(ramp(t, 0, T.moi))) + 0.1, W: 0.42 * k, H: 0.23 * k, roll: 0.15 * Math.sin(t * 3) }); }
        if (t > T.sem) [["1", "#3f6fb5"], ["2", "#2a8f6a"], ["3", "#c0353a"]].forEach(([n, c], i) => pc("num" + n, numero(n, c), T.sem + i * 0.12, RX - 0.48 + i * 0.48, 2.0, 3.0, 0.28, 0.3));
      } else if (t < T.bilan - 0.1) { // bascule : funérailles
        const yexpr = t < T.non ? "grin" : t < T.fait ? "shock" : t < T.prep ? "neutral" : t < T.plies ? "shock" : "smile";
        api.person({ o: YUKI, okey: "yuki", x: RX - 0.15, z: 3.2, seed: 2, front: { expr: yexpr, mode: "stand", arms: t < T.non ? "up" : between(T.prep, T.plies) ? "cheeks" : t >= T.plies ? "hold" : undefined, wave: t < T.non ? t * 3 : undefined } });
        if (t < T.non) for (let i = 0; i < 3; i++) pc("bn" + i, billet("neuf"), T.donc + i * 0.15, RX - 0.7 + i * 0.7, 2.15 + 0.05 * Math.sin(t * 5 + i), 3.0, 0.38, 0.21, 400, 220);
        if (between(T.non, T.fait)) pc("q", question, T.non, RX + 0.45, 1.95, 3.1, 0.4, 0.4);
        if (between(T.fait + 0.2, T.prep)) pc("koden", enveloppe(true), T.fune - 0.1, RX + 0.6, 1.75, 3.3, 0.48, 0.64, 300, 400);
        if (between(T.prep, T.plies)) { pc("bprep", billet("neuf"), T.prep - 0.1, RX + 0.55, 1.6, 3.3, 0.46, 0.25, 400, 220); if (t > T.deces) pc("xd", croix, T.deces - 0.05, RX + 0.55, 1.6, 3.35, 0.34, 0.34); }
        if (t >= T.plies) { const k = ss(ramp(t, T.plies + 0.2, T.plies + 0.9)); api.card({ key: "bplie" + (k > 0.5 ? 1 : 0), w: 400, h: 220, draw: billet("plie", k), x: RX + 0.5, y: 1.45, z: 3.3, W: mix(0.46, 0.25, k), H: 0.25 }); }
      } else { // fin
        const k = ss(ramp(t, T.bilan, T.bilan + 0.6));
        api.person({ o: YUKI, okey: "yuki", x: RX, z: 3.2, seed: 2, front: { expr: t < T.toi ? "nervous" : t < T.abo ? "grin" : "laugh", mode: "stand", arms: t >= T.abo ? "up" : t >= T.toi ? "point" : "cheeks", wave: t >= T.abo ? t * 3 : undefined } });
        if (t < T.toi) [[INVITES[1], -1.2, 1.0], [CHEF, 0, 0.5], [MARIEE, 1.2, 1.0]].forEach(([o, dx, dz], i) => api.person({ o: o as Outfit, okey: "b" + i, x: RX + (dx as number), z: (dz as number) - (1 - k) * 2, seed: 40 + i, dir: [RX - (RX + (dx as number)), 3.2 - (dz as number)], front: { expr: "stern", mode: "stand", arms: "hips" } }));
        if (between(T.toi, T.abo)) ([[billet("neuf"), 400, 220], [enveloppe(false), 300, 400], [montant("20000", "#c0353a"), 400, 200]] as const).forEach(([d, w, h], i) => { pc("n" + i, numero(String(i + 1), ["#3f6fb5", "#2a8f6a", "#c0353a"][i]), T.toi + 0.15 * i, RX - 0.5 + i * 0.5, 2.14, 3.0, 0.22, 0.26); pc("c" + i, d, T.toi + 0.15 * i, RX - 0.5 + i * 0.5, 1.86, 3.0, i === 1 ? 0.16 : 0.3, i === 1 ? 0.21 : 0.16, w, h); });
      }
    }
    // ===== RAMEN =====
    if (between(T.n1 - 0.2, T.n2 + 0.2)) {
      [[-1.5, 0], [-0.5, 3]].forEach(([dx, v], i) => api.person({ o: PASSANTS[v], okey: "k" + i, x: KX + dx, y: 0.3, z: 0.3, seed: 50 + i, dir: [0, -1], front: { expr: "lick", mode: "sit", arms: "rub", armK: t * 3 }, side: { expr: "lick", mode: "stand" } }));
      const refuse = between(T.prend - 0.05, T.jap1);
      api.person({ o: CHEF, okey: "chef", x: KX + 0.7, z: -1.6, seed: 60, view: "front", front: { expr: refuse ? "stern" : t >= T.compte ? "smile" : "grin", mode: "stand", facing: 1, look: 0.5, arms: refuse ? "hips" : t >= T.compte ? "rub" : undefined, armK: t * 4 } });
      const tend = between(T.tends, T.jap1);
      api.person({ o: YUKI, okey: "yuki", x: KX + 1.65, z: 0.3, seed: 2, view: "front", front: { facing: -1, look: -0.8, expr: tend ? (t > T.prend ? "nervous" : "grin") : t >= T.jap1 ? "smile" : "smile", mode: "stand", arms: tend ? "point" : undefined } });
      if (tend) api.card({ key: "billetY", w: 400, h: 220, draw: billet("neuf"), x: KX + mix(1.45, 1.2, ss(ramp(t, T.tends, T.tendue))), y: 1.3, z: 0.1, W: 0.26, H: 0.143, roll: 0.1 });
      if (t >= T.jap1) api.card({ key: "billetP", w: 400, h: 220, draw: billet("neuf"), x: KX + 1.15, y: mix(1.3, 1.1, ss(ramp(t, T.jap1, T.jap1 + 0.4))), z: -0.5, W: 0.26, H: 0.143 });
      if (between(T.plat, T.jap1)) pc("fl", fleche, T.plat, KX + 1.15, 1.32 + 0.03 * Math.sin(t * 9), -0.45, 0.14, 0.14);
      if (between(T.prend + 0.2, T.plat)) api.card({ key: "regard", w: 300, h: 160, draw: regard, x: KX + 0.7, y: 1.95, z: -1.5, W: 0.3, H: 0.16, soft: true });
      if (t >= T.compte) { const n = Math.min(6, 1 + Math.floor((t - T.compte) * 3)); api.card({ key: "pc" + n, w: 300, h: 300, draw: pieces(n), x: KX + 1.6, y: 1.75, z: 0.2, W: 0.4, H: 0.4 }); }
    }
    // ===== SALLE DE MARIAGE =====
    if (between(T.n2 - 0.2, T.donc + 0.2)) {
      const stare = between(T.table - 0.05, T.impair + 0.3);
      // mariés
      const trem = between(T.tremble - 0.1, T.pour);
      const blanc = ss(ramp(t, T.table, T.table + 0.4)) * (1 - ss(ramp(t, T.impair, T.impair + 0.5)));
      api.person({ o: pale(MARIEE, blanc), okey: "mariee", x: MX - 0.35 + (trem ? 0.008 * Math.sin(t * 60) : 0), z: -2.75, seed: 70, view: "front", front: { expr: between(T.mariee, T.tremble - 0.1) ? "smile" : trem ? "nervous" : stare ? "shock" : "smile_closed", mode: "stand", facing: 0, arms: "hold" } });
      api.person({ o: pale(MARIE, blanc), okey: "marie", x: MX + 0.35, z: -2.75, seed: 71, view: "front", front: { expr: stare ? "shock" : trem ? "nervous" : "smile", mode: "stand", facing: 0 } });
      // table de Yuki
      const iv: [number, number][] = [[-2.05, 0.15], [-0.35, 0.15]];
      iv.forEach(([dx, dz], i) => api.person({ o: INVITES[i], okey: "iv" + i, x: MX + dx, z: dz, seed: 80 + i, view: "front", front: { expr: stare ? (i ? "shock" : "stern") : "smile", mode: "stand", facing: stare ? (i ? -1 : 1) : 0, look: stare ? (i ? -0.8 : 0.8) : 0 } }));
      [[2.0, 0], [2.5, 0]].forEach(([dx], i) => api.person({ o: INVITES[2 + i], okey: "iw" + i, x: MX + dx + i * 0.3, z: -0.15, seed: 90 + i, view: "front", front: { expr: stare ? "stern" : "smile", mode: "stand", facing: stare ? -1 : 0, look: stare ? -0.8 : 0 } }));
      const yexpr = between(T.glisse, T.mariee) ? "grin" : between(T.n3, T.table) ? "proud" : stare ? "nervous" : t >= T.pour && t < T.n3 ? "nervous" : "smile";
      api.person({ o: YUKI, okey: "yuki", x: MX - 1.2, z: -0.25, seed: 2, view: "front", front: { expr: yexpr, mode: "stand", arms: between(T.glisse, T.mariee) || between(T.vingt, T.table) ? "hold" : stare ? "cheeks" : undefined, armK: 0.5 } });
      if (between(T.env, T.glisse)) pc("shugi", enveloppe(false), T.env - 0.1, MX - 1.2, 1.95, -0.1, 0.36, 0.48, 300, 400);
      if (between(T.glisse, T.mariee)) { api.card({ key: "envY", w: 300, h: 400, draw: enveloppe(false), x: MX - 1.05, y: 1.15, z: 0.0, W: 0.2, H: 0.27 }); const k = ss(ramp(t, T.glisse + 0.3, T.froi + 0.3)); api.card({ key: "bfr", w: 400, h: 220, draw: billet("froisse"), x: MX - 1.35 + 0.15 * k, y: 1.45 - 0.2 * k, z: 0.05, W: 0.26, H: 0.143, roll: 0.3 - 0.3 * k }); }
      if (between(T.froi, T.froi + 0.5)) api.card({ key: "burst" + Math.floor((t - T.froi) * 10), w: 500, h: 500, draw: (p) => fxBurst(p, (t - T.froi) / 0.5), x: MX - 1.2, y: 1.3, z: 0.1, W: 0.5, H: 0.5 });
      if (between(T.pour, T.n3)) { pc("bneuf", billet("neuf"), T.neufs - 0.1, MX - 0.95, 1.95, -0.05, 0.5, 0.275, 400, 220); pc("banque", (p) => { p.poly([[20, 120], [150, 30], [280, 120]], "#1f6fb2", 9); p.poly([[40, 120], [260, 120], [260, 250], [40, 250]], "#e8eef6", 9); for (let i = 0; i < 4; i++) p.poly([[62 + i * 52, 140], [86 + i * 52, 140], [86 + i * 52, 240], [62 + i * 52, 240]], "#9fb4cc", 4); const g = p.g; g.fillStyle = "#fff"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = '900 52px "Noto Sans CJK JP",sans-serif'; g.fillText("銀行", 150, 92); }, T.banque - 0.15, MX - 0.15, 1.95, -0.05, 0.34, 0.34); }
      if (between(T.vingt, T.coupe)) pc("m20", montant("20 000 ¥", "#3f6fb5"), T.vingt - 0.1, MX - 1.2, 1.95, -0.1, 0.5, 0.25, 400, 200);
      if (between(T.coupe, T.impair)) { const k = ss(ramp(t, T.coupe, T.separe)); for (const sg of [-1, 1]) api.card({ key: "m10" + sg, w: 400, h: 200, draw: montant("10 000", "#3f6fb5"), x: MX - 1.2 + sg * (0.14 + 0.22 * k), y: 1.95, z: -0.1, W: 0.26, H: 0.13, roll: -sg * 0.25 * k }); if (t > T.separe - 0.1) for (const sg of [-1, 1]) api.card({ key: "coeur" + sg, w: 300, h: 300, draw: coeur(false, sg), x: MX + sg * (0.02 + 0.25 * ss(ramp(t, T.separe, T.separe + 0.5))), y: 2.05, z: -2.4, W: 0.4, H: 0.4, roll: -sg * 0.3 * ss(ramp(t, T.separe, T.separe + 0.5)) }); }
      if (between(T.table + 0.2, T.coupe)) for (const [dx, dz] of [[-2.05, 0.15], [-0.35, 0.15]] as const) api.card({ key: "regard", w: 300, h: 160, draw: regard, x: MX + dx, y: 1.85, z: dz + 0.05, W: 0.3, H: 0.16, soft: true });
      if (between(T.impair, T.donc)) { pc("m30", montant("30 000 ¥", "#2a8f6a"), T.trente - 0.1, MX - 0.95, 1.95, -0.05, 0.5, 0.25, 400, 200); pc("coeurOK", coeur(false), T.trente + 0.2, MX - 0.15, 1.95, -0.05, 0.3, 0.3); }
    }
  };
};

export const ARGENT: ShortDef = {
  id: "Argent", frames: END, shots: SHOTS, words: words as any, audio: "argent/mix.wav",
  moods: { rue, dedans, interdit, deuil }, sun: [0.5, 0.8, 0.5], build,
  light: [
    { f: 0, mood: "rue" }, { f: F(T.n1 - 0.1), mood: "dedans" }, { f: F(T.prend), mood: "interdit", dur: 6 }, { f: F(T.jap1), mood: "dedans", dur: 10 },
    { f: F(T.n2 - 0.1), mood: "dedans" }, { f: F(T.tremble - 0.1), mood: "interdit", dur: 6 }, { f: F(T.pour), mood: "dedans", dur: 10 },
    { f: F(T.table), mood: "interdit", dur: 6 }, { f: F(T.impair), mood: "dedans", dur: 10 },
    { f: F(T.donc - 0.1), mood: "rue" }, { f: F(T.fait), mood: "deuil", dur: 10 }, { f: F(T.bilan - 0.1), mood: "rue", dur: 8 },
  ],
  titles: [
    { a: 0, b: F(T.moi), txt: "NE FAIS JAMAIS ÇA\nAVEC L'ARGENT\nAU JAPON", size: 92 },
    { a: F(T.n1), b: F(T.n1 + 2.2), txt: "N°1 : PAYER" },
    { a: F(T.jap1), b: F(T.n2 - 0.1), txt: "LA VRAIE RÈGLE", col: "vert" },
    { a: F(T.n2), b: F(T.n2 + 2.2), txt: "N°2 : LES BILLETS" },
    { a: F(T.pour), b: F(T.n3 - 0.1), txt: "LA VRAIE RÈGLE", col: "vert" },
    { a: F(T.n3), b: F(T.n3 + 2.2), txt: "N°3 : LE MONTANT" },
    { a: F(T.impair), b: F(T.donc - 0.1), txt: "LA VRAIE RÈGLE", col: "vert" },
    { a: F(T.fait), b: F(T.bilan - 0.1), txt: "PIÈGE : LES FUNÉRAILLES", col: "rouge" },
    { a: F(T.toi), b: F(T.abo), txt: "1, 2 OU 3 ?" },
    { a: F(T.abo), b: END, txt: "ABONNE-TOI !", col: "rouge" },
  ],
};
