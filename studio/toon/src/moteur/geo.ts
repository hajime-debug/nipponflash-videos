// Géométrie et matières du décor : boîtes, lots fusionnés, textures peintes sur canvas, matières deux tons.
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { twoTone } from "./look/shade";

export const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
export const rng = (seed: number) => { let s = (seed * 9301 + 49297) % 233280 || 1; return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; };

const cache = new Map<string, THREE.CanvasTexture>();
/** texture peinte sur canvas, mise en cache par clé */
export const ctex = (key: string, w: number, h: number, draw: (g: CanvasRenderingContext2D, r: () => number) => void, repeat?: [number, number]) => {
  let t = cache.get(key);
  if (!t) {
    const cv = document.createElement("canvas"); cv.width = w; cv.height = h;
    draw(cv.getContext("2d")!, rng(key.length * 131 + key.charCodeAt(0)));
    t = new THREE.CanvasTexture(cv);
    t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = t.wrapT = THREE.RepeatWrapping;
    if (repeat) t.repeat.set(...repeat);
    cache.set(key, t);
  }
  return t;
};
const mats = new Map<string, THREE.Material>();
/** matière deux tons (couleur unie ou texture) */
export const mat = (key: string, p: THREE.MeshLambertMaterialParameters | (() => THREE.MeshLambertMaterialParameters), lift = 1) => {
  let m = mats.get(key) as THREE.MeshLambertMaterial | undefined;
  if (!m) { m = twoTone(new THREE.MeshLambertMaterial(typeof p === "function" ? p() : p), lift); mats.set(key, m); }
  return m;
};
/** matière lumineuse (écrans, néons), k > 1 = halo */
export const glow = (key: string, color: string, k = 1, map?: THREE.Texture) => {
  let m = mats.get(key) as THREE.MeshBasicMaterial | undefined;
  if (!m) { m = new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(k), map: map ?? null, fog: false }); mats.set(key, m); }
  return m;
};

const f32 = (a: THREE.BufferAttribute | THREE.InterleavedBufferAttribute) => {
  const out = new Float32Array(a.count * a.itemSize);
  for (let i = 0; i < a.count; i++) for (let k = 0; k < a.itemSize; k++) out[i * a.itemSize + k] = a.getComponent(i, k);
  return new THREE.Float32BufferAttribute(out, a.itemSize);
};
export const quad = (a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3, d: THREE.Vector3, u1 = 1, v1 = 1) => {
  const g = new THREE.BufferGeometry();
  const n = new THREE.Vector3().subVectors(b, a).cross(new THREE.Vector3().subVectors(d, a)).normalize();
  g.setAttribute("position", new THREE.Float32BufferAttribute([a, b, c, a, c, d].flatMap((v) => [v.x, v.y, v.z]), 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute([0, 1, 2, 3, 4, 5].flatMap(() => [n.x, n.y, n.z]), 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute([0, 0, u1, 0, u1, v1, 0, 0, u1, v1, 0, v1], 2));
  return g;
};
/** boîte de centre bas (x, y, z), largeur w, hauteur h, profondeur d ; texture répétée tous les `tile` mètres (0 = une image par face) */
export const box = (x: number, y: number, z: number, w: number, h: number, d: number, tile = 0) => {
  const x0 = x - w / 2, x1 = x + w / 2, y0 = y, y1 = y + h, z0 = z - d / 2, z1 = z + d / 2, t = (a: number) => (tile ? a / tile : 1);
  return mergeGeometries([
    quad(V(x0, y0, z1), V(x1, y0, z1), V(x1, y1, z1), V(x0, y1, z1), t(w), t(h)),
    quad(V(x1, y0, z0), V(x0, y0, z0), V(x0, y1, z0), V(x1, y1, z0), t(w), t(h)),
    quad(V(x0, y0, z0), V(x0, y0, z1), V(x0, y1, z1), V(x0, y1, z0), t(d), t(h)),
    quad(V(x1, y0, z1), V(x1, y0, z0), V(x1, y1, z0), V(x1, y1, z1), t(d), t(h)),
    quad(V(x0, y1, z1), V(x1, y1, z1), V(x1, y1, z0), V(x0, y1, z0), t(w), t(d)),
    quad(V(x0, y0, z0), V(x1, y0, z0), V(x1, y0, z1), V(x0, y0, z1), t(w), t(d)),
  ], false)!;
};
export const cyl = (x: number, y: number, z: number, r: number, h: number, seg = 24, r2 = r) => { const g = new THREE.CylinderGeometry(r2, r, h, seg); g.translate(x, y + h / 2, z); return g; };
/** tube droit de a vers b */
export const rod = (a: [number, number, number], b: [number, number, number], r: number, seg = 10) => {
  const A = V(...a), B = V(...b), d = B.clone().sub(A), g = new THREE.CylinderGeometry(r, r, d.length(), seg);
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.clone().normalize()));
  g.translate((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2);
  return g;
};
/** rassemble les pièces par matière en un seul maillage statique par matière */
export class Batch {
  private g = new Map<THREE.Material, THREE.BufferGeometry[]>();
  add(geo: THREE.BufferGeometry, m: THREE.Material, mx?: THREE.Matrix4) {
    const src = geo.index ? geo.toNonIndexed() : geo, x = new THREE.BufferGeometry();
    x.setAttribute("position", f32(src.attributes.position as THREE.BufferAttribute));
    if (src.attributes.normal) x.setAttribute("normal", f32(src.attributes.normal as THREE.BufferAttribute)); else x.computeVertexNormals();
    x.setAttribute("uv", src.attributes.uv ? f32(src.attributes.uv as THREE.BufferAttribute) : new THREE.Float32BufferAttribute(new Float32Array(src.attributes.position.count * 2), 2));
    if (mx) x.applyMatrix4(mx);
    const l = this.g.get(m); if (l) l.push(x); else this.g.set(m, [x]);
    return this;
  }
  build(parent: THREE.Object3D, cast = true, receive = true) {
    const out: THREE.Mesh[] = [];
    for (const [m, list] of this.g) {
      const mesh = new THREE.Mesh(mergeGeometries(list, false)!, m);
      mesh.castShadow = cast && !(m instanceof THREE.MeshBasicMaterial); mesh.receiveShadow = receive;
      parent.add(mesh); out.push(mesh);
    }
    this.g.clear();
    return out;
  }
}
/** objets répétés (fruits, paquets...) : une matrice par objet */
export const instances = (geo: THREE.BufferGeometry, m: THREE.Material, mx: THREE.Matrix4[], parent: THREE.Object3D, colors?: string[]) => {
  const im = new THREE.InstancedMesh(geo, m, mx.length);
  mx.forEach((x, i) => im.setMatrixAt(i, x));
  if (colors) { const c = new THREE.Color(); mx.forEach((_, i) => im.setColorAt(i, c.set(colors[i % colors.length]))); }
  im.castShadow = true; im.receiveShadow = true; im.frustumCulled = false;
  parent.add(im);
  return im;
};
export const M4 = (x: number, y: number, z: number, s = 1, ry = 0, rx = 0, rz = 0, sy = s, sz = s) =>
  new THREE.Matrix4().compose(V(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), V(s, sy, sz));
/** texte peint sur un panneau */
export const signTex = (key: string, w: number, h: number, txt: string, bg: string, fg = "#fff6e0", size = 0.5, border = "#241726") =>
  ctex(key, w, h, (g) => {
    g.fillStyle = border; g.fillRect(0, 0, w, h);
    const b = Math.min(w, h) * 0.06; g.fillStyle = bg; g.fillRect(b, b, w - 2 * b, h - 2 * b);
    g.fillStyle = fg; g.textAlign = "center"; g.textBaseline = "middle";
    let fs = h * size; g.font = `900 ${fs}px "Titre","Arial Black"`;
    while (g.measureText(txt).width > w - 4 * b && fs > 8) { fs *= 0.95; g.font = `900 ${fs}px "Titre","Arial Black"`; }
    g.fillText(txt, w / 2, h / 2 + fs * 0.03);
  });
