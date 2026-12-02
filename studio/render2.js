const { chromium } = require('playwright');
const { spawn } = require('child_process');
const fs = require('fs');
const [,, storyPath, buildDir, mode] = process.argv; // mode: preview | full | still:<idx>:<frac>
const story = JSON.parse(fs.readFileSync(storyPath, 'utf8'));
let timings;
try { timings = JSON.parse(fs.readFileSync(`${buildDir}/timings.json`, 'utf8')); }
catch { timings = story.scenes.map((s, i) => ({ start: i * 4.5, dur: 4.5 })); }
const FPS = 30;
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 720, height: 1280 } });
  p.on('console', m => console.log('page:', m.text()));
  p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto('http://localhost:8765/scene2.html');
  await p.waitForFunction('window.ready === true', null, { timeout: 120000 });
  await p.evaluate(s => window.setStory(s), story);
  const R = (i, t, D) => p.evaluate(([i, t, D]) => window.renderAt(i, t, D), [i, t, D]);
  const save = (url, f) => fs.writeFileSync(f, Buffer.from(url.split(',')[1], 'base64'));
  if (mode === 'preview') {
    for (let i = 0; i < story.scenes.length; i++) { const d = timings[i].dur;
      for (const fr of [0.15, 0.75]) save(await R(i, d * fr, d), `${buildDir}/still_${String(i).padStart(2, '0')}_${fr === 0.15 ? 'a' : 'b'}.jpg`); }
    await b.close(); return;
  }
  if (mode && mode.startsWith('still:')) { const [, i, fr] = mode.split(':'); const d = timings[+i].dur; save(await R(+i, d * +fr, d), `${buildDir}/still.jpg`); await b.close(); return; }
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '17', '-pix_fmt', 'yuv420p', `${buildDir}/frames.mp4`]);
  ff.stderr.on('data', d => process.stderr.write(d));
  const total = timings.reduce((a, x) => a + x.dur, 0);
  const n = Math.round(total * FPS); const t0 = Date.now();
  for (let f = 0; f < n; f++) {
    const T = f / FPS;
    let i = timings.findIndex(x => T < x.start + x.dur); if (i < 0) i = timings.length - 1;
    const url = await R(i, T - timings[i].start, timings[i].dur);
    if (!ff.stdin.write(Buffer.from(url.split(',')[1], 'base64'))) await new Promise(r => ff.stdin.once('drain', r));
    if (f % 300 === 0) console.log(`frame ${f}/${n}  ${((Date.now() - t0) / 1000).toFixed(0)}s`);
  }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); await b.close();
  console.log('DONE', ((Date.now() - t0) / 1000).toFixed(0) + 's');
})();
