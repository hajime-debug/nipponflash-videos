// NipponFlash — « Ne te sers jamais toi-même » (oshaku) : format TUTO ABSURDE en 3 étapes, moteur toon, mode gratuit.
// Voix : studio/stories/oshaku.py (OmniVoice) ; fait réel et sources dans ce même .py. Lieux : RESTAURANT (origine), RUE (x = 40).
import * as THREE from "three";
import { ShortDef, Shot, Stage, FPS, sayer, ss, pop, ramp, mix, Mood } from "../moteur/engine";
import { Batch, box, cyl, rod, ctex, mat, glow } from "../moteur/geo";
import { LIGHTS } from "../moteur/look/lights";
import { YUKI, SALARYMAN, CHEF, Pen, INK, fxBurst, Outfit, SKINS, mix as cmix } from "../moteur/toon";
import { GRADES } from "../moteur/look/grade";
import words from "./oshaku-words.json";

const say = sayer(words as any);
const F = (t: number) => Math.round(t * FPS);
const T = {
  si: say("Si ton verre"), plup: say("la plupart"), serv: say("Et ils se"), err: say("Mais c'est une"), reg: say("Regarde"),
  jap: say("Au Japon, on"), autres: say("On remplit le"), tien: say("Et ce sont"), deux: say("Quand on te"), etapes: say("Donc, il y a"),
  e1: say("Premièrement"), plein: say("Même s'il"), msg: say("Il comprendra"), tour: say("Il te servira"),
  e2: say("Deuxièmement"), ress: say("Ton voisin te"), serveur: say("Le serveur passe"), cuis: say("Le cuisinier"), tend: say("Il tend"),
  e3: say("Troisièmement"), pass: say("Sers les passants"), bus: say("Puis le chauffeur"), ville: say("toute la ville"),
  tokyo: say("Bientôt"), cent: say("Cent vingt"), pers: say("Personne ne boit"), kanpai: say("Parce que"), kp: say("kanpaï"),
  toi: say("Toi, tu"), abo: say("Abonne-toi"), surtout: say("Et surtout"),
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
const SERVEUR: Outfit = { jacket: "#f4f1ea", pants: "#1c1820", boots: INK, hat: "hair", hair: "#1c1820", shirt: "#ffffff", tie: "#1c1820", skin: SKINS[1] } as Outfit;
const CHAUFFEUR: Outfit = { jacket: "#2a5f8e", pants: "#2a3550", boots: INK, hat: "cap", cap: "#2a3550", skin: SKINS[0], glasses: true } as Outfit;

// ---------------- ambiances ----------------
const D = LIGHTS.day;
const dedans: Mood = { L: { ...D, lit: [1.5, 1.3, 1.1], shade: [0.46, 0.4, 0.44], lift: [0.06, 0.05, 0.08], sideK: 0.86, fogNear: 40, fogFar: 200, fog: "#e8d0b0", charTint: [1, 0.96, 0.9] }, sat: 1.12 };
const interdit: Mood = { L: { ...D, lit: [1.45, 0.82, 0.78], shade: [0.34, 0.16, 0.2], lift: [0.08, 0.03, 0.05], sideK: 0.8, fogNear: 30, fogFar: 120, fog: "#5a1e28", charTint: [1.0, 0.8, 0.78], charShade: 0.8, sideTint: [1.0, 0.75, 0.75] }, sat: 1.15, sky: ["#7a2030", "#6a1c2a", "#561624", "#44121e", "#300c16"], grade: GRADES.golden };
const rue: Mood = { L: { ...D }, sat: 1.12 };
const soir: Mood = { L: { ...D, lit: [1.5, 1.15, 0.9], shade: [0.4, 0.3, 0.42], lift: [0.07, 0.04, 0.08], fog: "#f0b890", fogNear: 40, fogFar: 160 }, sat: 1.2, sky: ["#ffb070", "#ff9a6a", "#e07a7a", "#9a5a8a", "#4a3a6a"], grade: GRADES.golden };

// ---------------- plans ----------------
const RX = 40;
const YX = -0.58, SX = 0.58; // Yuki assise à gauche, le voisin à droite
const shot = (a: number, b: number, s: Omit<Shot, "a" | "b">): Shot => ({ a, b, ...s });
const table = { pos: [0, 1.45, 4.8] as [number, number, number], look: [0, 0.95, 0] as [number, number, number], fov: 46 };
const SHOTS: Shot[] = [
  // intro : la table, le verre vide
  shot(0, F(T.err - 0.08), { from: { ...table, pos: [0.1, 1.45, 5.0] }, to: { ...table, pos: [0.05, 1.4, 4.3], fov: 45 }, blur: 3, focus: [YX, 1.0, 0] }),
  shot(F(T.err - 0.08), F(T.jap - 0.08), { from: { pos: [YX + 0.2, 1.2, 3.0], look: [YX + 0.2, 1.0, 0], fov: 44 }, to: { pos: [YX + 0.2, 1.2, 2.7], look: [YX + 0.2, 1.0, 0], fov: 43 }, glide: 10, blur: 5, kicks: [F(T.err) + 3] }),
  shot(F(T.jap - 0.08), F(T.deux - 0.08), { from: { ...table, pos: [0.3, 1.5, 4.8] }, to: { ...table, pos: [0.25, 1.45, 4.3] }, glide: 14, blur: 3 }),
  shot(F(T.deux - 0.08), F(T.etapes - 0.08), { from: { pos: [YX + 0.3, 1.15, 2.6], look: [YX + 0.3, 0.95, 0], fov: 44 }, to: { pos: [YX + 0.3, 1.15, 2.3], look: [YX + 0.3, 0.95, 0], fov: 43 }, glide: 12, blur: 4 }),
  shot(F(T.etapes - 0.08), F(T.e1 - 0.08), { from: table, to: { ...table, pos: [0, 1.45, 4.2] }, glide: 12, blur: 3 }),
  // étape 1 : le verre du voisin
  shot(F(T.e1 - 0.08), F(T.msg - 0.08), { from: { pos: [SX - 0.2, 1.2, 3.0], look: [SX - 0.3, 0.95, 0], fov: 44 }, to: { pos: [SX - 0.2, 1.2, 2.6], look: [SX - 0.3, 0.95, 0], fov: 43 }, glide: 12, blur: 4, kicks: [F(T.plein) + 4] }),
  shot(F(T.msg - 0.08), F(T.e2 - 0.08), { from: table, to: { ...table, pos: [0.05, 1.4, 4.0], fov: 44 }, glide: 12, blur: 3 }),
  // étape 2 : le serveur, le cuisinier
  shot(F(T.e2 - 0.08), F(T.serveur - 0.08), { from: { ...table, pos: [0, 1.55, 4.4] }, to: { ...table, pos: [0, 1.5, 4.0] }, glide: 12, blur: 3 }),
  shot(F(T.serveur - 0.08), F(T.e3 - 0.08), { from: { pos: [0.6, 1.6, 6.0], look: [0.5, 1.2, -0.5], fov: 50 }, to: { pos: [0.55, 1.55, 5.4], look: [0.5, 1.2, -0.5], fov: 48 }, glide: 14, blur: 2, kicks: [F(T.tend) + 4] }),
  // étape 3 : la rue
  shot(F(T.e3 - 0.08), F(T.bus - 0.08), { from: { pos: [RX + 0.3, 1.6, 6.0], look: [RX + 0.3, 1.2, 0], fov: 48 }, to: { pos: [RX + 0.3, 1.55, 5.2], look: [RX + 0.3, 1.2, 0], fov: 46 }, glide: 12, blur: 3 }),
  shot(F(T.bus - 0.08), F(T.tokyo - 0.08), { from: { pos: [RX + 0.4, 2.0, 8.0], look: [RX + 0.4, 1.3, -1], fov: 50 }, to: { pos: [RX + 0.3, 1.9, 7.0], look: [RX + 0.3, 1.3, -1], fov: 50 }, glide: 12, blur: 2, kicks: [F(T.ville) + 4] }),
  // tout le Japon
  shot(F(T.tokyo - 0.08), F(T.toi - 0.08), { from: { pos: [RX + 0.2, 2.4, 9.0], look: [RX, 1.3, -2], fov: 50 }, to: { pos: [RX + 0.1, 2.1, 7.6], look: [RX, 1.3, -2], fov: 48 }, blur: 2, kicks: [F(T.kp) + 2] }),
  // fin
  shot(F(T.toi - 0.08), F(T.surtout - 0.08), { from: { pos: [RX + 0.25, 1.55, 6.6], look: [RX, 1.6, 3.2], fov: 42 }, to: { pos: [RX + 0.15, 1.55, 6.1], look: [RX, 1.62, 3.2], fov: 40 }, glide: 12, blur: 5 }),
  shot(F(T.surtout - 0.08), END, { from: { ...table, pos: [0.05, 1.4, 4.3], fov: 45 }, to: { ...table, pos: [0.1, 1.45, 5.0], fov: 46 }, glide: 12, blur: 3, focus: [YX, 1.0, 0] }),
];

// ---------------- textures ----------------
const sol = (k: string, a: string, b: string) => ctex("sol" + k, 512, 512, (g, r) => { g.fillStyle = b; g.fillRect(0, 0, 512, 512); for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = [a, cmix(a, b, 0.15), cmix(a, "#ffffff", 0.08)][Math.floor(r() * 3)]; g.fillRect(x * 128 + 3, y * 128 + 3, 122, 122); } });
const parquet = () => ctex("parquet", 512, 512, (g, r) => { for (let y = 0; y < 8; y++) { g.fillStyle = ["#b07a4a", "#a06c40", "#bc8654"][Math.floor(r() * 3)]; g.fillRect(0, y * 64, 512, 62); g.fillStyle = "#7a4c2a"; g.fillRect(0, y * 64 + 62, 512, 2); } });
const vertSign = (k: string, txt: string, bg: string) => ctex("vs" + k, 128, 512, (g) => {
  g.fillStyle = INK; g.fillRect(0, 0, 128, 512); g.fillStyle = bg; g.fillRect(8, 8, 112, 496); g.fillStyle = "#fff6e0"; g.textAlign = "center"; g.textBaseline = "middle";
  g.font = '900 84px "Noto Sans CJK JP","Noto Sans CJK TC",sans-serif'; [...txt].forEach((c, i) => g.fillText(c, 64, 70 + i * 112));
});

// ---------------- dessins 2D ----------------
const txt = (p: Pen, s: string, x: number, y: number, size: number, col = "#fff", font = '"Arial Black",sans-serif') => { const g = p.g; g.fillStyle = col; g.textAlign = "center"; g.textBaseline = "middle"; g.font = `900 ${size}px ${font}`; g.fillText(s, x, y); };
const rond = (n: string, col: string) => (p: Pen) => { p.ell(150, 150, 130, 130, col, 12); txt(p, n, 150, 160, 170); };
const croix = (p: Pen) => { p.line([[40, 40], [260, 260]], "#ff4a4a", 40); p.line([[260, 40], [40, 260]], "#ff4a4a", 40); };
// verre de bière (niveau k de 0 à 1 ; plus de 1 = déborde) — toile 200 x 300
const verre = (k: number) => (p: Pen) => {
  const lv = 280 - 230 * Math.min(k, 1);
  if (k > 0.02) { p.poly([[36 + (280 - lv) * 0.06, lv], [164 - (280 - lv) * 0.06, lv], [156, 280], [44, 280]], "#f2b21e", 0); p.ell(100, lv, 62 - (280 - lv) * 0.0, 16, "#fffaf0", 6); }
  p.poly([[30, 40], [170, 40], [156, 282], [44, 282]], null, 10);
  p.stroke([[52, 70], [60, 240]], 8, "rgba(255,255,255,0.8)");
  if (k > 1) for (const s of [-1, 1]) { p.ell(100 + s * 70, 60, 26, 20, "#fffaf0", 6); p.stroke([[100 + s * 72, 70], [100 + s * 82, 150], [100 + s * 78, 230]], 14, "#f2b21e"); }
};
// bouteille de bière — toile 160 x 400
const bouteille = (p: Pen) => {
  p.poly([[62, 20], [98, 20], [98, 110], [140, 170], [140, 380], [20, 380], [20, 170], [62, 110]], "#7a3e12", 10);
  p.poly([[24, 210], [136, 210], [136, 320], [24, 320]], "#fff3d8", 6); txt(p, "ビール", 80, 265, 36, "#c0353a", '"Noto Sans CJK JP",sans-serif');
  p.poly([[58, 12], [102, 12], [102, 34], [58, 34]], "#f0a21e", 6); p.stroke([[40, 180], [40, 360]], 8, "rgba(255,255,255,0.5)");
};
const deuxMains = (p: Pen) => { // verre tenu à deux mains — toile 300 x 300
  p.poly([[90, 40], [210, 40], [198, 270], [102, 270]], "#e8f4ff", 10); p.poly([[96, 150], [204, 150], [198, 266], [102, 266]], "#f2b21e", 0); p.ell(150, 150, 54, 14, "#fffaf0", 6);
  for (const s of [-1, 1]) p.ell(150 + s * 82, 200, 44, 34, "#ffe2c2", 9);
};
const fleche = (p: Pen) => { // la bouteille va vers l'AUTRE verre, pas le sien — toile 500 x 260
  p.stroke([[60, 200], [180, 60], [320, 60], [440, 180]], 18, "#2a8f6a"); p.poly([[410, 150], [470, 210], [420, 220]], "#2a8f6a", 6);
  txt(p, "TOI", 60, 235, 40, INK); txt(p, "LUI", 450, 245, 40, INK);
};
const bus = (p: Pen) => {
  p.poly([[20, 40], [560, 40], [580, 90], [580, 200], [20, 200]], "#f6f1e0", 10); p.line([[20, 160], [580, 160]], "#2a8f6a", 16);
  for (let i = 0; i < 5; i++) p.poly([[45 + i * 100, 60], [120 + i * 100, 60], [120 + i * 100, 120], [45 + i * 100, 120]], "#7dd3fc", 6);
  for (const x of [110, 470]) p.ell(x, 210, 30, 30, "#3a3f4b", 8);
};
const chiffre = (p: Pen) => { p.poly([[10, 20], [690, 20], [690, 180], [10, 180]], "#c0353a", 10); txt(p, "120 000 000", 350, 108, 96); };
const kanpai = (p: Pen) => { p.ell(250, 150, 230, 125, "#ffffff", 10); p.poly([[160, 260], [120, 330], [230, 272]], "#ffffff", 0); txt(p, "乾杯！", 250, 155, 120, "#c0353a", '"Noto Sans CJK JP",sans-serif'); };
const bulle = (s: string) => (p: Pen) => { p.ell(150, 130, 135, 100, "#ffffff", 10); p.poly([[120, 215], [90, 285], [170, 222]], "#ffffff", 0); txt(p, s, 150, 138, 110, INK); };

// ---------------- monde ----------------
const build = (root: THREE.Group) => {
  const b = new Batch(), nc = new Batch();
  // ===== RESTAURANT (origine) =====
  nc.add(box(0, -0.2, 0, 8, 0.2, 14), mat("rsol", () => ({ map: parquet() })));
  nc.add(box(0, 0, -4.6, 8, 3.4, 0.2), mat("rmur", { color: "#e8c89a" }));
  nc.add(box(0, 0.9, -4.48, 8, 0.12, 0.05), mat("rfrise", { color: "#7a4c2a" }));
  for (const s of [-1, 1]) nc.add(box(s * 3.6, 0, 0, 0.2, 3.4, 14), mat("rmurc", { color: "#d8b888" }));
  nc.add(box(0, 3.1, 0, 8, 0.2, 14), mat("rplaf", { color: "#5a3a26" }));
  const menus: [string, string][] = [["ビール", "#c0353a"], ["焼鳥", "#1f6fb2"], ["枝豆", "#2a8f6a"], ["日本酒", "#e08a1e"], ["乾杯", "#b5417a"]];
  menus.forEach(([t, bg], i) => { const sg = new THREE.Mesh(new THREE.BoxGeometry(0.4, 1.4, 0.05), new THREE.MeshBasicMaterial({ map: vertSign("m" + i, t, bg), fog: false })); sg.position.set(-2.4 + i * 1.2, 2.0, -4.45); root.add(sg); });
  for (let i = 0; i < 4; i++) nc.add(cyl(-2.4 + i * 1.6, 2.55, -2.5 + (i % 2) * 2.2, 0.2, 0.42, 14), glow("lanterne", "#ffcf8a", 1.3));
  const tab = (x: number, z: number, w = 1.2) => {
    b.add(box(x, 0.7, z, w, 0.06, 0.8), mat("table", { color: "#8a5a3a" }));
    for (const [dx, dz] of [[-w / 2 + 0.08, -0.32], [w / 2 - 0.08, -0.32], [-w / 2 + 0.08, 0.32], [w / 2 - 0.08, 0.32]]) b.add(box(x + dx, 0, z + dz, 0.06, 0.7, 0.06), mat("pied", { color: "#5a3a26" }));
  };
  tab(0, 0, 1.3); tab(-2.2, -2.6); tab(2.2, -3.2);
  for (const x of [YX - 0.05, SX + 0.05]) b.add(box(x, 0, -0.25, 0.5, 0.45, 0.4), mat("chaise", { color: "#c0353a" }));
  // ===== RUE (x = 40) =====
  nc.add(box(RX, -0.2, -10, 30, 0.2, 60, 3), mat("pave", () => ({ map: sol("p", "#d9cdb8", "#8f8676") })));
  nc.add(box(RX, -0.18, -10, 3.2, 0.2, 60), mat("route", () => ({ map: sol("r", "#c46a4e", "#8a4434") })));
  const murs = ["#f2c6a0", "#bfe0c4", "#fff0b8", "#c9dcff", "#f7c8d0", "#e3d0ff"];
  const signes: [string, string][] = [["居酒屋", "#c0353a"], ["寿司", "#1f6fb2"], ["ビール", "#e08a1e"], ["本屋", "#2a8f6a"], ["喫茶", "#b5417a"], ["酒", "#3a5fb0"]];
  for (const s of [-1, 1]) for (let i = 0; i < 6; i++) {
    const z = 6 - i * 5.2, h = 4.2 + ((i * 7 + (s > 0 ? 3 : 0)) % 4) * 0.6, x = RX + s * 5.2, c = murs[(i + (s > 0 ? 2 : 0)) % 6];
    b.add(box(x, 0, z, 3.2, h, 4.8), mat("m" + c, { color: c }));
    b.add(box(x, h, z, 3.8, 0.3, 5.3), mat("toit", { color: "#3a3f4b" }));
    nc.add(box(x - s * 1.62, 0.1, z, 0.06, 2.0, 2.2), mat("vitrine", { color: "#7fb3d1" }));
    b.add(box(x - s * 1.7, 2.3, z, 0.5, 0.06, 3.6), mat("auvent" + (i % 2), { color: i % 2 ? "#c0353a" : "#2e6e8e" }));
    const [t, bg] = signes[(i + (s > 0 ? 3 : 0)) % 6]; const sg = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.8, 0.45), new THREE.MeshBasicMaterial({ map: vertSign(t, t, bg), fog: false })); sg.position.set(x - s * 1.9, 3.4, z + 1.6); sg.rotation.y = Math.PI / 2; root.add(sg);
    nc.add(cyl(x - s * 1.85, 2.6, z - 1.6, 0.18, 0.4, 12), glow("lant" + (i % 2), i % 2 ? "#ffefd0" : "#ff6a4a", 1.2));
  }
  for (let z = 4; z > -24; z -= 6) nc.add(rod([RX - 3.4, 3.6, z], [RX + 3.4, 3.6, z], 0.01), mat("fil", { color: "#333" }));
  b.build(root); nc.build(root, false);

  // ---------------- mise en scène ----------------
  return (t: number, f: number, api: Stage, s: Shot) => {
    const between = (a: number, c: number) => t >= a && t < c;
    const lerpT = (a: number, c: number, v0: number, v1: number) => mix(v0, v1, ss(ramp(t, a, c)));
    const P = (o: Outfit, key: string, x: number, z: number, seed: number, front: any, y = 0) => api.person({ o, okey: key, x, y, z, seed, view: "front", front });
    const card = (key: string, draw: (p: Pen) => void, x: number, y: number, z: number, W: number, H: number, t0: number, w = 300, h = 300, roll = 0) => {
      const k = pop(ramp(t, t0, t0 + 0.3)); if (k > 0) api.card({ key, w, h, draw, x, y, z, W: W * k, H: H * k, roll });
    };
    const glass = (key: string, k: number, x: number, y: number, z: number, S = 1) => { const q = Math.round(Math.min(k, 1.2) * 10) / 10; api.card({ key: key + q, w: 200, h: 300, draw: verre(q), x, y, z, W: 0.16 * S, H: 0.24 * S }); };
    const bottle = (key: string, x: number, y: number, z: number, roll = 0, S = 1) => api.card({ key: "bt", w: 160, h: 400, draw: bouteille, x, y, z, W: 0.14 * S, H: 0.35 * S, roll });

    // ===== RESTAURANT =====
    const enResto = t < T.e3 - 0.1 || t >= T.surtout - 0.1;
    if (enResto) {
      const fin = t >= T.surtout - 0.1;
      // clients du fond
      const fixent = between(T.reg, T.jap) && !fin;
      P(PASSANTS[1], "c0", -2.2, -3.1, 11, { expr: fixent ? "shock" : "smile", mode: "sit", facing: fixent ? 1 : 0 });
      P(PASSANTS[2], "c1", 2.2, -3.7, 12, { expr: fixent ? "stern" : "neutral", mode: "sit", facing: fixent ? -1 : 0 });
      // le voisin (salaryman)
      const sExpr = fin ? "smile" : t < T.serv ? "smile" : t < T.jap ? "stern" : t < T.e1 ? "smile" : t < T.plein ? "neutral" : t < T.msg ? "shock" : t < T.e2 ? "grin" : t < T.serveur ? "laugh" : "dazed";
      P(SALARYMAN, "sal", SX, 0.05, 7, { expr: sExpr, mode: "sit", facing: -1, look: -0.6 });
      // Yuki : assise, puis debout avec la bouteille (étape 2)
      const debout = between(T.e2 - 0.05, T.e3) && !fin;
      const yExpr = fin ? "smile" : t < T.plup ? "smile" : t < T.serv ? "neutral" : t < T.err ? "whistle" : t < T.jap ? "shock" : t < T.etapes ? "nervous" : t < T.e1 ? "smile" : t < T.plein ? "proud" : t < T.msg ? "grin" : t < T.e2 ? "relief" : t < T.cuis ? "laugh" : "proud";
      P(YUKI, "yuki", debout ? YX + 0.05 : YX, debout ? 0.45 : 0.05, 2, { expr: yExpr, mode: debout ? "stand" : "sit", facing: 1, look: 0.6, arms: debout ? "hold" : undefined }, 0);
      // verres sur la table (Yuki à gauche, voisin à droite)
      let yk = 0, sk = 0.5;
      if (t >= T.serv) yk = lerpT(T.serv, T.serv + 1.2, 0, 0.9);
      if (t >= T.err) yk = 0.9;
      if (t >= T.jap) yk = 0;
      if (t >= T.tien) yk = lerpT(T.tien + 0.3, T.tien + 1.3, 0, 0.9);
      if (t >= T.etapes) yk = 0.3;
      if (t >= T.e1) sk = lerpT(T.e1 + 0.4, T.plein, 0.5, 1.0);
      if (t >= T.plein) sk = lerpT(T.plein, T.plein + 0.5, 1.0, 1.2);
      if (t >= T.tour) yk = lerpT(T.tour + 0.2, T.tour + 1.1, 0.3, 1.0);
      if (t >= T.e2) { yk = 1.0; sk = 1.2; }
      if (fin) { yk = 0; sk = 0.5; }
      glass("gy", yk, -0.22, 0.88, 0.32); glass("gs", sk, 0.24, 0.88, 0.32);
      // la bouteille
      if (!fin) {
        if (t < T.plup) bottle("b", 0.0, 0.93, 0.1);
        else if (t < T.err) bottle("b", -0.18, t < T.serv ? 1.0 : 1.08, 0.36, t < T.serv ? 0 : lerpT(T.serv, T.serv + 0.3, 0, -1.9));
        else if (t < T.tien) bottle("b", 0.0, 0.93, 0.1);
        else if (t < T.deux) bottle("b", -0.12, 1.08, 0.36, lerpT(T.tien + 0.2, T.tien + 0.5, 0, 1.9));
        else if (t < T.e1) bottle("b", 0.0, 0.93, 0.1);
        else if (t < T.tour) bottle("b", 0.18, 1.08, 0.36, t < T.msg ? lerpT(T.e1 + 0.2, T.e1 + 0.5, 0, -1.9) : 0);
        else if (t < T.e2) bottle("b", -0.12, 1.08, 0.36, lerpT(T.tour, T.tour + 0.3, 0, 1.9));
        else bottle("b", YX + 0.25, 1.05, 0.75, between(T.ress, T.ress + 1.2) || between(T.serveur + 0.4, T.cuis) || t >= T.tend ? -0.9 : 0, 1.3);
      } else bottle("b", 0.0, 0.93, 0.1);
      // cartes
      if (between(T.si + 0.2, T.plup)) card("vide", bulle("?"), YX + 0.1, 1.75, 0.4, 0.4, 0.4, T.si + 0.2);
      if (between(T.err, T.jap)) card("croix", croix, YX + 0.3, 1.8, 0.5, 0.4, 0.4, T.err);
      if (between(T.autres - 0.1, T.deux)) card("fleche", fleche, 0, 1.75, 0.8, 1.1, 0.57, T.autres - 0.1, 500, 260);
      if (between(T.deux, T.etapes)) card("mains", deuxMains, YX + 0.5, 0.82, 0.7, 0.38, 0.38, T.deux);
      if (between(T.etapes, T.e1)) [["1", "#3f6fb5"], ["2", "#2a8f6a"], ["3", "#c0353a"]].forEach(([n, c], i) => card("num" + n, rond(n, c), -0.48 + i * 0.48, 1.85, 0.5, 0.3, 0.3, T.etapes + 0.15 * i));
      if (between(T.msg, T.e2)) card("bok", bulle("!"), SX - 0.05, 1.7, 0.4, 0.36, 0.36, T.msg);
      // étape 2 : le serveur, puis le cuisinier
      if (between(T.serveur - 0.1, T.e3) && !fin) {
        const k = lerpT(T.serveur - 0.1, T.serveur + 0.5, 0, 1);
        P(SERVEUR, "serveur", 2.2 - 1.0 * k, -1.0, 21, { expr: t < T.cuis ? "wow" : "dazed", mode: "stand", facing: -1, arms: "hold" });
        if (t > T.serveur + 0.6) glass("gsv", lerpT(T.serveur + 0.6, T.cuis, 0.1, 1.0), 1.03, 1.0, -0.7, 1.2);
      }
      if (between(T.cuis - 0.1, T.e3) && !fin) {
        const k = lerpT(T.cuis - 0.1, T.cuis + 0.5, 0, 1);
        P(CHEF, "chef", -2.2 + 1.2 * k, -1.2, 22, { expr: t < T.tend ? "smile" : "grin", mode: "stand", facing: 1, arms: t >= T.tend ? "hold" : undefined, tilt: t >= T.tend ? 20 : 0 });
        if (t >= T.tend) card("mainsC", deuxMains, -0.85, 1.0, -0.8, 0.45, 0.45, T.tend);
      }
    }
    // ===== RUE : étape 3 =====
    if (between(T.e3 - 0.1, T.tokyo - 0.1)) {
      const foule = t >= T.ville;
      P(YUKI, "yuki", RX - 0.4, 0.4, 2, { expr: t < T.pass ? "proud" : "laugh", mode: "stand", facing: 1, arms: "hold" });
      bottle("b", RX - 0.18, 1.05, 0.7, -0.9, 1.3);
      const gens: [number, number][] = [[RX + 0.7, 0.0], [RX + 1.5, -1.0], [RX - 1.3, -1.4], [RX + 0.2, -2.6], [RX - 0.6, -3.8], [RX + 1.2, -4.6], [RX - 1.6, -5.4]];
      gens.forEach(([x, z], i) => { if (i < 2 && t >= T.pass - 0.1 || foule) {
        P(PASSANTS[i % 6], "r" + i, x, z, 40 + i, { expr: foule ? "dazed" : "wow", mode: "stand", facing: x > RX ? -1 : 1, arms: "hold" });
        if (i % 2 === 0) bottle("rb" + i, x + (x > RX ? -0.2 : 0.2), 1.05, z + 0.3, x > RX ? 0.9 : -0.9);
        else glass("rg" + i, 0.9, x + (x > RX ? -0.2 : 0.2), 1.0, z + 0.3);
      } });
      if (t >= T.bus - 0.1) {
        P(CHAUFFEUR, "chauf", RX + 1.7, 0.2, 60, { expr: "grin", mode: "stand", facing: -1, arms: "hold" });
        glass("gch", 1.0, RX + 1.5, 1.0, 0.5);
        card("bus", bus, RX + 0.6, 1.3, -6, 3.0, 1.15, T.bus - 0.1, 600, 240);
      }
    }
    // ===== TOUT LE JAPON =====
    if (between(T.tokyo - 0.1, T.toi)) {
      const boit = t >= T.kp + 0.2;
      [[-1.6, 1.5], [1.6, 1.0], [-0.6, -0.5], [0.8, -1.5], [-1.8, -3], [1.9, -3.4], [0.1, -4.5]].forEach(([dx, z], i) => {
        P(PASSANTS[i % 6], "t" + i, RX + dx, z, 100 + i, { expr: boit ? "laugh" : t >= T.pers ? "flat" : "dazed", mode: "stand", facing: dx > 0 ? -1 : 1, arms: boit ? "up" : "hold", wave: t * 3 + i });
        if (!boit) glass("tg" + i, 1.0, RX + dx + (dx > 0 ? -0.2 : 0.2), 1.0, z + 0.3);
      });
      P(YUKI, "yuki", RX, 3.0, 2, { expr: boit ? "laugh" : t >= T.pers ? "nervous" : "proud", mode: "stand", facing: 1, arms: boit ? "up" : "hold", wave: t * 3 });
      if (!boit) glass("tgy", 1.0, RX + 0.2, 1.0, 3.3);
      if (between(T.cent - 0.1, T.kanpai)) card("cent", chiffre, RX, 2.75, 0.0, 2.6, 0.7, T.cent - 0.1, 700, 200);
      if (t >= T.kp) { card("kanpai", kanpai, RX, 2.6, 0.5, 1.6, 1.15, T.kp, 500, 340); if (t < T.kp + 0.8) api.card({ key: "burst" + Math.floor((t - T.kp) * 10), w: 500, h: 500, draw: (p) => fxBurst(p, ((t - T.kp) % 0.8) / 0.8), x: RX, y: 2.4, z: 0.3, W: 2.2, H: 2.2 }); }
    }
    // ===== FIN =====
    if (between(T.toi, T.surtout - 0.1)) {
      P(YUKI, "yuki", RX, 3.2, 2, { expr: t < T.abo ? "grin" : "laugh", mode: "stand", arms: t >= T.abo ? "up" : "point", wave: t >= T.abo ? t * 3 : undefined });
      if (t < T.abo) [["1", "#3f6fb5"], ["2", "#2a8f6a"], ["3", "#c0353a"]].forEach(([n, c], i) => card("n" + n, rond(n, c), RX - 0.5 + i * 0.5, 2.12, 3.0, 0.22, 0.26, T.toi + 0.15 * i));
    }
  };
};

export const OSHAKU: ShortDef = {
  id: "Oshaku", frames: END, shots: SHOTS, words: words as any, audio: "oshaku/mix.wav",
  moods: { rue, dedans, interdit, soir }, sun: [0.5, 0.8, 0.5], build,
  light: [
    { f: 0, mood: "dedans" }, { f: F(T.err), mood: "interdit", dur: 5 }, { f: F(T.jap), mood: "dedans", dur: 10 },
    { f: F(T.e3 - 0.08), mood: "rue" }, { f: F(T.tokyo - 0.08), mood: "soir" }, { f: F(T.toi - 0.08), mood: "rue", dur: 10 },
    { f: F(T.surtout - 0.08), mood: "dedans" },
  ],
  titles: [
    { a: 0, b: F(T.err), txt: "TON VERRE\nEST VIDE…", size: 104 },
    { a: F(T.err), b: F(T.jap - 0.1), txt: "ERREUR !", col: "rouge" },
    { a: F(T.jap), b: F(T.etapes - 0.1), txt: "LA VRAIE RÈGLE", col: "vert" },
    { a: F(T.etapes), b: F(T.e1), txt: "3 ÉTAPES" },
    { a: F(T.e1), b: F(T.e1 + 2.2), txt: "ÉTAPE 1" },
    { a: F(T.e2), b: F(T.e2 + 2.2), txt: "ÉTAPE 2" },
    { a: F(T.e3), b: F(T.e3 + 2.2), txt: "ÉTAPE 3" },
    { a: F(T.tokyo), b: F(T.kanpai), txt: "TOUT LE JAPON\nTIENT UN VERRE", size: 92 },
    { a: F(T.kp), b: F(T.toi - 0.1), txt: "KANPAÏ !", col: "rouge" },
    { a: F(T.toi), b: F(T.abo), txt: "1, 2 OU 3 ?" },
    { a: F(T.abo), b: F(T.surtout), txt: "ABONNE-TOI !", col: "rouge" },
  ],
};
