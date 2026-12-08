const { chromium } = require('playwright');
const { spawn } = require('child_process');
const [,, page, out, dur, still] = process.argv;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto('file://' + require('path').resolve(page)); await p.waitForFunction('window.ready === true');
  if (still) { for (const t of still.split(',')) { await p.evaluate(t => renderAt(t), +t); await p.screenshot({ path: `${out}_${t}.jpg`, type: 'jpeg', quality: 90 }); } await b.close(); return; }
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p', out]);
  const n = Math.round(+dur * 30);
  for (let f = 0; f < n; f++) { await p.evaluate(t => renderAt(t), f / 30); const buf = await p.screenshot({ type: 'jpeg', quality: 92 }); if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r)); }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); await b.close(); console.log('ok', out);
})();
