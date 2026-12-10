// Short 2, « S'évader de prison en Allemagne » : mêmes moteur et caméra que le short 1, mais personnages, textures,
// décors, objets 3D, musique et deux plans vidéo générés dans Higgsfield (voir shorts/prison/PROMPTS.md).
import * as THREE from "three";
import { ShortDef, Shot, Stage, V3, FPS, sayer, ss, sss, pop, ramp, mix, clamp01, Mood, loadTex, loadGlb } from "../moteur/engine";
import { Batch, box, cyl, rod, ctex, mat, glow, V } from "../moteur/geo";
import { twoTone } from "../moteur/look/shade";
import { NOINK } from "../moteur/look/ink";
import { LIGHTS } from "../moteur/look/lights";
import { GRADES } from "../moteur/look/grade";
import { Pen, INK } from "../moteur/toon";
import words from "./prison-words.json";

const say = sayer(words as any);
const F = (t: number) => Math.round(t * FPS);
const T = {
  justice: say("La justice"), humain: say("humain"), klaus: say("Alors Klaus"), sauf: say("sauf qu'il"), piege: say("piège"), casser: say("Casser"), int1: say("Interdit"), bous: say("Bousculer"), int2: say("Interdit", 2),
  faire: say("Se faire"), copain: say("C'est le copain"), pris2: say("prison", 2), donc: say("Donc"), attend: say("attend"), jour: say("Et un jour"), oublie: say("oublie"), porte: say("porte"), sort: say("Il sort"), la: say("Et là"), fige: say("fige"), unif: say("L'uniforme"),
  appart: say("Il appartient"), part: say("S'il part"), delit: say("délit"), fait: say("En fait"), facon: say("solution"), nu: say("Tout nu"), casse: say("Rien cassé"), vole: say("Rien volé"), pers: say("Personne"), evas: say("L'évasion", 2), sauf2: say("Sauf que"), monde: say("monde"), alors2: say("Alors il"), plante: say("plante"), cacher: say("cacher"), vol: say("Vol de"), retour: say("Retour"), fin: say("prison", 4),
};
const END = F(40.0);
const D = LIGHTS.day;
const cellule: Mood = { L: { ...D, lit: [1.42, 1.26, 1.06], shade: [0.36, 0.36, 0.52], lift: [0.04, 0.05, 0.12], sideK: 0.84, fog: "#8a93b8", fogNear: 22, fogFar: 90, charTint: [1, 0.96, 0.93], charShade: 0.8 }, sat: 1.1, sky: ["#ffd9a8", "#f7c79a", "#bcd0ea", "#8db6e6", "#6a9fe0"] };
const dehors: Mood = { L: { ...D, lit: [1.62, 1.42, 1.1], shade: [0.42, 0.37, 0.56], lift: [0.05, 0.05, 0.13], sideK: 0.86, fog: "#f3d9b8", fogNear: 40, fogFar: 220, charTint: [1, 0.97, 0.92], charShade: 0.84 }, sat: 1.1, sky: ["#ffd9a8", "#f7c79a", "#bcd0ea", "#8db6e6", "#6a9fe0"] };
const bleu: Mood = { L: { ...D, lit: [0.82, 0.88, 1.28], shade: [0.22, 0.24, 0.46], lift: [0.03, 0.04, 0.12], fog: "#232c6b", fogNear: 14, fogFar: 70, charTint: [0.76, 0.83, 1.0], charShade: 0.74, sideTint: [0.7, 0.72, 1.0] }, sat: 1.15, sky: ["#2c3778", "#232c6b", "#1b2358", "#141b49", "#0e1438"], grade: GRADES.golden };
const rouge: Mood = { ...bleu, L: { ...bleu.L, lit: [1.35, 0.5, 0.45], shade: [0.34, 0.14, 0.24], charTint: [1, 0.78, 0.74], fog: "#5a1f3a" } };

const G: V3 = [60, 0, 0], P: V3 = [130, 0, 0], J: V3 = [200, 0, 0]; // portail, place, tribunal
const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const shot = (a: number, b: number, s: Omit<Shot, "a" | "b">): Shot => ({ a, b, ...s });
const SI: V3 = [0.5, 0.75, 0.75], SO: V3 = [0.55, 0.7, 0.65];
const sortX = (t: number) => mix(-0.9, 1.5, ramp(t, T.sort - 0.3, T.fige)); // Klaus marche devant le portail
const SHOTS: Shot[] = [
  shot(0, F(T.justice - 0.1), { from: { pos: [0, 1, 5], look: [0, 1, 0] }, video: "prison/hook.mp4", videoFrom: 0, videoRate: 1.5 }),
  shot(F(T.justice - 0.1), F(T.humain - 0.35), { from: { pos: at(J, 0.5, 2.2, 5.6), look: at(J, 0, 1.95, 0), fov: 40 }, to: { pos: at(J, 0.15, 1.95, 4.5), look: at(J, 0, 1.95, 0), fov: 39 }, blur: 4, sun: SI }),
  shot(F(T.humain - 0.35), F(T.klaus - 0.1), { from: { pos: at(J, -0.1, 2.0, 4.6), look: at(J, 0.05, 2.0, 0), fov: 39 }, to: { pos: at(J, -0.05, 2.02, 4.1), look: at(J, 0.05, 2.02, 0), fov: 39 }, glide: 10, blur: 6, sun: SI, kicks: [F(T.humain)] }),
  shot(F(T.klaus - 0.1), F(T.sauf - 0.06), { from: { pos: [0.0, 1.7, 4.8], look: [-0.72, 1.25, -1.4], fov: 40 }, to: { pos: [-0.75, 1.35, 1.9], look: [-0.75, 1.0, -1.4], fov: 40 }, sun: SI }),
  shot(F(T.sauf - 0.06), F(T.casser - 0.08), { from: { pos: [-0.7, 1.4, 1.4], look: [-0.75, 1.1, -1.4], fov: 38 }, to: { pos: [-0.75, 1.3, 0.6], look: [-0.75, 1.17, -1.4], fov: 37 }, glide: 10, blur: 8, sun: SI, capY: 1600, kicks: [F(T.piege)] }),
  shot(F(T.casser - 0.08), F(T.bous - 0.1), { from: { pos: [-1.5, 1.35, 4.0], look: [-0.72, 1.1, -0.3], fov: 38 }, to: { pos: [-1.35, 1.3, 3.6], look: [-0.72, 1.1, -0.3], fov: 37 }, glide: 14, blur: 3, sun: SI, kicks: [F(T.int1)] }),
  shot(F(T.bous - 0.1), F(T.faire - 0.1), { from: { pos: [4.4, 1.35, 6.2], look: [5.1, 1.15, 0.9], fov: 43 }, to: { pos: [4.8, 1.3, 5.7], look: [5.1, 1.15, 0.9], fov: 40 }, glide: 14, blur: 2, sun: SI, kicks: [F(T.int2)] }),
  shot(F(T.faire - 0.1), F(T.copain - 0.08), { from: { pos: [0.75, 1.45, 5.7], look: [-0.16, 1.12, 0.2], fov: 42 }, to: { pos: [0.55, 1.4, 5.2], look: [-0.16, 1.12, 0.2], fov: 41 }, glide: 14, blur: 2, sun: SI }),
  shot(F(T.copain - 0.08), F(T.donc - 0.08), { from: { pos: [-0.2, 1.35, 4.2], look: [-0.6, 1.05, -0.6], fov: 40 }, to: { pos: [-0.72, 1.25, 2.6], look: [-0.74, 1.1, -0.6], fov: 38 }, sun: SI, kicks: [F(T.pris2)] }),
  shot(F(T.donc - 0.08), F(T.jour - 0.08), { from: { pos: [-0.5, 1.4, 1.2], look: [0.1, 1.3, -2.8], fov: 44 }, to: { pos: [-0.3, 1.35, 0.8], look: [0.12, 1.2, -2.8], fov: 43 }, glide: 10, sun: SI, capY: 1560 }),
  shot(F(T.jour - 0.08), F(T.oublie - 0.05), { from: { pos: [1.2, 1.4, 4.9], look: [1.4, 1.2, 0.9], fov: 40 }, path: (_u, t) => { const x = gardeX(t); return { pos: [mix(1.2, x - 0.1, 0.8), 1.4, 4.7], look: [x, 1.15, 0.9], fov: 40 }; }, blur: 2, sun: SI }),
  shot(F(T.oublie - 0.05), F(T.sort - 0.1), { from: { pos: [2.2, 1.5, 4.6], look: [0.85, 1.2, 0], fov: 40 }, to: { pos: [1.1, 1.35, 3.1], look: [0.62, 1.15, -0.4], fov: 40 }, glide: 16, sun: SI }),
  shot(F(T.sort - 0.1), F(T.fige - 0.08), { from: { pos: at(G, 0, 1.6, 8), look: at(G, 0, 1.4, 0) }, path: (u, t) => ({ pos: at(G, sortX(t) * 0.8 - 0.4, 1.3 + 0.1 * u, 7.2 - 1.7 * u), look: at(G, sortX(t) * 0.95, 1.05, 1.2), fov: 38 }), sun: SO }),
  shot(F(T.fige - 0.08), F(T.appart - 0.1), { from: { pos: at(G, 1.5, 1.35, 5.2), look: at(G, 1.5, 1.2, 1.2), fov: 36 }, to: { pos: at(G, 1.5, 1.3, 4.5), look: at(G, 1.5, 1.22, 1.2), fov: 35 }, glide: 5, blur: 5, sun: SO, capY: 1560, kicks: [F(T.fige), F(T.unif)] }),
  shot(F(T.appart - 0.1), F(T.fait - 0.06), { from: { pos: at(G, 1.7, 1.05, 4.6), look: at(G, 1.53, 0.98, 1.2), fov: 36 }, to: { pos: at(G, 1.6, 1.0, 4.2), look: at(G, 1.53, 1.0, 1.2), fov: 35 }, glide: 12, blur: 8, sun: SO, capY: 1560, kicks: [F(T.delit)] }),
  shot(F(T.fait - 0.06), F(T.nu - 0.1), { from: { pos: at(G, 1.4, 1.4, 4.6), look: at(G, 1.5, 1.2, 1.2), fov: 36 }, to: { pos: at(G, 1.5, 1.38, 4.0), look: at(G, 1.5, 1.25, 1.2), fov: 37 }, glide: 14, blur: 7, sun: SO, capY: 1600 }),
  shot(F(T.nu - 0.1), F(T.casse - 0.06), { from: { pos: at(G, 0.7, 0.5, 6.2), look: at(G, 0.95, 0.9, 1.4), fov: 42 }, to: { pos: at(G, 0.75, 0.5, 5.8), look: at(G, 0.95, 0.92, 1.4), fov: 42 }, sun: SO, capY: 1520, kicks: [F(T.nu + 0.3)] }),
  shot(F(T.casse - 0.06), F(T.evas - 0.1), { from: { pos: at(G, 0.2, 1.4, 7.0), look: at(G, 0, 1.4, 2.0), fov: 40 }, to: { pos: at(G, 0, 1.4, 7.9), look: at(G, 0, 1.4, 3.2), fov: 40 }, glide: 14, blur: 3, sun: SO, capY: 1640 }),
  shot(F(T.evas - 0.1), F(T.sauf2 - 0.08), { from: { pos: at(G, 0.2, 0.75, 8.2), look: at(G, 0, 1.02, 3.4), fov: 38 }, to: { pos: at(G, 0, 0.7, 7.5), look: at(G, 0, 1.08, 3.4), fov: 37 }, glide: 12, blur: 6, sun: SO, capY: 1560 }),
  shot(F(T.sauf2 - 0.08), F(T.monde - 0.25), { from: { pos: at(P, 0.9, 1.5, 4.0), look: at(P, 0.75, 1.2, -2), fov: 46 }, to: { pos: at(P, -0.5, 1.4, 3.6), look: at(P, -0.55, 1.15, -2), fov: 45 }, sun: SO, capY: 1520 }),
  shot(F(T.monde - 0.25), F(T.alors2 - 0.05), { from: { pos: at(P, 0, 1.4, 7.8), look: at(P, 0, 1.0, 3.6), fov: 37 }, to: { pos: at(P, 0, 1.35, 7.1), look: at(P, 0, 1.0, 3.6), fov: 36 }, glide: 6, blur: 6, sun: SO, capY: 1520, kicks: [F(T.monde)] }),
  shot(F(T.alors2 - 0.05), F(T.plante + 0.32), { from: { pos: at(P, 0.5, 1.45, 8.8), look: at(P, 0.45, 1.05, 3.6), fov: 40 }, to: { pos: at(P, 0.5, 1.35, 7.8), look: at(P, 0.5, 1.05, 3.6), fov: 38 }, glide: 10, blur: 4, sun: SO, capY: 1520, kicks: [F(T.plante)] }),
  shot(F(T.plante + 0.32), F(T.vol - 0.04), { from: { pos: [0, 1, 5], look: [0, 1, 0] }, video: "prison/course.mp4", videoFrom: 12, videoRate: 1.25 }),
  shot(F(T.vol - 0.04), F(T.retour - 0.02), { from: { pos: at(P, -0.55, 1.35, 7.3), look: at(P, -0.43, 1.0, 1), fov: 40 }, to: { pos: at(P, -0.5, 1.35, 6.9), look: at(P, -0.43, 1.0, 1), fov: 40 }, blur: 4, sun: SO, kicks: [F(T.vol + 0.1)] }),
  shot(F(T.retour - 0.02), END, { from: { pos: [-0.3, 1.35, 4.4], look: [-0.7, 1.0, -0.9], fov: 42 }, to: { pos: [-0.78, 1.25, 3.0], look: [-0.88, 1.0, -0.9], fov: 41 }, sun: SI, kicks: [F(T.fin)] }),
];
function gardeX(t: number) { return mix(0.2, 4.6, ramp(t, T.jour - 0.5, T.oublie + 1.0)); }

// ---------------- chargement ----------------
const IMGS = ["k_corps", "c_gateau", "c_choc", "c_boude", "o_plante", "o_ampoule", "o_coeur", "o_cadenas", "o_menottes", "k_furtif", "k_marche", "k_fige", "k_assis", "k_scie", "k_barreaux", "k_plan", "k_pousse", "h_joie", "h_nerveux", "h_choc", "h_ruse", "h_ennui", "h_fier", "n_victoire", "n_plante", "n_course", "n_choc", "g_dort", "g_part", "g_crie", "g_severe", "p_mamie", "p_ado", "p_jogger", "p_jardinier", "j_coeur", "j_marteau", "j_hausse", "c_barreaux", "c_chuchote", "o_uniforme", "o_cles", "maison", "boulang", "facade"];
const TEX = ["mur", "sol", "paves", "bois", "fond", "fer"], GLB = ["lit", "fontaine", "plante", "chariot"];
const load = async () => {
  const A: any = { img: {}, tex: {}, glb: {} };
  await Promise.all([...IMGS.map(async (k) => (A.img[k] = await loadTex(`prison/img/${k}.png`))), ...TEX.map(async (k) => (A.tex[k] = await loadTex(`prison/tex/${k}.jpg`))), ...GLB.map(async (k) => (A.glb[k] = await loadGlb(`prison/glb/${k}.glb`)))]);
  return A;
};
/** modèle 3D importé : éclairage deux tons, posé au sol, à la hauteur voulue */
const prop = (src: THREE.Group, h: number) => {
  const g = new THREE.Group(), o = src.clone(true);
  o.traverse((c: any) => { if (c.isMesh) { const m = c.material as THREE.MeshStandardMaterial; c.material = twoTone(new THREE.MeshLambertMaterial({ map: m.map, color: m.map ? "#ffffff" : m.color })); c.castShadow = c.receiveShadow = true; } });
  const b = new THREE.Box3().setFromObject(o), s = h / (b.max.y - b.min.y), c = b.getCenter(new THREE.Vector3());
  o.position.set(-c.x * s, -b.min.y * s, -c.z * s); o.scale.setScalar(s); g.add(o); return g;
};

// ---------------- dessins 2D ----------------
const tampon = (txt: string, col = "#d8342f") => (p: Pen) => {
  const g = p.g; g.translate(300, 130); g.rotate(-0.1);
  p.poly([[-280, -105], [280, -105], [280, 105], [-280, 105]], "#fff8e6", 20);
  g.strokeStyle = col; g.lineWidth = 14; g.strokeRect(-256, -82, 512, 164);
  g.fillStyle = col; g.font = '900 104px "Titre","Arial Black"'; g.textAlign = "center"; g.textBaseline = "middle";
  let fs = 104; while (g.measureText(txt).width > 480) { fs -= 4; g.font = `900 ${fs}px "Titre","Arial Black"`; } g.fillText(txt, 0, 6);
};
const coeur = (p: Pen) => { const pts: [number, number][] = []; for (let i = 0; i <= 60; i++) { const a = (i / 60) * Math.PI * 2; pts.push([150 + 8 * 16 * Math.sin(a) ** 3, 140 - 8 * (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a))]); } p.poly(pts, "#e8415a", 13); p.ell(95, 95, 24, 16, "#ffc2cc", 0, 0, 360, -35); };
const censure = (p: Pen) => { p.poly([[10, 10], [510, 10], [510, 150], [10, 150]], "#17131c", 0); const g = p.g; g.fillStyle = "#fff"; g.font = '900 92px "Titre","Arial Black"'; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("CENSURÉ", 260, 86); };
const etiquette = (p: Pen) => { const g = p.g; p.stroke([[40, 20], [110, 90]], 10, "#f3e7cf"); p.poly([[60, 130], [130, 70], [590, 70], [590, 290], [130, 290], [60, 230]], "#fff3cf", 15); p.ell(120, 180, 18, 18, "#b98f55", 8); g.fillStyle = INK; g.textAlign = "center"; g.textBaseline = "middle"; g.font = '900 66px "Titre","Arial Black"'; g.fillText("PROPRIÉTÉ", 370, 145); g.font = '900 50px "Titre","Arial Black"'; g.fillText("DE LA PRISON", 370, 222); };
const coche = (txt: string) => (p: Pen) => { const g = p.g; p.poly([[14, 14], [586, 14], [586, 136], [14, 136]], "#ffffff", 13); p.poly([[34, 34], [114, 34], [114, 116], [34, 116]], "#4f9a3d", 8); p.stroke([[50, 76], [70, 98], [100, 52]], 14, "#ffffff"); g.fillStyle = INK; g.textAlign = "left"; g.textBaseline = "middle"; g.font = '900 56px "Titre","Arial Black"'; let fs = 56; while (g.measureText(txt).width > 430) { fs -= 2; g.font = `900 ${fs}px "Titre","Arial Black"`; } g.fillText(txt, 138, 80); };
const rayons = (a: number) => (p: Pen) => { for (let i = 0; i < 14; i++) { const t = a + (i * 6.283) / 14; p.poly([[500, 500], [500 + 700 * Math.cos(t - 0.1), 500 + 700 * Math.sin(t - 0.1)], [500 + 700 * Math.cos(t + 0.1), 500 + 700 * Math.sin(t + 0.1)]], "#ffe27a", 0); } };
const eclat = (p: Pen) => { const pts: [number, number][] = []; for (let i = 0; i < 24; i++) { const r = i % 2 ? 90 : 190, a = (i / 24) * 6.283; pts.push([200 + r * Math.cos(a), 200 + r * Math.sin(a)]); } p.poly(pts, "#ffffff", 0); };
const zzz = (p: Pen) => { for (const [x, y, s] of [[60, 190, 1], [120, 120, 1.4], [200, 40, 1.8]] as const) p.stroke([[x - 20 * s, y - 20 * s], [x + 20 * s, y - 20 * s], [x - 20 * s, y + 20 * s], [x + 20 * s, y + 20 * s]], 9 * s); };
const ampoule = (p: Pen) => { for (let i = 0; i < 8; i++) { const a = (i / 8) * 6.283; p.stroke([[150 + 110 * Math.cos(a), 130 + 110 * Math.sin(a)], [150 + 140 * Math.cos(a), 130 + 140 * Math.sin(a)]], 13, "#ffd935"); } p.ell(150, 130, 82, 86, "#ffe36b", 13); p.poly([[112, 205], [188, 205], [180, 268], [120, 268]], "#b9c3cf", 11); };
const marques = (n: number) => ctex("marques" + n, 512, 256, (g) => { g.clearRect(0, 0, 512, 256); g.strokeStyle = "#f1ece0"; g.lineWidth = 9; g.lineCap = "round"; for (let i = 0; i < n; i++) { const r = Math.floor(i / 25), c = i % 25, gr = Math.floor(c / 5), k = c % 5, x = 20 + gr * 98 + k * 18, y = 24 + r * 78; g.beginPath(); if (k < 4) { g.moveTo(x, y); g.lineTo(x + 3, y + 56); } else { g.moveTo(x - 82, y + 48); g.lineTo(x + 2, y + 8); } g.stroke(); } });

// ---------------- monde ----------------
const build = (root: THREE.Group, A: any) => {
  const b = new Batch(), nc = new Batch(), I = A.img as Record<string, THREE.Texture>;
  const mur = mat("pmur", () => ({ map: A.tex.mur })), sol = mat("psol", () => ({ map: A.tex.sol })), pav = mat("ppav", () => ({ map: A.tex.paves })), bois = mat("pbois", () => ({ map: A.tex.bois })), fer = mat("pfer", () => ({ map: A.tex.fer, color: "#c4cde0" })), ferf = mat("pferf", () => ({ map: A.tex.fer, color: "#8f98b0" }));
  // ---- cellule + couloir ----
  nc.add(box(0, -0.2, 0, 34, 0.2, 16, 3.2), sol);
  nc.add(box(0, 0, -4.15, 5.4, 4.2, 0.3, 2.4), mur); for (const s of [-1, 1]) nc.add(box(s * 2.05, 0, -2.05, 0.3, 4.2, 4.1, 2.4), mur);
  for (const s of [-1, 1]) nc.add(box(s * 9.6, 0, -0.1, 14.8, 4.2, 0.3, 2.4), mur);
  nc.add(box(0, 3.1, -0.05, 4.4, 1.1, 0.3, 2.4), mur); const grille = new THREE.Group(); root.add(grille); const gb = new Batch(); gb.add(box(0, 2.98, 0, 4.0, 0.12, 0.2), ferf); gb.add(box(0, 0, 0, 4.0, 0.1, 0.2), ferf);
  for (const x of [-1.46, -1.05, -0.45]) gb.add(rod([x, 0, 0], [x, 3.0, 0], 0.03), fer);
  for (const x of [1.35, 1.64]) gb.add(rod([x, 0, 0], [x, 3.0, 0], 0.035), fer);
  for (const x of [-1.85, -0.02, 1.22, 1.85]) gb.add(box(x, 0, 0, 0.09, 3.0, 0.11), ferf); for (const y of [0.62, 2.1]) { gb.add(box(-0.94, y, 0, 1.8, 0.06, 0.06), ferf); gb.add(box(1.53, y, 0, 0.6, 0.06, 0.06), ferf); }
    gb.build(grille);
  // porte : pivote autour de x = 0.02
  const door = new THREE.Group(), db = new Batch(); for (let i = 0; i < 4; i++) db.add(rod([0.12 + i * 0.32, 0.08, 0], [0.12 + i * 0.32, 2.92, 0], 0.03), fer); for (const y of [0.06, 0.62, 2.88]) db.add(box(0.6, y, 0, 1.16, 0.09, 0.09), ferf); db.add(box(1.1, 0.85, 0.02, 0.12, 0.26, 0.1), mat("serrure", () => ({ map: A.tex.fer, color: "#d8b25a" }))); db.build(door); door.position.set(0.02, 0, 0); root.add(door);
  // fenêtre du fond
  nc.add(box(-0.75, 2.2, -4.0, 1.1, 1.2, 0.06), glow("ciel", "#bfe0ff", 1.15)); for (let i = 0; i < 5; i++) b.add(rod([-1.15 + i * 0.2, 2.2, -3.95], [-1.15 + i * 0.2, 3.4, -3.95], 0.03), ferf); b.add(box(-0.75, 2.12, -3.95, 1.3, 0.1, 0.2), ferf); b.add(box(-0.75, 3.36, -3.95, 1.3, 0.1, 0.2), ferf);
  const lit = prop(A.glb.lit, 1.75); lit.position.set(1.15, 0, -2.6); lit.rotation.y = -Math.PI / 2 - 0.05; root.add(lit);
  b.add(cyl(-1.55, 0, -3.4, 0.24, 0.42, 20, 0.3), mat("seau", { color: "#8a93a5" }));
  const mk = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 0.95), new THREE.MeshBasicMaterial({ map: marques(3), transparent: true, depthWrite: false })); mk.position.set(0.85, 2.75, -3.98); mk.layers.set(NOINK); root.add(mk);
  for (const x of [-6, 4.2, 8]) { b.add(box(x, 2.75, 0.2, 0.5, 0.16, 0.36), ferf); nc.add(box(x, 2.62, 0.22, 0.4, 0.13, 0.28), glow("lampe", "#fff0c2", 1.7)); }
  for (const x of [-4.4, 6.6]) { b.add(box(x, 0, 0.1, 1.3, 2.5, 0.16, 1.3), bois); for (const y of [0.4, 2.0]) b.add(box(x, y, 0.2, 1.32, 0.14, 0.06), ferf); b.add(box(x, 1.65, 0.2, 0.5, 0.32, 0.06), ferf); }
  // ---- portail ----
  const plane = (t: THREE.Texture, x: number, z: number, h: number, mirror = false, y = 0) => { const im = t.image as any, w = (h * im.width) / im.height, m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), twoTone(new THREE.MeshLambertMaterial({ map: t, alphaTest: 0.5, side: THREE.DoubleSide }))); m.position.set(x, h / 2 + y, z); if (mirror) m.scale.x = -1; m.layers.set(NOINK); m.receiveShadow = true; m.castShadow = true; m.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: t, alphaTest: 0.5 }); root.add(m); return m; };
  for (const o of [G, P]) nc.add(box(o[0], -0.2, 10, 60, 0.2, 60, 4.2), pav);
  for (const o of [G, P]) { const c = new THREE.CylinderGeometry(95, 95, 74, 48, 1, true, Math.PI - 1.15, 2.3); c.scale(-1, 1, 1); const tx = A.tex.fond; const m = new THREE.Mesh(c, new THREE.MeshBasicMaterial({ map: tx, side: THREE.DoubleSide, fog: false, color: new THREE.Color(0.94, 0.94, 0.94) })); m.position.set(o[0], 20, o[2] + 10); m.layers.set(NOINK); m.frustumCulled = false; root.add(m); }
  plane(I.facade, G[0], -1.2, 12.5, false, -0.52); for (const s of [-1, 1]) nc.add(box(G[0] + s * 11.5, 0, -1.5, 14.5, 6.5, 0.5, 2.6), mur);
  for (const s of [-1, 1]) { b.add(box(G[0] + s * 5.4, 0, 0.2, 0.7, 1.1, 0.7, 1.4), mur); b.add(cyl(G[0] + s * 5.4, 1.1, 0.2, 0.34, 0.3, 20), fer); const g = new THREE.IcosahedronGeometry(0.62, 3); g.translate(G[0] + s * 6.8, 0.5, 0.6); b.add(g, mat("buis", { color: "#5f9a4c" })); }
  // ---- place du village ----
  plane(I.maison, P[0] - 5.2, -8.5, 9.4); plane(I.boulang, P[0] + 0.9, -9, 8.2); plane(I.maison, P[0] + 6.6, -8.2, 9.0, true); plane(I.boulang, P[0] - 11, -7.5, 8, true); plane(I.maison, P[0] + 12, -7, 9.6);
  const font = prop(A.glb.fontaine, 2.6); font.position.set(...at(P, -3.4, 0, -4.2)); root.add(font);
  const char = prop(A.glb.chariot, 2.5); char.position.set(...at(P, 2.5, 0, -0.2)); char.rotation.y = -0.5; root.add(char);
  const plantes = [at(P, 2.9, 0, 1.6), at(P, 3.5, 0, 1.4)].map((p, i) => { const g = prop(A.glb.plante, 1.0 + 0.08 * i); g.position.set(...p); g.rotation.y = i * 1.3; root.add(g); return g; });
  // ---- tribunal ----
  nc.add(box(J[0], -0.2, 0, 14, 0.2, 14, 2.4), bois); nc.add(box(J[0], 0, -1.6, 12, 5.5, 0.3, 2.6), mat("tmur", () => ({ map: A.tex.bois, color: "#f0b98c" }))); for (const s of [-1, 1]) { b.add(cyl(J[0] + s * 1.9, 0, -1.2, 0.26, 5.5, 22), mat("colonne", { color: "#efe4cf" })); b.add(box(J[0] + s * 1.9, 0, -1.2, 0.8, 0.4, 0.8), mat("colonne", { color: "#efe4cf" })); }
  b.add(box(J[0], 0, 1.0, 3.6, 1.18, 0.9, 1.3), mat("pupitre", () => ({ map: A.tex.bois, color: "#e0b48a" }))); b.add(box(J[0], 1.18, 1.0, 3.9, 0.12, 1.15), mat("pupitre2", { color: "#8a5a34" }));
  b.add(cyl(0, 0, 0, 0.95, 0.12, 48), mat('or', { color: '#d8a93f' }), new THREE.Matrix4().makeRotationX(Math.PI / 2).setPosition(J[0], 3.55, -1.42)); for (const r of [[0.08, 1.2, 0, 3.55], [1.1, 0.08, 0, 3.95]] as const) b.add(box(J[0] + r[2], r[3] - r[1] / 2, -1.2, r[0], r[1], 0.12), mat('or2', { color: '#8a5f1e' })); for (const s of [-1, 1]) { b.add(box(J[0] + s * 0.5, 3.45, -1.2, 0.03, 0.5, 0.08), mat('or2', { color: '#8a5f1e' })); b.add(box(J[0] + s * 0.5, 3.38, -1.2, 0.42, 0.09, 0.12), mat('or2', { color: '#8a5f1e' })); }
  b.build(root); nc.build(root, false);

  const seq = (t: number, list: [number, string][]) => { let k = list[0][1]; for (const [a, v] of list) if (t >= a) k = v; return k; };
  return (t: number, f: number, api: Stage, s: Shot) => {
    const si = SHOTS.indexOf(s), br = 0.012 * Math.sin(t * 5.2);
    /** pose détourée avec respiration, dandinement et apparition élastique */
    const pose = (k: string, x: number, z: number, h: number, o: { y?: number; mirror?: boolean; roll?: number; since?: number; hop?: number; shadow?: number; yaw?: number; speed?: number } = {}) => {
      const e = o.since !== undefined ? pop(ramp(t, o.since - 0.04, o.since + 0.2)) : 1, sq = o.since !== undefined ? 0.14 * Math.exp(-Math.max(0, t - o.since) * 9) * Math.cos((t - o.since) * 34) : 0;
      const w = o.hop ? Math.abs(Math.sin(t * (o.speed ?? 8))) * o.hop : 0;
      api.img({ tex: I[k], x, y: (o.y ?? 0) + w, z, h, mirror: o.mirror, roll: (o.roll ?? 0) + (o.hop ? 0.06 * Math.sin(t * (o.speed ?? 8)) : 0), sx: (1 - br * 0.6 - sq) * (o.since !== undefined ? 0.75 + 0.25 * e : 1), sy: (1 + br + sq) * (o.since !== undefined ? 0.75 + 0.25 * e : 1), shadow: o.shadow ?? 1, yaw: o.yaw });
    };
    /** Klaus de face avec tête interchangeable */
    const klaus = (x: number, z: number, h: number, head: string, o: { since?: number; tilt?: number; y?: number } = {}) => {
      const w = (h * 1142) / 2293, e = o.since !== undefined ? 0.1 * Math.exp(-Math.max(0, t - o.since) * 9) * Math.cos((t - o.since) * 34) * (t >= o.since ? 1 : 0) : 0, y = o.y ?? 0;
      api.img({ tex: I.k_corps, x, y, z, h, sx: 1 - br * 0.5, sy: 1 + br, shadow: 1 });
      const hh = h * 0.487; api.img({ tex: I[head], x: x - 0.03 * w, y: y + h * (1 + br) - hh * 0.985, z: z + 0.03, h: hh, roll: (o.tilt ?? 0) + 0.03 * Math.sin(t * 2.6), sx: 1 - e, sy: 1 + e, cast: false });
    };
    const stamp = (txt: string, at: number, x: number, y: number, z: number, W: number, col?: string) => { const u = ramp(t, at - 0.07, at + 0.04); if (u > 0) { const k = 1 + (1 - u) * 1.4; api.card({ key: "tp" + txt, w: 600, h: 260, draw: tampon(txt, col), x, y, z, W: W * k, H: (W * k * 260) / 600, roll: 0.02 * Math.sin(t * 40) * Math.exp(-Math.max(0, t - at) * 8) }); } };
    const rays = (x: number, y: number, z: number, W: number, k = 0.8) => api.card({ key: "ry" + f, w: 1000, h: 1000, draw: rayons(t * 0.5), x, y, z, W, H: W, soft: true, opacity: k });
    // porte de cellule
    const openAt = (t0: number) => 1.9 * sss(ramp(t, t0, t0 + 0.9));
    door.rotation.y = si === 11 || si === 10 ? 0.45 + 0.25 * ss(ramp(t, T.porte - 0.1, T.porte + 0.5)) : si === 8 || si === 24 ? 1.6 * (1 - ss(ramp(t, (si === 8 ? T.copain : T.retour) - 0.05, si === 8 ? T.pris2 : T.fin))) : 0;
    const nb = si === 9 ? Math.round(mix(3, 75, ramp(t, T.donc, T.jour - 0.2))) : 3; (mk.material as THREE.MeshBasicMaterial).map = marques(nb);
    mk.visible = si === 9 || si === 3;
    grille.visible = si !== 4 && si !== 9; door.visible = grille.visible;
    switch (si) {
      case 1: pose(t > T.humain - 1.0 ? "j_hausse" : "j_marteau", J[0], 0.1, 2.35, { y: 0.55, since: t > T.humain - 1.0 ? T.humain - 1.0 : T.justice, roll: 0.03 * Math.sin(t * 6) }); break;
      case 2: pose("j_coeur", J[0], 0.1, 2.35, { y: 0.55, since: T.humain - 0.3, roll: 0.04 * Math.sin(t * 5) }); { const k = pop(ramp(t, T.humain - 0.08, T.humain + 0.2)) * (1 + 0.1 * Math.sin(t * 14)); if (k > 0) api.img({ tex: I.o_coeur, x: J[0] + 0.36, y: 2.45 + 0.04 * Math.sin(t * 5), z: 0.5, h: 0.52 * k, roll: -0.15, cast: false }); } break;
      case 3: pose("k_plan", -0.75, -1.4, 1.62, { since: T.klaus + 0.05, roll: 0.03 * Math.sin(t * 5) }); break;
      case 4: klaus(-0.75, -1.4, 1.62, seq(t, [[0, "h_ruse"], [T.sauf + 0.1, "h_nerveux"], [T.piege - 0.08, "h_choc"]]), { since: t > T.piege - 0.08 ? T.piege - 0.08 : T.sauf + 0.1 }); break;
      case 5: { const go = t < T.int1 ? 1 : 0; if (go) pose("k_scie", -0.98 + 0.03 * Math.sin(t * 24), -0.14, 1.55, { since: T.casser }); else klaus(-0.76, -0.3, 1.55, "h_choc", { since: T.int1 }); if (go) for (let i = 0; i < 5; i++) { const u = (t * 3.4 + i * 0.2) % 1; api.card({ key: "etc", w: 60, h: 60, draw: (p) => p.poly([[30, 4], [37, 23], [56, 30], [37, 37], [30, 56], [23, 37], [4, 30], [23, 23]], "#ffe36b", 4), x: -0.55 + (i % 2 ? 1 : -1) * 0.25 * u, y: 0.92 + 0.35 * u - 0.4 * u * u, z: 0.12, W: 0.09 * (1 - u) + 0.01, H: 0.09 * (1 - u) + 0.01 }); } } stamp("INTERDIT", T.int1, -0.86, 1.75, 0.7, 1.0); break;
      case 6: { const u = ss(ramp(t, T.bous - 0.2, T.int2 - 0.1)); const aw = t > T.int2 - 0.1; pose(aw ? "g_severe" : "g_dort", 5.68, 0.9, 1.78, aw ? { since: T.int2 - 0.1 } : { roll: 0.06 * Math.sin(t * 2.2) }); if (aw) klaus(4.68, 0.95, 1.55, "h_choc", { since: T.int2 - 0.1 }); else pose("k_pousse", mix(3.9, 4.8, u), 0.95, 1.55, { hop: 0.06, speed: 11 }); if (!aw) api.card({ key: "zz", w: 260, h: 250, draw: zzz, x: 6.02, y: 2.1 + 0.05 * Math.sin(t * 4), z: 1.0, W: 0.46, H: 0.44, soft: true }); stamp("INTERDIT", T.int2, 5.08, 2.15, 1.6, 1.25); break; }
      case 7: klaus(0.28, -0.7, 1.55, "h_joie"); pose("c_gateau", -0.62, 0.75, 1.75, { since: T.faire + 0.1, roll: 0.03 * Math.sin(t * 6) }); break;
      case 8: pose("c_choc", -0.75, -0.6, 1.72, { since: T.copain, roll: 0.03 * Math.sin(t * 12) }); break;
      case 9: pose("k_assis", 0.0, -2.4, 1.3, { roll: 0.02 * Math.sin(t * 2) + (t > T.attend ? 0.05 * Math.sin(t * 1.2) : 0) }); break;
      case 10: pose("g_part", gardeX(t), 0.9, 1.78, { hop: 0.05, speed: 7 }); break;
      case 11: pose("g_part", gardeX(t), 0.9, 1.78, { hop: 0.05, speed: 7 }); klaus(0.55, -1.1, 1.55, seq(t, [[0, "h_ennui"], [T.oublie + 0.35, "h_choc"], [T.porte - 0.1, "h_ruse"]]), { since: t > T.porte - 0.1 ? T.porte - 0.1 : T.oublie + 0.35 }); break;
      case 12: pose(t < T.la - 0.6 ? "k_furtif" : "k_marche", G[0] + sortX(t), 1.2, 1.62, { hop: 0.07, speed: 9 }); break;
      case 13: pose("k_fige", G[0] + 1.5, 1.2, 1.66, { since: T.fige, roll: 0.015 * Math.sin(t * 50) * Math.exp(-Math.max(0, t - T.unif) * 2) }); break;
      case 14: klaus(G[0] + 1.5, 1.2, 1.66, seq(t, [[0, "h_choc"], [T.part, "h_nerveux"], [T.delit - 0.05, "h_choc"]]), { since: t > T.delit - 0.05 ? T.delit - 0.05 : t > T.part ? T.part : undefined }); { const k = pop(ramp(t, T.appart - 0.02, T.appart + 0.25)); if (k > 0) api.card({ key: "etq", w: 620, h: 320, draw: etiquette, x: G[0] + 1.54, y: 0.74, z: 1.5, W: 0.74 * k, H: 0.38 * k, roll: -0.08 + 0.05 * Math.sin(t * 5) }); } stamp("DÉLIT", T.delit, G[0] + 1.53, 1.68, 1.7, 0.72); break;
      case 15: klaus(G[0] + 1.5, 1.2, 1.66, seq(t, [[0, "h_nerveux"], [T.fait + 0.75, "h_ennui"], [T.facon, "h_ruse"]]), { since: t > T.facon ? T.facon : T.fait + 0.75 }); { const k = pop(ramp(t, T.facon - 0.02, T.facon + 0.25)); if (k > 0) api.img({ tex: I.o_ampoule, x: G[0] + 1.5, y: 1.72 + 0.03 * Math.sin(t * 6), z: 1.3, h: 0.46 * k, cast: false }); } break;
      case 16: { pose("n_victoire", G[0] + 1.25, 1.2, 1.6, { since: T.nu, hop: 0.04, speed: 10 }); const u0 = clamp01((t - T.nu + 0.02) / 0.34), y0 = 1.1 * (1 - u0) + 1.3 * Math.sin(u0 * Math.PI) * (1 - u0 * 0.4); api.img({ tex: I.o_uniforme, x: G[0] + mix(1.2, 0.72, u0), y: Math.max(0, y0), z: mix(1.5, 2.6, u0), h: 0.42, roll: (1 - u0) * 2.5, shadow: 0.7, sy: 1 - 0.2 * Math.exp(-Math.max(0, t - T.nu - 0.2) * 10) * (t > T.nu + 0.2 ? 1 : 0) }); api.card({ key: "cen", w: 520, h: 160, draw: censure, x: G[0] + 1.25, y: 0.62, z: 1.42, W: 0.78, H: 0.24, roll: -0.03 }); break; }
      case 17: { api.img({ tex: I.o_uniforme, x: G[0] - 0.95, y: 0, z: 1.2, h: 0.46, shadow: 0.7 }); const z = 2.0 + 1.2 * ramp(t, T.casse, T.evas); pose("n_victoire", G[0] + 0.15, z, 1.6, { hop: 0.06, speed: 8, since: t > T.pers ? T.pers : t > T.vole ? T.vole : T.casse }); api.card({ key: "cen", w: 520, h: 160, draw: censure, x: G[0] + 0.15, y: 0.64 + 0.03 * Math.sin(t * 16), z: z + 0.22, W: 0.78, H: 0.24, roll: 0.03 * Math.sin(t * 8) });
        ([["Rien cassé", T.casse], ["Rien volé", T.vole], ["Personne de blessé", T.pers]] as const).forEach(([txt, a], i) => { const k = pop(ramp(t, a - 0.05, a + 0.22)); if (k > 0) api.card({ key: "cc" + i, w: 600, h: 150, draw: coche(txt), x: G[0] + 0.1, y: 2.72 - i * 0.32, z: z + 0.45, W: 1.2 * k, H: 0.3 * k, roll: (i - 1) * 0.02 }); }); break; }
      case 18: rays(G[0], 1.6, 1.4, 6.4, 0.75 * ss(ramp(t, T.evas - 0.2, T.evas + 0.1))); pose("n_victoire", G[0], 3.4, 1.65, { since: T.evas, hop: 0.09, speed: 7 }); api.card({ key: "cen", w: 520, h: 160, draw: censure, x: G[0], y: 0.66 + 0.05 * Math.abs(Math.sin(t * 7)), z: 3.65, W: 0.8, H: 0.246, roll: -0.04 }); break;
      case 19: pose("p_mamie", P[0] - 1.35, -1.6, 1.62, { since: T.sauf2 + 0.15 }); pose("p_ado", P[0] - 0.35, -2.2, 1.62, { roll: 0.05 * Math.sin(t * 10) }); pose("p_jogger", P[0] + 0.62, -1.7, 1.6, { since: T.sauf2 + 0.35 }); pose("p_jardinier", P[0] + 1.35, -1.2, 1.66, {}); { const e = t - (T.sauf2 + 0.55); if (e > 0 && e < 0.14) api.card({ key: "fl", w: 400, h: 400, draw: eclat, x: P[0] + 0.05, y: 1.1, z: -2.0, W: 2.4 * (1 - e / 0.14), H: 2.4 * (1 - e / 0.14), soft: true, top: true }); } break;
      case 20: pose("n_choc", P[0], 3.6, 1.6, { since: T.monde - 0.12, roll: 0.012 * Math.sin(t * 60) }); api.card({ key: "cen", w: 520, h: 160, draw: censure, x: P[0], y: 0.62, z: 3.82, W: 0.74, H: 0.23, roll: 0.03 }); break;
      case 21: { const x = P[0] + mix(0.02, 0.62, ss(ramp(t, T.alors2 - 0.05, T.plante - 0.12))), g = t >= T.plante - 0.06;
        if (g) pose("n_plante", P[0] + mix(0.72, 0.5, ss(ramp(t, T.plante - 0.06, T.plante + 0.12))), 3.6, 1.62, { y: -0.32 * (1 - ss(ramp(t, T.plante - 0.06, T.plante + 0.07))), since: T.plante - 0.06, roll: 0.03 * Math.sin(t * 30) });
        else { const pen = ss(ramp(t, T.plante - 0.3, T.plante - 0.08)); pose("n_choc", x, 3.6, 1.6, { hop: 0.06, speed: 14, roll: -0.22 * pen }); api.card({ key: "cen", w: 520, h: 160, draw: censure, x: x + 0.12 * pen, y: 0.62, z: 3.82, W: 0.74, H: 0.23, roll: -0.22 * pen });
          api.img({ tex: I.o_plante, x: P[0] + 1.08 - 0.12 * pen, y: 0.06 * pen, z: 3.9, h: 0.78, roll: 0.05 * Math.sin(t * 40) * pen, shadow: 0.9 }); }
        break; }
      case 23: pose("p_jardinier", P[0] - 1.22, 1, 1.6, { since: T.vol, roll: 0.03 * Math.sin(t * 30) }); pose("g_crie", P[0] + 0.36, 0.9, 1.7, { since: T.vol + 0.1, roll: 0.03 * Math.sin(t * 26), mirror: true }); pose("n_plante", P[0] - 0.43, 1.5, 1.5, { roll: 0.015 * Math.sin(t * 50) }); break;
      case 24: pose("n_plante", -0.74, -0.6, 1.5, { since: T.retour, roll: 0.01 * Math.sin(t * 3) }); pose("c_boude", -1.41, -0.95, 1.6, { roll: 0.015 * Math.sin(t * 2) }); break;
    }
  };
};

export const PRISON: ShortDef = {
  id: "Prison", frames: END, shots: SHOTS, words: words as any, audio: "prison/mix.wav", moods: { cellule, dehors, bleu, rouge }, sun: SI,
  light: [{ f: 0, mood: "dehors" }, { f: F(T.justice - 0.1), mood: "cellule" }, { f: F(T.sauf + 0.2), mood: "bleu", dur: 12 }, { f: F(T.casser - 0.08), mood: "cellule" }, { f: F(T.copain - 0.08), mood: "bleu" }, { f: F(T.donc - 0.08), mood: "cellule" }, { f: F(T.sort - 0.1), mood: "dehors" }, { f: F(T.delit - 0.1), mood: "rouge", dur: 6 }, { f: F(T.fait - 0.06), mood: "bleu" }, { f: F(T.nu - 0.1), mood: "dehors" }, { f: F(T.retour - 0.02), mood: "bleu" }],
  load, build, ink: { widthNear: 4.2, widthFar: 2.6 },
};
