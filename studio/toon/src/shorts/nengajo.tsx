// NipponFlash — « Si tu veux souhaiter la bonne année au Japon » (nengajō) : format TUTO ABSURDE en 3 étapes, moteur toon, mode gratuit.
// Voix : studio/stories/nengajo.py (OmniVoice) ; fait réel et sources dans ce même .py. Lieux : CUISINE (origine), RUE + POSTE (x = 40).
import * as THREE from "three";
import { ShortDef, Shot, Stage, FPS, sayer, ss, pop, ramp, mix, Mood } from "../moteur/engine";
import { Batch, box, cyl, ctex, mat, glow } from "../moteur/geo";
import { LIGHTS } from "../moteur/look/lights";
import { YUKI, SALARYMAN, Pen, INK, fxBurst, Outfit, SKINS, mix as cmix } from "../moteur/toon";
import { GRADES } from "../moteur/look/grade";
import words from "./nengajo-words.json";

const say = sayer(words as any);
const F = (t: number) => Math.round(t * FPS);
const T = {
  si: say("Si tu"), plup: say("la plupart"), emo: say("Un petit"), err: say("Mais c'est une"), perd: say("Ton message"),
  jap: say("Au Japon, on"), poste: say("On les poste"), livre: say("Et la poste"), meme: say("Meme jour"), etapes: say("Donc, il y a"),
  e1: say("Premierement"), fam: say("Ta famille"), amis: say("Tes amis"), prof: say("Ton professeur"),
  e2: say("Deuxiemement"), vend: say("Le vendeur"), chauf: say("Le chauffeur"), chat: say("Le chat"), pig: say("Le pigeon"), table: say("Ta table"),
  e3: say("Troisiemement"), hab: say("Une carte par"), cent: say("120"), fact: say("Le facteur"), cam: say("Puis en"),
  ciel: say("Le 1er janvier, les"), repond: say("Et tout le"), boite: say("Ta boite"),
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
const FACTEUR: Outfit = { jacket: "#3a5fb0", pants: "#2a3550", boots: INK, hat: "cap", cap: "#c0353a", skin: SKINS[1] } as Outfit;

// ---------------- ambiances ----------------
const D = LIGHTS.day;
const jour: Mood = { L: { ...D }, sat: 1.12 };
const interdit: Mood = { L: { ...D, lit: [1.45, 0.82, 0.78], shade: [0.34, 0.16, 0.2], lift: [0.08, 0.03, 0.05], sideK: 0.8, fogNear: 30, fogFar: 120, fog: "#5a1e28", charTint: [1.0, 0.8, 0.78], charShade: 0.8, sideTint: [1.0, 0.75, 0.75] }, sat: 1.15, sky: ["#7a2030", "#6a1c2a", "#561624", "#44121e", "#300c16"], grade: GRADES.golden };
const soir: Mood = { L: { ...D, lit: [1.5, 1.15, 0.9], shade: [0.4, 0.3, 0.42], lift: [0.07, 0.04, 0.08], fog: "#f0b890", fogNear: 40, fogFar: 160 }, sat: 1.2, sky: ["#ffb070", "#ff9a6a", "#e07a7a", "#9a5a8a", "#4a3a6a"], grade: GRADES.golden };

// ---------------- plans ----------------
const RX = 40;
const shot = (a: number, b: number, s: Omit<Shot, "a" | "b">): Shot => ({ a, b, ...s });
const large = { pos: [0, 1.5, 5.6] as [number, number, number], look: [0, 1.25, -0.5] as [number, number, number], fov: 46 };
const yukiP = (x: number) => ({ pos: [x, 1.4, 3.2] as [number, number, number], look: [x, 1.25, 0] as [number, number, number], fov: 44 });
const rueP = { pos: [RX, 1.8, 8.0] as [number, number, number], look: [RX, 1.9, -1] as [number, number, number], fov: 50 };
const SHOTS: Shot[] = [
  // intro : Yuki envoie un message
  shot(0, F(T.err - 0.08), { from: { ...large, pos: [0.1, 1.5, 6.0] }, to: { ...large, pos: [0.05, 1.45, 5.0], fov: 45 }, blur: 3, focus: [0, 1.2, 0.6] }),
  shot(F(T.err - 0.08), F(T.jap - 0.08), { from: yukiP(0.15), to: { ...yukiP(0.15), pos: [0.15, 1.4, 2.8], fov: 43 }, glide: 10, blur: 5, kicks: [F(T.err) + 3] }),
  // la vraie règle
  shot(F(T.jap - 0.08), F(T.etapes - 0.08), { from: { ...large, pos: [0.3, 1.55, 5.6] }, to: { ...large, pos: [0.2, 1.5, 4.9] }, glide: 14, blur: 3 }),
  shot(F(T.etapes - 0.08), F(T.e1 - 0.08), { from: large, to: { ...large, pos: [0, 1.5, 4.9] }, glide: 12, blur: 3 }),
  // étape 1
  shot(F(T.e1 - 0.08), F(T.e2 - 0.08), { from: { ...large, pos: [0, 1.55, 5.0] }, to: { ...large, pos: [0, 1.5, 4.3] }, glide: 12, blur: 4 }),
  // étape 2
  shot(F(T.e2 - 0.08), F(T.table - 0.08), { from: { ...large, pos: [0.1, 1.6, 5.4] }, to: { ...large, pos: [0.05, 1.55, 4.7] }, glide: 12, blur: 3 }),
  shot(F(T.table - 0.08), F(T.e3 - 0.08), { from: { ...large, pos: [0, 1.7, 4.6], look: [0, 1.0, 0.5] }, to: { ...large, pos: [0, 1.75, 4.1], look: [0, 1.0, 0.5] }, glide: 12, blur: 3, kicks: [F(T.table) + 12] }),
  // étape 3 : la rue et la poste
  shot(F(T.e3 - 0.08), F(T.fact - 0.08), { from: rueP, to: { ...rueP, pos: [RX, 1.75, 7.0] }, blur: 2 }),
  shot(F(T.fact - 0.08), F(T.ciel - 0.08), { from: { ...rueP, pos: [RX + 0.4, 2.0, 9.0], fov: 52 }, to: { ...rueP, pos: [RX + 0.2, 1.9, 8.0], fov: 50 }, glide: 12, blur: 2 }),
  // les cartes tombent du ciel, la boîte explose
  shot(F(T.ciel - 0.08), F(T.toi - 0.08), { from: { pos: [RX, 2.2, 9.6], look: [RX, 2.2, -1], fov: 50 }, to: { pos: [RX, 2.0, 8.2], look: [RX, 1.9, -1], fov: 48 }, blur: 2, kicks: [F(T.boite) + 18] }),
  // fin
  shot(F(T.toi - 0.08), F(T.surtout - 0.08), { from: { pos: [RX + 0.25, 1.55, 6.6], look: [RX, 1.6, 3.2], fov: 42 }, to: { pos: [RX + 0.15, 1.55, 6.1], look: [RX, 1.62, 3.2], fov: 40 }, glide: 12, blur: 5 }),
  shot(F(T.surtout - 0.08), END, { from: { ...large, pos: [0.05, 1.45, 5.0], fov: 45 }, to: { ...large, pos: [0.1, 1.5, 6.0], fov: 46 }, glide: 12, blur: 3, focus: [0, 1.2, 0.6] }),
];

// ---------------- textures ----------------
const sol = (k: string, a: string, b: string) => ctex("sol" + k, 512, 512, (g, r) => { g.fillStyle = b; g.fillRect(0, 0, 512, 512); for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = [a, cmix(a, b, 0.15), cmix(a, "#ffffff", 0.08)][Math.floor(r() * 3)]; g.fillRect(x * 128 + 3, y * 128 + 3, 122, 122); } });
const parquet = () => ctex("parquet", 512, 512, (g, r) => { g.fillStyle = "#b07a4a"; g.fillRect(0, 0, 512, 512); for (let y = 0; y < 8; y++) { g.fillStyle = ["#a06a3c", "#bb8656", "#98633a"][Math.floor(r() * 3)]; g.fillRect(0, y * 64 + 2, 512, 60); } });
const vertSign = (k: string, txt: string, bg: string) => ctex("vs" + k, 128, 512, (g) => {
  g.fillStyle = INK; g.fillRect(0, 0, 128, 512); g.fillStyle = bg; g.fillRect(8, 8, 112, 496); g.fillStyle = "#fff6e0"; g.textAlign = "center"; g.textBaseline = "middle";
  g.font = '900 84px "Noto Sans CJK JP","Noto Sans CJK TC",sans-serif'; [...txt].forEach((c, i) => g.fillText(c, 64, 70 + i * 112));
});

// ---------------- dessins 2D ----------------
const JP = '"Noto Sans CJK JP",sans-serif';
const txt = (p: Pen, s: string, x: number, y: number, size: number, col = "#fff", font = '"Arial Black",sans-serif') => { const g = p.g; g.fillStyle = col; g.textAlign = "center"; g.textBaseline = "middle"; g.font = `900 ${size}px ${font}`; g.fillText(s, x, y); };
const rond = (n: string, col: string) => (p: Pen) => { p.ell(150, 150, 130, 130, col, 12); txt(p, n, 150, 160, 170); };
const croix = (p: Pen) => { p.line([[40, 40], [260, 260]], "#ff4a4a", 40); p.line([[260, 40], [40, 260]], "#ff4a4a", 40); };
// téléphone avec un message — toile 200 x 360
const tel = (p: Pen) => { p.poly([[20, 10], [180, 10], [180, 350], [20, 350]], "#2a2f3a", 9); p.poly([[34, 40], [166, 40], [166, 310], [34, 310]], "#e8f4ff", 0); p.poly([[50, 120], [150, 120], [150, 200], [50, 200]], "#7dd3fc", 5); p.ell(100, 160, 26, 26, "#ffd54a", 5); p.ell(91, 154, 4, 5, INK, 0); p.ell(109, 154, 4, 5, INK, 0); p.stroke([[88, 168], [100, 176], [112, 168]], 4, INK); };
// petites bulles de messages — toile 160 x 100
const bulleMsg = (c: string) => (p: Pen) => { p.poly([[10, 10], [150, 10], [150, 70], [50, 70], [25, 92], [30, 70], [10, 70]], c, 6); for (let i = 0; i < 2; i++) p.stroke([[28, 30 + i * 20], [128 - i * 30, 30 + i * 20]], 6, "#ffffff"); };
// carte nengajō — toile 240 x 360
const nenga = (p: Pen) => {
  p.poly([[14, 14], [226, 14], [226, 346], [14, 346]], "#fffaf0", 8);
  p.ell(120, 92, 56, 56, "#e0482a", 0);
  txt(p, "謹賀", 120, 70, 38, "#fff", JP); txt(p, "新年", 120, 114, 38, "#fff", JP);
  p.ell(120, 220, 52, 40, "#f4efe4", 6); p.ell(120, 200, 26, 22, "#f4efe4", 5); p.ell(110, 198, 3, 4, INK, 0); p.ell(130, 198, 3, 4, INK, 0);
  txt(p, "2027", 120, 300, 40, "#c0353a");
};
// calendrier — toile 240 x 280
const cal = (j: string, m: string, col: string) => (p: Pen) => { p.poly([[14, 30], [226, 30], [226, 266], [14, 266]], "#fffaf0", 8); p.poly([[14, 30], [226, 30], [226, 96], [14, 96]], col, 0); for (const x of [70, 170]) p.ell(x, 30, 10, 18, "#888", 4); txt(p, m, 120, 64, 40); txt(p, j, 120, 182, 110, INK); };
// horloge 7 h — toile 240 x 240
const horloge = (p: Pen) => { p.ell(120, 120, 104, 104, "#fffaf0", 9); p.line([[120, 120], [120, 52]], INK, 9); p.line([[120, 120], [82, 152]], INK, 11); p.ell(120, 120, 8, 8, INK, 0); txt(p, "7:00", 120, 186, 30, "#c0353a"); };
// étiquette — toile 360 x 140
const etiq = (s: string, col: string) => (p: Pen) => { p.poly([[10, 14], [350, 14], [350, 126], [10, 126]], col, 8); txt(p, s, 180, 74, s.length > 8 ? 40 : 52); };
// chat — toile 220 x 220
const chatD = (p: Pen) => { p.poly([[40, 80], [62, 20], [96, 64], [124, 64], [158, 20], [180, 80]], "#e8a24a", 8); p.ell(110, 120, 82, 72, "#e8a24a", 9); for (const s of [-1, 1]) { p.ell(110 + s * 30, 110, 10, 14, INK, 0); p.stroke([[110 + s * 40, 140], [110 + s * 80, 132]], 4, INK); } p.stroke([[100, 145], [110, 152], [120, 145]], 5, INK); p.ell(110, 136, 7, 5, "#e05a6a", 0); };
// pigeon — toile 220 x 220
const pigeon = (p: Pen) => { p.ell(110, 130, 80, 56, "#8a93a8", 9); p.ell(162, 84, 34, 32, "#8a93a8", 8); p.poly([[190, 82], [212, 90], [190, 96]], "#f0a21e", 4); p.ell(168, 78, 6, 7, INK, 0); p.poly([[40, 120], [10, 100], [30, 150]], "#6a7388", 6); p.ell(150, 112, 18, 10, "#7dc8a0", 0); };
// pile de cartes (n = 0..1) — toile 400 x 300
const pile = (n: number) => (p: Pen) => {
  const k = Math.max(1, Math.round(n * 14));
  for (let i = 0; i < k; i++) { const x = 200 + Math.sin(i * 2.3) * (40 + n * 110), y = 270 - (i % 7) * 18 - Math.floor(i / 7) * 36, r = Math.sin(i * 1.7) * 0.4; const c = Math.cos(r), s = Math.sin(r); const P = (a: number, b: number): [number, number] => [x + a * c - b * s, y + a * s + b * c]; p.poly([P(-50, -32), P(50, -32), P(50, 32), P(-50, 32)], "#fffaf0", 5); p.ell(x - 22 * c, y - 22 * s, 10, 10, "#e0482a", 0); }
};
const grosChiffre = (p: Pen) => { p.poly([[10, 20], [690, 20], [690, 200], [10, 200]], "#fffaf0", 10); txt(p, "120 000 000", 350, 112, 96, "#c0353a"); };
// vélo du facteur — toile 360 x 220
const velo = (p: Pen) => { for (const x of [70, 290]) { p.ell(x, 160, 55, 55, "#2a2f3a", 9); p.ell(x, 160, 40, 40, "#e8f4ff", 0); } p.stroke([[70, 160], [160, 90], [290, 160], [180, 160], [70, 160]], 9, "#c0353a"); p.stroke([[160, 90], [180, 160]], 9, "#c0353a"); p.poly([[200, 40], [300, 40], [300, 110], [200, 110]], "#c0353a", 7); txt(p, "〒", 250, 78, 54, "#fff", JP); };
// camion de la poste — toile 600 x 260
const camion = (p: Pen) => {
  p.poly([[20, 30], [420, 30], [420, 200], [20, 200]], "#c0353a", 10); txt(p, "〒", 220, 118, 110, "#fff", JP);
  p.poly([[420, 80], [530, 80], [580, 140], [580, 200], [420, 200]], "#f6f1e0", 10); p.poly([[440, 96], [520, 96], [555, 138], [440, 138]], "#7dd3fc", 6);
  for (const x of [110, 470]) p.ell(x, 214, 34, 34, "#3a3f4b", 8);
};
const bulle = (s: string) => (p: Pen) => { p.ell(150, 130, 135, 100, "#ffffff", 10); p.poly([[120, 215], [90, 285], [170, 222]], "#ffffff", 0); txt(p, s, 150, 138, 110, INK); };
// mini-carte qui tombe — toile 160 x 110
const mini = (p: Pen) => { p.poly([[8, 8], [152, 8], [152, 102], [8, 102]], "#fffaf0", 6); p.ell(50, 55, 22, 22, "#e0482a", 0); p.stroke([[86, 40], [136, 40]], 5, "#aaa"); p.stroke([[86, 62], [136, 62]], 5, "#aaa"); };

// ---------------- monde ----------------
const build = (root: THREE.Group) => {
  const b = new Batch(), nc = new Batch();
  // ===== CUISINE (origine) =====
  nc.add(box(0, -0.2, -2, 12, 0.2, 16), mat("parquet", () => ({ map: parquet() })));
  b.add(box(0, 0, -2.6, 12, 4.2, 0.2), mat("murC", { color: "#f3e3c6" }));
  b.add(box(0, 0, -2.45, 12, 0.9, 0.1), mat("plinthe", { color: "#c9a77a" }));
  // fenêtre (ciel d'hiver)
  b.add(box(-1.9, 1.3, -2.48, 1.7, 1.4, 0.06), mat("cadre", { color: "#ffffff" }));
  nc.add(box(-1.9, 1.38, -2.42, 1.5, 1.24, 0.03), glow("vitre", "#bfe3ff", 0.9));
  b.add(box(-1.9, 1.98, -2.38, 0.06, 0.06, 0.04), mat("cadre", { color: "#ffffff" }));
  // placard et frigo
  b.add(box(2.2, 0, -2.2, 1.4, 0.95, 0.6), mat("meuble", { color: "#9bc4d6" }));
  b.add(box(2.2, 0.95, -2.2, 1.5, 0.06, 0.65), mat("plan", { color: "#e8e0d0" }));
  b.add(box(3.4, 0, -2.2, 0.8, 1.9, 0.6), mat("frigo", { color: "#f8f8f8" }));
  // kadomatsu (décor du Nouvel An) près du mur
  for (const dx of [-0.08, 0.08, 0]) b.add(cyl(-3.2 + dx, 0.35, -2.1 + (dx === 0 ? 0.08 : 0), 0.06, 0.9 + (dx === 0 ? 0.25 : 0), 8), mat("bambou", { color: "#6aa84f" }));
  b.add(cyl(-3.2, 0, -2.05, 0.25, 0.4, 12), mat("pot", { color: "#c9a35a" }));
  // la table (devant Yuki)
  b.add(box(0, 0.72, 0.95, 2.0, 0.08, 0.8), mat("table", { color: "#d9a56a" }));
  for (const sx of [-0.9, 0.9]) for (const sz of [0.65, 1.25]) b.add(box(sx, 0, sz, 0.08, 0.72, 0.08), mat("pied", { color: "#a8743e" }));
  // ===== RUE (x = 40) =====
  nc.add(box(RX, -0.2, -10, 30, 0.2, 60, 3), mat("pave", () => ({ map: sol("p", "#d9cdb8", "#8f8676") })));
  nc.add(box(RX, -0.18, -10, 3.2, 0.2, 60), mat("route", () => ({ map: sol("r", "#8a8f98", "#5a5f68") })));
  const murs = ["#f2c6a0", "#bfe0c4", "#fff0b8", "#c9dcff", "#f7c8d0", "#e3d0ff"];
  const signes: [string, string][] = [["郵便", "#c0353a"], ["寿司", "#1f6fb2"], ["本屋", "#2a8f6a"], ["喫茶", "#b5417a"], ["居酒屋", "#e08a1e"], ["郵便", "#3a5fb0"]];
  for (const s of [-1, 1]) for (let i = 0; i < 6; i++) {
    const z = 6 - i * 5.2, h = 4.2 + ((i * 7 + (s > 0 ? 3 : 0)) % 4) * 0.6, x = RX + s * 5.2, c = murs[(i + (s > 0 ? 2 : 0)) % 6];
    b.add(box(x, 0, z, 3.2, h, 4.8), mat("m" + c, { color: c }));
    b.add(box(x, h, z, 3.8, 0.3, 5.3), mat("toitr", { color: "#3a3f4b" }));
    nc.add(box(x - s * 1.62, 0.1, z, 0.06, 2.0, 2.2), mat("vitrine", { color: "#7fb3d1" }));
    b.add(box(x - s * 1.7, 2.3, z, 0.5, 0.06, 3.6), mat("auvent" + (i % 2), { color: i % 2 ? "#c0353a" : "#2e6e8e" }));
    const [t, bg] = signes[(i + (s > 0 ? 3 : 0)) % 6]; const sn = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.8, 0.45), new THREE.MeshBasicMaterial({ map: vertSign(t + i + s, t, bg), fog: false })); sn.position.set(x - s * 1.9, 3.4, z + 1.6); sn.rotation.y = Math.PI / 2; root.add(sn);
  }
  // la boîte aux lettres rouge (à droite de Yuki)
  b.add(cyl(RX + 1.3, 0, 0.3, 0.32, 1.25, 18), mat("boite", { color: "#d8322a" }));
  b.add(cyl(RX + 1.3, 1.25, 0.3, 0.38, 0.12, 18), mat("boiteT", { color: "#b02820" }));
  nc.add(box(RX + 1.3, 0.95, 0.63, 0.34, 0.07, 0.02), mat("fente", { color: "#2a1a14" }));
  b.build(root); nc.build(root, false);

  // ---------------- mise en scène ----------------
  return (t: number, f: number, api: Stage, s: Shot) => {
    const between = (a: number, c: number) => t >= a && t < c;
    const lerpT = (a: number, c: number, v0: number, v1: number) => mix(v0, v1, ss(ramp(t, a, c)));
    const P = (o: Outfit, key: string, x: number, z: number, seed: number, front: any, y = 0) => api.person({ o, okey: key, x, y, z, seed, view: "front", front });
    const card = (key: string, draw: (p: Pen) => void, x: number, y: number, z: number, W: number, H: number, t0: number, w = 300, h = 300, roll = 0) => {
      const k = pop(ramp(t, t0, t0 + 0.3)); if (k > 0) api.card({ key, w, h, draw, x, y, z, W: W * k, H: H * k, roll });
    };

    // ===== CUISINE =====
    const aCuisine = t < T.e3 - 0.1 || t >= T.surtout - 0.1;
    if (aCuisine) {
      const fin = t >= T.surtout - 0.1;
      const yExpr = fin ? "smile" : t < T.plup ? "smile" : t < T.err ? "grin" : t < T.perd ? "shock" : t < T.jap ? "sad" : t < T.poste ? "wow" : t < T.etapes ? "proud" : t < T.e1 ? "smile" : t < T.e2 ? "proud" : t < T.chat ? "sly" : t < T.table ? "laugh" : "nervous";
      const ecrit = !fin && (between(T.e1, T.e2) || between(T.e2 + 0.3, T.table));
      P(YUKI, "yuki", 0, 0.2, 2, { expr: yExpr, mode: "stand", facing: 0, arms: ecrit ? "rub" : "hold", wave: ecrit ? t * 4 : undefined });
      // téléphone (intro et dernier plan)
      if (fin || t < T.perd + 1.2) card("tel", tel, 0.02, 1.05, 0.5, 0.2, 0.36, fin ? T.surtout - 0.1 : 0, 200, 360);
      if (!fin && between(T.emo, T.err)) card("emo", bulleMsg("#2a8f6a"), 0.35, 1.5, 0.6, 0.3, 0.19, T.emo, 160, 100);
      if (!fin && between(T.err, T.jap)) card("croix", croix, 0.5, 1.85, 0.8, 0.36, 0.36, T.err);
      // mille messages qui tourbillonnent
      if (!fin && between(T.perd, T.jap)) for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283 + (t - T.perd) * 2.2, r = 0.45 + (i % 3) * 0.18; card("msg" + (i % 3), bulleMsg(["#2a8f6a", "#3f6fb5", "#c25a7a"][i % 3]), Math.cos(a) * r, 1.3 + Math.sin(a) * r * 0.7, 0.7 + (i % 3) * 0.02, 0.22, 0.14, T.perd + i * 0.05, 160, 100); }
      // la vraie règle : carte nengajō, calendriers, horloge
      if (!fin && between(T.jap, T.poste)) card("nenga", nenga, 0.02, 1.05, 0.55, 0.42, 0.63, T.jap, 240, 360);
      if (!fin && between(T.poste, T.livre)) { card("nenga", nenga, -0.45, 1.6, 0.6, 0.36, 0.54, T.poste - 0.3, 240, 360); card("c25", cal("25", "DÉC", "#2a8f6a"), 0.45, 1.75, 0.6, 0.42, 0.49, T.poste + 0.3, 240, 280); }
      if (!fin && between(T.livre, T.meme)) card("c1", cal("1", "JANV", "#c0353a"), 0.45, 1.75, 0.6, 0.42, 0.49, T.livre + 0.4, 240, 280);
      if (!fin && between(T.meme, T.etapes)) { card("c1", cal("1", "JANV", "#c0353a"), -0.5, 1.8, 0.6, 0.36, 0.42, T.meme - 0.4, 240, 280); card("horl", horloge, 0.5, 1.8, 0.6, 0.4, 0.4, T.meme + 0.4, 240, 240); }
      if (!fin && between(T.etapes, T.e1)) [["1", "#3f6fb5"], ["2", "#2a8f6a"], ["3", "#c0353a"]].forEach(([n, c], i) => card("num" + n, rond(n, c), -0.5 + i * 0.5, 2.0, 0.6, 0.3, 0.3, T.etapes + 0.15 * i));
      // étape 1 : famille, amis, professeur
      if (!fin && between(T.e1, T.e2)) {
        if (t >= T.fam) card("efam", etiq("FAMILLE", "#3f6fb5"), -0.45, 1.95, 0.6, 0.42, 0.16, T.fam, 360, 140);
        if (t >= T.amis) card("eamis", etiq("AMIS", "#2a8f6a"), 0.45, 1.75, 0.6, 0.36, 0.14, T.amis, 360, 140);
        if (t >= T.prof) card("eprof", etiq("PROF", "#c25a7a"), 0, 2.2, 0.6, 0.36, 0.14, T.prof, 360, 140);
      }
      // étape 2 : tout le monde
      if (!fin && between(T.e2, T.table)) {
        if (t >= T.vend) card("evend", etiq("KONBINI", "#e08a1e"), -0.7, 2.15, 0.6, 0.5, 0.19, T.vend, 360, 140);
        if (t >= T.chauf) card("ebus", etiq("BUS", "#2e6e8e"), 0.7, 2.15, 0.6, 0.4, 0.16, T.chauf, 360, 140);
        if (t >= T.chat) card("chat", chatD, -0.75, 1.45, 0.7, 0.36, 0.36, T.chat, 220, 220);
        if (t >= T.pig) card("pig", pigeon, 0.75, 1.45, 0.7, 0.36, 0.36, T.pig, 220, 220);
      }
      // la pile de cartes sur la table
      const n = fin ? 0 : t < T.e1 ? 0 : t < T.e2 ? lerpT(T.e1, T.e2, 0.05, 0.25) : t < T.table ? lerpT(T.e2, T.table, 0.25, 0.6) : lerpT(T.table, T.table + 0.8, 0.6, 1);
      if (n > 0) { const q = Math.round(n * 14) / 14; api.card({ key: "pile" + q, w: 400, h: 300, draw: pile(q), x: 0, y: 0.76 + 0.2 + q * 0.32, z: 1.05, W: 0.9 + q * 1.0, H: (0.9 + q * 1.0) * 0.75 }); }
      if (!fin && t >= T.table) for (let i = 0; i < 8; i++) { const u = ((t - T.table) * 0.8 + i / 8) % 1; api.card({ key: "mini", w: 160, h: 110, draw: mini, x: -1.2 + i * 0.34, y: 2.6 - u * 1.8, z: 1.2, W: 0.2, H: 0.14, roll: Math.sin(t * 3 + i) * 0.5 }); }
    }
    // ===== RUE : étape 3 =====
    if (between(T.e3 - 0.1, T.toi)) {
      const explose = t >= T.boite + 0.5;
      const yExpr = t < T.cent ? "proud" : t < T.fact ? "wow" : t < T.ciel ? "grin" : t < T.repond ? "laugh" : t < T.boite ? "wow" : "shock";
      P(YUKI, "yuki", RX - 0.5, 0.6, 2, { expr: yExpr, mode: "stand", facing: 1, arms: t < T.fact ? "point" : t < T.boite ? "up" : "cheeks", wave: t * 3 });
      if (between(T.hab, T.fact)) card("cent", grosChiffre, RX, 2.9, 0.4, 2.0, 0.63, T.cent - 0.1, 700, 220);
      // le facteur : à vélo, puis le camion
      if (between(T.fact - 0.1, T.ciel)) {
        const k = ramp(t, T.fact - 0.1, T.cam);
        const fx = mix(RX - 3.5, RX + 0.6, ss(k));
        P(FACTEUR, "fact", fx, 1.2, 60, { expr: "grin", mode: "stroll", phase: t * 2, facing: 1 });
        api.card({ key: "velo", w: 360, h: 220, draw: velo, x: fx, y: 0.32, z: 1.35, W: 0.95, H: 0.58 });
        if (t >= T.cam) { const kk = ramp(t, T.cam - 0.1, T.cam + 0.8); api.card({ key: "camion", w: 600, h: 260, draw: camion, x: mix(RX - 4.5, RX + 0.2, ss(kk)), y: 0.85, z: -1.2, W: 2.6, H: 1.13 }); }
      }
      // passants qui regardent
      if (t >= T.ciel - 0.1) [[RX + 2.2, -1.6], [RX - 2.0, -1.8], [RX + 0.6, -3.0], [RX - 0.9, -4.2]].forEach(([x, z], i) => P(PASSANTS[i], "r" + i, x, z, 40 + i, { expr: t >= T.boite ? "shock" : "wow", mode: "stand", facing: x > RX ? -1 : 1, arms: "up", wave: t * 3 + i }));
      // pluie de cartes
      if (t >= T.ciel) for (let i = 0; i < 22; i++) { const u = ((t - T.ciel) * 0.55 + (i * 0.37) % 1) % 1; api.card({ key: "mini", w: 160, h: 110, draw: mini, x: RX - 3.2 + (i * 1.37) % 6.4, y: 6.0 - u * 6.2, z: -2.5 + (i % 5) * 0.9, W: 0.34, H: 0.23, roll: Math.sin(t * 2.5 + i) * 0.7 }); }
      // la boîte aux lettres explose
      if (t >= T.boite) { const ts = t - T.boite - 0.5; if (ts >= 0 && ts < 1.4) api.card({ key: "burst" + Math.floor(ts * 10), w: 500, h: 500, draw: (p) => fxBurst(p, ts / 1.4), x: RX + 1.3, y: 1.3, z: 0.9, W: 2.2, H: 2.2 }); }
      if (explose) for (let i = 0; i < 10; i++) { const u = Math.min(1, (t - T.boite - 0.5) * 1.4), a = -1.4 + i * 0.32; api.card({ key: "mini", w: 160, h: 110, draw: mini, x: RX + 1.3 + Math.cos(a) * u * (1 + (i % 3) * 0.4), y: 1.3 + Math.sin(-a) * 0.2 + u * (1.2 - (i % 4) * 0.25) - u * u * 0.6, z: 0.8, W: 0.3, H: 0.2, roll: u * (i % 2 ? 5 : -5) }); }
      if (t >= T.boite + 0.6) card("boum", bulle("!!!"), RX + 0.5, 2.5, 1.2, 0.8, 0.6, T.boite + 0.6);
    }
    // ===== FIN =====
    if (between(T.toi, T.surtout - 0.1)) {
      P(YUKI, "yuki", RX, 3.2, 2, { expr: t < T.abo ? "grin" : "laugh", mode: "stand", arms: t >= T.abo ? "up" : "point", wave: t >= T.abo ? t * 3 : undefined });
      if (t < T.abo) [["1", "#3f6fb5"], ["2", "#2a8f6a"], ["3", "#c0353a"]].forEach(([n, c], i) => card("n" + n, rond(n, c), RX - 0.5 + i * 0.5, 2.12, 3.0, 0.22, 0.26, T.toi + 0.15 * i));
    }
  };
};

export const NENGAJO: ShortDef = {
  id: "Nengajo", frames: END, shots: SHOTS, words: words as any, audio: "nengajo/mix.wav",
  moods: { jour, interdit, soir }, sun: [0.5, 0.8, 0.5], build,
  light: [
    { f: 0, mood: "jour" }, { f: F(T.err), mood: "interdit", dur: 5 }, { f: F(T.jap), mood: "jour", dur: 10 },
    { f: F(T.ciel - 0.08), mood: "soir" }, { f: F(T.toi - 0.08), mood: "jour", dur: 10 },
  ],
  titles: [
    { a: 0, b: F(T.err), txt: "LA BONNE ANNÉE\nAU JAPON", size: 96 },
    { a: F(T.err), b: F(T.jap - 0.1), txt: "ERREUR !", col: "rouge" },
    { a: F(T.jap), b: F(T.etapes - 0.1), txt: "LA VRAIE RÈGLE", col: "vert" },
    { a: F(T.etapes), b: F(T.e1), txt: "3 ÉTAPES" },
    { a: F(T.e1), b: F(T.e1 + 2.2), txt: "ÉTAPE 1" },
    { a: F(T.e2), b: F(T.e2 + 2.2), txt: "ÉTAPE 2" },
    { a: F(T.e3), b: F(T.e3 + 2.2), txt: "ÉTAPE 3" },
    { a: F(T.ciel), b: F(T.boite), txt: "IL PLEUT\nDES CARTES", size: 96 },
    { a: F(T.boite), b: F(T.toi - 0.1), txt: "BOUM !", col: "rouge" },
    { a: F(T.toi), b: F(T.abo), txt: "1, 2 OU 3 ?" },
    { a: F(T.abo), b: F(T.surtout), txt: "ABONNE-TOI !", col: "rouge" },
  ],
};
