// Moteur de shorts animés : personnages plats dans un décor 3D éclairé, contour à l'encre, flou d'objectif, caméra qui glisse.
// Un short = un objet ShortDef (plans, lumières, décor, mise en scène). Tout est calé sur les mots de la voix.
import React, { useEffect, useMemo, useState } from "react";
import * as THREE from "three";
import { AbsoluteFill, Audio, OffthreadVideo, Sequence, continueRender, delayRender, staticFile, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { EffectComposer } from "@react-three/postprocessing";
import { BlendFunction, BloomEffect, ToneMappingEffect, ToneMappingMode } from "postprocessing";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { InkPass, noInkFallback, NOINK } from "./look/ink";
import { LensBlur } from "./look/lensblur";
import { GradeEffect, GRADES, GradeParams } from "./look/grade";
import { TONE, CHAR, untone, LFB } from "./look/shade";
import { cardShade, blobMaterial, CARD_K } from "./look/cardshade";
import { LIGHTS, LightPreset } from "./look/lights";
import { Pen, bodyFront, bodySide, fxContact, fxShadow, Outfit, FrontOpts, SideOpts } from "./toon";

export const FPS = 30;
export type V3 = [number, number, number];
export type Pose = { pos: V3; look: V3; fov?: number; roll?: number };
export type Shot = {
  a: number; b: number; from: Pose; to?: Pose; path?: (u: number, t: number) => Pose;
  /** images de glissé depuis le plan précédent (0 = coupe) */ glide?: number;
  /** flou d'arrière-plan, en px à 1080 (0 = net) */ blur?: number; focus?: V3 | ((t: number) => V3);
  /** secousses : images où un choc frappe */ kicks?: number[];
  /** direction vers le soleil, en monde */ sun?: V3;
  /** hauteur des sous-titres pour ce plan */ capY?: number;
  /** vidéo générée plein cadre à la place de la 3D */ video?: string; videoFrom?: number; videoRate?: number;
};
export type Word = { w: string; a: number; b: number };
export type Mood = { L: LightPreset; sat?: number; bounce?: V3; grade?: GradeParams; sky?: string[] };
export type ShortDef = {
  id: string; frames: number; shots: Shot[]; words: Word[]; audio?: string;
  moods: Record<string, Mood>; light: { f: number; mood: string; dur?: number }[];
  sun: V3; load?: () => Promise<any>; build: (root: THREE.Group, assets: any) => WorldFn;
  ink?: { widthNear?: number; widthFar?: number; creaseScale?: number }; captionY?: number; maxCap?: number; /** taille des sous-titres (92 par défaut) */ capSize?: number;
  /** flou d'objectif (blur des plans) : coûteux sans carte graphique (rendu 2,5 fois plus lent) ; désactivé par défaut pour NipponFlash */ lens?: boolean;
  /** NipponFlash : gros titres en haut de l'écran (images a -> b), ex. « N°1 », « FAIT RÉEL » ; col = jaune (défaut), vert, rouge */
  titles?: { a: number; b: number; txt: string; col?: string; y?: number; size?: number }[];
};
export type WorldFn = (t: number, f: number, api: Stage, shot: Shot) => void;

export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const ss = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const sss = (x: number) => { const u = clamp01(x); return u * u * u * (u * (u * 6 - 15) + 10); };
export const mix = (a: number, b: number, u: number) => a + (b - a) * u;
export const mix3 = (a: V3, b: V3, u: number): V3 => [mix(a[0], b[0], u), mix(a[1], b[1], u), mix(a[2], b[2], u)];
/** dépassement élastique 0 -> 1 (apparition d'un objet) */
export const pop = (x: number) => { const u = clamp01(x), c = 1.9; return u <= 0 ? 0 : u >= 1 ? 1 : 1 + (c + 1) * (u - 1) ** 3 + c * (u - 1) ** 2; };
export const ramp = (t: number, a: number, b: number) => clamp01((t - a) / (b - a));

/** temps (s) du n-ième mot qui commence par `txt` (accents et ponctuation ignorés) */
export const sayer = (words: Word[]) => {
  const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9' ]/g, "");
  return (txt: string, n = 1, end = false) => {
    const q = norm(txt).split(" ").filter(Boolean); let k = 0;
    for (let i = 0; i + q.length <= words.length; i++)
      if (q.every((x, j) => norm(words[i + j].w).includes(x)) && ++k === n) return end ? words[i + q.length - 1].b : words[i].a;
    throw new Error("mot introuvable : " + txt);
  };
};

// ---------------- canvas partagés ----------------
type Entry = { cv: HTMLCanvasElement; tex: THREE.CanvasTexture; w: number; h: number };
type Req = { key: string; w: number; h: number; k: number; draw: (p: Pen) => void; tex?: THREE.CanvasTexture };
class Pool {
  private live = new Map<string, Entry>(); private free: Entry[] = []; private reqs: Req[] = [];
  req(key: string, w: number, h: number, k: number, draw: (p: Pen) => void) { const r: Req = { key: `${w}x${h}|${key}`, w, h, k, draw }; this.reqs.push(r); return r; }
  flush() {
    const want = new Map<string, Req[]>();
    for (const r of this.reqs) { const l = want.get(r.key); if (l) l.push(r); else want.set(r.key, [r]); }
    for (const [key, e] of this.live) if (!want.has(key)) { this.live.delete(key); this.free.push(e); }
    for (const [key, rs] of want) {
      let e = this.live.get(key);
      if (!e) {
        const r = rs[0], i = this.free.findIndex((x) => x.w === r.w && x.h === r.h);
        if (i >= 0) e = this.free.splice(i, 1)[0];
        else { const cv = document.createElement("canvas"); cv.width = r.w; cv.height = r.h; const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8; e = { cv, tex, w: r.w, h: r.h }; }
        const g = e.cv.getContext("2d")!;
        g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, e.w, e.h); g.setTransform(r.k, 0, 0, r.k, 0, 0);
        r.draw(new Pen(g)); e.tex.needsUpdate = true; this.live.set(key, e);
      }
      for (const r of rs) r.tex = e.tex;
    }
    this.reqs = [];
  }
}
const blank = (() => { const c = document.createElement("canvas"); c.width = c.height = 2; return new THREE.CanvasTexture(c); })();
const SU = 0.00216;
const BODY = (() => { const g = new THREE.PlaneGeometry(600 * SU, 1000 * SU); g.translate(0, (975 - 500) * SU, 0); return g; })();
/** carte image : largeur 1 (ajustée à l'échelle), pied en y = 0 */
const IMG = (() => { const g = new THREE.PlaneGeometry(1, 1); g.translate(0, 0.5, 0); return g; })();
const CARD = new THREE.PlaneGeometry(1, 1);

/** carte image éclairée simplement : teinte de la scène + ombre portée adoucie */
const flatCard = (m: THREE.MeshLambertMaterial) => {
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, CHAR);
    sh.fragmentShader = sh.fragmentShader
      .replace("#include <common>", "#include <common>\nuniform vec3 uCharTint; uniform float uCharShade;")
      .replace("#include <lights_fragment_begin>", "float sunVis = 1.0;\n" + LFB)
      .replace("vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;",
        "vec3 tintK = mix( vec3( 1.0 ), uCharTint, 0.7 );\nvec3 outgoingLight = diffuseColor.rgb * tintK * mix( uCharShade, 1.0, sunVis ) * 1.02;");
  };
  m.customProgramCacheKey = () => "flatCard1";
  return m;
};

export type PersonReq = { o: Outfit; okey: string; x: number; y?: number; z: number; dir?: [number, number]; seed?: number; scale?: number; view?: "front" | "side"; mirror?: boolean; roll?: number; front?: FrontOpts; side?: SideOpts; shadow?: boolean; sx?: number; sy?: number;
  /** NipponFlash : personnage dessiné sur mesure (toile 600 x 1000, pieds à y = 975), éclairé comme les autres ; ckey = tout ce qui change le dessin */ custom?: (p: Pen, light: number) => void; ckey?: string };
export type ImageReq = { tex: THREE.Texture; x: number; y?: number; z: number; h: number; mirror?: boolean; roll?: number; sx?: number; sy?: number; yaw?: number; shadow?: number; pivot?: number; lit?: boolean; cast?: boolean; spin?: number };
export type CardReq = { key: string; w: number; h: number; draw: (p: Pen) => void; x: number; y: number; z: number; W: number; H: number; roll?: number; flat?: boolean; soft?: boolean; top?: boolean; opacity?: number };

/** ce que la mise en scène utilise à chaque image */
export class Stage {
  pos = new THREE.Vector3(); right = new THREE.Vector3(); sun = new THREE.Vector3(0.4, 0.8, 0.4);
  contact: V3 = [0.2, 0.21, 0.33];
  private pool = new Pool(); private actors: { mesh: THREE.Mesh; mat: THREE.MeshLambertMaterial; d: THREE.MeshDepthMaterial }[] = [];
  private images: { mesh: THREE.Mesh; mat: THREE.MeshLambertMaterial; d: THREE.MeshDepthMaterial }[] = [];
  private cards: { mesh: THREE.Mesh; hard: THREE.MeshBasicMaterial; soft: THREE.MeshBasicMaterial; blob: THREE.MeshBasicMaterial }[] = [];
  private A: { r: Req; i: number }[] = []; private C: { r: Req; q: CardReq & { kind: "hard" | "soft" | "blob" }; i: number }[] = [];
  private ai = 0; private ii = 0; private ci = 0;
  constructor(private root: THREE.Group) {}
  begin(cam: THREE.PerspectiveCamera, sun: THREE.Vector3) {
    this.pos.copy(cam.position); this.right.setFromMatrixColumn(cam.matrixWorld, 0); this.sun.copy(sun);
    this.ai = this.ii = this.ci = 0; this.A = []; this.C = [];
  }
  private actor(i: number) {
    while (this.actors.length <= i) {
      const mat = cardShade(new THREE.MeshLambertMaterial({ map: blank, alphaTest: 0.5, side: THREE.DoubleSide }));
      const d = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: blank, alphaTest: 0.5, side: THREE.DoubleSide });
      const mesh = new THREE.Mesh(BODY, mat); mesh.customDepthMaterial = d;
      mesh.onBeforeRender = (r) => { const rt = r.getRenderTarget(); CARD_K.uPx.value = (rt ? rt.height : r.domElement.height) / 1920; };
      mesh.receiveShadow = true; mesh.castShadow = true; mesh.rotation.order = "YXZ"; mesh.renderOrder = 1; mesh.layers.set(NOINK); mesh.frustumCulled = false;
      this.root.add(mesh); this.actors.push({ mesh, mat, d });
    }
    return this.actors[i];
  }
  private image(i: number) {
    while (this.images.length <= i) {
      const mat = flatCard(new THREE.MeshLambertMaterial({ map: blank, alphaTest: 0.5, side: THREE.DoubleSide }));
      const d = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: blank, alphaTest: 0.5, side: THREE.DoubleSide });
      const mesh = new THREE.Mesh(IMG, mat); mesh.customDepthMaterial = d;
      mesh.receiveShadow = true; mesh.castShadow = true; mesh.rotation.order = "YXZ"; mesh.renderOrder = 1; mesh.layers.set(NOINK); mesh.frustumCulled = false;
      this.root.add(mesh); this.images.push({ mesh, mat, d });
    }
    return this.images[i];
  }
  private cardMesh(i: number) {
    while (this.cards.length <= i) {
      const hard = new THREE.MeshBasicMaterial({ map: blank, alphaTest: 0.5, side: THREE.DoubleSide, fog: false });
      const soft = new THREE.MeshBasicMaterial({ map: blank, transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: false });
      const blob = blobMaterial(blank);
      const mesh = new THREE.Mesh(CARD, hard); mesh.layers.set(NOINK); mesh.frustumCulled = false;
      this.root.add(mesh); this.cards.push({ mesh, hard, soft, blob });
    }
    return this.cards[i];
  }
  /** ombre douce au sol sous les pieds */
  blob(x: number, y: number, z: number, sc = 1) {
    const hl = Math.hypot(this.sun.x, this.sun.z) || 1, ox = -this.sun.x / hl, oz = -this.sun.z / hl, rot = Math.atan2(-ox, -oz);
    const hex = (c: V3) => "#" + c.map((v) => Math.round(255 * (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055)).toString(16).padStart(2, "0")).join("");
    const c = hex(this.contact);
    this.push({ kind: "blob", key: "blob|c|" + c, w: 128, h: 128, draw: (p) => fxContact(p, c), x, y: y + 0.022, z, W: 0.75 * sc, H: 0.5 * sc, flat: true, roll: rot });
  }
  private push(q: CardReq & { kind: "hard" | "soft" | "blob" }) { const r = this.pool.req(q.key, q.w, q.h, 1, q.draw); this.C.push({ r, q, i: this.ci++ }); }
  /** dessin plat face caméra (bulle, note, symbole) */
  card(q: CardReq) { this.push({ ...q, kind: q.soft ? "soft" : "hard" }); }
  /** personnage dessiné : choisit seul la vue de face ou de profil selon la caméra */
  person(q: PersonReq) {
    const y = q.y ?? 0, dir = q.dir ?? [this.pos.x - q.x, this.pos.z - q.z], dl = Math.hypot(dir[0], dir[1]) || 1, dx = dir[0] / dl, dz = dir[1] / dl;
    const tx = this.pos.x - q.x, tz = this.pos.z - q.z, tl = Math.hypot(tx, tz) || 1, c = (tx * dx + tz * dz) / tl;
    const side = q.view ? q.view === "side" : c < 0.6, mirror = q.mirror ?? (side && dx * this.right.x + dz * this.right.z < 0), sc = q.scale ?? 1;
    const d = this.pos.distanceTo(new THREE.Vector3(q.x, y + 1.2 * sc, q.z)) / sc;
    const [w, h, k] = d < 2.6 ? [1800, 3000, 3] : d < 6 ? [1080, 1800, 1.8] : d < 14 ? [600, 1000, 1] : [300, 500, 0.5];
    const lx = this.sun.dot(this.right) * (mirror ? -1 : 1), light = Math.round(Math.atan2(-this.sun.y, lx) / (Math.PI / 4)) * (Math.PI / 4);
    const rnd = (o: object) => JSON.stringify(o, (_k, v) => (typeof v === "number" ? Math.round(v * 90) / 90 : v));
    const fo = { ...(q.front ?? {}), light, seed: q.seed ?? 1 }, so = { ...(q.side ?? {}), light, seed: q.seed ?? 1 };
    const r = q.custom ? this.pool.req(`X|${q.okey}|${q.ckey}|${light.toFixed(2)}`, w, h, k, (p) => q.custom!(p, light)) : this.pool.req(side ? `S|${q.okey}|${rnd(so)}` : `F|${q.okey}|${rnd(fo)}`, w, h, k, (p) => (side ? bodySide(p, q.o, so) : bodyFront(p, q.o, fo)));
    const i = this.ai++, a = this.actor(i); this.A.push({ r, i });
    a.mesh.position.set(q.x, y, q.z); a.mesh.rotation.set(0, Math.atan2(this.pos.x - q.x, this.pos.z - q.z), q.roll ?? 0);
    a.mesh.scale.set((mirror ? -1 : 1) * sc * (q.sx ?? 1), sc * (q.sy ?? 1), sc);
    if (q.shadow !== false) this.blob(q.x, y, q.z, sc);
  }
  /** personnage ou objet détouré (image) posé debout dans le décor */
  img(q: ImageReq) {
    const a = this.image(this.ii++), im = q.tex.image as HTMLImageElement, asp = im.width / im.height, y = q.y ?? 0;
    a.mat.map = q.tex; a.d.map = q.tex; a.mesh.castShadow = q.cast !== false;
    a.mesh.visible = true;
    a.mesh.position.set(q.x, y, q.z);
    a.mesh.rotation.set(0, q.yaw ?? Math.atan2(this.pos.x - q.x, this.pos.z - q.z), q.roll ?? 0);
    a.mesh.scale.set((q.mirror ? -1 : 1) * q.h * asp * (q.sx ?? 1), q.h * (q.sy ?? 1), 1);
    if (q.shadow) this.blob(q.x, 0, q.z, q.shadow);
  }
  end(cam: THREE.PerspectiveCamera) {
    this.pool.flush();
    this.actors.forEach((a, i) => (a.mesh.visible = i < this.ai));
    this.images.forEach((a, i) => (a.mesh.visible = i < this.ii));
    for (const { r, i } of this.A) { const a = this.actors[i]; a.mat.map = r.tex!; a.d.map = r.tex!; }
    this.cards.forEach((c, i) => (c.mesh.visible = i < this.ci));
    for (const { r, q, i } of this.C) {
      const c = this.cardMesh(i); c.mesh.visible = true;
      const t = r.tex!;
      if (q.kind === "blob") { if (t.generateMipmaps) { t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; t.needsUpdate = true; } c.blob.map = t; c.mesh.material = c.blob; c.mesh.renderOrder = 0.5; }
      else if (q.kind === "soft") { c.soft.map = t; c.soft.opacity = q.opacity ?? 1; c.soft.depthTest = !q.top; c.mesh.material = c.soft; c.mesh.renderOrder = q.top ? 9 : 2; }
      else { c.hard.map = t; c.hard.depthTest = !q.top; c.hard.transparent = !!q.top; c.mesh.material = c.hard; c.mesh.renderOrder = q.top ? 8 : 1.5; }
      c.mesh.position.set(q.x, q.y, q.z);
      if (q.flat) c.mesh.rotation.set(-Math.PI / 2, 0, q.roll ?? 0);
      else { c.mesh.quaternion.copy(cam.quaternion); c.mesh.rotateZ(q.roll ?? 0); }
      c.mesh.scale.set(q.W, q.H, 1);
    }
  }
}

// ---------------- caméra ----------------
const own = (s: Shot, f: number): Pose => {
  const u = (f - s.a) / Math.max(1, s.b - s.a);
  if (s.path) { const p = s.path(u, f / FPS); return { ...p, fov: p.fov ?? 40, roll: p.roll ?? 0 }; }
  const to = s.to ?? s.from;
  return { pos: mix3(s.from.pos, to.pos, u), look: mix3(s.from.look, to.look, u), fov: mix(s.from.fov ?? 40, to.fov ?? s.from.fov ?? 40, u), roll: mix(s.from.roll ?? 0, to.roll ?? s.from.roll ?? 0, u) };
};
export const camAt = (shots: Shot[], f: number) => {
  let i = shots.findIndex((s) => f < s.b); if (i < 0) i = shots.length - 1;
  let p = own(shots[i], f);
  const blend = (A: Shot, B: Shot) => {
    const g = B.glide ?? 0, u = sss((f - (B.a - g * 0.4)) / g), a = own(A, f), b = own(B, f);
    return { pos: mix3(a.pos, b.pos, u), look: mix3(a.look, b.look, u), fov: mix(a.fov!, b.fov!, u), roll: mix(a.roll!, b.roll!, u) };
  };
  const s = shots[i], n = shots[i + 1];
  if (s.glide && i > 0 && f < s.a + s.glide * 0.6) p = blend(shots[i - 1], s);
  else if (n?.glide && f >= n.a - n.glide * 0.4) p = blend(s, n);
  for (const k of s.kicks ?? []) { const e = f - k; if (e >= 0 && e < 8) { const a = (1 - e / 8) ** 2 * (e % 2 ? -1 : 1); p = { ...p, pos: [p.pos[0], p.pos[1] + 0.05 * a, p.pos[2]], roll: (p.roll ?? 0) + 0.02 * a }; } }
  return { pose: p, shot: s, i };
};

// ---------------- lumières ----------------
const lerpAny = (a: any, b: any, u: number): any => typeof a === "number" ? mix(a, b, u) : Array.isArray(a) ? a.map((v, i) => lerpAny(v, b[i], u)) : typeof a === "string" ? "#" + new THREE.Color(a).lerp(new THREE.Color(b), u).getHexString() : u < 0.5 ? a : b;
const lerpObj = <T extends object>(a: T, b: T, u: number): T => Object.fromEntries(Object.keys(a).map((k) => [k, lerpAny((a as any)[k], (b as any)[k], u)])) as T;
const moodAt = (d: ShortDef, f: number) => {
  let cur = d.moods[d.light[0].mood], u = 1, next = cur;
  for (const l of d.light) if (f >= l.f) { const k = l.dur ? clamp01((f - l.f) / l.dur) : 1; if (k < 1) { next = d.moods[l.mood]; u = ss(k); } else { cur = d.moods[l.mood]; next = cur; u = 1; } }
  return { L: lerpObj(cur.L, next.L, u), sat: mix(cur.sat ?? 1.08, next.sat ?? 1.08, u), bounce: mix3(cur.bounce ?? [0, 0, 0], next.bounce ?? [0, 0, 0], u), ga: cur.grade ?? GRADES.day, gb: next.grade ?? GRADES.day, u, sky: lerpAny(cur.sky ?? ["#b8d0ec", "#9cbfea", "#6a9fe0", "#4f8cdb", "#3373cc"], next.sky ?? ["#b8d0ec", "#9cbfea", "#6a9fe0", "#4f8cdb", "#3373cc"], u) as string[] };
};
export const DAY: Mood = { L: LIGHTS.day };

const makeBloom = () => {
  const b = new BloomEffect({ blendFunction: BlendFunction.ADD, intensity: 0.5, luminanceThreshold: 1.0, luminanceSmoothing: 0.2, mipmapBlur: true, levels: 6, radius: 0.6 });
  const mip = b.mipmapBlurPass, set = mip.setSize.bind(mip);
  mip.setSize = (w: number, h: number) => set(Math.round((1920 * w) / Math.max(h, 1)), 1920);
  return b;
};

const Inner: React.FC<{ d: ShortDef; assets: any }> = ({ d, assets }) => {
  const f = useCurrentFrame(), { camera, scene } = useThree(), cam = camera as THREE.PerspectiveCamera;
  const W = useMemo(() => {
    const root = new THREE.Group(), world = new THREE.Group(); root.add(world);
    const sun = new THREE.DirectionalLight("#fff3e0", 2.8); sun.castShadow = true; sun.shadow.mapSize.set(4096, 4096);
    const hemi = new THREE.HemisphereLight("#dcecff", "#b49a78", 0.5); root.add(sun, sun.target, hemi);
    const skyMat = new THREE.ShaderMaterial({
      uniforms: { c0: { value: new THREE.Color() }, c1: { value: new THREE.Color() }, c2: { value: new THREE.Color() }, c3: { value: new THREE.Color() }, c4: { value: new THREE.Color() } },
      vertexShader: "varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
      fragmentShader: "uniform vec3 c0,c1,c2,c3,c4; varying vec3 vP; void main(){ float el = asin(clamp(normalize(vP).y,-1.0,1.0)); vec3 c = mix(c0,c1,smoothstep(0.0,0.06,el)); c = mix(c,c2,smoothstep(0.06,0.2,el)); c = mix(c,c3,smoothstep(0.2,0.45,el)); c = mix(c,c4,smoothstep(0.45,0.9,el)); gl_FragColor = vec4(c,1.0); }",
      side: THREE.BackSide, depthWrite: false, fog: false,
    });
    const sky = new THREE.Mesh(new THREE.SphereGeometry(600, 32, 16), skyMat); sky.renderOrder = -1; sky.frustumCulled = false; sky.layers.set(NOINK); root.add(sky);
    const fog = new THREE.Fog("#b8d0ec", 25, 300);
    const stage = new Stage(root), run = d.build(world, assets);
    return { root, sun, hemi, sky, skyMat, fog, stage, run };
  }, [d, assets]);
  const fx = useMemo(() => ({ ink: new InkPass(scene, cam, d.ink ?? {}), lens: new LensBlur({ maxCoC: 24, nearScale: 1.2 }), bloom: makeBloom(), tone: new ToneMappingEffect({ mode: ToneMappingMode.NEUTRAL }), grade: new GradeEffect(GRADES.day, 1) }), [cam, scene, d]);
  useEffect(() => () => { (fx.ink as any).dispose?.(); }, [fx]);
  const post = useMemo(() => (
    <EffectComposer multisampling={4}>
      <primitive object={fx.ink} dispose={null} />{d.lens ? <><primitive object={fx.lens.pre} dispose={null} /><primitive object={fx.lens.main} dispose={null} /></> : null}
      <primitive object={fx.bloom} dispose={null} /><primitive object={fx.tone} dispose={null} /><primitive object={fx.grade} dispose={null} />
    </EffectComposer>
  ), [fx]);
  const { pose, shot } = camAt(d.shots, f), t = f / FPS;
  cam.position.set(...pose.pos); cam.up.set(0, 1, 0); cam.lookAt(...pose.look); cam.rotateZ(pose.roll ?? 0);
  cam.fov = pose.fov ?? 40; cam.near = 0.1; cam.far = 1200; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); cam.layers.enable(NOINK);
  const focus = new THREE.Vector3(...pose.look), dist = cam.position.distanceTo(focus), sunDir = new THREE.Vector3(...(shot.sun ?? d.sun)).normalize();
  const m = moodAt(d, f), L = m.L;
  W.sun.color.set(L.sunCol); W.sun.intensity = L.sunI; W.hemi.intensity = L.hemiI;
  const R = THREE.MathUtils.clamp(dist * 1.3 + 8, 12, 70);
  W.sun.position.copy(focus).addScaledVector(sunDir, 120); W.sun.target.position.copy(focus);
  const sc = W.sun.shadow.camera; sc.left = -R; sc.right = R; sc.top = R; sc.bottom = -R; sc.near = 10; sc.far = 260; sc.updateProjectionMatrix();
  W.sun.shadow.bias = L.bias; W.sun.shadow.normalBias = L.normalBias * (R / 12);
  TONE.uLitCol.value.set(...L.lit); TONE.uShadeCol.value.set(...L.shade); TONE.uShadeLift.value.set(...L.lift);
  TONE.uLambert.value = L.lambert; TONE.uSideK.value = L.sideK; TONE.uTerm.value = L.term; TONE.uBounce.value.set(...m.bounce); TONE.uSat.value = m.sat;
  CHAR.uCharTint.value.set(...L.charTint); CHAR.uCharShade.value = L.charShade; CHAR.uGrad.value = L.charGrad; CHAR.uBodyGrad.value = L.bodyGrad; CHAR.uSideTint.value.set(...L.sideTint);
  m.sky.forEach((c, i) => untone(c, W.skyMat.uniforms["c" + i].value)); W.sky.position.copy(cam.position);
  untone(L.fog, W.fog.color); W.fog.near = L.fogNear; W.fog.far = L.fogFar; scene.fog = W.fog; scene.background = null;
  W.stage.begin(cam, sunDir);
  W.run(t, f, W.stage, shot);
  W.stage.end(cam);
  noInkFallback(W.root);
  const fwd = new THREE.Vector3(); cam.getWorldDirection(fwd);
  const fp = shot.focus ? new THREE.Vector3(...(typeof shot.focus === "function" ? shot.focus(t) : shot.focus)) : focus.clone();
  fx.lens.focus = Math.max(0.3, fp.sub(cam.position).dot(fwd)); fx.lens.cInf = shot.blur ?? 0;
  fx.grade.set(m.ga, m.gb, m.u);
  return <><primitive object={W.root} dispose={null} />{post}</>;
};

// ---------------- sous-titres ----------------
/** un ou deux mots à la fois, calés sur la voix */
export const chunks = (words: Word[], max = 2, maxChars = 13) => {
  const out: { txt: string; a: number; b: number; e: number }[] = [];
  for (let i = 0; i < words.length; ) {
    let n = 1, txt = words[i].w;
    const stop = () => /[.!?,…:]$/.test(words[i + n - 1].w), next = () => words[i + n];
    while (next() && !stop()) {
      const dur = next().a - words[i].a, len = (txt + " " + next().w).length;
      if (!((n < max && len <= maxChars) || (dur < 0.24 && n < 3 && len <= 17))) break;
      txt += " " + next().w; n++;
    }
    const end = words[i + n - 1].b, nx = next();
    const b = nx ? (nx.a - end < 0.16 ? nx.a : end + 0.1) : end + 0.35;
    out.push({ txt: txt.replace(/[.,…:]+$/, "").replace(/\s*[:;]$/, "").replace(/\s*([?!])/, "\u00a0$1"), a: words[i].a, b, e: end }); i += n;
  }
  return out;
};
const Captions: React.FC<{ d: ShortDef }> = ({ d }) => {
  const f = useCurrentFrame(), t = f / FPS, list = useMemo(() => chunks(d.words, d.maxCap ?? 2), [d]);
  const c = list.find((x) => { if (t < x.a - 0.02 || t >= x.b - 0.02) return false; const cut = d.shots.find((h) => h.a / FPS > x.e - 0.12 && h.a / FPS < x.b); return !cut || f < cut.a; }); // un sous-titre fini ne déborde pas sur le plan suivant
  if (!c) return null;
  const e = (t - c.a + 0.02) * FPS, k = e < 1 ? 0.86 : e < 2 ? 1.05 : e < 3 ? 1.02 : 1;
  const st: React.CSSProperties = { position: "absolute", left: 60, right: 60, top: camAt(d.shots, f).shot.capY ?? d.captionY ?? 1330, textAlign: "center", fontFamily: "'Titre','Arial Black',sans-serif", fontWeight: 800, fontSize: d.capSize ?? 92, lineHeight: 1.05, letterSpacing: "0.005em", transform: `scale(${k})`, whiteSpace: "nowrap" };
  return (<>
    <div style={{ ...st, color: "#241726", WebkitTextStroke: "20px #241726", textShadow: "0 7px 0 #241726" }}>{c.txt}</div>
    <div style={{ ...st, color: "#ffffff" }}>{c.txt}</div>
  </>);
};

// ---------------- titres (NipponFlash) ----------------
const Titles: React.FC<{ d: ShortDef }> = ({ d }) => {
  const f = useCurrentFrame();
  return <>{(d.titles ?? []).filter((x) => f >= x.a && f < x.b).map((x, i) => {
    const e = f - x.a, k = e < 4 ? 0.3 + 0.85 * (e / 4) : e < 7 ? 1.15 - 0.15 * ((e - 4) / 3) : 1, out = x.b - f < 5 ? (x.b - f) / 5 : 1;
    const col = x.col === "vert" ? "#5cff7a" : x.col === "rouge" ? "#ff4a4a" : x.col === "blanc" ? "#ffffff" : x.col ?? "#ffe14a";
    const st: React.CSSProperties = { position: "absolute", left: 30, right: 30, top: x.y ?? 230, textAlign: "center", fontFamily: "'Titre','Arial Black',sans-serif", fontWeight: 900, fontSize: x.size ?? 118, lineHeight: 1.0, transform: `rotate(-4deg) scale(${k})`, opacity: out, whiteSpace: "pre-line" };
    return <React.Fragment key={i}><div style={{ ...st, color: "#241726", WebkitTextStroke: "24px #241726", textShadow: "0 10px 0 #241726" }}>{x.txt}</div><div style={{ ...st, color: col }}>{x.txt}</div></React.Fragment>;
  })}</>;
};

export const Short: React.FC<{ d: ShortDef; captions?: boolean }> = ({ d, captions = true }) => {
  const [assets, set] = useState<any>(d.load ? null : {}), [h] = useState(() => delayRender("chargement " + d.id, { timeoutInMilliseconds: 120000 }));
  useEffect(() => { Promise.all([d.load ? d.load() : {}, (document as any).fonts?.load?.("900 80px Titre")]).then(([a]) => { set(a); continueRender(h); }); }, [d, h]);
  if (!assets) return null;
  return (
    <AbsoluteFill style={{ background: "#241726" }}>
      {(
        <ThreeCanvas width={1080} height={1920} shadows gl={{ antialias: false, stencil: false, powerPreference: "high-performance", toneMappingExposure: 1 }} camera={{ fov: 40, near: 0.1, far: 1200 }}>
          <Inner d={d} assets={assets} />
        </ThreeCanvas>
      )}
      {d.shots.filter((s) => s.video).map((s, i) => (
        <Sequence key={i} from={s.a} durationInFrames={s.b - s.a} layout="none">
          <OffthreadVideo src={staticFile(s.video!)} startFrom={s.videoFrom ?? 0} playbackRate={s.videoRate ?? 1} muted style={{ position: "absolute", width: 1080, height: 1920, objectFit: "cover" }} />
        </Sequence>
      ))}
      <Titles d={d} />
      {captions ? <Captions d={d} /> : null}
      {d.audio ? <Audio src={staticFile(d.audio)} /> : null}
    </AbsoluteFill>
  );
};

// ---------------- chargement ----------------
export const loadTex = (file: string) => new Promise<THREE.Texture>((ok, ko) => new THREE.TextureLoader().load(staticFile(file), (t) => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = t.wrapT = THREE.RepeatWrapping; ok(t); }, undefined, ko));
export const loadGlb = (file: string) => new Promise<THREE.Group>((ok, ko) => new GLTFLoader().load(staticFile(file), (g) => ok(g.scene), undefined, ko));
