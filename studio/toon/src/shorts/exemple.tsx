// Petit short d'exemple (5 s, sans voix) : deux plans, un personnage dessiné, une foule, un glissé de caméra.
// C'est le squelette à copier : plans -> décor (build) -> mise en scène image par image.
import * as THREE from "three";
import { ShortDef, Shot, Stage, DAY, FPS, pop, ramp, mix, ss } from "../moteur/engine";
import { Batch, box, cyl, mat, ctex, instances, M4, rng } from "../moteur/geo";
import { PAPY, CLIENTE, CLIENT } from "../moteur/toon";

const words = [{ w: "Un", a: 0.2, b: 0.4 }, { w: "papy", a: 0.4, b: 0.9 }, { w: "traverse", a: 0.9, b: 1.5 }, { w: "la", a: 1.5, b: 1.6 }, { w: "place.", a: 1.6, b: 2.2 }, { w: "Et", a: 2.8, b: 3.0 }, { w: "là,", a: 3.0, b: 3.3 }, { w: "surprise !", a: 3.4, b: 4.2 }];
const SHOTS: Shot[] = [
  { a: 0, b: 78, from: { pos: [2.6, 1.5, 6.4], look: [0, 1, 0], fov: 42 }, to: { pos: [1.6, 1.4, 5.6], look: [0, 1, 0], fov: 41 } },
  { a: 78, b: 150, from: { pos: [0.3, 1.5, 4.6], look: [0.8, 1.3, 0], fov: 37 }, to: { pos: [0.5, 1.45, 3.9], look: [0.8, 1.35, 0], fov: 36 }, glide: 18, blur: 8, kicks: [102] },
];
const build = (root: THREE.Group) => {
  const b = new Batch(), r = rng(4);
  const pave = mat("pave", () => ({ map: ctex("pave", 512, 512, (g, q) => { g.fillStyle = "#6f6873"; g.fillRect(0, 0, 512, 512); for (let y = 0; y < 8; y++) for (let x = -1; x < 8; x++) { g.fillStyle = ["#d9c7ae", "#cdb99d", "#e2d2bb"][Math.floor(q() * 3)]; g.fillRect(x * 64 + (y % 2) * 32 + 3, y * 64 + 3, 58, 58); } }) }));
  b.add(box(0, -0.2, 0, 40, 0.2, 40, 2), pave);
  [["#e0a878", -5], ["#c97b6b", -1.6], ["#8fb08a", 1.9], ["#d9b65f", 5.4]].forEach(([c, x]) => { b.add(box(x as number, 0, -6, 3.2, 5.2 + Math.abs(x as number) % 1.5, 3), mat("m" + c, { color: c as string })); for (const y of [1.8, 3.6]) for (const dx of [-0.8, 0.8]) b.add(box((x as number) + dx, y, -4.46, 0.7, 0.9, 0.08), mat("vitre", { color: "#6f93b5" })); });
  b.add(cyl(-2.6, 0, -2, 0.12, 3, 12), mat("fer", { color: "#4a4456" }));
  b.build(root);
  const g = new THREE.SphereGeometry(0.1, 16, 12), mx: THREE.Matrix4[] = []; for (let i = 0; i < 40; i++) mx.push(M4(2.6 + (r() - 0.5) * 1.1, 0.1 + Math.floor(i / 16) * 0.16, -1.6 + (r() - 0.5) * 0.8)); instances(g, mat("orange", { color: "#ffffff" }), mx, root, ["#f2901f", "#f59f34"]);
  return (t: number, f: number, api: Stage, s: Shot) => {
    const x = mix(-1.6, 0.8, ss(ramp(t, 0, 2.6))), fin = t > 3.3;
    api.person({ o: PAPY, okey: "papy", x, z: 0, dir: fin ? undefined : [1, 0], seed: 3, front: { expr: fin ? "wow" : "smile", mode: "stand", arms: fin ? "up" : undefined, armK: t * 2 }, side: { expr: "smile", mode: "march", phase: t * 1.1, hold: false, stride: 0.8 } });
    api.person({ o: CLIENTE, okey: "c1", x: -2, z: -2.2, seed: 5, front: { expr: "smile", mode: "stand" } });
    api.person({ o: CLIENT, okey: "c2", x: 2.4, z: -2.6, seed: 6, front: { expr: "grin", mode: "stand" } });
    const k = pop(ramp(t, 3.35, 3.6)); if (k > 0) api.card({ key: "etoile", w: 120, h: 120, draw: (p) => p.poly([[60, 4], [72, 46], [116, 60], [72, 74], [60, 116], [48, 74], [4, 60], [48, 46]], "#ffd935", 7), x: x + 0.45, y: 1.95, z: 0.2, W: 0.35 * k, H: 0.35 * k });
  };
};
export const EXEMPLE: ShortDef = { id: "Exemple", frames: 150, shots: SHOTS, words, moods: { jour: DAY }, light: [{ f: 0, mood: "jour" }], sun: [0.5, 0.8, 0.5], build };
