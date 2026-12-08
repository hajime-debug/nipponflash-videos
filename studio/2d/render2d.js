// usage: node 2d/render2d.js stories/x.json build_x preview|full|still:<idx>:<frac>
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const fs = require('fs');
const [,, storyPath, buildDir, mode] = process.argv;
const story = JSON.parse(fs.readFileSync(storyPath, 'utf8'));
let timings; try { timings = JSON.parse(fs.readFileSync(`${buildDir}/timings.json`, 'utf8')); } catch { timings = null; }
const tim = timings || story.scenes.map((s, i) => ({ start: i * 4.5, dur: 4.5, lines: [] }));
const FPS = 30;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('pageerror', e => console.log('ERR', e.message)); p.on('console', m => { if (m.type() === 'error') console.log('page:', m.text()); });
  await p.goto('http://localhost:8765/2d/engine2d.html'); await p.waitForFunction('window.ready === true');
  await p.evaluate(([s, t]) => window.setStory(s, t), [story, timings]);
  const R = async (i, t, D) => { await p.evaluate(([i, t, D]) => window.renderAt(i, t, D), [i, t, D]); return p.screenshot({ type: 'jpeg', quality: 90 }); };
  if (mode === 'preview') { for (let i = 0; i < story.scenes.length; i++) { const d = tim[i].dur; for (const fr of [0.15, 0.75]) fs.writeFileSync(`${buildDir}/still_${String(i).padStart(2, '0')}_${fr === 0.15 ? 'a' : 'b'}.jpg`, await R(i, d * fr, d)); } await b.close(); return; }
  if (mode && mode.startsWith('still:')) { const [, i, fr] = mode.split(':'); const d = tim[+i].dur; fs.writeFileSync(`${buildDir}/still.jpg`, await R(+i, d * +fr, d)); await b.close(); return; }
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '17', '-pix_fmt', 'yuv420p', `${buildDir}/frames.mp4`]);
  const total = tim.reduce((a, x) => a + x.dur, 0); const n = Math.round(total * FPS); const t0 = Date.now();
  for (let f = 0; f < n; f++) { const T = f / FPS; let i = tim.findIndex(x => T < x.start + x.dur); if (i < 0) i = tim.length - 1;
    const buf = await R(i, T - tim[i].start, tim[i].dur); if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    if (f % 300 === 0) console.log(`frame ${f}/${n}  ${((Date.now() - t0) / 1000).toFixed(0)}s`); }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); await b.close(); console.log('DONE', ((Date.now() - t0) / 1000).toFixed(0) + 's');
})();
