// Test du personnage Yuki (style toon) : face, profil, expressions.
import * as THREE from "three";
import { ShortDef, Shot, Stage, DAY } from "../moteur/engine";
import { Batch, box, mat, ctex } from "../moteur/geo";
import { YUKI, SALARYMAN, CHEF } from "../moteur/toon";
const SHOTS: Shot[] = [{ a: 0, b: 30, from: { pos: [0, 1.5, 6.5], look: [0, 1.1, 0], fov: 40 } }];
const build = (root: THREE.Group) => {
  const b = new Batch();
  b.add(box(0, -0.2, 0, 30, 0.2, 30, 2), mat("sol", () => ({ map: ctex("sol", 256, 256, (g) => { g.fillStyle = "#d9c7ae"; g.fillRect(0, 0, 256, 256); }) })));
  b.add(box(0, 0, -4, 30, 6, 0.3), mat("mur", { color: "#9fc5e0" }));
  b.build(root);
  return (t: number, f: number, api: Stage) => {
    api.person({ o: YUKI, okey: "y1", x: -1.3, z: 0, seed: 2, front: { expr: "smile", mode: "stand" } });
    api.person({ o: YUKI, okey: "y2", x: 0, z: 0, seed: 2, dir: [1, 0], side: { expr: "shock", mode: "march", phase: 0.3 } });
    api.person({ o: YUKI, okey: "y3", x: 1.3, z: 0, seed: 2, front: { expr: "laugh", mode: "stand", arms: "up" } });
    api.person({ o: SALARYMAN, okey: "s", x: -0.7, z: -1.8, seed: 5, front: { expr: "stern", mode: "stand" } });
    api.person({ o: CHEF, okey: "c", x: 0.8, z: -1.8, seed: 6, front: { expr: "grin", mode: "stand" } });
  };
};
export const TESTYUKI: ShortDef = { id: "TestYuki", frames: 30, shots: SHOTS, words: [], moods: { jour: DAY }, light: [{ f: 0, mood: "jour" }], sun: [0.5, 0.8, 0.5], build };
