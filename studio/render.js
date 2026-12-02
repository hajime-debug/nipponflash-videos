const { chromium } = require('playwright');
const { spawn } = require('child_process');
const fs = require('fs');
const [,, storyPath, buildDir, outFile, onlyPreview] = process.argv;
const story = JSON.parse(fs.readFileSync(storyPath, 'utf8'));
const timings = JSON.parse(fs.readFileSync(`${buildDir}/timings.json`, 'utf8'));
const FPS = 30;
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 720, height: 1280 } });
  p.on('console', m => console.log('page:', m.text()));
  p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto('http://localhost:8765/scene.html');
  await p.waitForFunction('window.ready === true', null, { timeout: 60000 });
  if (onlyPreview) { // one still per scene at 60%
    for (let i = 0; i < story.scenes.length; i++) {
      const d = timings[i].dur;
      const url = await p.evaluate(([s, t, D]) => window.renderAt(s, t, D), [story.scenes[i].set, d * 0.6, d]);
      fs.writeFileSync(`${buildDir}/still_${String(i).padStart(2, '0')}.jpg`, Buffer.from(url.split(',')[1], 'base64'));
    }
    await b.close(); return;
  }
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p', `${buildDir}/frames.mp4`]);
  ff.stderr.on('data', d => process.stderr.write(d));
  const total = timings.reduce((a, x) => a + x.dur, 0);
  const n = Math.round(total * FPS);
  const t0 = Date.now();
  for (let f = 0; f < n; f++) {
    const T = f / FPS;
    let i = timings.findIndex(x => T < x.start + x.dur); if (i < 0) i = timings.length - 1;
    const lt = T - timings[i].start;
    const url = await p.evaluate(([s, t, D]) => window.renderAt(s, t, D), [story.scenes[i].set, lt, timings[i].dur]);
    if (!ff.stdin.write(Buffer.from(url.split(',')[1], 'base64'))) await new Promise(r => ff.stdin.once('drain', r));
    if (f % 150 === 0) console.log(`frame ${f}/${n}  ${((Date.now() - t0) / 1000).toFixed(0)}s`);
  }
  ff.stdin.end();
  await new Promise(r => ff.on('close', r));
  await b.close();
})();
