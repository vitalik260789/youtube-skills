// Рендер одного сегмента: node render.js 01 [--from 0 --to 10 --preview]
// Страница engine/index.html?seg=NN рисует кадры в canvas, ffmpeg кодирует и кладёт озвучку.
const { chromium } = require('playwright-core');
const { spawn, execFileSync } = require('child_process');
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const FPS = 30;
const TAIL = 0.6; // пауза после блока (как в превью озвучки)
const args = process.argv.slice(2);
const seg = args[0];
const opt = (k, d) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : d; };
const preview = args.includes('--preview');
const stills = opt('stills', null); // список секунд через запятую -> PNG для проверки
const silent = args.includes('--silent'); // без звука (кусок для облачного рендера; звук кладётся при склейке)
const outArg = opt('out', null);
// Chrome: на Windows — установленный Chrome, в облаке — CHROME_BIN или /usr/bin/google-chrome
const CHROME = process.env.CHROME_BIN || (process.platform === 'win32'
  ? 'C:/Program Files/Google/Chrome/Application/chrome.exe' : '/usr/bin/google-chrome');

const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.png': 'image/png', '.webm': 'video/webm', '.mp4': 'video/mp4', '.json': 'application/json', '.svg': 'image/svg+xml' };

function serve() {
  return new Promise(res => {
    const srv = http.createServer((req, resp) => {
      const p = path.join(ROOT, decodeURIComponent(req.url.split('?')[0]));
      if (!p.startsWith(ROOT) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { resp.writeHead(404); return resp.end(); }
      const stat = fs.statSync(p);
      const type = MIME[path.extname(p).toLowerCase()] || 'application/octet-stream';
      const range = req.headers.range;
      if (range) {
        const [a, b] = range.replace('bytes=', '').split('-');
        const start = +a, end = b ? +b : stat.size - 1;
        resp.writeHead(206, { 'Content-Range': `bytes ${start}-${end}/${stat.size}`, 'Accept-Ranges': 'bytes',
          'Content-Length': end - start + 1, 'Content-Type': type });
        fs.createReadStream(p, { start, end }).pipe(resp);
      } else {
        resp.writeHead(200, { 'Content-Length': stat.size, 'Content-Type': type, 'Accept-Ranges': 'bytes' });
        fs.createReadStream(p).pipe(resp);
      }
    });
    srv.listen(0, '127.0.0.1', () => res(srv));
  });
}

function audioDur(f) {
  return parseFloat(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString());
}

(async () => {
  const audio = path.join(ROOT, 'voice', 'out', `${seg}.mp3`);
  const dur = audioDur(audio) + TAIL;
  const srv = await serve();
  const port = srv.address().port;
  const browser = await chromium.launch({ executablePath: CHROME,
    args: ['--autoplay-policy=no-user-gesture-required', '--disable-background-timer-throttling', '--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--ignore-gpu-blocklist'] });
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  page.on('console', m => { if (m.type() === 'error' || m.text().startsWith('[seg]')) console.log('page:', m.text()); });
  page.on('pageerror', e => console.log('pageerror:', e.message));
  await page.goto(`http://127.0.0.1:${port}/engine/index.html?seg=${seg}&dur=${dur}`);
  await page.waitForFunction('window.READY === true || window.FAIL', null, { timeout: 120000 });
  const fail = await page.evaluate('window.FAIL');
  if (fail) { console.log('FAIL', fail); process.exit(1); }
  if (process.argv.includes('--shots')) { // доля фото: типы и начала планов
    const sh = await page.evaluate(() => window.SEG.shots.map(s => ({ t0: s.t0, type: s.type, src: s.src || '' })));
    const ins = await page.evaluate(() => (window.SEG.inserts || []).map(i => ({ t0: i.t0, t1: i.t1, card: !!i.card })));
    console.log('SHOTS ' + JSON.stringify({ dur, sh, ins })); await browser.close(); srv.close(); process.exit(0); }

  if (stills) {
    const dir = path.join(ROOT, 'render', 'stills');
    fs.mkdirSync(dir, { recursive: true });
    for (const s of stills.split(',')) {
      const b64 = await page.evaluate(async t => window.frameAt(t, 'image/png'), parseFloat(s));
      fs.writeFileSync(path.join(dir, `${seg}_${s}.png`), Buffer.from(b64, 'base64'));
    }
    console.log('stills ->', dir);
    await browser.close(); srv.close(); return;
  }

  const from = parseFloat(opt('from', 0)), to = Math.min(parseFloat(opt('to', dur)), dur);
  const outDir = path.join(ROOT, 'render', 'segments');
  fs.mkdirSync(outDir, { recursive: true });
  const out = outArg ? path.resolve(outArg) : path.join(outDir, preview ? `${seg}_preview.mp4` : `${seg}.mp4`);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  const vIn = ['-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-'];
  const vEnc = ['-c:v', 'libx264', '-preset', preview ? 'veryfast' : 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', String(FPS)];
  const ffArgs = silent
    ? ['-y', '-v', 'error', ...vIn, ...vEnc, '-an', out]
    : ['-y', '-v', 'error', ...vIn,
      '-ss', String(from), '-t', String(to - from), '-i', audio,
      '-filter_complex', `[1:a]aresample=48000,apad,atrim=0:${(to - from).toFixed(3)}[a]`,
      '-map', '0:v', '-map', '[a]', ...vEnc,
      '-c:a', 'aac', '-b:a', '192k', '-ac', '2', '-ar', '48000', '-movflags', '+faststart', out];
  const ff = spawn('ffmpeg', ffArgs, { stdio: ['pipe', 'inherit', 'inherit'] });
  const n0 = Math.round(from * FPS), n1 = Math.round(to * FPS);
  const t0 = Date.now();
  for (let i = n0; i < n1; i++) {
    const b64 = await page.evaluate(async t => window.frameAt(t, 'image/jpeg'), i / FPS);
    const ok = ff.stdin.write(Buffer.from(b64, 'base64'));
    if (!ok) await new Promise(r => ff.stdin.once('drain', r));
    if ((i - n0) % 150 === 0) console.log(`${seg}: ${((i - n0) / FPS).toFixed(0)}s / ${((n1 - n0) / FPS).toFixed(0)}s  (${((Date.now() - t0) / 1000).toFixed(0)}s)`);
  }
  ff.stdin.end();
  const code = await new Promise(r => ff.on('close', r));
  if (code) { console.log('ffmpeg failed, exit', code); await browser.close(); srv.close(); process.exit(1); }
  await browser.close(); srv.close();
  console.log('saved', out, ((Date.now() - t0) / 1000).toFixed(0) + 's');
})();
