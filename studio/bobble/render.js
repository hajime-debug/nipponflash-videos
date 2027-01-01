// node bobble/render.js <build> planche [n] | images 1.2,3.4 | video
const { chromium } = require('playwright'), fs = require('fs'), { spawn } = require('child_process'), path = require('path');
const [,, B, mode, arg] = process.argv, st = JSON.parse(fs.readFileSync(`${B}/plans.json`)), w = JSON.parse(fs.readFileSync(`${B}/mots.json`)), FPS = 30;
(async () => {
  const b = await chromium.launch(), W = mode === 'video' ? 2 : 1, pg = [];
  for (let i = 0; i < W; i++) { const p = await b.newPage({ viewport: { width: 1080, height: 1920 } }); p.on('pageerror', e => console.log('ERREUR', e.message)); await p.setContent('<body style="margin:0;background:#000"><div id="r"></div></body>'); await p.addScriptTag({ path: path.join(__dirname, 'engine.js') }); if (fs.existsSync(`${B}/extra.js`)) await p.addScriptTag({ path: `${B}/extra.js` }); await p.evaluate(([s, w]) => { setStory(s, w); }, [st, w]); pg.push(p); }
  const shot = async (p, t) => { await p.evaluate(t => { document.getElementById('r').innerHTML = frameAt(t); }, t); return p.screenshot({ type: 'jpeg', quality: 93 }); };
  if (mode !== 'video') { const L = mode === 'images' ? arg.split(',').map(Number) : st.plans.flatMap(p => [p.a + (p.b - p.a) * .25, p.a + (p.b - p.a) * .85]); for (const f of fs.readdirSync(B)) if (f.startsWith('img_')) fs.unlinkSync(`${B}/${f}`); for (let i = 0; i < L.length; i++) fs.writeFileSync(`${B}/img_${String(i).padStart(3, '0')}.jpg`, await shot(pg[0], L[i])); await b.close(); return; }
  const n = Math.round(st.fin * FPS), ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '14', '-pix_fmt', 'yuv420p', `${B}/frames.mp4`]), t0 = Date.now();
  for (let f = 0; f < n; f += W) { const r = await Promise.all(pg.map((p, i) => f + i < n ? shot(p, (f + i) / FPS) : null)); for (const x of r) if (x && !ff.stdin.write(x)) await new Promise(k => ff.stdin.once('drain', k)); if (f % 300 === 0) console.log(f + '/' + n, ((Date.now() - t0) / 1000).toFixed(0) + 's'); }
  ff.stdin.end(); await new Promise(k => ff.on('close', k)); await b.close(); console.log('IMAGES OK', ((Date.now() - t0) / 1000).toFixed(0) + 's');
})();
