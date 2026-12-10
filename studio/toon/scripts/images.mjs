// usage : node scripts/images.mjs <Composition> <préfixe> <image,image,...> [échelle]
import fs from "node:fs"; import path from "node:path";
import { bundle } from "@remotion/bundler"; import { renderStill, selectComposition } from "@remotion/renderer";
if (process.env.REMOTION_TMP) { fs.mkdirSync(process.env.REMOTION_TMP, { recursive: true }); process.env.TMPDIR = process.env.TEMP = process.env.TMP = process.env.REMOTION_TMP; }
const [id, prefix, frames, scale = "0.5"] = process.argv.slice(2);
fs.mkdirSync(path.dirname(prefix), { recursive: true });
const chromiumOptions = { gl: process.env.NF_GL || "swangle" }; const browserExecutable = process.env.NF_CHROME || null;
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts"), publicDir: path.resolve("public") });
const composition = await selectComposition({ serveUrl, id, chromiumOptions, browserExecutable, timeoutInMilliseconds: 180000 });
const onBrowserLog = (l) => { if (l.type === "error" || l.type === "warning") console.log("[erreur]", l.text.slice(0, 600)); };
for (const f of frames.split(",").map(Number)) {
  const t0 = Date.now();
  await renderStill({ composition, serveUrl, browserExecutable, frame: f, output: `${prefix}${String(f).padStart(4, "0")}.jpg`, imageFormat: "jpeg", jpegQuality: 88, scale: Number(scale), chromiumOptions, timeoutInMilliseconds: 180000, onBrowserLog });
  console.log("image", f, ((Date.now() - t0) / 1000).toFixed(1) + "s");
}
fs.rmSync(serveUrl, { recursive: true, force: true });
