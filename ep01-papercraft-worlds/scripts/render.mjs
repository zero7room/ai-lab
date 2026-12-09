// Headless Chrome deterministic visual QA, 6-world collage & director video renderer.
// Usage:
//   node scripts/render.mjs --collage   -> renders all 6 live 3D worlds + 1920x1080 2x3 showcase collage PNG
//   node scripts/render.mjs --video     -> renders 20s 1280x720@30fps wide walking Director Tour MP4 with audio
//   node scripts/render.mjs --stills    -> renders Astral Tide multi-mood stills

import { chromium } from 'playwright-core';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const BASE_URL = process.env.BASE_URL || 'http://127.0.0.1:4173';
const OUT_DIR = path.resolve(new URL('../renders', import.meta.url).pathname);
fs.mkdirSync(OUT_DIR, { recursive: true });

const args = new Set(process.argv.slice(2));
const doCollage = args.has('--collage') || args.size === 0;
const doVideo = args.has('--video');
const doStills = args.has('--stills');

const SIX_WORLDS = [
  { id: 'astral',   file: 'world-01-astral.png',   query: '?world=astral&capture&mood=dusk', stepSec: 3.8 },
  { id: 'library',  file: 'world-02-library.png',  query: '?world=library&capture',          stepSec: 3.8 },
  { id: 'whale',    file: 'world-03-whale.png',    query: '?world=whale&capture',            stepSec: 3.8 },
  { id: 'carnival', file: 'world-04-carnival.png', query: '?world=carnival&capture',         stepSec: 3.8 },
  { id: 'canyon',   file: 'world-05-canyon.png',   query: '?world=canyon&capture',           stepSec: 3.8 },
  { id: 'seaside',  file: 'world-06-seaside.png',  query: '?world=seaside&capture',          stepSec: 3.8 },
];

async function launchBrowser() {
  return chromium.launch({
    executablePath: CHROME,
    headless: true,
    args: [
      '--use-gl=angle',
      '--use-angle=metal',
      '--enable-unsafe-swiftshader',
      '--ignore-gpu-blocklist',
      '--no-sandbox',
    ],
  });
}

async function openWorld(browser, query, width = 1600, height = 900) {
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(`PAGEERROR: ${e.message}`));
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(`CONSOLE.ERROR: ${m.text()}`);
    if (m.type() === 'warning' && m.text().includes('papercraft')) console.log('[WARN]', m.text());
  });
  await page.goto(`${BASE_URL}/index.html${query}`, { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForFunction(() => window.__papercraft && window.__papercraft.ready, { timeout: 60000 });
  return { ctx, page, errors };
}

async function runCollage(browser) {
  console.log('--- Rendering all 6 Original Pure-Code 3D Worlds (1600x900) ---');
  for (const w of SIX_WORLDS) {
    const { ctx, page, errors } = await openWorld(browser, w.query, 1600, 900);
    const info = await page.evaluate((sec) => {
      const pc = window.__papercraft;
      pc.restart();
      pc.step(sec);
      return { buildMs: pc.buildMs, pieces: pc.pieces, cards: pc.cards(), clips: pc.clips().length };
    }, w.stepSec);
    await page.screenshot({ path: path.join(OUT_DIR, w.file) });
    console.log(`  [${w.id}] ${w.file} -> build ${info.buildMs}ms, ${info.pieces} pieces, ${info.cards} cards, ${info.clips} clips, ${errors.length} errors`);
    if (errors.length) console.error('   ERRORS:', errors);
    await ctx.close();
  }

  // Render the 1920x1080 2x3 Showcase Collage directly from gallery.html!
  const gCtx = await browser.newContext({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
  const gPage = await gCtx.newPage();
  await gPage.goto(`${BASE_URL}/gallery.html`, { waitUntil: 'networkidle', timeout: 60000 });
  await gPage.screenshot({ path: path.join(OUT_DIR, '00-six-worlds-collage.png') });
  console.log('Saved 00-six-worlds-collage.png (1920x1080 2x3 showcase poster)');
  await gCtx.close();
}

async function runStills(browser) {
  console.log('--- Capturing Flagship Astral Tide Wide Stills (1600x900) ---');
  const { ctx, page, errors } = await openWorld(browser, '?world=astral&capture&mood=golden', 1600, 900);
  const report = await page.evaluate(() => {
    const pc = window.__papercraft;
    pc.restart();
    pc.step(3.4);
    const walkRes = pc.walkPath([
      pc.spots.gate,
      pc.spots.bridge,
      [pc.spots.observatory[0] + 2.6, pc.spots.observatory[1] + 4.8],
    ]);
    return { buildMs: pc.buildMs, pieces: pc.pieces, cards: pc.cards(), clips: pc.clips().length, walkRes };
  });
  console.log('ASTRAL QA:', JSON.stringify(report));
  if (errors.length) console.error('ERRORS:', errors);

  for (const [tod, file] of [[0, '02-day-overview.png'], [1, '03-golden-overview.png'], [2, '04-dusk-overview.png'], [3, '05-night-overview.png']]) {
    await page.evaluate((v) => { window.__island.applyTimeOfDay(v); window.__papercraft.step(0.6); }, tod);
    await page.screenshot({ path: path.join(OUT_DIR, file) });
    console.log(`Saved ${file}`);
  }
  await ctx.close();
}

async function runVideo(browser) {
  const W = 1280, H = 720, FPS = 30, DUR = 20;
  const totalFrames = FPS * DUR;
  console.log(`--- Rendering ${DUR}s ${W}x${H}@${FPS}fps Wide Panoramic Walking + Pop-Up MP4 (${totalFrames} frames) ---`);

  const { ctx, page, errors } = await openWorld(browser, `?world=astral&capture&director&size=${W}x${H}`, W, H);
  await page.evaluate(() => { window.__papercraft.restart(); });

  const silentMp4 = path.join(OUT_DIR, '_video_silent.mp4');
  const finalMp4 = path.join(OUT_DIR, 'astral-tide-island.mp4');

  const ff = spawn('ffmpeg', [
    '-y', '-f', 'image2pipe', '-vcodec', 'mjpeg', '-framerate', String(FPS), '-i', '-',
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '18',
    '-pix_fmt', 'yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709',
    '-movflags', '+faststart', silentMp4,
  ], { stdio: ['pipe', 'ignore', 'pipe'] });

  let ffErr = '';
  ff.stderr.on('data', (d) => { ffErr += d.toString(); });

  const t0 = Date.now();
  let startPos = null, endPos = null;
  for (let i = 0; i < totalFrames; i++) {
    const pos = await page.evaluate((dt) => {
      window.__papercraft.step(dt, 60);
      const p = window.__papercraft.heroPos;
      return [Number(p.x.toFixed(2)), Number(p.y.toFixed(2)), Number(p.z.toFixed(2))];
    }, 1 / FPS);
    if (i === 0) startPos = pos;
    if (i === totalFrames - 1) endPos = pos;
    const buf = await page.screenshot({ type: 'jpeg', quality: 92 });
    if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
    if ((i + 1) % 60 === 0 || i === totalFrames - 1) {
      console.log(`  frame ${i + 1}/${totalFrames} (${((Date.now() - t0) / 1000).toFixed(1)}s) hero=${JSON.stringify(pos)}`);
    }
  }
  ff.stdin.end();
  const code = await new Promise((r) => ff.on('close', r));
  if (code !== 0) throw new Error(`ffmpeg video encode failed: ${ffErr}`);

  console.log(`Hero journey verified: start=${JSON.stringify(startPos)} -> end=${JSON.stringify(endPos)}`);
  console.log('Rendering procedural felt-piano music + paper flaps & footsteps audio stems...');
  const audio = await page.evaluate((dur) => window.__papercraft.renderAudio(dur), DUR);
  await ctx.close();

  const paperWav = path.join(OUT_DIR, '_paper.wav');
  const musicWav = path.join(OUT_DIR, '_music.wav');
  const muxArgs = ['-y', '-i', silentMp4];

  if (audio.musicWavB64 && audio.paperWavB64) {
    fs.writeFileSync(musicWav, Buffer.from(audio.musicWavB64, 'base64'));
    fs.writeFileSync(paperWav, Buffer.from(audio.paperWavB64, 'base64'));
    muxArgs.push('-i', musicWav, '-i', paperWav);
    const fc = `[1:a]afade=t=out:st=${DUR - 1.2}:d=1.2,volume=0.95[m];[2:a]lowpass=f=1800,volume=0.34[p];[m][p]amix=inputs=2:duration=first:normalize=0[aout]`;
    muxArgs.push('-filter_complex', fc, '-map', '0:v', '-map', '[aout]');
  } else if (audio.musicWavB64) {
    fs.writeFileSync(musicWav, Buffer.from(audio.musicWavB64, 'base64'));
    muxArgs.push('-i', musicWav, '-map', '0:v', '-map', '1:a');
  } else {
    muxArgs.push('-map', '0:v');
  }

  muxArgs.push('-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', finalMp4);
  await new Promise((resolve, reject) => {
    const p = spawn('ffmpeg', muxArgs, { stdio: 'inherit' });
    p.on('close', (c) => (c === 0 ? resolve() : reject(new Error(`ffmpeg mux exit ${c}`))));
  });

  for (const tmp of [silentMp4, paperWav, musicWav]) {
    if (fs.existsSync(tmp)) fs.unlinkSync(tmp);
  }
  console.log(`Saved ${finalMp4} (${errors.length} page errors)`);
}

const browser = await launchBrowser();
try {
  if (doCollage) await runCollage(browser);
  if (doStills) await runStills(browser);
  if (doVideo) await runVideo(browser);
} finally {
  await browser.close();
}
