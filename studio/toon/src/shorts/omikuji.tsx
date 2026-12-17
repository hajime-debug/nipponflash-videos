// NipponFlash — « Si tu tires malchance au sanctuaire » (omikuji) : format TUTO ABSURDE en 3 étapes, moteur toon, mode gratuit.
// Voix : studio/stories/omikuji.py (OmniVoice) ; fait réel et sources dans ce même .py. Lieux : SANCTUAIRE (origine), RUE (x = 40).
import * as THREE from "three";
import { ShortDef, Shot, Stage, FPS, sayer, ss, pop, ramp, mix, Mood } from "../moteur/engine";
import { Batch, box, cyl, ctex, mat, glow } from "../moteur/geo";
import { LIGHTS } from "../moteur/look/lights";
import { YUKI, SALARYMAN, Pen, INK, fxBurst, Outfit, SKINS, mix as cmix } from "../moteur/toon";
import { GRADES } from "../moteur/look/grade";
import words from "./omikuji-words.json";

const say = sayer(words as any);
const F = (t: number) => Math.round(t * FPS);
const T = {
  si: say("Si tu"), plup: say("la plupart"), jet: say("Et ils le"), err: say("Mais c'est une"), suit: say("Ta malchance"),
  jap: say("Au Japon, ce"), mauv: say("Si la prediction"), att: say("On l'attache"), reste: say("Comme ca"), etapes: say("Donc, il y a"),
  e1: say("Premierement"), serre: say("Bien serre"), dbl: say("Double"), tpl: say("Triple"), tire: say("La malchance tire"),
  e2: say("Deuxiemement"), reveil: say("Ton reveil"), para: say("parapluie"), lettre: say("La lettre"), bull: say("bulletin"), plier: say("La corde du"),
  e3: say("Troisiemement"), pass: say("Les passants"), fact: say("Le facteur"), bus: say("Le bus passe"), tour: say("Puis la corde"),
  bientot: say("Bientot"), cadeau: say("cadeau"), plus: say("Plus aucune"), seul: say("Seulement"),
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
const FACTEUR: Outfit = { jacket: "#c0353a", pants: "#2a3550", boots: INK, hat: "cap", cap: "#c0353a", skin: SKINS[1] } as Outfit;

// ---------------- ambiances ----------------
const D = LIGHTS.day;
const jour: Mood = { L: { ...D }, sat: 1.12 };
const interdit: Mood = { L: { ...D, lit: [1.45, 0.82, 0.78], shade: [0.34, 0.16, 0.2], lift: [0.08, 0.03, 0.05], sideK: 0.8, fogNear: 30, fogFar: 120, fog: "#5a1e28", charTint: [1.0, 0.8, 0.78], charShade: 0.8, sideTint: [1.0, 0.75, 0.75] }, sat: 1.15, sky: ["#7a2030", "#6a1c2a", "#561624", "#44121e", "#300c16"], grade: GRADES.golden };
const soir: Mood = { L: { ...D, lit: [1.5, 1.15, 0.9], shade: [0.4, 0.3, 0.42], lift: [0.07, 0.04, 0.08], fog: "#f0b890", fogNear: 40, fogFar: 160 }, sat: 1.2, sky: ["#ffb070", "#ff9a6a", "#e07a7a", "#9a5a8a", "#4a3a6a"], grade: GRADES.golden };

// ---------------- plans ----------------
const RX = 40;
const shot = (a: number, b: number, s: Omit<Shot, "a" | "b">): Shot => ({ a, b, ...s });
const large = { pos: [0, 1.5, 5.6] as [number, number, number], look: [0, 1.25, -0.5] as [number, number, number], fov: 46 };
const yukiP = (x: number) => ({ pos: [x, 1.35, 3.0] as [number, number, number], look: [x, 1.25, 0] as [number, number, number], fov: 44 });
const corde = { pos: [0, 1.6, 3.6] as [number, number, number], look: [0, 1.5, -0.6] as [number, number, number], fov: 46 };
const rueP = { pos: [RX, 1.8, 8.0] as [number, number, number], look: [RX, 1.9, -1] as [number, number, number], fov: 50 };
const SHOTS: Shot[] = [
  // intro : Yuki tire « 凶 », jette le papier
  shot(0, F(T.err - 0.08), { from: { ...large, pos: [0.1, 1.5, 6.0] }, to: { ...large, pos: [0.05, 1.45, 5.0], fov: 45 }, blur: 3, focus: [0, 1.2, 0.6] }),
  shot(F(T.err - 0.08), F(T.jap - 0.08), { from: yukiP(0.15), to: { ...yukiP(0.15), pos: [0.15, 1.35, 2.6], fov: 43 }, glide: 10, blur: 5, kicks: [F(T.err) + 3] }),
  // la vraie règle
  shot(F(T.jap - 0.08), F(T.etapes - 0.08), { from: { ...large, pos: [0.3, 1.55, 5.6] }, to: { ...large, pos: [0.2, 1.5, 4.9] }, glide: 14, blur: 3 }),
  shot(F(T.etapes - 0.08), F(T.e1 - 0.08), { from: large, to: { ...large, pos: [0, 1.5, 4.9] }, glide: 12, blur: 3 }),
  // étape 1 : les nœuds
  shot(F(T.e1 - 0.08), F(T.e2 - 0.08), { from: corde, to: { ...corde, pos: [0, 1.55, 3.1], fov: 45 }, glide: 12, blur: 4, kicks: [F(T.tpl) + 3] }),
  // étape 2 : tout ce qui porte malheur
  shot(F(T.e2 - 0.08), F(T.plier - 0.08), { from: { ...large, pos: [0.1, 1.6, 5.4] }, to: { ...large, pos: [0.05, 1.55, 4.7] }, glide: 12, blur: 3 }),
  shot(F(T.plier - 0.08), F(T.e3 - 0.08), { from: corde, to: { ...corde, pos: [0, 1.5, 3.2] }, glide: 12, blur: 3, kicks: [F(T.plier) + 20] }),
  // étape 3 : la rue
  shot(F(T.e3 - 0.08), F(T.bus - 0.08), { from: rueP, to: { ...rueP, pos: [RX, 1.75, 7.0] }, blur: 2 }),
  shot(F(T.bus - 0.08), F(T.bientot - 0.08), { from: { ...rueP, pos: [RX + 0.4, 2.0, 9.0], fov: 52 }, to: { ...rueP, pos: [RX + 0.2, 1.9, 8.0], fov: 50 }, glide: 12, blur: 2 }),
  // tout le Japon emballé
  shot(F(T.bientot - 0.08), F(T.toi - 0.08), { from: { pos: [RX, 2.2, 9.6], look: [RX, 2.0, -1], fov: 50 }, to: { pos: [RX, 2.1, 8.4], look: [RX, 2.0, -1], fov: 48 }, blur: 2, kicks: [F(T.cadeau) + 2] }),
  // fin
  shot(F(T.toi - 0.08), F(T.surtout - 0.08), { from: { pos: [RX + 0.25, 1.55, 6.6], look: [RX, 1.6, 3.2], fov: 42 }, to: { pos: [RX + 0.15, 1.55, 6.1], look: [RX, 1.62, 3.2], fov: 40 }, glide: 12, blur: 5 }),
  shot(F(T.surtout - 0.08), END, { from: { ...large, pos: [0.05, 1.45, 5.0], fov: 45 }, to: { ...large, pos: [0.1, 1.5, 6.0], fov: 46 }, glide: 12, blur: 3, focus: [0, 1.2, 0.6] }),
];

// ---------------- textures ----------------
const gravier = () => ctex("gravier", 512, 512, (g, r) => { g.fillStyle = "#d8d0c0"; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 900; i++) { g.fillStyle = ["#bfb6a4", "#e9e2d4", "#a89f8e"][Math.floor(r() * 3)]; g.fillRect(r() * 512, r() * 512, 5, 4); } });
const sol = (k: string, a: string, b: string) => ctex("sol" + k, 512, 512, (g, r) => { g.fillStyle = b; g.fillRect(0, 0, 512, 512); for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = [a, cmix(a, b, 0.15), cmix(a, "#ffffff", 0.08)][Math.floor(r() * 3)]; g.fillRect(x * 128 + 3, y * 128 + 3, 122, 122); } });
const vertSign = (k: string, txt: string, bg: string) => ctex("vs" + k, 128, 512, (g) => {
  g.fillStyle = INK; g.fillRect(0, 0, 128, 512); g.fillStyle = bg; g.fillRect(8, 8, 112, 496); g.fillStyle = "#fff6e0"; g.textAlign = "center"; g.textBaseline = "middle";
  g.font = '900 84px "Noto Sans CJK JP","Noto Sans CJK TC",sans-serif'; [...txt].forEach((c, i) => g.fillText(c, 64, 70 + i * 112));
});

// ---------------- dessins 2D ----------------
const JP = '"Noto Sans CJK JP",sans-serif';
const txt = (p: Pen, s: string, x: number, y: number, size: number, col = "#fff", font = '"Arial Black",sans-serif') => { const g = p.g; g.fillStyle = col; g.textAlign = "center"; g.textBaseline = "middle"; g.font = `900 ${size}px ${font}`; g.fillText(s, x, y); };
const rond = (n: string, col: string) => (p: Pen) => { p.ell(150, 150, 130, 130, col, 12); txt(p, n, 150, 160, 170); };
const croix = (p: Pen) => { p.line([[40, 40], [260, 260]], "#ff4a4a", 40); p.line([[260, 40], [40, 260]], "#ff4a4a", 40); };
// papier d'omikuji « 凶 » — toile 200 x 400
const papier = (p: Pen) => { p.poly([[20, 20], [180, 20], [180, 380], [20, 380]], "#fffaf0", 9); p.poly([[30, 30], [170, 30], [170, 90], [30, 90]], "#c0353a", 0); txt(p, "おみくじ", 100, 62, 30, "#fff", JP); txt(p, "凶", 100, 200, 130, "#1c1820", JP); for (let i = 0; i < 4; i++) p.stroke([[50, 290 + i * 20], [150, 290 + i * 20]], 5, "#999"); };
const boule = (p: Pen) => p.poly([[40, 90], [80, 40], [150, 50], [180, 110], [150, 170], [80, 175], [30, 140]], "#f4efe4", 9);
// nœud de papier blanc sur la corde — toile 120 x 160
const noeud = (p: Pen) => { p.poly([[20, 10], [100, 10], [80, 80], [40, 80]], "#fffaf0", 7); p.poly([[40, 80], [80, 80], [95, 150], [25, 150]], "#fffaf0", 7); p.ell(60, 80, 26, 14, "#f0e6d0", 6); };
// nuage de malchance — toile 300 x 220
const nuage = (p: Pen) => { for (const [x, y, r] of [[90, 120, 70], [160, 90, 80], [225, 125, 60], [150, 150, 70]]) p.ell(x, y, r, r * 0.8, "#4a4458", 9); for (const s of [-1, 1]) { p.ell(150 + s * 35, 120, 14, 18, "#fff", 5); p.ell(150 + s * 33, 124, 6, 8, INK, 0); p.stroke([[150 + s * 55, 92], [150 + s * 18, 104]], 8, INK); } p.stroke([[125, 172], [150, 160], [175, 172]], 7, INK); for (const x of [80, 140, 200]) p.stroke([[x, 190], [x - 10, 215]], 6, "#7dd3fc"); };
// la corde : courbe qui plie (s de 0 à 1) — toile 600 x 200
const ropeY = (u: number, s: number) => 30 + s * 140 * 4 * u * (1 - u);
const cordeD = (s: number) => (p: Pen) => { const pts: [number, number][] = []; for (let i = 0; i <= 24; i++) pts.push([i * 25, ropeY(i / 24, s)]); p.stroke(pts, 14, "#c9a35a"); p.stroke(pts, 5, "#e8cf8a"); };
const reveil = (p: Pen) => { p.ell(100, 110, 70, 70, "#e04a4a", 9); p.ell(100, 110, 52, 52, "#fff", 6); p.line([[100, 110], [100, 75]], INK, 8); p.line([[100, 110], [130, 125]], INK, 8); for (const s of [-1, 1]) p.ell(100 + s * 55, 45, 22, 18, "#e04a4a", 7); p.line([[60, 70], [140, 150]], INK, 6); };
const parapluie = (p: Pen) => { p.poly([[20, 60], [60, 170], [100, 120], [140, 170], [180, 60], [100, 150]], "#3f6fb5", 9); p.line([[100, 150], [100, 20]], INK, 8); p.stroke([[100, 20], [85, 10]], 8, INK); };
const lettre = (p: Pen) => { p.poly([[15, 40], [185, 40], [185, 160], [15, 160]], "#fffaf0", 8); p.stroke([[15, 40], [100, 110], [185, 40]], 7, INK); p.ell(100, 125, 22, 22, "#c0353a", 5); txt(p, "!", 100, 128, 30); };
const bulletin = (p: Pen) => { p.poly([[30, 15], [170, 15], [170, 185], [30, 185]], "#fffaf0", 8); for (let i = 0; i < 4; i++) p.stroke([[50, 40 + i * 22], [150, 40 + i * 22]], 5, "#aaa"); txt(p, "0/20", 100, 150, 46, "#e04a4a"); };
const bus = (p: Pen) => {
  p.poly([[20, 40], [560, 40], [580, 90], [580, 200], [20, 200]], "#f6f1e0", 10); p.line([[20, 160], [580, 160]], "#2a8f6a", 16);
  for (let i = 0; i < 5; i++) p.poly([[45 + i * 100, 60], [120 + i * 100, 60], [120 + i * 100, 120], [45 + i * 100, 120]], "#7dd3fc", 6);
  for (const x of [110, 470]) p.ell(x, 210, 30, 30, "#3a3f4b", 8);
};
// le Japon emballé comme un cadeau — toile 500 x 560
const japon = (k: number) => (p: Pen) => {
  p.ell(250, 300, 235, 235, "#7dc8f0", 8);
  p.poly([[300, 90], [380, 70], [400, 120], [340, 150], [300, 130]], "#7cc06a", 8); // Hokkaido
  p.poly([[330, 170], [360, 200], [350, 290], [300, 360], [230, 390], [170, 400], [140, 380], [200, 350], [280, 300], [310, 230]], "#7cc06a", 8); // Honshu
  p.poly([[170, 410], [230, 405], [210, 440], [165, 440]], "#7cc06a", 7); p.poly([[100, 400], [150, 410], [140, 470], [95, 460]], "#7cc06a", 7);
  if (k > 0) { p.line([[250, 65], [250, 535]], "#e04a6a", 34); p.line([[15, 300], [485, 300]], "#e04a6a", 34); for (const s of [-1, 1]) p.ell(250 + s * 55, 55, 60, 34, "#ff6a8a", 8); p.ell(250, 60, 22, 22, "#e04a6a", 7); }
};
const bulle = (s: string) => (p: Pen) => { p.ell(150, 130, 135, 100, "#ffffff", 10); p.poly([[120, 215], [90, 285], [170, 222]], "#ffffff", 0); txt(p, s, 150, 138, 110, INK); };

// ---------------- monde ----------------
const build = (root: THREE.Group) => {
  const b = new Batch(), nc = new Batch();
  // ===== SANCTUAIRE (origine) =====
  nc.add(box(0, -0.2, -6, 16, 0.2, 26), mat("gravier", () => ({ map: gravier() })));
  nc.add(box(0, -0.18, -6, 1.6, 0.2, 26), mat("dalles", () => ({ map: sol("d", "#b9b2a6", "#8a8378") })));
  // pavillon du fond
  b.add(box(0, 0, -9, 7, 0.6, 4), mat("socle", { color: "#8a8378" }));
  b.add(box(0, 0.6, -9, 6, 2.6, 3.4), mat("hall", { color: "#c0353a" }));
  nc.add(box(0, 0.6, -7.28, 4.6, 2.2, 0.05), mat("halldoor", { color: "#f0e2c0" }));
  b.add(box(0, 3.2, -9, 8, 0.35, 5), mat("toit", { color: "#3a3f4b" }));
  b.add(box(0, 3.55, -9, 6, 0.4, 3.6), mat("toit", { color: "#3a3f4b" }));
  // torii (au loin, derrière)
  for (const s of [-1, 1]) b.add(cyl(s * 2.2, 0, -5, 0.16, 4.2, 14), mat("torii", { color: "#e0482a" }));
  b.add(box(0, 4.2, -5, 6.2, 0.3, 0.4), mat("torii", { color: "#e0482a" }));
  b.add(box(0, 4.5, -5, 6.8, 0.22, 0.45), mat("toriiN", { color: "#1c1820" }));
  b.add(box(0, 3.6, -5, 4.8, 0.2, 0.3), mat("torii", { color: "#e0482a" }));
  // arbres et lanternes de pierre
  for (const [x, z] of [[-4.5, -3], [4.5, -3.5], [-5.5, -7], [5.5, -7.5]]) { b.add(cyl(x, 0, z, 0.25, 2.2, 10), mat("tronc", { color: "#6a4a32" })); b.add(cyl(x, 2.0, z, 1.4, 2.2, 12), mat("feuillage", { color: "#4f8a4a" })); }
  for (const s of [-1, 1]) { b.add(box(s * 2.6, 0, -1.8, 0.4, 1.2, 0.4), mat("pierre", { color: "#a8a196" })); nc.add(box(s * 2.6, 1.2, -1.8, 0.5, 0.35, 0.5), glow("lanpierre", "#ffe2a8", 1.1)); }
  // poteaux de la corde à omikuji
  for (const s of [-1, 1]) b.add(box(s * 1.1, 0, -0.6, 0.12, 2.0, 0.12), mat("poteau", { color: "#7a4c2a" }));
  const sg = new THREE.Mesh(new THREE.BoxGeometry(0.3, 1.1, 0.05), new THREE.MeshBasicMaterial({ map: vertSign("omk", "おみくじ", "#c0353a"), fog: false })); sg.position.set(-1.6, 1.4, -0.6); root.add(sg);
  // poubelle
  b.add(cyl(1.4, 0, 0.6, 0.22, 0.6, 14), mat("poubelle", { color: "#5a7a9a" }));
  // ===== RUE (x = 40) =====
  nc.add(box(RX, -0.2, -10, 30, 0.2, 60, 3), mat("pave", () => ({ map: sol("p", "#d9cdb8", "#8f8676") })));
  nc.add(box(RX, -0.18, -10, 3.2, 0.2, 60), mat("route", () => ({ map: sol("r", "#c46a4e", "#8a4434") })));
  const murs = ["#f2c6a0", "#bfe0c4", "#fff0b8", "#c9dcff", "#f7c8d0", "#e3d0ff"];
  const signes: [string, string][] = [["居酒屋", "#c0353a"], ["寿司", "#1f6fb2"], ["神社", "#e08a1e"], ["本屋", "#2a8f6a"], ["喫茶", "#b5417a"], ["郵便", "#3a5fb0"]];
  for (const s of [-1, 1]) for (let i = 0; i < 6; i++) {
    const z = 6 - i * 5.2, h = 4.2 + ((i * 7 + (s > 0 ? 3 : 0)) % 4) * 0.6, x = RX + s * 5.2, c = murs[(i + (s > 0 ? 2 : 0)) % 6];
    b.add(box(x, 0, z, 3.2, h, 4.8), mat("m" + c, { color: c }));
    b.add(box(x, h, z, 3.8, 0.3, 5.3), mat("toitr", { color: "#3a3f4b" }));
    nc.add(box(x - s * 1.62, 0.1, z, 0.06, 2.0, 2.2), mat("vitrine", { color: "#7fb3d1" }));
    b.add(box(x - s * 1.7, 2.3, z, 0.5, 0.06, 3.6), mat("auvent" + (i % 2), { color: i % 2 ? "#c0353a" : "#2e6e8e" }));
    const [t, bg] = signes[(i + (s > 0 ? 3 : 0)) % 6]; const sn = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.8, 0.45), new THREE.MeshBasicMaterial({ map: vertSign(t, t, bg), fog: false })); sn.position.set(x - s * 1.9, 3.4, z + 1.6); sn.rotation.y = Math.PI / 2; root.add(sn);
  }
  b.build(root); nc.build(root, false);

  // ---------------- mise en scène ----------------
  return (t: number, f: number, api: Stage, s: Shot) => {
    const between = (a: number, c: number) => t >= a && t < c;
    const lerpT = (a: number, c: number, v0: number, v1: number) => mix(v0, v1, ss(ramp(t, a, c)));
    const P = (o: Outfit, key: string, x: number, z: number, seed: number, front: any, y = 0) => api.person({ o, okey: key, x, y, z, seed, view: "front", front });
    const card = (key: string, draw: (p: Pen) => void, x: number, y: number, z: number, W: number, H: number, t0: number, w = 300, h = 300, roll = 0) => {
      const k = pop(ramp(t, t0, t0 + 0.3)); if (k > 0) api.card({ key, w, h, draw, x, y, z, W: W * k, H: H * k, roll });
    };
    // corde + objets accrochés : x0..x1 en monde, haut de toile yTop, sag 0..1
    const rope = (key: string, x0: number, x1: number, yTop: number, z: number, H: number, sag: number, items: [string, (p: Pen) => void, number, number, number, number][]) => {
      const W = x1 - x0, q = Math.round(sag * 10) / 10;
      api.card({ key: key + q, w: 600, h: 200, draw: cordeD(q), x: (x0 + x1) / 2, y: yTop - H / 2, z, W, H });
      for (const [k, draw, u, t0, sz, cw] of items) {
        const kk = pop(ramp(t, t0, t0 + 0.3)); if (kk <= 0) continue;
        const ry = yTop - ropeY(u, q) / 200 * H;
        api.card({ key: k, w: cw, h: cw === 120 ? 160 : 200, draw, x: x0 + u * W, y: ry - sz * 0.55, z: z + 0.02, W: sz * kk * (cw === 120 ? 0.75 : 1), H: sz * kk, roll: Math.sin(t * 2 + u * 9) * 0.08 });
      }
    };

    // ===== SANCTUAIRE =====
    const auSanct = t < T.e3 - 0.1 || t >= T.surtout - 0.1;
    if (auSanct) {
      const fin = t >= T.surtout - 0.1;
      // visiteurs du fond
      P(PASSANTS[1], "v0", -1.9, -3.2, 11, { expr: between(T.err, T.jap) && !fin ? "shock" : "smile", mode: "stand", facing: 1 });
      P(PASSANTS[5], "v1", 2.0, -3.8, 12, { expr: between(T.err, T.jap) && !fin ? "stern" : "neutral", mode: "stand", facing: -1 });
      // la corde : papiers des autres + ceux de Yuki
      const sag = fin ? 0 : t >= T.plier ? lerpT(T.plier, T.plier + 1.2, 0.35, 1.0) : t >= T.e2 ? lerpT(T.reveil, T.bull + 0.6, 0.05, 0.35) : 0;
      const items: [string, (p: Pen) => void, number, number, number, number][] = [
        ["nd", noeud, 0.1, -1, 0.16, 120], ["nd", noeud, 0.22, -1, 0.16, 120], ["nd", noeud, 0.75, -1, 0.16, 120], ["nd", noeud, 0.88, -1, 0.16, 120],
      ];
      if (!fin) {
        items.push(["nd", noeud, 0.42, T.att + 0.4, 0.16, 120]);
        items.push(["nd", noeud, 0.48, T.serre + 0.2, 0.18, 120], ["nd", noeud, 0.54, T.dbl + 0.1, 0.2, 120], ["nd", noeud, 0.6, T.tpl + 0.1, 0.24, 120]);
        items.push(["rev", reveil, 0.3, T.reveil, 0.3, 200], ["para", parapluie, 0.66, T.para - 0.05, 0.32, 200], ["let", lettre, 0.36, T.lettre, 0.28, 200], ["bul", bulletin, 0.8, T.bull - 0.05, 0.3, 200]);
      }
      rope("corde", -1.1, 1.1, 2.1, -0.6, 1.0, sag, items);
      // Yuki
      const yx = fin ? 0 : between(T.att - 0.2, T.e1) ? lerpT(T.att - 0.2, T.att + 0.3, 0, -0.35) : t >= T.e1 && t < T.e2 ? -0.35 : between(T.e2, T.e3) ? lerpT(T.e2, T.e2 + 0.5, -0.35, -0.6) : 0;
      const yz = fin ? 0.6 : between(T.att - 0.2, T.e3) ? 0.05 : 0.6;
      const yExpr = fin ? "nervous" : t < T.plup ? "shock" : t < T.jet ? "stern" : t < T.err ? "whistle" : t < T.suit ? "shock" : t < T.jap ? "sad" : t < T.att ? "wow" : t < T.etapes ? "relief" : t < T.e1 ? "smile" : t < T.tire ? "proud" : t < T.e2 ? "sly" : t < T.plier ? "grin" : "nervous";
      const tying = between(T.att, T.att + 0.9) || between(T.e1, T.tire) || between(T.reveil, T.plier);
      P(YUKI, "yuki", yx, yz, 2, { expr: yExpr, mode: "stand", facing: 0, arms: tying ? "up" : "hold", wave: tying ? t * 4 : undefined });
      // le papier dans les mains de Yuki
      if (fin || t < T.plup + 0.3) card("pap", papier, yx + 0.02, 1.05, yz + 0.25, 0.22, 0.44, fin ? T.surtout - 0.1 : 0, 200, 400);
      else if (t < T.jet + 0.4) card("boule", boule, yx + 0.02, 1.0, yz + 0.25, 0.2, 0.2, T.plup + 0.3, 200, 200);
      else if (t < T.jet + 1.0) { const k = ramp(t, T.jet + 0.4, T.jet + 1.0); api.card({ key: "boule", w: 200, h: 200, draw: boule, x: mix(0.05, 1.4, k), y: 1.0 + Math.sin(k * Math.PI) * 0.6 - k * 0.3, z: 0.6, W: 0.18, H: 0.18, roll: k * 6 }); }
      else if (between(T.jap, T.att + 0.3)) card("pap2", papier, yx + 0.02, 1.05, yz + 0.25, 0.22, 0.44, T.jap, 200, 400);
      // le nuage de malchance
      if (between(T.suit, T.att) && !fin) card("nuage", nuage, yx + 0.25 + Math.sin(t * 3) * 0.08, 1.8, yz + 0.1, 0.5, 0.36, T.suit, 300, 220);
      else if (between(T.att, T.e2) && !fin) {
        const pull = between(T.tire, T.e2) ? Math.sin(t * 9) * 0.1 : 0;
        card("nuage", nuage, -0.05 + pull, 1.55 + Math.abs(pull), -0.5, 0.45, 0.33, T.att, 300, 220, pull);
      }
      // cartes
      if (between(T.err, T.jap)) card("croix", croix, 0.45, 1.8, 0.8, 0.36, 0.36, T.err);
      if (between(T.mauv, T.att)) card("kyo", bulle("凶"), 0.5, 1.85, 0.8, 0.42, 0.4, T.mauv);
      if (between(T.etapes, T.e1)) [["1", "#3f6fb5"], ["2", "#2a8f6a"], ["3", "#c0353a"]].forEach(([n, c], i) => card("num" + n, rond(n, c), -0.5 + i * 0.5, 2.0, 0.6, 0.3, 0.3, T.etapes + 0.15 * i));
    }
    // ===== RUE : étape 3 =====
    if (between(T.e3 - 0.1, T.bientot - 0.1)) {
      const items: [string, (p: Pen) => void, number, number, number, number][] = [];
      [0.12, 0.25, 0.38, 0.5, 0.62, 0.75, 0.88].forEach((u, i) => items.push(["nd", noeud, u, i < 2 ? T.e3 + 0.5 + i * 0.3 : T.pass + (i - 2) * 0.25, 0.22, 120]));
      items.push(["ndf", noeud, 0.56, T.fact + 0.3, 0.26, 120]);
      rope("cruel", RX - 3.2, RX + 3.2, 3.6, -1.0, 2.0, 0.25, items);
      P(YUKI, "yuki", RX - 0.5, 0.6, 2, { expr: t < T.pass ? "proud" : "laugh", mode: "stand", facing: 1, arms: t < T.pass ? "up" : "point", wave: t * 4 });
      const gens: [number, number][] = [[RX + 0.8, 0.0], [RX + 1.6, -1.6], [RX - 1.5, -1.8], [RX + 0.3, -2.8], [RX - 0.8, -4.0]];
      gens.forEach(([x, z], i) => { if (t >= T.pass - 0.1 + i * 0.15) P(PASSANTS[i % 6], "r" + i, x, z, 40 + i, { expr: "wow", mode: "stand", facing: x > RX ? -1 : 1, arms: "up", wave: t * 3 + i }); });
      if (t >= T.fact - 0.1) P(FACTEUR, "fact", RX + 1.3, 0.4, 60, { expr: "grin", mode: "stand", facing: -1, arms: "up", wave: t * 4 });
      if (t >= T.bus - 0.1) { const k = ramp(t, T.bus - 0.1, T.tour + 0.4); api.card({ key: "bus", w: 600, h: 240, draw: bus, x: mix(RX + 7, RX - 7, k), y: 1.0, z: -2.4, W: 3.0, H: 1.2 }); }
      if (t >= T.tour) card("tour", bulle("!!!"), RX + 0.4, 2.3, 1.2, 0.9, 0.7, T.tour);
    }
    // ===== TOUT LE JAPON EMBALLÉ =====
    if (between(T.bientot - 0.1, T.toi)) {
      const k = t >= T.cadeau ? 1 : 0;
      api.card({ key: "japon" + k, w: 500, h: 560, draw: japon(k), x: RX, y: 2.6, z: -0.5, W: 2.8, H: 3.14 });
      if (t >= T.cadeau && t < T.cadeau + 0.8) api.card({ key: "burst" + Math.floor((t - T.cadeau) * 10), w: 500, h: 500, draw: (p) => fxBurst(p, ((t - T.cadeau) % 0.8) / 0.8), x: RX, y: 2.6, z: -0.3, W: 3.0, H: 3.0 });
      if (between(T.plus, T.seul)) for (let i = 0; i < 3; i++) { const u = ((t - T.plus) * 0.9 + i / 3) % 1; api.card({ key: "nuage", w: 300, h: 220, draw: nuage, x: RX + (i - 1) * 1.6, y: 4.6 - Math.sin(u * Math.PI) * 0.6, z: 0.2, W: 0.6, H: 0.44, roll: Math.sin(u * 6) * 0.3 }); }
      P(YUKI, "yuki", RX, 3.0, 2, { expr: t >= T.seul ? "nervous" : t >= T.cadeau ? "laugh" : "proud", mode: "stand", facing: 0, arms: t >= T.seul ? "cheeks" : t >= T.cadeau ? "up" : "point", wave: t * 3 });
      if (t >= T.seul) card("porte", bulle("?!"), RX + 0.55, 2.05, 3.2, 0.42, 0.38, T.seul);
    }
    // ===== FIN =====
    if (between(T.toi, T.surtout - 0.1)) {
      P(YUKI, "yuki", RX, 3.2, 2, { expr: t < T.abo ? "grin" : "laugh", mode: "stand", arms: t >= T.abo ? "up" : "point", wave: t >= T.abo ? t * 3 : undefined });
      if (t < T.abo) [["1", "#3f6fb5"], ["2", "#2a8f6a"], ["3", "#c0353a"]].forEach(([n, c], i) => card("n" + n, rond(n, c), RX - 0.5 + i * 0.5, 2.12, 3.0, 0.22, 0.26, T.toi + 0.15 * i));
    }
  };
};

export const OMIKUJI: ShortDef = {
  id: "Omikuji", frames: END, shots: SHOTS, words: words as any, audio: "omikuji/mix.wav",
  moods: { jour, interdit, soir }, sun: [0.5, 0.8, 0.5], build,
  light: [
    { f: 0, mood: "jour" }, { f: F(T.err), mood: "interdit", dur: 5 }, { f: F(T.jap), mood: "jour", dur: 10 },
    { f: F(T.bientot - 0.08), mood: "soir" }, { f: F(T.toi - 0.08), mood: "jour", dur: 10 },
  ],
  titles: [
    { a: 0, b: F(T.err), txt: "TU TIRES\n« MALCHANCE »…", size: 96 },
    { a: F(T.err), b: F(T.jap - 0.1), txt: "ERREUR !", col: "rouge" },
    { a: F(T.jap), b: F(T.etapes - 0.1), txt: "LA VRAIE RÈGLE", col: "vert" },
    { a: F(T.etapes), b: F(T.e1), txt: "3 ÉTAPES" },
    { a: F(T.e1), b: F(T.e1 + 2.2), txt: "ÉTAPE 1" },
    { a: F(T.e2), b: F(T.e2 + 2.2), txt: "ÉTAPE 2" },
    { a: F(T.e3), b: F(T.e3 + 2.2), txt: "ÉTAPE 3" },
    { a: F(T.cadeau), b: F(T.seul), txt: "LE JAPON\nEN CADEAU", size: 96 },
    { a: F(T.seul), b: F(T.toi - 0.1), txt: "COINCÉS !", col: "rouge" },
    { a: F(T.toi), b: F(T.abo), txt: "1, 2 OU 3 ?" },
    { a: F(T.abo), b: F(T.surtout), txt: "ABONNE-TOI !", col: "rouge" },
  ],
};
