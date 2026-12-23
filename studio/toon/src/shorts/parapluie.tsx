// NipponFlash — « Si tu oublies ton parapluie dans le train à Tokyo » : format TUTO ABSURDE en 3 étapes, moteur toon, mode gratuit.
// Voix : studio/stories/parapluie.py (OmniVoice) ; fait réel (parapluies oubliés aux objets trouvés de la police) et sources dans ce .py.
// Lieux : ENTREPÔT des objets trouvés (origine), RUE devant la gare (x = 40).
import * as THREE from "three";
import { ShortDef, Shot, Stage, FPS, sayer, ss, pop, ramp, mix, Mood } from "../moteur/engine";
import { Batch, box, ctex, mat, glow } from "../moteur/geo";
import { LIGHTS } from "../moteur/look/lights";
import { YUKI, SALARYMAN, Pen, INK, Outfit, SKINS, mix as cmix } from "../moteur/toon";
import { GRADES } from "../moteur/look/grade";
import words from "./parapluie-words.json";

const say = sayer(words as any);
const F = (t: number) => Math.round(t * FPS);
const T = {
  si: say("Si tu"), plup: say("la plupart"), err: say("Mais c'est une"), rapp: say("les objets oublies"), police: say("Ton parapluie part"),
  millions: say("ils recoivent"), centaines: say("Et des centaines"), transp: say("Presque tous transparents"), personne: say("Et presque personne"),
  recy: say("Au bout"), etapes: say("Donc, il y a"),
  e1: say("Premierement"), entrepot: say("On t'ouvre"), dis: say("Tu dis"), soupire: say("Le policier soupire"),
  e2: say("Deuxiemement"), tien: say("Pour trouver"), ouvres: say("Tu en ouvres"), matin: say("Le matin"), pleut: say("Il commence"),
  e3: say("Troisiemement"), queue: say("Tout Tokyo"), japon: say("Puis tout le Japon"), reve: say("Les policiers"), chacun: say("Chacun repart"),
  ciel: say("Le ciel"), vides: say("mains vides"), toi: say("deja perdu"), abo: say("Abonne-toi"), surtout: say("Et surtout"),
};
const LAST = (words as any[])[(words as any[]).length - 1].b;
const END = F(LAST + 1.2);
const TOI0 = T.toi - 0.9; // « Toi, tu as déjà perdu… » commence ~0,9 s avant « déjà perdu »
const VIDES0 = T.vides - 1.3; // « Et toi, tu as encore les mains vides »

// ---------------- personnages ----------------
const POLICIER: Outfit = { ...SALARYMAN, jacket: "#1c2a5a", pants: "#1c2a5a", shirt: "#c9dcff", tie: "#1c2a5a", hat: "cap", cap: "#1c2a5a" } as Outfit;
const PASSANTS: Outfit[] = [
  { jacket: "#3f6fb5", pants: "#3b3f52", boots: "#4a3426", hat: "hair", hair: "#1c1820", skin: SKINS[1] },
  { jacket: "#5d7a3a", pants: "#4a4f66", boots: "#2a2230", hat: "cap", cap: "#f0a21e", skin: SKINS[2] },
  { jacket: "#7b5ac9", pants: "#3b3f52", boots: "#5a3b2a", hat: "hair", hair: "#5a3b2a", longHair: "#5a3b2a", skin: SKINS[1] },
  { jacket: "#e0e0e0", pants: "#2c3550", boots: INK, hat: "hair", hair: "#d0d0d0", glasses: true, skin: SKINS[0], build: "stout" },
  { ...SALARYMAN },
  { jacket: "#f0a21e", pants: "#3b3f52", boots: INK, hat: "hair", hair: "#3a2a20", skin: SKINS[2] },
  { jacket: "#c25a7a", pants: "#3b3f52", boots: "#4a3426", hat: "hair", hair: "#2a1a14", longHair: "#2a1a14", skin: SKINS[0] },
] as Outfit[];

// ---------------- ambiances ----------------
const D = LIGHTS.day;
const jour: Mood = { L: { ...D }, sat: 1.12 };
const pluie: Mood = { L: { ...D, lit: [0.95, 1.05, 1.2], shade: [0.3, 0.34, 0.44], lift: [0.05, 0.06, 0.09], fog: "#8a9ab0", fogNear: 25, fogFar: 100 }, sat: 0.95, sky: ["#8a97ad", "#7d8aa2", "#6f7c94", "#616d84", "#525d72"] };
const interdit: Mood = { L: { ...D, lit: [1.45, 0.82, 0.78], shade: [0.34, 0.16, 0.2], lift: [0.08, 0.03, 0.05], sideK: 0.8, fogNear: 30, fogFar: 120, fog: "#5a1e28", charTint: [1.0, 0.8, 0.78], charShade: 0.8, sideTint: [1.0, 0.75, 0.75] }, sat: 1.15, sky: ["#7a2030", "#6a1c2a", "#561624", "#44121e", "#300c16"], grade: GRADES.golden };
const nuit: Mood = { L: { ...D, lit: [0.95, 1.0, 1.3], shade: [0.24, 0.26, 0.44], lift: [0.04, 0.05, 0.1], fog: "#2a3a6a", fogNear: 30, fogFar: 120, charTint: [0.9, 0.95, 1.1] }, sat: 1.1, sky: ["#1a2a5a", "#18264e", "#141f42", "#101836", "#0a1028"] };
const soir: Mood = { L: { ...D, lit: [1.5, 1.2, 0.85], shade: [0.4, 0.32, 0.4], lift: [0.07, 0.05, 0.06], fog: "#f0c890", fogNear: 40, fogFar: 160 }, sat: 1.2, sky: ["#ffc070", "#ffb06a", "#e8907a", "#9a6a8a", "#4a3a6a"], grade: GRADES.golden };

// ---------------- plans ----------------
const RX = 40;
type V3 = [number, number, number];
const shot = (a: number, b: number, s: Omit<Shot, "a" | "b">): Shot => ({ a, b, ...s });
const rueP = { pos: [RX, 1.6, 6.4] as V3, look: [RX, 1.5, -1] as V3, fov: 48 };
const large = { pos: [0.2, 1.55, 5.6] as V3, look: [0.2, 1.3, -1] as V3, fov: 46 };
const rayons = { pos: [-0.6, 1.8, 3.4] as V3, look: [-0.6, 1.7, -2.6] as V3, fov: 48 };
const SHOTS: Shot[] = [
  // intro : sortie de gare sous la pluie, sans parapluie
  shot(0, F(T.err - 0.08), { from: { ...rueP, pos: [RX, 1.6, 7.0] }, to: { ...rueP, pos: [RX, 1.55, 6.0], fov: 47 }, blur: 3, focus: [RX, 1.2, 0.5] }),
  shot(F(T.err - 0.08), F(T.rapp - 0.6), { from: { pos: [RX - 0.3, 1.45, 3.4], look: [RX - 0.1, 1.3, 0], fov: 44 }, to: { pos: [RX - 0.3, 1.45, 3.0], look: [RX - 0.1, 1.3, 0], fov: 43 }, glide: 10, blur: 5, kicks: [F(T.err) + 3] }),
  // la vraie règle : les objets trouvés
  shot(F(T.rapp - 0.6), F(T.millions - 0.08), { from: large, to: { ...large, pos: [0.2, 1.5, 4.9] }, blur: 3 }),
  shot(F(T.millions - 0.08), F(T.etapes - 0.08), { from: rayons, to: { ...rayons, pos: [0.2, 1.8, 3.0] }, glide: 14, blur: 3, kicks: [F(T.centaines) + 4] }),
  shot(F(T.etapes - 0.08), F(T.e1 - 0.08), { from: large, to: { ...large, pos: [0.2, 1.5, 4.9] }, glide: 12, blur: 3 }),
  // étape 1 : l'entrepôt, « il est transparent »
  shot(F(T.e1 - 0.08), F(T.e2 - 0.08), { from: { ...large, pos: [0.5, 1.6, 5.0] }, to: { ...large, pos: [0.6, 1.55, 4.2] }, glide: 12, blur: 3, kicks: [F(T.entrepot) + 4] }),
  // étape 2 : un par un, jusqu'à l'hiver
  shot(F(T.e2 - 0.08), F(T.e3 - 0.08), { from: { pos: [-0.4, 1.55, 4.4], look: [-0.4, 1.3, -0.5], fov: 46 }, to: { pos: [-0.4, 1.55, 3.6], look: [-0.4, 1.3, -0.5], fov: 45 }, glide: 12, blur: 3, kicks: [F(T.pleut) + 4] }),
  // étape 3 : tout le Japon fait la queue
  shot(F(T.e3 - 0.08), F(T.chacun - 0.08), { from: { pos: [RX + 2.6, 2.2, 7.6], look: [RX, 1.3, -3], fov: 50 }, to: { pos: [RX + 2.2, 2.1, 6.8], look: [RX, 1.3, -3], fov: 48 }, blur: 2, kicks: [F(T.japon) + 4] }),
  shot(F(T.chacun - 0.08), F(VIDES0 - 0.08), { from: { pos: [RX, 2.4, 9.0], look: [RX, 2.4, -2], fov: 52 }, to: { pos: [RX, 2.3, 8.2], look: [RX, 2.6, -2], fov: 50 }, glide: 12, blur: 2, kicks: [F(T.ciel) + 4] }),
  shot(F(VIDES0 - 0.08), F(TOI0 - 0.08), { from: { pos: [RX, 1.45, 3.6], look: [RX, 1.3, 0], fov: 44 }, to: { pos: [RX, 1.45, 3.1], look: [RX, 1.3, 0], fov: 42 }, blur: 4 }),
  // fin
  shot(F(TOI0 - 0.08), F(T.surtout - 0.08), { from: { pos: [RX + 0.25, 1.55, 6.6], look: [RX, 1.6, 3.2], fov: 42 }, to: { pos: [RX + 0.15, 1.55, 6.1], look: [RX, 1.62, 3.2], fov: 40 }, glide: 12, blur: 5 }),
  shot(F(T.surtout - 0.08), END, { from: { ...rueP, pos: [RX, 1.55, 6.0], fov: 47 }, to: { ...rueP, pos: [RX, 1.6, 7.0] }, glide: 12, blur: 3, focus: [RX, 1.2, 0.5] }),
];

// ---------------- textures ----------------
const sol = (k: string, a: string, b: string) => ctex("sol" + k, 512, 512, (g, r) => { g.fillStyle = b; g.fillRect(0, 0, 512, 512); for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = [a, cmix(a, b, 0.15), cmix(a, "#ffffff", 0.08)][Math.floor(r() * 3)]; g.fillRect(x * 128 + 3, y * 128 + 3, 122, 122); } });
// rayonnages remplis de parapluies transparents, tous pareils
const etageres = ctex("etag", 1024, 512, (g) => {
  g.fillStyle = "#5a4a3a"; g.fillRect(0, 0, 1024, 512);
  for (let r = 0; r < 4; r++) {
    const y0 = r * 128;
    g.fillStyle = "#e6eef4"; g.fillRect(0, y0 + 6, 1024, 108);
    for (let i = 0; i < 46; i++) { const x = 10 + i * 22; g.fillStyle = "#bcd6e8"; g.beginPath(); g.moveTo(x, y0 + 20); g.lineTo(x + 9, y0 + 20); g.lineTo(x + 6, y0 + 96); g.lineTo(x + 3, y0 + 96); g.fill(); g.strokeStyle = "#1c1820"; g.lineWidth = 3; g.beginPath(); g.moveTo(x + 4.5, y0 + 96); g.lineTo(x + 4.5, y0 + 106); g.arc(x + 9, y0 + 106, 4.5, Math.PI, 0, true); g.stroke(); }
    g.fillStyle = "#3a2a1e"; g.fillRect(0, y0 + 114, 1024, 14);
  }
});
const vertSign = (k: string, txt: string, bg: string) => ctex("vs" + k, 128, 512, (g) => {
  g.fillStyle = INK; g.fillRect(0, 0, 128, 512); g.fillStyle = bg; g.fillRect(8, 8, 112, 496); g.fillStyle = "#fff6e0"; g.textAlign = "center"; g.textBaseline = "middle";
  g.font = '900 84px "Noto Sans CJK JP","Noto Sans CJK TC",sans-serif'; [...txt].forEach((c, i) => g.fillText(c, 64, 70 + i * 112));
});

// ---------------- dessins 2D ----------------
const JP = '"Noto Sans CJK JP",sans-serif';
const txt = (p: Pen, s: string, x: number, y: number, size: number, col = "#fff", font = '"Arial Black",sans-serif') => { const g = p.g; g.fillStyle = col; g.textAlign = "center"; g.textBaseline = "middle"; g.font = `900 ${size}px ${font}`; g.fillText(s, x, y); };
const rond = (n: string, col: string) => (p: Pen) => { p.ell(150, 150, 130, 130, col, 12); txt(p, n, 150, 160, 170); };
const croix = (p: Pen) => { p.line([[40, 40], [260, 260]], "#ff4a4a", 40); p.line([[260, 40], [40, 260]], "#ff4a4a", 40); };
// étiquette — toile 360 x 140
const etiq = (s: string, col: string, font?: string) => (p: Pen) => { p.poly([[10, 14], [350, 14], [350, 126], [10, 126]], col, 8); txt(p, s, 180, 74, s.length > 8 ? 40 : 52, "#fff", font); };
const bulle = (s: string) => (p: Pen) => { p.ell(150, 130, 135, 100, "#ffffff", 10); p.poly([[120, 215], [90, 285], [170, 222]], "#ffffff", 0); txt(p, s, 150, 138, s.length > 8 ? 34 : s.length > 4 ? 48 : s.length > 3 ? 64 : 100, INK); };
const etin = (p: Pen) => { const pts: [number, number][] = []; for (let k = 0; k < 8; k++) { const r = k % 2 ? 12 : 54, b = k * 0.785 - 1.57; pts.push([60 + r * Math.cos(b), 60 + r * Math.sin(b)]); } p.poly(pts, "#fff3b0", 5); };
// parapluie transparent ouvert — toile 300 x 240
const para = (p: Pen) => {
  const pts: [number, number][] = []; for (let k = 0; k <= 16; k++) { const a = Math.PI + (k / 16) * Math.PI; pts.push([150 + 136 * Math.cos(a), 120 + 100 * Math.sin(a)]); }
  for (let k = 7; k >= 0; k--) { const x0 = 14 + k * 34; pts.push([x0 + 34, 120], [x0 + 17, 108]); }
  p.poly(pts, "rgba(225,240,252,0.82)", 7);
  for (const x of [50, 100, 150, 200, 250]) p.stroke([[150, 22], [x, 118]], 3, "#9ab0c4");
  p.stroke([[150, 22], [150, 205]], 6, INK); p.stroke([[150, 205], [150, 214], [136, 226], [124, 214]], 7, INK);
};
// parapluie fermé — toile 80 x 300
const ferme = (p: Pen) => { p.poly([[30, 20], [50, 20], [56, 240], [24, 240]], "rgba(200,222,240,0.95)", 6); p.stroke([[40, 240], [40, 270], [52, 284], [62, 270]], 7, INK); };
// goutte (pluie) — toile 24 x 120
const goutte = (p: Pen) => { p.stroke([[12, 6], [12, 112]], 8, "#cfe6ff"); };
// nuage gris — toile 320 x 180
const nuage = (p: Pen) => { p.ell(160, 110, 130, 56, "#8a97ad", 8); p.ell(110, 80, 60, 50, "#8a97ad", 6); p.ell(200, 70, 70, 58, "#8a97ad", 6); };
// soleil — toile 240 x 240
const soleil = (p: Pen) => { for (let k = 0; k < 12; k++) { const a = k * 0.5236; p.stroke([[120 + 80 * Math.cos(a), 120 + 80 * Math.sin(a)], [120 + 112 * Math.cos(a), 120 + 112 * Math.sin(a)]], 12, "#ffc83a"); } p.ell(120, 120, 66, 66, "#ffd84a", 8); };
// recyclage — toile 240 x 240
const recyc = (p: Pen) => { for (let k = 0; k < 3; k++) { const a = k * 2.094 - 1.57, b = a + 1.6; p.stroke([[120 + 80 * Math.cos(a), 120 + 80 * Math.sin(a)], [120 + 80 * Math.cos(a + 0.8), 120 + 80 * Math.sin(a + 0.8)], [120 + 80 * Math.cos(b), 120 + 80 * Math.sin(b)]], 18, "#2a8f6a"); const tx = 120 + 80 * Math.cos(b), ty = 120 + 80 * Math.sin(b); p.poly([[tx - 18, ty - 18], [tx + 22, ty], [tx - 10, ty + 22]], "#2a8f6a", 0); } };
// horloge — toile 200 x 200
const horloge = (p: Pen) => { p.ell(100, 100, 86, 86, "#fffaf0", 8); p.stroke([[100, 100], [100, 40]], 8, INK); p.stroke([[100, 100], [60, 120]], 8, INK); };
// flocon — toile 120 x 120
const flocon = (p: Pen) => { for (let k = 0; k < 3; k++) { const a = k * 1.047; p.stroke([[60 - 50 * Math.cos(a), 60 - 50 * Math.sin(a)], [60 + 50 * Math.cos(a), 60 + 50 * Math.sin(a)]], 8, "#ffffff"); } };
// train — toile 500 x 200
const train = (p: Pen) => { p.poly([[10, 40], [440, 40], [490, 110], [490, 170], [10, 170]], "#f4f4f8", 9); p.poly([[10, 130], [490, 130], [490, 150], [10, 150]], "#2a8f6a", 0); for (let i = 0; i < 5; i++) p.poly([[30 + i * 80, 60], [90 + i * 80, 60], [90 + i * 80, 110], [30 + i * 80, 110]], "#7fb3d1", 5); p.poly([[70, 72], [80, 72], [84, 106], [74, 106]], "#bcd6e8", 3); };

// ---------------- monde ----------------
const build = (root: THREE.Group) => {
  const b = new Batch(), nc = new Batch();
  // ===== ENTREPÔT DES OBJETS TROUVÉS (origine) =====
  nc.add(box(0, -0.2, -2, 12, 0.2, 16), mat("solE", () => ({ map: sol("e", "#b8bcc4", "#80848c") })));
  b.add(box(0, 0, -2.9, 12, 4.6, 0.2), mat("murE", { color: "#d8dce4" }));
  // rayons : fond (z = -2.75) et deux rangées sur les côtés
  const rmat = mat("rayon", () => ({ map: etageres }));
  b.add(box(-0.6, 0, -2.72, 5.0, 2.6, 0.1), rmat);
  b.add(box(-3.0, 0, -1.2, 0.5, 2.6, 2.8), rmat);
  b.add(box(3.4, 0, -1.2, 0.5, 2.6, 2.8), rmat);
  // guichet de la police (x = 1.6)
  b.add(box(1.7, 0, -0.9, 1.6, 1.0, 0.6), mat("guichet", { color: "#2c4f8a" }));
  b.add(box(1.7, 1.0, -0.9, 1.7, 0.05, 0.7), mat("guichetD", { color: "#e8e8ee" }));
  nc.add(box(1.7, 3.0, -2.75, 2.2, 0.5, 0.04), glow("panneauE", "#ffffff", 0.95));
  // ===== RUE DEVANT LA GARE (x = 40) =====
  nc.add(box(RX, -0.2, -10, 30, 0.2, 60, 3), mat("pave", () => ({ map: sol("p", "#b9b4aa", "#7a766e") })));
  nc.add(box(RX, -0.18, -10, 3.2, 0.2, 60), mat("route", () => ({ map: sol("r", "#6f747c", "#4a4f58") })));
  // la gare au fond (façade + auvent)
  b.add(box(RX, 0, -6, 9, 4.0, 1.0), mat("gare", { color: "#e8e2d4" }));
  b.add(box(RX, 2.6, -5.2, 6, 0.18, 1.2), mat("auventG", { color: "#2a8f6a" }));
  const murs = ["#f2c6a0", "#bfe0c4", "#fff0b8", "#c9dcff", "#f7c8d0", "#e3d0ff"];
  const signes: [string, string][] = [["コンビニ", "#2a8f6a"], ["傘", "#3a5fb0"], ["喫茶", "#b5417a"], ["交番", "#1c2a5a"], ["本屋", "#e0a800"], ["薬局", "#c0353a"]];
  for (const s of [-1, 1]) for (let i = 0; i < 5; i++) {
    const z = 6 - i * 5.2, h = 4.2 + ((i * 7 + (s > 0 ? 3 : 0)) % 4) * 0.6, x = RX + s * 5.2, c = murs[(i + (s > 0 ? 2 : 0)) % 6];
    b.add(box(x, 0, z, 3.2, h, 4.8), mat("m" + c, { color: c }));
    b.add(box(x, h, z, 3.8, 0.3, 5.3), mat("toitr", { color: "#f4f4f8" }));
    nc.add(box(x - s * 1.62, 0.1, z, 0.06, 2.0, 2.2), mat("vitrine", { color: "#7fb3d1" }));
    b.add(box(x - s * 1.7, 2.3, z, 0.5, 0.06, 3.6), mat("auvent" + (i % 2), { color: i % 2 ? "#c0353a" : "#2e6e8e" }));
    const [t, bg] = signes[(i + (s > 0 ? 3 : 0)) % 6]; const sn = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.8, 0.45), new THREE.MeshBasicMaterial({ map: vertSign(t + i + s, t.slice(0, 4), bg), fog: false })); sn.position.set(x - s * 1.9, 3.4, z + 1.6); sn.rotation.y = Math.PI / 2; root.add(sn);
  }
  b.build(root); nc.build(root, false);

  // ---------------- mise en scène ----------------
  return (t: number, f: number, api: Stage, s: Shot) => {
    const between = (a: number, c: number) => t >= a && t < c;
    const P = (o: Outfit, key: string, x: number, z: number, seed: number, front: any, y = 0) => api.person({ o, okey: key, x, y, z, seed, view: "front", front });
    const card = (key: string, draw: (p: Pen) => void, x: number, y: number, z: number, W: number, H: number, t0: number, w = 300, h = 300, roll = 0) => {
      const k = pop(ramp(t, t0, t0 + 0.3)) * (w === 360 && h === 140 ? 1.5 : 1); if (k > 0) api.card({ key, w, h, draw, x, y, z, W: W * k, H: H * k, roll });
    };
    const brille = (x0: number, y0: number, z: number, n: number, sx: number, sy: number, sc = 0.18) => { for (let i = 0; i < n; i++) { const u = (t * 1.6 + i * 0.37) % 1, k = Math.sin(u * Math.PI); api.card({ key: "etin", w: 120, h: 120, draw: etin, x: x0 + ((i * 0.618) % 1 - 0.5) * sx, y: y0 + ((i * 0.381) % 1) * sy, z, W: sc * k, H: sc * k }); } };
    // pluie : n gouttes dans une boîte centrée sur (x0, z0)
    const rain = (x0: number, z0: number, n: number, sx: number, sz: number, top = 4.2) => { for (let i = 0; i < n; i++) { const u = (t * 1.3 + i * 0.137) % 1; api.card({ key: "gt", w: 24, h: 120, draw: goutte, x: x0 + ((i * 0.618) % 1 - 0.5) * sx, y: top * (1 - u), z: z0 + ((i * 0.381) % 1 - 0.5) * sz, W: 0.03, H: 0.24, roll: 0.12 }); } };
    const paraAt = (key: string, x: number, y: number, z: number, W = 0.9, roll = 0) => api.card({ key, w: 300, h: 240, draw: para, x, y, z, W, H: W * 0.8, roll });

    // ===== RUE : intro (pluie), étape 3, la fin =====
    const rueIntro = t < T.rapp - 0.6 || t >= T.surtout - 0.1;
    if (rueIntro) {
      const fin = t >= T.surtout - 0.1;
      const yExpr = fin ? "sad" : t < T.plup ? "sad" : t < T.err ? "relief" : t < T.err + 0.5 ? "shock" : "nervous";
      P(YUKI, "yukiR", RX, 0.4, 2, { expr: yExpr, mode: "stand", facing: 0, arms: !fin && between(T.plup + 0.4, T.err) ? "up" : t < T.err || fin ? "cheeks" : "hold" });
      rain(RX, 0, 50, 4.5, 4);
      card("trainI", train, RX - 1.4, 1.4, -4.6, 2.6, 1.04, 0, 500, 200);
      card("nuageI", nuage, RX + 0.6, 3.6, -3, 1.6, 0.9, 0, 320, 180);
      if (!fin && t < T.plup) card("bulO", bulle("OUBLIÉ !"), RX - 0.55, 2.05, 0.8, 0.8, 0.6, T.si + 1.0);
      if (!fin && between(T.plup, T.rapp)) { paraAt("pK", RX, t >= T.err ? 1.8 : 2.15, 0.45, 0.95); card("ekon", etiq("コンビニ +1", "#2a8f6a", JP), RX + 0.75, 1.55, 0.6, 0.42, 0.16, T.plup + 0.3, 360, 140); }
      if (!fin && between(T.err, T.rapp)) card("croix", croix, RX, 1.8, 0.6, 0.42, 0.42, T.err + 0.1);
    }
    if (between(T.e3 - 0.1, TOI0 - 0.1)) {
      const sunny = t >= T.ciel;
      if (t < T.chacun) {
        // Yuki au guichet improvisé, la file vers le fond
        P(YUKI, "yukiQ", RX + 0.9, 0.9, 2, { expr: t < T.queue ? "proud" : "grin", mode: "stand", facing: -1, arms: "point" });
        card("tasP", ferme, RX + 0.55, 1.15, 1.0, 0.12, 0.45, T.e3 + 0.4, 80, 300);
        const n = t < T.queue ? 2 : t < T.japon ? 7 : 14;
        for (let i = 0; i < n; i++) P(PASSANTS[i % 7], "q" + i, RX - 0.2 - (i % 2) * 0.35, 0.3 - i * 0.85, 30 + i, { expr: i % 3 ? "smile_closed" : "smile", mode: "stand", facing: 1, arms: "hold" });
        if (t >= T.queue) card("etk", etiq("TOKYO", "#3a5fb0"), RX - 0.4, 2.6, -2.5, 0.9, 0.35, T.queue + 0.2, 360, 140);
        if (t >= T.japon) card("ejp", etiq("TOUT LE JAPON", "#c0353a"), RX - 0.4, 3.2, -6, 1.6, 0.62, T.japon + 0.2, 360, 140);
        if (t >= T.reve) [[RX + 1.9, 0.2], [RX + 2.6, -0.6]].forEach(([x, z], i) => P(POLICIER, "pol" + i, x, z, 50 + i, { expr: "smile_closed", mode: "stand", facing: -1, arms: "hold", tilt: -40 * Math.max(0, Math.sin((t - T.reve) * 3 + i)) }));
      } else if (t < VIDES0) {
        // chacun repart avec son parapluie ; le ciel s'ouvre
        for (let i = 0; i < 8; i++) { const x = RX - 2.4 + (i % 4) * 1.6 + (i > 3 ? 0.8 : 0), z = i > 3 ? -2.4 : -0.6; P(PASSANTS[i % 7], "d" + i, x, z, 30 + i, { expr: sunny ? "laugh" : "smile", mode: "stand", facing: 0, arms: "up" }); paraAt("pd" + i, x, 2.25 + Math.sin(t * 3 + i) * 0.05, z + 0.1, 0.9); }
        if (!sunny) { rain(RX, -1.5, 40, 6, 4); card("nuageC", nuage, RX, 4.6, -4, 2.4, 1.35, T.chacun, 320, 180); }
        else { card("sol", soleil, RX, 4.8, -4, 1.6, 1.6, T.ciel, 240, 240); brille(RX, 3.8, -3.5, 10, 4, 2, 0.3); }
      } else {
        // Yuki, les mains vides
        P(YUKI, "yukiV", RX, 0.4, 2, { expr: t < T.vides ? "flat" : "sad", mode: "stand", facing: 0, arms: "hold" });
        card("nuageV", nuage, RX, 2.3, 0.3, 0.8, 0.45, T.vides - 0.2, 320, 180);
        if (t >= T.vides) rain(RX, 0.4, 14, 0.6, 0.3, 2.6);
      }
    }
    // ===== ENTREPÔT =====
    if (between(T.rapp - 0.6, T.e3 - 0.1)) {
      card("eObj", etiq("落とし物", "#1c2a5a", JP), 1.6, 2.9, -2.7, 1.0, 0.39, T.rapp - 0.6, 360, 140);
      const step2 = t >= T.e2 - 0.1;
      const yExpr = t < T.police ? "wow" : t < T.transp ? "shock" : t < T.etapes ? "dazed" : t < T.e1 ? "proud" : t < T.dis ? "grin" : t < T.soupire ? "proud" : t < T.e2 ? "nervous"
        : t < T.ouvres ? "grin" : t < T.matin ? "flat" : t < T.pleut ? "dazed" : "shock";
      const inR = between(T.millions - 0.1, T.etapes - 0.1);
      P(YUKI, "yuki", step2 ? -0.4 : inR ? 0.15 : 0.6, step2 ? 0.2 : inR ? -1.1 : 0.3, 2, { expr: yExpr, mode: "stand", facing: step2 ? 0 : 1, arms: step2 ? "up" : t >= T.dis && t < T.soupire ? "point" : "hold" });
      if (!step2) P(POLICIER, "policier", 1.45, -1.4, 11, { expr: between(T.soupire, T.e2) ? "flat" : "smile_closed", mode: "stand", facing: -1, arms: "hold", tilt: between(T.soupire + 0.3, T.e2) ? -30 : 0 });
      // la vraie règle
      if (between(T.police, T.millions)) { paraAt("pP", 1.4, 1.25, -0.7, 0.6); brille(1.4, 1.1, -0.6, 5, 0.6, 0.4, 0.14); }
      if (between(T.millions, T.etapes)) {
        card("emil", etiq("MILLIONS / AN", "#c0353a"), -0.3, 2.45, -2.4, 0.9, 0.35, T.millions + 0.2, 360, 140);
        if (between(T.centaines, T.recy)) { card("ecent", etiq("☂ × 100 000+", "#3a5fb0"), -0.3, 2.0, -2.3, 0.8, 0.31, T.centaines + 0.2, 360, 140); brille(-0.6, 0.6, -2.5, 10, 4, 1.8, 0.24); }
        if (between(T.transp, T.personne)) for (let i = 0; i < 5; i++) paraAt("pt" + i, -1.6 + i * 0.5, 1.2, -2.2, 0.46);
        if (between(T.personne, T.recy)) card("bulV", bulle("…"), 0.2, 1.6, -1.6, 0.5, 0.38, T.personne + 0.3);
        if (t >= T.recy) { card("recy", recyc, -0.6, 1.4, -2.2, 0.7, 0.7, T.recy, 240, 240); card("e3m", etiq("3 MOIS", "#2a8f6a"), -0.6, 2.0, -2.1, 0.5, 0.19, T.recy + 0.4, 360, 140); }
      }
      if (between(T.etapes, T.e1)) [["1", "#3f6fb5"], ["2", "#2a8f6a"], ["3", "#c0353a"]].forEach(([n, c], i) => card("num" + n, rond(n, c), -0.3 + i * 0.5, 2.1, 0.6, 0.3, 0.3, T.etapes + 0.15 * i));
      // étape 1
      if (between(T.e1, T.e2)) {
        if (t >= T.entrepot) brille(-0.6, 0.8, -2.5, 8, 4, 1.6, 0.22);
        if (between(T.dis, T.soupire)) card("bulT", bulle("TRANSPARENT !"), 0.6, 2.1, 0.7, 0.55, 0.42, T.dis + 0.3);
        if (t >= T.soupire) card("bulS", bulle("ハァ…"), 1.45, 2.3, -1.2, 0.45, 0.34, T.soupire + 0.3);
      }
      // étape 2 : les parapluies ouverts s'accumulent autour d'elle
      if (step2) {
        const n = t < T.ouvres ? 1 : Math.min(18, 1 + Math.floor((t - T.ouvres) * 2.2));
        for (let i = 0; i < n; i++) { const a = i * 2.39996, r = 0.35 + Math.sqrt(i) * 0.38; paraAt("po" + i, -0.4 + Math.cos(a) * r * 1.2, 0.35 + (i % 3) * 0.25 + (i === 0 ? 1.85 : 0), -0.4 - Math.abs(Math.sin(a)) * r, i === 0 ? 0.95 : 0.8, Math.sin(a) * 0.3); }
        if (between(T.ouvres, T.matin)) card("bulN", bulle(t < T.ouvres + 1.2 ? "NON" : "NON…"), 0.7, 2.3, 0.6, 0.42, 0.32, T.ouvres + 0.3);
        if (t >= T.matin) { card("horl", horloge, 1.6, 2.4, -2.5, 0.5, 0.5, T.matin, 200, 200); card("ehiv", etiq(t < T.matin + 1.0 ? "MATIN" : "HIVER", t < T.matin + 1.0 ? "#e0a800" : "#3a5fb0"), 1.6, 1.85, -2.4, 0.5, 0.19, T.matin + 0.2, 360, 140); }
        if (t >= T.matin + 1.0) for (let i = 0; i < 8; i++) { const u = (t * 0.4 + i * 0.13) % 1; api.card({ key: "fl", w: 120, h: 120, draw: flocon, x: -2 + i * 0.5, y: 3.2 * (1 - u), z: 0.2 - (i % 3) * 0.8, W: 0.12, H: 0.12, roll: t + i }); }
        if (t >= T.pleut) { rain(-0.4, -0.6, 50, 5, 3, 3.6); card("nuageE", nuage, -0.4, 3.3, -1.4, 1.4, 0.8, T.pleut, 320, 180); }
      }
    }
    // ===== FIN =====
    if (between(TOI0 - 0.1, T.surtout - 0.1)) {
      P(YUKI, "yuki", RX, 3.2, 2, { expr: t < T.abo ? "grin" : "laugh", mode: "stand", arms: t >= T.abo ? "up" : "point", wave: t >= T.abo ? t * 3 : undefined });
      if (t < T.abo) { paraAt("pF", RX - 0.3, 2.15, 3.0, 0.34); card("qF", bulle("?"), RX + 0.3, 2.15, 3.0, 0.26, 0.2, TOI0 + 0.5); }
    }
  };
};

export const PARAPLUIE: ShortDef = {
  id: "Parapluie", frames: END, shots: SHOTS, words: words as any, audio: "parapluie/mix.wav",
  moods: { jour, pluie, interdit, nuit, soir }, sun: [0.5, 0.8, 0.5], build,
  light: [
    { f: 0, mood: "pluie" }, { f: F(T.err), mood: "interdit", dur: 5 }, { f: F(T.rapp - 0.6), mood: "jour", dur: 8 },
    { f: F(T.matin + 1.0), mood: "nuit", dur: 12 }, { f: F(T.e3 - 0.08), mood: "pluie" }, { f: F(T.ciel), mood: "soir", dur: 10 },
    { f: F(VIDES0 - 0.08), mood: "pluie" }, { f: F(TOI0 - 0.08), mood: "jour", dur: 10 }, { f: F(T.surtout - 0.08), mood: "pluie", dur: 8 },
  ],
  titles: [
    { a: 0, b: F(T.err), txt: "PARAPLUIE\nOUBLIÉ", size: 88 },
    { a: F(T.err), b: F(T.rapp - 0.6), txt: "ERREUR !", col: "rouge" },
    { a: F(T.rapp - 0.6), b: F(T.millions - 0.1), txt: "LA VRAIE RÈGLE", col: "vert" },
    { a: F(T.transp), b: F(T.etapes - 0.1), txt: "TOUS\nIDENTIQUES", size: 92 },
    { a: F(T.etapes), b: F(T.e1), txt: "3 ÉTAPES" },
    { a: F(T.e1), b: F(T.e1 + 2.2), txt: "ÉTAPE 1" },
    { a: F(T.e2), b: F(T.e2 + 2.2), txt: "ÉTAPE 2" },
    { a: F(T.pleut), b: F(T.e3 - 0.1), txt: "IL PLEUT\nDEDANS !", size: 92, col: "rouge" },
    { a: F(T.e3), b: F(T.e3 + 2.2), txt: "ÉTAPE 3" },
    { a: F(T.ciel), b: F(VIDES0 - 0.1), txt: "PLUS JAMAIS\nDE PLUIE", size: 88, col: "vert" },
    { a: F(TOI0), b: F(T.abo), txt: "DÉJÀ PERDU\nUN PARAPLUIE ?", size: 80 },
    { a: F(T.abo), b: F(T.surtout), txt: "ABONNE-TOI !", col: "rouge" },
  ],
};
