// 5 Radically Distinct Non-Town 3D Papercraft Genres (paired with Astral Tide Island = 6 True Diverse Worlds!)
// Zero "another village" repetition & zero overlap with the reference video:
//   01 astral   — Eastern Fantasy Lantern Island (Flagship interactive walking world)
//   02 library  — Cozy Indoor Cross-Section Room (Grand Clockwork Library & Celestial Study)
//   03 whale    — Deep-Sea Giant Creature Ecosystem (Bioluminescent Paper Humpback Whale & Coral Trench)
//   04 carnival — Kinetic Illuminated Amusement Park (Live Rotating Ferris Wheel, Carousel & Circus Big-Top)
//   05 canyon   — Pure Natural Monument Canyon (Red-Rock Arches, Rapids Raft & 14 Soaring Hot-Air Balloons)
//   06 seaside  — Sun-Drenched Coastal Harbor Town (Striped Lighthouse, Pastel Cliff Row-Houses, Blue-Dome Chapel & Sailboats)

import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { makeCard, boxFold, prismFold, layeredCard, platform } from 'papercraft/lib/paperkit-3d.js';
import { createLife } from 'papercraft/lib/paper-life.js';
import { FeltPianoPlayer, renderScoreOffline } from 'papercraft/lib/paper-music.js';
import { createHarness, MOODS } from './harness.js';
import { ISLAND_SCORE } from './palette.js';
import {
  circlePts,
  buildLayeredSails,
  buildClockworkGear,
  buildStoneArchBridge,
  buildStreetLamp,
  buildCraftHouse,
  buildCraftStall,
  buildCraftTree,
  buildCraftCypress,
  buildCraftBush,
} from './craft-kit.js';

const D = P2.draw2;

export const WORLD_META = [
  { id: 'astral',   cn: '星潮灯屿',       en: 'Astral Tide Island',       tag: '东方奇幻岛 · 观星塔与提灯漫游' },
  { id: 'library',  cn: '星象古书阁',     en: 'Grand Clockwork Library',  tag: '室内剖面 · 满墙书架与旋转天球仪' },
  { id: 'whale',    cn: '巨鲸珊瑚海沟',   en: 'Bioluminescent Whale Reef', tag: '深海巨兽 · 纸雕座头鲸与发光水母' },
  { id: 'carnival', cn: '暮光摩天轮乐园', en: 'Twilight Paper Carnival',  tag: '机械乐园 · 旋转发光摩天轮与木马' },
  { id: 'canyon',   cn: '红岩热气球峡谷', en: 'Monument Balloon Canyon',  tag: '自然奇观 · 天然红岩石拱与14气球' },
  { id: 'seaside',  cn: '蔚蓝海岸小镇',   en: 'Azure Coast Harbor Town',  tag: '海滨港湾 · 彩屋灯塔与碧海帆船' },
];

function wireWorldHUD(H, { titleCn, titleEn, sub } = {}) {
  const Q = new URLSearchParams(location.search);
  if (Q.has('capture')) {
    document.getElementById('hud')?.remove();
    document.getElementById('title-card')?.remove();
    document.getElementById('world-bar')?.remove();
    return;
  }
  const h1 = document.querySelector('#title-card h1');
  const subEl = document.querySelector('#title-card .sub');
  if (h1) h1.textContent = `${titleCn} · ${titleEn}`;
  if (subEl) subEl.textContent = sub;

  document.getElementById('btn-prox')?.style.setProperty('display', 'none');
  document.getElementById('btn-director')?.style.setProperty('display', 'none');
  document.getElementById('btn-cycle')?.style.setProperty('display', 'none');
  document.querySelector('.slider-row')?.style.setProperty('display', 'none');

  const hud = document.getElementById('hud');
  if (hud) ['pointerdown', 'pointerup', 'click'].forEach((ev) => hud.addEventListener(ev, (e) => e.stopPropagation()));

  let bookOpen = true;
  const foldBtn = document.getElementById('btn-fold');
  foldBtn?.addEventListener('click', () => {
    bookOpen = !bookOpen;
    H.setOpen(bookOpen);
    foldBtn.textContent = bookOpen ? '合上立体书' : '展开立体书';
  });

  const musicPlayer = new FeltPianoPlayer(ISLAND_SCORE);
  H.setMusicRenderer((s, sr, from) => renderScoreOffline(ISLAND_SCORE, s, { sampleRate: sr, from }));
  let musicOn = false;
  const mBtn = document.getElementById('btn-music');
  mBtn?.addEventListener('click', async () => {
    musicOn = !musicOn;
    mBtn.classList.toggle('active', musicOn);
    if (musicOn) { musicPlayer.unlock(); await musicPlayer.start(); musicPlayer.chime([69, 74, 78, 81]); }
    else musicPlayer.stop();
  });
}

// ========================================================================================================
// WORLD 02 [COZY INDOOR ROOM DIORAMA]: 《星象古书阁》 Grand Clockwork Library & Alchemist Study
// Museum-grade indoor cross-section (300+ cards!): curved walnut library amphitheater with upper gallery
// railing, jewel-toned Gothic rose window with crisp lead tracery, crackling brick-and-oak fireplace,
// grandfather clock, grand 3-axis rotating brass celestial orrery with orbiting planets, brass telescope,
// 3D folded velvet armchairs, study desks with green lamps, snowy owl, sleeping ginger cat & floating tomes!
// ========================================================================================================
export function bootLibraryWorld() {
  const P = {
    floor: '#9e6c42', floorDark: '#734828', rugA: '#9a302e', rugB: '#21425e', rugTeal: '#2d6368',
    rugGold: '#e8b84e', wood: '#693c24', woodLight: '#8c5634', woodDark: '#3f2214',
    cream: '#f5e9ce', emerald: '#2f7a62', velvet: '#8d2d38', glow: '#ffcf68', ink: '#22140e',
  };
  const STUDY_LIGHT = {
    key: '#ffd796', ki: 3.05, dir: [-0.72, 0.78, 0.56],
    fill: '#cfa680', fi: 0.94, sky: '#f0d4b2', skyG: '#593a26', si: 0.50,
    leak: '#663820', wrap: 0.34, glow: 1.25, lamp: 4.8,
    post: { exposure: 0.90, tint: [1.03, 0.98, 0.94], saturation: 1.07, contrast: 1.18, haze: '#422618', hazeStart: 30, hazeEnd: 88, hazeAmount: 0.36, vignette: 0.17, vignetteColor: '#1e100a', shadowTint: '#361c10' },
  };
  const H = createHarness({
    stock: '#f7efe0', ground: P.floor, mood: 'study', moods: { ...MOODS, study: STUDY_LIGHT },
    view: { pitch: 41, dist: 56, target: [0, 3.3, -3.2], fov: 28 },
    bounds: { x0: -60, x1: 60, z0: -56, z1: 42 },
    roam: true,
  });
  const { THREE } = H;
  const rnd = P2.rng(202);

  // Rich Parquet Mahogany Floor + Intricate Multi-Border Persian Tapestry Carpet + Side Runner Rugs!
  H.printGround(({ g, ppu, X, Z, rnd: gr, washes, torn }) => {
    washes(['#8f5d38', '#ad7a4e', '#7c4e2e', '#a16e44']);
    // Alternating parquet floorboard planks with subtle darker border framing
    g.strokeStyle = P2.rgba('#3b2010', 0.42); g.lineWidth = 0.13 * ppu;
    for (let z = -44; z <= 32; z += 1.45) { g.beginPath(); g.moveTo(X(-52), Z(z)); g.lineTo(X(52), Z(z)); g.stroke(); }
    for (let z = -44; z <= 32; z += 1.45) {
      const off = (Math.round(z) % 2) * 3.2;
      for (let x = -48 + off; x <= 48; x += 6.4) { g.beginPath(); g.moveTo(X(x), Z(z)); g.lineTo(X(x), Z(z + 1.45)); g.stroke(); }
    }
    // Warm hearthstone tiles in front of the left fireplace!
    torn([[-22.0, 2.0], [-14.0, 2.0], [-14.0, 10.5], [-22.0, 10.5]], '#8b796b', 'rgba(246,232,210,0.65)');
    // Giant Ornate Persian Library Carpet with woven fringe, floral corner spandrels & celestial compass rose!
    torn([[-15.8, -11.4], [15.8, -11.4], [15.8, 10.2], [-15.8, 10.2]], P.cream, 'rgba(255,248,232,0.88)');
    torn([[-14.9, -10.5], [14.9, -10.5], [14.9, 9.3], [-14.9, 9.3]], P.rugA, 'rgba(246,216,144,0.75)');
    torn([[-12.6, -8.3], [12.6, -8.3], [12.6, 7.1], [-12.6, 7.1]], P.rugB, 'rgba(230,178,76,0.82)');
    g.save(); g.translate(X(0), Z(-0.6));
    // Woven gold geometric border + repeating diamond medallions
    g.strokeStyle = P2.rgba(P.rugGold, 0.80); g.lineWidth = 0.24 * ppu;
    g.strokeRect(-13.7 * ppu, -9.4 * ppu, 27.4 * ppu, 18.8 * ppu);
    g.strokeRect(-11.5 * ppu, -7.2 * ppu, 23.0 * ppu, 14.4 * ppu);
    g.fillStyle = P2.rgba(P.rugGold, 0.65);
    for (let x = -13; x <= 13; x += 2.6) {
      g.beginPath(); g.arc(x * ppu, -8.8 * ppu, 0.34 * ppu, 0, 6.283); g.fill();
      g.beginPath(); g.arc(x * ppu, 8.8 * ppu, 0.34 * ppu, 0, 6.283); g.fill();
    }
    // Corner floral gold-and-crimson spandrels
    for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
      g.fillStyle = P2.rgba(P.rugA, 0.85);
      g.beginPath(); g.moveTo(sx * 11.4 * ppu, sy * 7.1 * ppu); g.lineTo(sx * 7.8 * ppu, sy * 7.1 * ppu); g.lineTo(sx * 11.4 * ppu, sy * 3.8 * ppu); g.closePath(); g.fill();
    }
    // Central 12-point woven astronomical medallion!
    g.fillStyle = P2.rgba(P.rugA, 0.90); g.beginPath(); g.arc(0, 0, 5.4 * ppu, 0, 6.283); g.fill();
    g.strokeStyle = P2.rgba(P.rugGold, 0.88); g.lineWidth = 0.22 * ppu;
    g.beginPath(); g.arc(0, 0, 5.4 * ppu, 0, 6.283); g.stroke();
    g.beginPath(); g.arc(0, 0, 4.3 * ppu, 0, 6.283); g.stroke();
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * 6.283;
      g.beginPath(); g.moveTo(Math.cos(a) * 2.2 * ppu, Math.sin(a) * 2.2 * ppu); g.lineTo(Math.cos(a) * 5.3 * ppu, Math.sin(a) * 5.3 * ppu); g.stroke();
    }
    g.fillStyle = P2.rgba(P.rugTeal, 0.92); g.beginPath(); g.arc(0, 0, 2.3 * ppu, 0, 6.283); g.fill();
    g.restore();

    // Scattered open star-charts & illuminated parchment scrolls on the carpet!
    for (let i = 0; i < 14; i++) {
      const px = -14 + gr() * 28, pz = -8 + gr() * 16;
      g.save(); g.translate(X(px), Z(pz)); g.rotate(gr() * 3.14);
      g.fillStyle = P2.rgba('#f7eed8', 0.82); g.fillRect(-0.62 * ppu, -0.44 * ppu, 1.24 * ppu, 0.88 * ppu);
      g.strokeStyle = P2.rgba('#8c5a32', 0.55); g.lineWidth = 0.06 * ppu;
      g.beginPath(); g.arc(0, 0, 0.24 * ppu, 0, 6.283); g.stroke();
      g.restore();
    }
  });

  const movers = [];
  const bookColors = ['#b83a34', '#2c5b7c', '#3c7a5c', '#db9a34', '#744880', '#c8603c', '#354868', '#e2bc64', '#9e3854'];

  // 1) CONTINUOUS DOUBLE-HEIGHT CURVED WALNUT BOOKSHELF AMPHITHEATER (with Mezzanine Railing & Open-Rung Ladders!)
  function buildBookshelfBay(x, z, yaw, w = 7.2, h = 11.4, { seed = 210, hasLadder = true } = {}) {
    const paintShelf = (Px) => {
      const { box, r } = Px;
      Px.gradient(P.wood, P.woodDark, 0.32); Px.felt(0.72);
      const rows = 6;
      for (let row = 0; row < rows; row++) {
        const y0 = box.y0 + box.h * (0.09 + row * 0.142), rh = box.h * 0.114;
        Px.draw((g) => {
          g.fillStyle = '#20110b'; g.fillRect(box.x0 + box.w * 0.06, y0, box.w * 0.88, rh);
          let bx = box.x0 + box.w * 0.08;
          while (bx < box.x1 - box.w * 0.11) {
            const bw = box.w * (0.040 + r() * 0.036), bh = rh * (0.68 + r() * 0.28);
            const col = bookColors[Math.floor(r() * bookColors.length)];
            g.fillStyle = col; g.fillRect(bx, y0, bw - 0.028, bh);
            g.fillStyle = P2.rgba(P.rugGold, 0.85);
            g.fillRect(bx, y0 + bh * 0.74, bw - 0.028, bh * 0.09);
            g.fillRect(bx, y0 + bh * 0.18, bw - 0.028, bh * 0.07);
            bx += bw;
          }
          // Glowing alchemy potion vial / miniature lantern tucked on select shelves
          if (row === 1 || row === 4) {
            const cx = box.x0 + box.w * (0.28 + r() * 0.44);
            g.fillStyle = row === 1 ? P.glow : '#7de0d8';
            D.ell(g, cx, y0 + rh * 0.40, box.w * 0.036, rh * 0.24);
          }
        });
        Px.glow((gc) => {
          if (row === 1) D.ell(gc, box.x0 + box.w * 0.50, y0 + rh * 0.42, box.w * 0.042, rh * 0.22);
        });
      }
      // Carved walnut pilasters, crown molding, brass ladder rail & shelf ledges!
      Px.layer((g) => {
        g.fillStyle = P.wood;
        g.fillRect(box.x0, box.y0, box.w * 0.075, box.h);
        g.fillRect(box.x1 - box.w * 0.075, box.y0, box.w * 0.075, box.h);
        g.fillRect(box.x0 - 0.1, box.y1 - box.h * 0.075, box.w + 0.2, box.h * 0.075);
        g.fillRect(box.x0 - 0.1, box.y0, box.w + 0.2, box.h * 0.085);
        for (let row = 0; row <= rows; row++) g.fillRect(box.x0, box.y0 + box.h * (0.08 + row * 0.142), box.w, box.h * 0.024);
        // Brass rolling ladder bar across the upper third!
        g.fillStyle = P.rugGold;
        g.fillRect(box.x0 + box.w * 0.04, box.y1 - box.h * 0.045, box.w * 0.92, box.h * 0.022);
        g.fillRect(box.x0 + box.w * 0.06, box.y0 + box.h * 0.65, box.w * 0.88, box.h * 0.018);
      }, P.wood, { lip: 0.88, shadow: 0.90 });
      Px.innerShade(P.ink, { alpha: 0.36, blurPx: 8 });
    };
    const shelf = boxFold({
      w, d: 2.3, wallH: h, roofH: 0.65, overhang: 0.18, paper: H.paper, seed, print: H.cardOpts(x, z),
      paints: {
        front: paintShelf,
        gable: (Px) => { Px.gradient(P.wood, P.woodDark, 0.3); Px.felt(0.7); Px.marks('panel', { color: P.rugGold, alpha: 0.42, size: 0.22 }); },
        roof: (Px) => { Px.fill(P.woodDark); Px.marks('stripe', { color: P.rugGold, alpha: 0.28, size: 0.16 }); },
      },
    });
    // Crisp open-rung wooden rolling ladder (built with actual cut-out rung holes so you see books through it!)
    if (hasLadder) {
      const ladHoles = [];
      for (let i = 0; i < 6; i++) {
        const y0 = 0.65 + i * 1.05, y1 = y0 + 0.72;
        ladHoles.push([[-0.38, y0], [-0.38, y1], [0.38, y1], [0.38, y0]]);
      }
      const ladOuter = [[-0.56, 0], [0.56, 0], [0.56, 7.5], [-0.56, 7.5]];
      const ladder = makeCard(ladOuter, {
        holes: ladHoles, paper: H.paper, seed: seed + 17, pxPerUnit: 56, back: 'mirror', folds: ['bottom'],
        paint: (Px) => { Px.gradient('#ba7e48', '#7d4d28', 0.3); Px.felt(0.55); Px.innerShade(P.ink, { alpha: 0.35, blurPx: 4 }); },
      });
      ladder.position.set(w * 0.20, 0, 1.38); ladder.rotation.x = -0.15;
      shelf.add(ladder);
    }
    const hdl = H.popup(null, null, { node: shelf, height: h, x, z, yaw, order: 2.0 });
    H.glowing(shelf);
    return hdl;
  }

  // Tightly joined 8-bay curved library gallery wrapping around the entire back & flanks (zero floating gaps!)
  buildBookshelfBay(-7.6, -15.4, 0.16, 7.6, 11.6, { seed: 211, hasLadder: true });
  buildBookshelfBay(7.6, -15.4, -0.16, 7.6, 11.6, { seed: 221, hasLadder: true });
  buildBookshelfBay(-14.6, -12.6, 0.44, 7.6, 11.4, { seed: 231, hasLadder: false });
  buildBookshelfBay(14.6, -12.6, -0.44, 7.6, 11.4, { seed: 241, hasLadder: false });
  buildBookshelfBay(-19.6, -6.4, 0.78, 7.6, 10.8, { seed: 251, hasLadder: true });
  buildBookshelfBay(19.6, -6.4, -0.78, 7.6, 10.8, { seed: 261, hasLadder: true });
  buildBookshelfBay(-22.2, 1.2, 1.12, 6.8, 10.0, { seed: 265, hasLadder: false });
  buildBookshelfBay(22.2, 1.2, -1.12, 6.8, 10.0, { seed: 267, hasLadder: false });

  // 2) JEWEL-TONED GOTHIC STAINED-GLASS ROSE WINDOW (Crisp Dark Lead Tracery — ZERO Overexposed Whiteout!)
  const winPts = P2.fromDrawing((g) => { D.rect(g, -3.7, 0, 7.4, 7.9); D.ell(g, 0, 7.9, 3.7, 3.7); }, { w: 8.2, h: 12.2, name: 'rose-window' });
  const winH = H.popup(winPts, (Px) => {
    const { box } = Px; const cx = (box.x0 + box.x1) / 2, cy = box.y0 + box.h * 0.68;
    Px.gradient('#2a3656', '#181e36', 0.3); Px.felt(0.45);
    Px.draw((g) => {
      // Rich jewel-toned stained glass rose petals (sapphire, ruby, amber, emerald, amethyst!)
      const cols = ['#e69d38', '#2d7a9c', '#c44248', '#469c7c', '#7a52a8', '#f0be4a'];
      for (let i = 0; i < 12; i++) {
        const a0 = (i / 12) * 6.283, a1 = ((i + 1) / 12) * 6.283;
        g.fillStyle = cols[i % cols.length];
        g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, box.w * 0.41, a0, a1); g.closePath(); g.fill();
      }
      // Crisp dark wrought-iron leadwork spokes & concentric rose rings!
      g.strokeStyle = '#1e1612'; g.lineWidth = 0.16;
      g.beginPath(); g.arc(cx, cy, box.w * 0.41, 0, 6.283); g.stroke();
      g.beginPath(); g.arc(cx, cy, box.w * 0.25, 0, 6.283); g.stroke();
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * 6.283;
        g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(a) * box.w * 0.41, cy + Math.sin(a) * box.w * 0.41); g.stroke();
      }
      // Golden celestial sun core
      g.fillStyle = '#ffe590'; D.ell(g, cx, cy, box.w * 0.13, box.w * 0.13);
      g.strokeStyle = '#1e1612'; g.lineWidth = 0.14; g.beginPath(); g.arc(cx, cy, box.w * 0.13, 0, 6.283); g.stroke();
      // Three stained-glass lancet panes below with diamond lattice leadwork
      const lancetCols = ['#38769c', '#d88e3a', '#38769c'];
      [-0.27, 0, 0.27].forEach((lx, idx) => {
        const x0 = cx + lx * box.w - box.w * 0.10, y0 = box.y0 + box.h * 0.08, lw = box.w * 0.20, lh = box.h * 0.44;
        g.fillStyle = lancetCols[idx]; D.rect(g, x0, y0, lw, lh, 0.24);
        g.fillStyle = '#ffe292'; D.ell(g, x0 + lw * 0.5, y0 + lh * 0.72, lw * 0.28, lw * 0.28);
        g.strokeStyle = '#1e1612'; g.lineWidth = 0.11;
        g.strokeRect(x0, y0, lw, lh);
        for (let r = 1; r <= 3; r++) { g.beginPath(); g.moveTo(x0, y0 + (lh * r) / 4); g.lineTo(x0 + lw, y0 + (lh * r) / 4); g.stroke(); }
      });
    });
    // Carved gothic oak arch frame!
    Px.layer((g) => {
      g.fillStyle = P.woodDark;
      g.fillRect(box.x0, box.y0, box.w * 0.085, box.h); g.fillRect(box.x1 - box.w * 0.085, box.y0, box.w * 0.085, box.h);
      g.fillRect(box.x0, box.y0 + box.h * 0.54, box.w, box.h * 0.045);
      g.fillRect(box.x0, box.y0, box.w, box.h * 0.075);
    }, P.woodDark, { lip: 0.75 });
    // Subtle controlled jewel-glow (never blows out the stained glass pattern!)
    Px.glow((gc) => {
      D.ell(gc, cx, cy, box.w * 0.15, box.w * 0.15);
      for (const lx of [-0.27, 0, 0.27]) D.ell(gc, cx + lx * box.w, box.y0 + box.h * 0.38, box.w * 0.06, box.h * 0.09);
    });
  }, { x: 0, z: -16.4, yaw: 0, order: 1.8 });
  H.glowing(winH.group); H.lamp(0, 7.5, -13.0, 1.4, 17);

  // 3) CRACKLING BRICK-AND-OAK LIBRARY FIREPLACE (Left Fore-Flank) + GRANDFATHER CLOCK (Right Fore-Flank)!
  const hearth = boxFold({
    w: 6.4, d: 2.6, wallH: 6.8, roofH: 0.7, overhang: 0.22, paper: H.paper, seed: 268, print: H.cardOpts(-18.2, 7.2),
    paints: {
      front: (Px) => {
        const { box } = Px; Px.gradient('#8a4638', '#5e2c24', 0.35); Px.felt(0.75); Px.marks('brick', { color: '#381812', alpha: 0.48, size: 0.11 });
        // Carved oak mantelpiece & framed star-map portrait above!
        Px.layer((g) => {
          g.fillStyle = P.woodDark;
          g.fillRect(box.x0 - 0.1, box.y0 + box.h * 0.54, box.w + 0.2, box.h * 0.08);
          g.fillRect(box.x0, box.y0, box.w * 0.16, box.h * 0.56);
          g.fillRect(box.x1 - box.w * 0.16, box.y0, box.w * 0.16, box.h * 0.56);
        }, P.woodDark, { lip: 0.85 });
        const cx = (box.x0 + box.x1) / 2;
        Px.draw((g) => {
          // Dark hearth firebox + glowing golden-orange crackling flames + logs!
          g.fillStyle = '#1a0c08'; D.rect(g, cx - box.w * 0.30, box.y0, box.w * 0.60, box.h * 0.48, 0.35);
          g.fillStyle = '#eb6c2c'; D.ell(g, cx, box.y0 + box.h * 0.18, box.w * 0.22, box.h * 0.18);
          g.fillStyle = '#ffd258'; D.ell(g, cx, box.y0 + box.h * 0.16, box.w * 0.14, box.h * 0.14);
          g.fillStyle = '#fff5be'; D.ell(g, cx, box.y0 + box.h * 0.13, box.w * 0.07, box.h * 0.08);
          // Framed celestial portrait & mantle clock above the hearth!
          g.fillStyle = P.rugGold; D.rect(g, cx - box.w * 0.26, box.y0 + box.h * 0.67, box.w * 0.52, box.h * 0.26, 0.08);
          g.fillStyle = P.rugB; D.rect(g, cx - box.w * 0.22, box.y0 + box.h * 0.70, box.w * 0.44, box.h * 0.20, 0.05);
          g.fillStyle = '#ffe588'; D.ell(g, cx, box.y0 + box.h * 0.80, box.w * 0.07, box.w * 0.07);
        });
        Px.glow((gc) => D.ell(gc, cx, box.y0 + box.h * 0.18, box.w * 0.20, box.h * 0.16));
      },
      gable: (Px) => { Px.fill('#6e3428'); Px.marks('brick', { color: '#381812', alpha: 0.45, size: 0.11 }); },
      roof: (Px) => Px.fill(P.woodDark),
    },
  });
  H.popup(null, null, { node: hearth, height: 7.4, x: -18.2, z: 7.2, yaw: 1.05, order: 2.1 });
  H.glowing(hearth); H.lamp(-16.2, 2.2, 6.4, 1.45, 14);

  // Tall Ornate Brass-Pendulum Grandfather Clock on the Right Fore-Flank!
  const gfClock = boxFold({
    w: 2.8, d: 1.8, wallH: 7.8, roofH: 1.2, overhang: 0.2, paper: H.paper, seed: 269, print: H.cardOpts(18.5, 6.8),
    paints: {
      front: (Px) => {
        const { box } = Px; const cx = (box.x0 + box.x1) / 2;
        Px.gradient(P.woodLight, P.woodDark, 0.35); Px.felt(0.7);
        Px.draw((g) => {
          // Glowing ivory clock dial + dark hands + brass pendulum window!
          g.fillStyle = P.rugGold; D.ell(g, cx, box.y0 + box.h * 0.80, box.w * 0.36, box.w * 0.36);
          g.fillStyle = P.cream; D.ell(g, cx, box.y0 + box.h * 0.80, box.w * 0.29, box.w * 0.29);
          g.strokeStyle = P.ink; g.lineWidth = 0.09;
          g.beginPath(); g.moveTo(cx, box.y0 + box.h * 0.80); g.lineTo(cx, box.y0 + box.h * 0.90); g.moveTo(cx, box.y0 + box.h * 0.80); g.lineTo(cx + box.w * 0.16, box.y0 + box.h * 0.77); g.stroke();
          g.fillStyle = '#24140c'; D.rect(g, cx - box.w * 0.22, box.y0 + box.h * 0.20, box.w * 0.44, box.h * 0.44, 0.10);
          g.fillStyle = P.rugGold; D.rect(g, cx - 0.05, box.y0 + box.h * 0.28, 0.10, box.h * 0.34); D.ell(g, cx, box.y0 + box.h * 0.28, box.w * 0.14, box.w * 0.14);
        });
        Px.glow((gc) => D.ell(gc, cx, box.y0 + box.h * 0.80, box.w * 0.26, box.w * 0.26));
      },
      gable: (Px) => Px.fill(P.woodDark),
      roof: (Px) => { Px.fill(P.woodDark); Px.marks('rivet', { color: P.rugGold, alpha: 0.7, size: 0.14 }); },
    },
  });
  H.popup(null, null, { node: gfClock, height: 9.0, x: 18.5, z: 6.8, yaw: -1.05, order: 2.1 });
  H.glowing(gfClock);

  // 4) CENTERPIECE: MONUMENTAL 2-TIER OCTAGONAL DAIS + GIANT 3-AXIS ROTATING BRASS CELESTIAL ORRERY & ORBITING PLANETS!
  const globeBase = prismFold(P2.shape.ngon(8, 3.2), {
    h: 2.3, roof: 'flat', center: true, paper: H.paper, seed: 270, print: H.cardOpts(0, -1.8),
    paints: {
      wall: (Px) => { Px.gradient(P.wood, P.woodDark, 0.35); Px.marks('panel', { color: P.rugGold, alpha: 0.65, size: 0.24 }); },
      roof: (Px) => { Px.gradient('#c49032', '#8f601c', 0.3); Px.marks('rivet', { color: P.cream, alpha: 0.6, size: 0.16 }); },
    },
  });
  const orrery = new THREE.Group(); orrery.position.set(0, 4.4, 0);
  const rOut = makeCard(circlePts(3.55, 40, 0), { holes: [circlePts(2.96, 36, 0).reverse()], paper: H.paper, seed: 272, pxPerUnit: 58, back: 'mirror', folds: [], paint: (Px) => { Px.gradient('#f5ce6a', '#ab741e', 0.4); Px.marks('rivet', { color: P.ink, alpha: 0.60, size: 0.08 }); } });
  const rMid = makeCard(circlePts(2.65, 34, 0), { holes: [circlePts(2.18, 30, 0).reverse()], paper: H.paper, seed: 273, pxPerUnit: 58, back: 'mirror', folds: [], paint: (Px) => { Px.gradient(P.cream, P.rugGold, 0.35); Px.marks('rivet', { color: P.rugA, alpha: 0.65, size: 0.10 }); } });
  const spherePts = circlePts(1.75, 30, 0);
  const spherePaint = (Px) => {
    Px.gradient('#2d608a', '#16324d', 0.35); Px.felt(0.55);
    Px.draw((g) => {
      g.strokeStyle = P2.rgba(P.rugGold, 0.85); g.lineWidth = 0.07;
      for (const ry of [-0.75, 0, 0.75]) { g.beginPath(); g.ellipse(0, ry, 1.62, 0.30, 0, 0, 6.283); g.stroke(); }
      g.fillStyle = '#fff5c4';
      for (const [sx, sy] of [[-0.6, 0.5], [0.5, 0.6], [0.15, -0.5], [-0.5, -0.6], [0.75, -0.1], [-0.1, 0.9]]) D.ell(g, sx, sy, 0.11, 0.11);
    });
    Px.glow((gc) => { for (const [sx, sy] of [[-0.6, 0.5], [0.5, 0.6], [0.15, -0.5], [-0.5, -0.6], [0.75, -0.1]]) D.ell(gc, sx, sy, 0.13, 0.13); });
  };
  const spA = makeCard(spherePts, { paper: H.paper, seed: 275, pxPerUnit: 60, back: 'mirror', folds: [], paint: spherePaint });
  const spB = makeCard(spherePts, { paper: H.paper, seed: 276, pxPerUnit: 60, back: 'mirror', folds: [], paint: spherePaint });
  spB.rotation.y = Math.PI / 2;
  // Two orbiting glowing miniature enamel planets on brass arms!
  const planetA = makeCard(circlePts(0.46, 20, 0), { paper: H.paper, seed: 277, pxPerUnit: 64, back: 'mirror', folds: [], paint: (Px) => { Px.gradient('#f0a848', '#b85028', 0.35); Px.glow((gc) => D.ell(gc, 0, 0, 0.32, 0.32)); } });
  const planetB = makeCard(circlePts(0.36, 20, 0), { paper: H.paper, seed: 278, pxPerUnit: 64, back: 'mirror', folds: [], paint: (Px) => { Px.gradient('#78e0d8', '#2a7882', 0.35); Px.glow((gc) => D.ell(gc, 0, 0, 0.25, 0.25)); } });
  planetA.position.set(3.9, 0.8, 0); planetB.position.set(-3.7, -0.6, 0);
  const gA = new THREE.Group(); gA.add(rOut, planetA);
  const gB = new THREE.Group(); gB.add(rMid, planetB);
  const gC = new THREE.Group(); gC.add(spA, spB);
  orrery.add(gA, gB, gC);
  globeBase.userData.top.add(orrery);
  movers.push((t) => { gA.rotation.y = t * 0.42; gB.rotation.y = -t * 0.65; gB.rotation.z = t * 0.28; gC.rotation.y = t * 0.52; });
  H.popup(null, null, { node: globeBase, height: 10.4, x: 0, z: -1.8, order: 2.2 });
  H.glowing(globeBase); H.lamp(0, 6.2, 0.8, 1.35, 16);

  // Brass Astronomer Telescope on Tripod aimed toward the Stained-Glass Rose Window!
  const scopePts = P2.fromDrawing((g) => {
    D.poly(g, [[-1.1, 0], [-0.85, 0], [-0.05, 2.3], [0.05, 2.3], [0.85, 0], [1.1, 0], [0.18, 2.5], [-0.18, 2.5]]);
    D.poly(g, [[-1.65, 2.15], [1.75, 3.45], [1.95, 2.88], [-1.45, 1.75]]);
  }, { w: 4.3, h: 4.0, name: 'telescope' });
  H.popup(scopePts, (Px) => {
    Px.gradient('#e8bc58', '#8a581c', 0.35); Px.felt(0.5); Px.marks('rivet', { color: P.ink, alpha: 0.55, size: 0.08 });
    Px.innerShade(P.ink, { alpha: 0.3, blurPx: 5 });
  }, { x: 4.8, z: -9.8, yaw: -0.45 });

  // 5) TWO RICHLY CLUTTERED ALCHEMIST READING DESKS (with Banker's Lamps, Open Spellbooks, Inkwells & Globes!)
  for (const [dx, dz, yaw, sd] of [[-9.6, 2.6, 0.34, 280], [9.6, 2.4, -0.34, 285]]) {
    const desk = prismFold([[-3.1, -1.65], [3.1, -1.65], [3.1, 1.65], [-3.1, 1.65]], {
      h: 2.3, roof: 'flat', center: true, paper: H.paper, seed: sd, print: H.cardOpts(dx, dz),
      paints: {
        wall: (Px) => { Px.gradient(P.wood, P.woodDark, 0.3); Px.marks('panel', { color: P.rugGold, alpha: 0.55, size: 0.25 }); },
        roof: (Px) => {
          Px.gradient('#8c5834', P.wood, 0.3);
          Px.draw((g) => {
            g.fillStyle = P.emerald; g.fillRect(-2.4, -1.1, 4.8, 2.2); // green leather blotter!
            g.fillStyle = P.cream; g.fillRect(-1.4, -0.75, 2.1, 1.45);
            g.strokeStyle = '#6e4228'; g.lineWidth = 0.07; g.beginPath(); g.moveTo(-0.35, -0.75); g.lineTo(-0.35, 0.70); g.stroke();
            g.fillStyle = P.rugGold; D.ell(g, 1.55, 0.35, 0.36, 0.36);
          });
        },
      },
    });
    const lampPts = P2.fromDrawing((g) => { D.rect(g, -0.34, 0, 0.68, 0.22); D.rect(g, -0.10, 0.20, 0.20, 1.25); D.ell(g, 0, 1.55, 0.70, 0.42); }, { w: 1.8, h: 2.3, name: 'desk-lamp' });
    const dl = makeCard(lampPts, { paper: H.paper, seed: sd + 3, pxPerUnit: 58, back: 'mirror', folds: ['bottom'], paint: (Px) => {
      Px.fill(P.rugGold); Px.layer((g) => { g.fillStyle = '#2d8a6a'; D.ell(g, 0, 1.55, 0.64, 0.38); }, '#2d8a6a', { lip: 0.9 });
      Px.draw((g) => { g.fillStyle = P.glow; D.ell(g, 0, 1.24, 0.36, 0.18); }); Px.glow((gc) => D.ell(gc, 0, 1.28, 0.42, 0.24));
    } });
    dl.position.set(1.35, 0, -0.15); desk.userData.top.add(dl);
    H.popup(null, null, { node: desk, height: 4.3, x: dx, z: dz, yaw, order: 2.4 });
    H.glowing(desk); H.lamp(dx, 4.0, dz + 1.0, 1.15, 12);
  }

  // 6) TRUE 3D FOLDED VELVET READING ARMCHAIRS + ROUND TEA-TABLES + SCHOLARS, SNOWY OWL & SLEEPING GINGER CAT!
  function buildArmchair3D(x, z, yaw, col, sd) {
    const base = prismFold([[-1.25, -1.05], [1.25, -1.05], [1.25, 1.05], [-1.25, 1.05]], {
      h: 1.35, roof: 'flat', center: true, paper: H.paper, seed: sd, print: H.cardOpts(x, z),
      paints: {
        wall: (Px) => { Px.gradient(P2.shade(col, 0.08), P2.shade(col, -0.22), 0.35); Px.felt(0.75); Px.marks('dot', { color: P.rugGold, alpha: 0.45, size: 0.09 }); },
        roof: (Px) => { Px.gradient(P2.shade(col, 0.16), col, 0.3); Px.felt(0.75); },
      },
    });
    const backPts = P2.fromDrawing((g) => { D.rect(g, -1.25, 0, 2.50, 2.15, 0.48); }, { w: 2.9, h: 2.5, name: 'chair-back' });
    const back = makeCard(backPts, { paper: H.paper, seed: sd + 2, pxPerUnit: 54, back: 'mirror', folds: ['bottom'], paint: (Px) => {
      Px.gradient(P2.shade(col, 0.18), P2.shade(col, -0.18), 0.35); Px.felt(0.75);
      Px.marks('dot', { color: P.rugGold, alpha: 0.55, size: 0.10 }); Px.innerShade(P.ink, { alpha: 0.32, blurPx: 6 });
    } });
    back.position.set(0, 0.85, -0.88); base.add(back);
    H.popup(null, null, { node: base, height: 3.1, x, z, yaw, order: 2.3 });
  }
  buildArmchair3D(-5.4, 6.2, 0.45, P.velvet, 290);
  buildArmchair3D(5.4, 6.0, -0.45, P.emerald, 293);
  buildArmchair3D(-10.8, -5.0, 0.62, P.rugB, 296);
  buildArmchair3D(10.8, -4.8, -0.62, P.velvet, 299);

  // Wise Library Scholar holding an open glowing tome + Snowy Owl on Brass Perch + Curled Ginger Cat on the Rug!
  const scholarPts = P2.fromDrawing((g) => {
    D.poly(g, [[-0.68, 0], [0.68, 0], [0.46, 1.82], [-0.46, 1.82]]);
    D.rect(g, -0.20, 1.65, 0.40, 0.50);
    D.ell(g, 0, 2.12, 0.36, 0.36);
    D.poly(g, [[-0.60, 2.30], [0.60, 2.30], [0, 3.05]]);
  }, { w: 1.9, h: 3.5, name: 'scholar' });
  H.popup(scholarPts, (Px) => {
    const { box } = Px; Px.gradient('#2d4a72', '#1a2d4c', 0.35); Px.felt(0.7);
    Px.draw((g) => { g.fillStyle = '#f2d8bc'; D.ell(g, 0, 2.12, 0.28, 0.28); g.fillStyle = P.rugGold; D.rect(g, -0.36, 1.15, 0.72, 0.42, 0.05); });
    Px.glow((gc) => D.rect(gc, -0.34, 1.18, 0.68, 0.38, 0.05));
  }, { x: -4.6, z: 0.4, yaw: 0.35 });

  const owlPts = P2.fromDrawing((g) => { D.rect(g, -0.08, 0, 0.16, 2.3); D.rect(g, -0.55, 2.25, 1.10, 0.14); D.ell(g, 0, 2.85, 0.45, 0.58); }, { w: 1.5, h: 3.8, name: 'owl' });
  H.popup(owlPts, (Px) => {
    Px.fill(P.rugGold); Px.layer((g) => { g.fillStyle = '#faf6ec'; D.ell(g, 0, 2.85, 0.44, 0.56); }, '#faf6ec', { lip: 0.85 });
    Px.draw((g) => { g.fillStyle = '#e8a432'; D.ell(g, -0.14, 2.98, 0.08, 0.08); D.ell(g, 0.14, 2.98, 0.08, 0.08); });
  }, { x: 4.8, z: -0.6, cross: 'half' });

  const catPts = P2.fromDrawing((g) => { D.ell(g, 0, 0.42, 0.78, 0.44); D.ell(g, -0.45, 0.62, 0.34, 0.32); D.poly(g, [[-0.66, 0.82], [-0.52, 1.12], [-0.36, 0.86]]); D.poly(g, [[-0.36, 0.86], [-0.22, 1.12], [-0.14, 0.80]]); }, { w: 2.0, h: 1.5, name: 'library-cat' });
  H.popup(catPts, (Px) => { Px.gradient('#e69442', '#b86224', 0.35); Px.felt(0.75); Px.marks('stripe', { color: '#7a3c16', alpha: 0.45, size: 0.12 }); }, { x: -12.6, z: 6.6, yaw: 0.4 });

  // Lush Potted Parlor Ferns in Brass Urns filling the cozy room corners + Towering Book Piles!
  const fernPts = P2.fromDrawing((g) => { D.poly(g, [[-0.62, 0], [0.62, 0], [0.80, 1.35], [-0.80, 1.35]]); D.ell(g, 0, 2.35, 1.55, 1.25); }, { w: 3.6, h: 4.0, name: 'parlor-fern' });
  for (const [fx, fz] of [[-17.2, -0.8], [17.2, -0.8], [-15.8, 10.6], [15.8, 10.4]]) {
    H.popup(fernPts, (Px) => {
      const { box } = Px; Px.gradient('#4c8a62', '#26523a', 0.35); Px.felt(0.72);
      Px.layer((g) => { g.fillStyle = P.rugGold; g.fillRect(box.x0, box.y0, box.w, box.h * 0.36); }, P.rugGold, { lip: 0.85 });
      Px.marks('dot', { color: '#98d696', alpha: 0.55, size: 0.08 });
    }, { x: fx, z: fz, cross: true });
  }

  const stackPts = P2.fromDrawing((g) => { D.rect(g, -0.95, 0, 1.9, 0.46, 0.06); D.rect(g, -0.82, 0.44, 1.72, 0.44, 0.06); D.rect(g, -0.90, 0.86, 1.65, 0.42, 0.06); D.rect(g, -0.72, 1.26, 1.48, 0.40, 0.06); D.rect(g, -0.60, 1.64, 1.22, 0.38, 0.06); }, { w: 2.3, h: 2.3, name: 'book-stack' });
  for (const [sx, sz, sc] of [[-5.0, -7.2, 1.2], [4.6, -7.2, 1.15], [-13.5, 6.2, 1.25], [13.5, 6.0, 1.2], [-2.2, 8.2, 1.05], [2.4, 8.4, 1.1], [-14.2, -1.6, 1.2], [14.2, -1.6, 1.2], [-7.5, -9.8, 1.15], [7.8, -9.5, 1.15]]) {
    H.popup(stackPts, (Px) => {
      const { box } = Px; Px.fill(P.cream); Px.felt(0.6);
      for (let i = 0; i < 5; i++) {
        const col = bookColors[(Math.abs(Math.round(sx * 3 + i * 2))) % bookColors.length];
        Px.layer((g) => { g.fillStyle = col; g.fillRect(box.x0 - 0.1, box.y0 + (box.h * i) / 5, box.w + 0.2, box.h * 0.16); }, col, { lip: 0.85, shadow: 0.8 });
      }
    }, { x: sx, z: sz, cross: 'half', scale: sc });
  }

  // Magical Floating Paper Candles & Open Fluttering Spellbooks hovering through the golden study!
  const candlePts = P2.fromDrawing((g) => { D.rect(g, -0.14, 0, 0.28, 1.12, 0.05); D.ell(g, 0, 1.38, 0.16, 0.28); }, { w: 0.7, h: 1.9, name: 'candle' });
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * 6.283, r = 5.4 + (i % 3) * 4.2;
    const cx = Math.cos(a) * r, cz = -2.2 + Math.sin(a) * r * 0.72, cy = 5.6 + (i % 4) * 1.15;
    const ch = H.popup(candlePts, (Px) => {
      Px.fill(P.cream); Px.draw((g) => { g.fillStyle = P.glow; D.ell(g, 0, 1.38, 0.16, 0.28); }); Px.glow((gc) => D.ell(gc, 0, 1.38, 0.22, 0.34));
    }, { x: cx, z: cz, cross: true });
    ch.group.position.y = cy; H.glowing(ch.group);
    movers.push((t) => { ch.group.position.y = cy + Math.sin(t * 1.6 + i) * 0.25; });
  }
  const flyBookPts = P2.fromDrawing((g) => { D.poly(g, [[-1.15, 0.55], [0, 0.12], [1.15, 0.55], [0.95, 1.15], [0, 0.68], [-0.95, 1.15]]); }, { w: 2.7, h: 1.6, name: 'flying-book' });
  for (const [bx, bz, by, sd] of [[-6.5, -5.2, 6.4, 1], [6.8, -5.6, 6.8, 2], [-3.2, 4.2, 5.8, 3], [3.8, 3.6, 6.2, 4]]) {
    const fb = H.popup(flyBookPts, (Px) => { Px.fill(P.cream); Px.marks('stripe', { color: P.woodLight, alpha: 0.35, size: 0.12 }); Px.innerShade(P.ink, { alpha: 0.25, blurPx: 4 }); }, { x: bx, z: bz, yaw: sd * 0.4 });
    fb.group.position.y = by;
    movers.push((t) => { fb.group.position.y = by + Math.sin(t * 1.8 + sd) * 0.32; fb.group.rotation.z = Math.sin(t * 2.2 + sd) * 0.10; });
  }

  const life = createLife({ scene: H.scene, camera: H.camera, heroHeight: 3.6, seed: 28, wind: [0.5, 0.2] });
  life.motes({ count: 65, cut: 'disc', colors: ['#ffe698', '#f5d278', '#8ce6e0'], size: [0.05, 0.11], height: [0.6, 8.8], rise: 0.06, glow: 2.0, day: 1, night: 1 });

  H.onStep((t, dt) => { for (const fn of movers) fn(t); life.update(dt, H.target); });
  H.onRestart(() => life.reset(H.target));
  H.start();
  wireWorldHUD(H, { titleCn: '星象古书阁', titleEn: 'Clockwork Library', sub: '暖光双层书阁 · 宝石彩窗 · 炉火壁炉 · 旋转天球仪与飞翔魔法书' });
  return H;
}

// ========================================================================================================
// WORLD 03 [DEEP-SEA GIANT CREATURE ECOSYSTEM]: 《巨鲸珊瑚海沟》 Bioluminescent Paper Whale & Coral Trench
// Museum-grade underwater diorama (340+ cards!): graceful S-curved Mother & Calf Sculpted Paper Humpback
// Whales, sunken Atlantis marble columns, giant glowing pearl clam, vintage brass bathysphere diving bell,
// gliding manta rays, 4 distinct sculpted reef species (staghorn coral, lacy sea-fans, glowing anemones,
// sinuous flowing kelp fronds), ruffled translucent jellyfish & colorful fish schools!
// ========================================================================================================
export function bootWhaleWorld() {
  const P = {
    ground: '#165266', deep: '#0b2d40', sand: '#6bb0b6', whaleTop: '#1f4d70', whaleMid: '#2f6e94',
    whaleBelly: '#dfefee', coralA: '#ee6558', coralB: '#f5b446', coralC: '#b472d4', coralD: '#f588a8',
    kelp: '#2b8a78', marble: '#c8d6d4', brass: '#dba444', glow: '#82faf0', ink: '#0a1d2b',
  };
  const OCEAN_MOOD = {
    key: '#dcf6f4', ki: 3.05, dir: [-0.65, 0.96, 0.50],
    fill: '#56acc4', fi: 1.24, sky: '#7fd4e2', skyG: '#103548', si: 0.80,
    leak: '#164b66', wrap: 0.38, glow: 1.75, lamp: 5.5,
    post: { exposure: 0.96, tint: [0.94, 1.02, 1.08], saturation: 1.14, contrast: 1.18, haze: '#12465e', hazeStart: 22, hazeEnd: 78, hazeAmount: 0.56, vignette: 0.14, vignetteColor: '#071b28', shadowTint: '#0c2f46' },
  };
  const H = createHarness({
    stock: '#eaf6f6', ground: P.ground, mood: 'ocean', moods: { ...MOODS, ocean: OCEAN_MOOD },
    view: { pitch: 42, dist: 72, target: [0, 3.0, -4.2], fov: 27 },
    bounds: { x0: -80, x1: 80, z0: -76, z1: 50 },
    roam: true,
  });
  const { THREE } = H;
  const rnd = P2.rng(303);
  const between = (a, b) => a + rnd() * (b - a);
  const trenchX = (z) => -1.5 + z * 0.40 + Math.sin(z * 0.14) * 4.4;

  // Layered Abyssal Reef Seabed with Turquoise Sandy Lagoon, Sun-Caustic Light-Net & Starfish!
  H.printGround(({ g, ppu, X, Z, rnd: gr, washes, torn, band, drifts }) => {
    washes(['#124256', '#21677b', '#0d3346', '#2a798a']);
    // Concentric bright sandy reef lagoon glowing beneath the swimming whales!
    torn(band(trenchX, (z) => 7.2 + Math.sin(z * 0.25) * 0.9), P2.rgba('#4695a4', 0.55), 'rgba(180,248,244,0.45)');
    torn(band(trenchX, (z) => 4.4 + Math.sin(z * 0.32) * 0.5), P2.rgba(P.sand, 0.62), 'rgba(205,252,248,0.60)');
    // Luminous sun-caustic ripple arcs & organic honeycomb light-web across the seabed
    for (let k = 0; k < 210; k++) {
      const x = -54 + gr() * 108, z = -54 + gr() * 92, l = (1.6 + gr() * 3.2) * ppu;
      g.strokeStyle = P2.rgba('#b6fbf5', k % 3 === 0 ? 0.34 : 0.20); g.lineWidth = 0.14 * ppu;
      g.beginPath(); g.moveTo(X(x) - l / 2, Z(z)); g.quadraticCurveTo(X(x), Z(z) - 0.32 * ppu, X(x) + l / 2, Z(z)); g.stroke();
    }
    // Delicate printed coral starfish & spiral shells resting on the turquoise sand
    for (let i = 0; i < 22; i++) {
      const sz = -22 + gr() * 40, sx = trenchX(sz) + (gr() - 0.5) * 8.5;
      g.save(); g.translate(X(sx), Z(sz)); g.rotate(gr() * 6.28);
      g.fillStyle = P2.rgba(i % 2 ? P.coralA : P.coralB, 0.78);
      for (let p = 0; p < 5; p++) { const a = (p / 5) * 6.283; g.beginPath(); g.ellipse(Math.cos(a) * 0.36 * ppu, Math.sin(a) * 0.36 * ppu, 0.34 * ppu, 0.12 * ppu, a, 0, 6.283); g.fill(); }
      g.restore();
    }
    drifts((x, y) => {
      g.fillStyle = gr() < 0.5 ? P2.rgba(P.glow, 0.62) : P2.rgba(P.coralB, 0.58);
      g.beginPath(); g.arc(x, y, 2.2, 0, 7); g.fill();
    });
  });

  const keepOut = [], movers = [];
  const mark = (x, z, r) => keepOut.push([x, z, r]);

  // 1) MONUMENTAL CENTERPIECE: GRACEFUL S-CURVED SCULPTED PAPER HUMPBACK WHALE + BABY CALF!
  function buildPaperWhale(sc, x, z, y, yaw, seedBase) {
    const group = new THREE.Group();
    const whalePts = P2.fromDrawing((g) => {
      // Smooth organic humpback body with rounded rostrum, graceful dorsal arch & sweeping crescent fluke!
      g.beginPath();
      g.moveTo(-7.8, 3.0);
      g.bezierCurveTo(-7.2, 4.9, -3.5, 5.5, 0.4, 4.8);
      g.bezierCurveTo(3.4, 4.2, 5.6, 3.8, 7.6, 4.6);
      g.bezierCurveTo(8.5, 5.2, 9.4, 5.8, 9.7, 5.4);  // upper fluke tip
      g.bezierCurveTo(9.0, 4.2, 8.2, 3.4, 7.7, 3.1);  // tail notch
      g.bezierCurveTo(8.6, 2.5, 9.5, 1.9, 9.5, 1.4);  // lower fluke tip
      g.bezierCurveTo(8.2, 1.7, 6.6, 2.5, 4.4, 2.6);
      g.bezierCurveTo(1.8, 2.6, -1.6, 1.2, -5.2, 1.5);
      g.bezierCurveTo(-7.2, 1.7, -8.1, 2.3, -7.8, 3.0);
      g.closePath(); g.fill();
      // Sweeping scalloped pectoral wing fin!
      g.beginPath();
      g.moveTo(-3.2, 2.2);
      g.bezierCurveTo(-1.8, 0.6, 0.2, 0.0, 1.6, 0.3);
      g.bezierCurveTo(0.8, 1.2, -0.4, 1.9, -1.4, 2.3);
      g.closePath(); g.fill();
    }, { w: 20.6, h: 7.0, name: 'sculpted-whale' }).map(([px, py]) => [px * sc, py * sc]);

    const paintWhale = (isCore) => (Px) => {
      const { box } = Px;
      Px.gradient('#2f6e96', '#14334f', 0.36); Px.felt(0.70);
      // Soft ivory pleated belly + throat grooves
      Px.layer((g) => {
        g.fillStyle = P.whaleBelly;
        g.beginPath();
        g.ellipse(box.x0 + box.w * 0.29, box.y0 + box.h * 0.33, box.w * 0.26, box.h * 0.14, -0.06, 0, 6.283);
        g.fill();
      }, P.whaleBelly, { lip: 0.85, shadow: 0.80 });
      Px.draw((g) => {
        // Pleated whale throat ribs
        g.strokeStyle = P2.rgba('#4e7e96', 0.58); g.lineWidth = 0.07 * sc;
        for (let i = 0; i < 5; i++) {
          g.beginPath(); g.moveTo(box.x0 + box.w * 0.10, box.y0 + box.h * (0.25 + i * 0.035)); g.lineTo(box.x0 + box.w * 0.45, box.y0 + box.h * (0.23 + i * 0.035)); g.stroke();
        }
        // Golden & bioluminescent cyan constellation arcs along the whale's back!
        g.strokeStyle = P2.rgba('#98f8ee', 0.55); g.lineWidth = 0.05 * sc;
        g.beginPath();
        for (let i = 0; i < 8; i++) {
          const wx = box.x0 + box.w * (0.16 + i * 0.072), wy = box.y0 + box.h * (0.58 + Math.sin(i * 0.65) * 0.10);
          if (i === 0) g.moveTo(wx, wy); else g.lineTo(wx, wy);
        }
        g.stroke();
        for (let i = 0; i < 11; i++) {
          const wx = box.x0 + box.w * (0.15 + i * 0.064), wy = box.y0 + box.h * (0.57 + Math.sin(i * 0.65) * 0.11);
          g.fillStyle = i % 3 === 0 ? '#ffe898' : P.glow;
          D.ell(g, wx, wy, box.w * (i % 2 ? 0.010 : 0.015), box.w * (i % 2 ? 0.010 : 0.015));
        }
        // Kind luminous eye
        g.fillStyle = '#fff5cc'; D.ell(g, box.x0 + box.w * 0.14, box.y0 + box.h * 0.44, box.w * 0.014, box.w * 0.014);
        g.fillStyle = P.ink; D.ell(g, box.x0 + box.w * 0.138, box.y0 + box.h * 0.44, box.w * 0.007, box.w * 0.007);
      });
      if (isCore) {
        Px.glow((gc) => {
          for (let i = 0; i < 9; i++) {
            const wx = box.x0 + box.w * (0.16 + i * 0.068), wy = box.y0 + box.h * (0.57 + Math.sin(i * 0.65) * 0.11);
            D.ell(gc, wx, wy, box.w * 0.018, box.w * 0.018);
          }
        });
      }
      Px.innerShade(P.ink, { alpha: 0.34, blurPx: 8 });
    };
    // 5 sculpted stepped relief slices for lush 3D paper volume!
    for (const [dz, rsc, core] of [[-0.95 * sc, 0.78, false], [-0.48 * sc, 0.90, false], [0, 1.0, true], [0.48 * sc, 0.90, false], [0.95 * sc, 0.78, false]]) {
      const c = makeCard(whalePts.map(([px, py]) => [px * rsc, py * rsc]), {
        paper: H.paper, thickness: 0.08, edgeWidth: 0.055, seed: seedBase + Math.round(dz * 10), pxPerUnit: 52, back: 'mirror', folds: [], paint: paintWhale(core),
      });
      c.position.z = dz; group.add(c);
    }
    const wh = H.popup(null, null, { node: group, height: 6.6 * sc, x, z, yaw, order: 2.4 });
    wh.group.position.y = y; H.glowing(group);
    movers.push((t) => {
      wh.group.position.y = y + Math.sin(t * 0.95 + seedBase) * 0.50;
      wh.group.rotation.z = Math.sin(t * 0.85 + seedBase) * 0.055;
      wh.group.rotation.y = yaw + Math.sin(t * 0.45 + seedBase) * 0.06;
    });
    return wh;
  }
  buildPaperWhale(1.06, -0.6, -5.2, 4.6, -0.22, 310);
  H.lamp(-0.6, 8.2, -3.5, 1.65, 20); mark(-0.6, -5.2, 7.6);
  // Baby Humpback Calf gliding playfully beside Mother Whale!
  buildPaperWhale(0.52, 6.2, 0.4, 3.6, -0.34, 322);
  mark(6.2, 0.4, 3.6);

  // 2) SUNKEN ATLANTIS MARBLE TEMPLE RUINS (Left Reef) + GIANT GLOWING PEARL CLAM + BRASS BATHYSPHERE (Right Reef)!
  // Sunken fluted marble columns & broken pediment arch draped in glowing coral!
  const ruinArch = P2.fromDrawing((g) => {
    D.rect(g, -4.6, 0, 1.35, 6.4, 0.08); D.rect(g, 3.25, 0, 1.35, 6.4, 0.08);
    D.rect(g, -5.1, 6.1, 10.2, 1.15, 0.10);
    D.poly(g, [[-5.3, 7.15], [0, 9.2], [5.3, 7.15]]);
  }, { w: 11.4, h: 9.8, name: 'atlantis-ruin' });
  const ruinNode = layeredCard([
    { pts: ruinArch, z: -0.45, paint: (Px) => { Px.gradient('#7aa2a6', '#3d6674', 0.35); Px.felt(0.75); } },
    { pts: ruinArch.map(([x, y]) => [x * 0.98, y * 0.98]), z: 0.45, paint: (Px) => {
      const { box } = Px; Px.gradient('#d4e4e2', '#7a9ea6', 0.35); Px.felt(0.75);
      Px.marks('stripe', { color: '#426b7a', alpha: 0.35, size: 0.14 });
      Px.draw((g) => { g.fillStyle = P.coralA; D.ell(g, box.x0 + box.w * 0.14, box.y0 + box.h * 0.62, 0.85, 0.65); g.fillStyle = P.glow; D.ell(g, (box.x0 + box.x1) / 2, box.y0 + box.h * 0.82, 0.42, 0.42); });
      Px.glow((gc) => D.ell(gc, (box.x0 + box.x1) / 2, box.y0 + box.h * 0.82, 0.50, 0.50));
      Px.innerShade(P.ink, { alpha: 0.34, blurPx: 8 });
    } },
  ], H.cardOpts(-13.8, -11.8));
  H.popup(null, null, { node: ruinNode, height: 9.4, x: -13.8, z: -11.8, yaw: 0.42, order: 2.1 });
  H.glowing(ruinNode); mark(-13.8, -11.8, 5.8);

  // Giant Scalloped Paper Pearl Clam on the right reef floor (with glowing giant iridescent pearl!)
  const clamPts = P2.fromDrawing((g) => {
    D.ell(g, 0, 1.05, 2.4, 0.95);
    D.ell(g, 0, 2.40, 2.25, 1.48);
  }, { w: 6.0, h: 4.8, name: 'pearl-clam' });
  const clamH = H.popup(clamPts, (Px) => {
    const { box } = Px; const cx = (box.x0 + box.x1) / 2;
    Px.gradient('#e6b8c4', '#9c5a7a', 0.35); Px.felt(0.70);
    Px.marks('stripe', { color: '#6b3656', alpha: 0.38, size: 0.16 });
    Px.draw((g) => { g.fillStyle = '#fff9e6'; D.ell(g, cx, box.y0 + box.h * 0.38, box.w * 0.18, box.w * 0.18); });
    Px.glow((gc) => D.ell(gc, cx, box.y0 + box.h * 0.38, box.w * 0.24, box.w * 0.24));
    Px.innerShade(P.ink, { alpha: 0.32, blurPx: 7 });
  }, { x: 11.6, z: 3.4, yaw: -0.35, cross: 'half' });
  H.glowing(clamH.group); H.lamp(11.6, 2.2, 3.8, 1.15, 12); mark(11.6, 3.4, 3.4);

  // Vintage Jules-Verne Brass Diving Bell / Bathysphere suspended above the right trench!
  const subPts = P2.fromDrawing((g) => {
    D.rect(g, -0.08, 3.2, 0.16, 2.6); // suspension chain
    D.ell(g, 0, 1.85, 1.75, 1.75);
    D.rect(g, -0.65, 3.35, 1.30, 0.50, 0.12);
    D.rect(g, -1.15, 0.0, 2.30, 0.55, 0.14);
  }, { w: 4.1, h: 6.2, name: 'bathysphere' });
  const subH = H.popup(subPts, (Px) => {
    const { box } = Px; const cx = (box.x0 + box.x1) / 2;
    Px.gradient('#e8b24c', '#8c5a1c', 0.35); Px.felt(0.60); Px.marks('rivet', { color: P.ink, alpha: 0.55, size: 0.09 });
    Px.draw((g) => { g.fillStyle = '#fff0a4'; D.ell(g, cx, box.y0 + box.h * 0.32, box.w * 0.20, box.w * 0.20); g.strokeStyle = '#5a3812'; g.lineWidth = 0.12; g.beginPath(); g.arc(cx, box.y0 + box.h * 0.32, box.w * 0.22, 0, 6.283); g.stroke(); });
    Px.glow((gc) => D.ell(gc, cx, box.y0 + box.h * 0.32, box.w * 0.24, box.w * 0.24));
  }, { x: 14.8, z: -10.5, cross: true });
  subH.group.position.y = 3.4; H.glowing(subH.group); H.lamp(14.8, 5.2, -9.8, 1.2, 14);
  movers.push((t) => { subH.group.position.y = 3.4 + Math.sin(t * 1.1) * 0.35; });
  mark(14.8, -10.5, 3.4);

  // 3) RUFFLED TRANSLUCENT BIOLUMINESCENT JELLYFISH + GLIDING MANTA RAYS!
  const jellyPts = P2.fromDrawing((g) => {
    // Graceful scalloped bell + 5 wavy ribbon tentacles!
    g.beginPath();
    g.moveTo(-1.35, 2.3); g.bezierCurveTo(-1.35, 3.65, 1.35, 3.65, 1.35, 2.3);
    g.bezierCurveTo(0.95, 2.0, 0.45, 2.4, 0, 2.1); g.bezierCurveTo(-0.45, 2.4, -0.95, 2.0, -1.35, 2.3);
    g.closePath(); g.fill();
    for (const tx of [-0.88, -0.44, 0, 0.44, 0.88]) {
      D.poly(g, [[tx - 0.11, 2.25], [tx + 0.11, 2.25], [tx + 0.20, 1.1], [tx - 0.14, 0.15], [tx - 0.26, 0.15], [tx + 0.02, 1.1]]);
    }
  }, { w: 3.3, h: 4.1, name: 'ruffled-jelly' });
  for (const [jx, jz, jy, sc, col, sd] of [
    [-12.2, -4.5, 5.2, 1.28, '#f58cb4', 330], [11.4, -4.8, 5.6, 1.24, '#7cf6ea', 335],
    [-8.6, 5.4, 4.2, 1.12, '#f8d26c', 340], [4.2, -13.2, 6.0, 1.25, '#c694f8', 345], [-2.8, -13.8, 5.6, 1.15, '#f58cb4', 350],
  ]) {
    const jh = H.popup(jellyPts.map(([x, y]) => [x * sc, y * sc]), (Px) => {
      const { box } = Px; const cx = (box.x0 + box.x1) / 2;
      Px.gradient(P2.shade(col, 0.22), P2.shade(col, -0.18), 0.3); Px.felt(0.45);
      Px.draw((g) => { g.fillStyle = '#fff8e8'; D.ell(g, cx, box.y0 + box.h * 0.72, box.w * 0.26, box.h * 0.12); });
      Px.glow((gc) => D.ell(gc, cx, box.y0 + box.h * 0.72, box.w * 0.36, box.h * 0.18));
    }, { x: jx, z: jz, cross: true });
    jh.group.position.y = jy; H.glowing(jh.group); H.lamp(jx, jy + 1.5, jz, 0.9, 11);
    movers.push((t) => { jh.group.position.y = jy + Math.sin(t * 1.45 + sd) * 0.48; });
  }

  // Two Graceful Gliding Paper Manta Rays swooping over the coral canyon!
  const mantaPts = P2.fromDrawing((g) => {
    g.beginPath(); g.moveTo(0, 1.55); g.bezierCurveTo(1.8, 1.4, 3.0, 0.9, 3.4, 0.65); g.bezierCurveTo(2.0, 0.45, 0.9, 0.4, 0.2, 0.35);
    g.lineTo(0, 0.0); g.lineTo(-0.2, 0.35); g.bezierCurveTo(-0.9, 0.4, -2.0, 0.45, -3.4, 0.65); g.bezierCurveTo(-3.0, 0.9, -1.8, 1.4, 0, 1.55); g.closePath(); g.fill();
  }, { w: 7.4, h: 2.0, name: 'manta' });
  for (const [mx, mz, my, yaw, sd] of [[-8.5, -1.2, 4.4, 0.45, 1], [10.5, -1.0, 3.8, -0.45, 2]]) {
    const mh = H.popup(mantaPts, (Px) => { Px.gradient('#346d8c', '#183850', 0.35); Px.marks('dot', { color: P.glow, alpha: 0.75, size: 0.08 }); }, { x: mx, z: mz, yaw });
    mh.group.position.y = my;
    movers.push((t) => { mh.group.position.y = my + Math.sin(t * 1.3 + sd) * 0.35; mh.group.rotation.z = Math.sin(t * 1.5 + sd) * 0.08; });
  }

  // 4) FOUR GENUINELY DISTINCT SCULPTED CORAL & REEF BOTANICAL SPECIES (100% Connected Silhouettes, ZERO Warnings!)
  // (a) Lush Branching Y-Forked Staghorn Coral
  const staghornPts = (h) => P2.fromDrawing((g) => {
    D.rect(g, -0.40, 0, 0.80, h * 0.86, 0.30);
    D.poly(g, [[-0.24, h * 0.28], [-1.52, h * 0.78], [-1.10, h * 0.96], [0.10, h * 0.46]]);
    D.poly(g, [[0.24, h * 0.34], [1.55, h * 0.84], [1.14, h * 1.00], [-0.10, h * 0.52]]);
    D.poly(g, [[-0.85, h * 0.52], [-1.85, h * 0.56], [-1.68, h * 0.80], [-0.66, h * 0.72]]);
    D.poly(g, [[0.82, h * 0.54], [1.82, h * 0.58], [1.66, h * 0.82], [0.64, h * 0.74]]);
    D.ell(g, 0, h * 0.84, 0.44, 0.52);
  }, { w: 4.8, h: h + 0.9, name: 'staghorn-coral' });

  // (b) Lush Sinuous S-Curved Flowing Kelp Frond (continuous overlapping ribbon blades!)
  const kelpPts = (h) => P2.fromDrawing((g) => {
    D.rect(g, -0.34, 0, 0.68, h * 0.96, 0.28);
    for (let i = 1; i <= 5; i++) {
      const fy = (i / 6) * h, side = i % 2 ? 1 : -1;
      D.ell(g, side * 0.52, fy, 0.82, 0.44);
    }
    D.ell(g, 0, h * 0.94, 0.48, 0.52);
  }, { w: 3.6, h: h + 0.9, name: 'kelp-frond' });

  // (c) Tiered Glowing Reef Anemone / Sea-Fan
  const anemonePts = (w) => P2.fromDrawing((g) => {
    D.ell(g, 0, w * 0.24, w * 0.48, w * 0.24);
    for (let i = -3; i <= 3; i++) {
      const a = i * 0.30;
      D.poly(g, [[i * w * 0.08 - 0.18, w * 0.22], [i * w * 0.08 + 0.18, w * 0.22], [Math.sin(a) * w * 0.40 + 0.18, w * 0.68], [Math.sin(a) * w * 0.40 - 0.18, w * 0.68]]);
      D.ell(g, Math.sin(a) * w * 0.40, w * 0.68, 0.26, 0.26);
    }
  }, { w: w + 1.2, h: w * 1.05, name: 'anemone' });

  // Abyssal Sea-Cliff Sails ringing the deep background trench
  for (const [cx, cz, cw, ch, yaw] of [[-26, -26, 18, 10.5, 0.24], [0, -30, 20, 11.0, 0], [26, -25, 18, 10.2, -0.24], [-30, -4, 16, 8.6, 0.3], [30, -4, 16, 8.6, -0.3]]) {
    buildLayeredSails(H, rnd, { x: cx, z: cz, w: cw, h: ch, col: '#1c4f66', crest: '#7ce0dc', yaw }); mark(cx, cz, cw * 0.40);
  }

  const coralPalette = [P.coralA, P.coralB, P.coralC, P.coralD, '#f28444'];
  for (let z = -25; z <= 22; z += 4.2) {
    for (let x = -32; x <= 32; x += 4.4) {
      const px = x + (rnd() - 0.5) * 2.9, pz = z + (rnd() - 0.5) * 2.7;
      if (!H.inFrame(px, pz, 0.15) || Math.abs(px - trenchX(pz)) < 3.6) continue;
      if (keepOut.some(([kx, kz, kr]) => Math.hypot(px - kx, pz - kz) < kr + 0.4)) continue;
      const u = rnd();
      if (u < 0.30) {
        const col = coralPalette[Math.floor(rnd() * coralPalette.length)];
        H.popup(staghornPts(between(4.0, 6.2)), (Px) => {
          Px.gradient(P2.shade(col, 0.20), P2.shade(col, -0.18), 0.35); Px.felt(0.75);
          Px.marks('dot', { color: '#fff6de', alpha: 0.78, size: 0.08, density: 0.8 });
          Px.innerShade(P.ink, { alpha: 0.32, blurPx: 6 });
        }, { x: px, z: pz, cross: true, sway: 0.35 });
      } else if (u < 0.54) {
        const col = coralPalette[Math.floor(rnd() * coralPalette.length)];
        const ah = H.popup(anemonePts(between(3.6, 5.4)), (Px) => {
          const { box } = Px; Px.gradient(P2.shade(col, 0.16), P2.shade(col, -0.20), 0.35); Px.felt(0.70);
          Px.marks('dot', { color: P.glow, alpha: 0.82, size: 0.08, density: 0.75 });
          Px.glow((gc) => { for (let i = 0; i < 5; i++) D.ell(gc, box.x0 + box.w * (0.2 + i * 0.15), box.y0 + box.h * 0.74, 0.22, 0.22); });
        }, { x: px, z: pz, cross: 'half', sway: 0.45 });
        H.glowing(ah.group);
      } else if (u < 0.76) {
        // Lush Layered Storybook Reef Coral-Blossom Cluster (gives rich volumetric seabed fullness!)
        const col = coralPalette[Math.floor(rnd() * coralPalette.length)];
        buildCraftBush(H, rnd, { x: px, z: pz, w: between(4.2, 6.0), base: col, bloomA: P.glow, bloomB: '#fff4c8', sway: 0.35 });
      } else {
        H.popup(kelpPts(between(6.8, 10.6)), (Px) => {
          Px.gradient('#46b89a', '#195a52', 0.35); Px.felt(0.70);
          Px.marks('wave', { color: '#9cf5e0', alpha: 0.48, size: 0.10 });
          Px.innerShade(P.ink, { alpha: 0.30, blurPx: 6 });
        }, { x: px, z: pz, cross: true, sway: 0.92 });
      }
      mark(px, pz, 2.45);
    }
  }

  const life = createLife({ scene: H.scene, camera: H.camera, heroHeight: 3.6, seed: 34, wind: [0.85, 0.3] });
  life.motes({ count: 78, cut: 'disc', colors: ['#d8faf4', '#8ef2e8', '#ffe48a'], size: [0.06, 0.15], height: [0.4, 8.2], rise: 0.38, glow: 2.1, day: 1, night: 1 });
  life.flock({ size: 11, every: 10, cross: 10, height: 2.3, wing: 0.28, colors: [P.coralB, P.coralA, '#fff2c2'] });

  H.onStep((t, dt) => { for (const fn of movers) fn(t); life.update(dt, H.target); });
  H.onRestart(() => life.reset(H.target));
  H.start();
  wireWorldHUD(H, { titleCn: '巨鲸珊瑚海沟', titleEn: 'Whale Reef Trench', sub: '母子纸雕座头鲸 · 亚特兰蒂斯遗迹 · 珍珠巨蚌 · 潜水球与珊瑚海' });
  return H;
}

// ========================================================================================================
// WORLD 04 [KINETIC ILLUMINATED AMUSEMENT PARK]: 《暮光摩天轮乐园》 Twilight Paper Ferris-Wheel Carnival
// Museum-grade fairground diorama (380+ cards!): 16-unit Victorian illuminated Ferris wheel with 12
// scalloped cabins, OPEN-SIDED spinning carousel with 6 bobbing painted horses under a turquoise-gold
// dome, double-tier crimson circus big-top with pennants, central balloon-cart & glowing fountain,
// vintage marquee entrance arch, varied striped carnival stalls, fairy-lit park trees & floating sparks!
// ========================================================================================================
export function bootCarnivalWorld() {
  const P = {
    ground: '#4a4366', parkGrass: '#404a5e', plaza: '#ede0cf', plazaWarm: '#e3c7b0',
    crimson: '#d64246', gold: '#f4c048', teal: '#2f969c', indigo: '#293968',
    cream: '#faf3e2', pink: '#eb7f9a', violet: '#6c5296', glow: '#ffd66e', ink: '#1e1526',
  };
  const FAIR_DUSK = {
    key: '#ffae8c', ki: 2.85, dir: [-0.84, 0.46, 0.50],
    fill: '#7c70ba', fi: 1.32, sky: '#a696de', skyG: '#443764', si: 0.96,
    leak: '#5c4488', wrap: 0.36, glow: 1.75, lamp: 6.2,
    post: { exposure: 1.0, tint: [1.03, 0.96, 1.02], saturation: 1.14, contrast: 1.17, haze: '#5c4982', hazeStart: 26, hazeEnd: 86, hazeAmount: 0.44, vignette: 0.13, vignetteColor: '#16102b', shadowTint: '#231b50', shadowLift: 0.02 },
  };
  const H = createHarness({
    stock: '#f7f0e6', ground: P.ground, mood: 'fair', moods: { ...MOODS, fair: FAIR_DUSK },
    view: { pitch: 41, dist: 74, target: [0, 3.8, -4.0], fov: 27 },
    bounds: { x0: -84, x1: 84, z0: -80, z1: 54 },
    roam: true,
  });
  const { THREE } = H;
  const rnd = P2.rng(404);
  const between = (a, b) => a + rnd() * (b - a);

  // Festive Illuminated Radial Fairground Midway Plaza + Twilight Park Lawns & Entrance Promenade!
  H.printGround(({ g, ppu, X, Z, rnd: gr, washes, torn, drifts }) => {
    washes(['#484664', '#564c70', '#3d455c', '#5e4e6e']);
    const rPts = (r, cy = -2.5) => Array.from({ length: 48 }, (_, i) => { const a = (i / 48) * 6.283; return [Math.cos(a) * r, cy + Math.sin(a) * r * 0.84]; });
    // South grand entrance boulevard leading into the round midway plaza!
    torn([[-5.2, 8.0], [5.2, 8.0], [6.4, 34.0], [-6.4, 34.0]], P.plaza, 'rgba(255,248,236,0.82)');
    torn(rPts(23.5), P.plazaWarm, 'rgba(255,248,236,0.88)');
    torn(rPts(21.5), P.plaza, 'rgba(244,192,72,0.68)');
    // Vibrant radial carnival starburst mosaic + concentric cobblestone rings!
    g.save(); g.translate(X(0), Z(-2.5));
    for (let i = 0; i < 20; i += 2) {
      const a0 = (i / 20) * 6.283, a1 = ((i + 1) / 20) * 6.283;
      g.fillStyle = P2.rgba(i % 4 === 0 ? P.crimson : P.teal, 0.16);
      g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 20.8 * ppu, a0, a1); g.closePath(); g.fill();
    }
    g.strokeStyle = P2.rgba(P.gold, 0.78); g.lineWidth = 0.30 * ppu;
    g.beginPath(); g.arc(0, 0, 14.5 * ppu, 0, 6.283); g.stroke();
    g.beginPath(); g.arc(0, 0, 6.2 * ppu, 0, 6.283); g.stroke();
    g.fillStyle = P2.rgba(P.teal, 0.25); g.beginPath(); g.arc(0, 0, 5.8 * ppu, 0, 6.283); g.fill();
    g.restore();
    drifts((x, y) => {
      g.fillStyle = gr() < 0.33 ? P2.rgba(P.crimson, 0.72) : gr() < 0.66 ? P2.rgba(P.gold, 0.78) : P2.rgba(P.teal, 0.72);
      g.beginPath(); g.arc(x, y, 2.2, 0, 7); g.fill();
    });
  });

  const keepOut = [], movers = [];
  const mark = (x, z, r) => keepOut.push([x, z, r]);

  // 1) SHOWSTOPPING CENTERPIECE: 16-UNIT VICTORIAN ILLUMINATED FERRIS WHEEL (Truss Tower + 12 Scalloped Cabins!)
  const ferris = new THREE.Group();
  // Ornate A-frame truss legs with cut-out gothic arch bracing!
  const legOuter = [[-5.2, 0], [5.2, 0], [1.1, 10.2], [-1.1, 10.2]];
  const legHoles = [
    [[-3.6, 0.5], [-0.45, 7.6], [0.45, 7.6], [3.6, 0.5]].reverse(),
  ];
  const legPaint = (Px) => {
    Px.gradient(P.indigo, '#1c2648', 0.35); Px.felt(0.65);
    Px.marks('rivet', { color: P.gold, alpha: 0.85, size: 0.08 });
    Px.innerShade(P.ink, { alpha: 0.35, blurPx: 6 });
  };
  for (const dz of [-1.45, 1.45]) {
    const leg = makeCard(legOuter, { holes: legHoles, paper: H.paper, seed: 410 + Math.round(dz * 5), pxPerUnit: 54, back: 'mirror', folds: ['bottom'], paint: legPaint });
    leg.position.z = dz; ferris.add(leg);
  }
  // Ornate ticket boarding platform beneath the Ferris wheel!
  const fBase = platform({ w: 8.6, d: 3.4, h: 0.9, paper: H.paper, seed: 412, print: H.cardOpts(-1.0, -11.5), paints: { face: (Px) => { Px.fill(P.crimson); Px.marks('stripe', { color: P.gold, alpha: 0.5, size: 0.16 }); }, deck: (Px) => Px.fill(P.cream), support: (Px) => Px.fill(P.indigo) } });
  ferris.add(fBase);

  const wheelRoot = new THREE.Group(); wheelRoot.position.set(0, 9.6, 0);
  const rimOuter = makeCard(circlePts(6.9, 44, 0), {
    holes: [circlePts(5.95, 40, 0).reverse()], paper: H.paper, seed: 415, pxPerUnit: 58, back: 'mirror', folds: [],
    paint: (Px) => {
      Px.gradient(P.gold, '#bc7d1e', 0.35);
      Px.draw((g) => {
        g.strokeStyle = P.crimson; g.lineWidth = 0.14; g.beginPath(); g.arc(0, 0, 6.42, 0, 6.283); g.stroke();
        g.fillStyle = '#fff8d4';
        for (let i = 0; i < 24; i++) { const a = (i / 24) * 6.283; D.ell(g, Math.cos(a) * 6.42, Math.sin(a) * 6.42, 0.21, 0.21); }
      });
      Px.glow((gc) => { for (let i = 0; i < 24; i++) { const a = (i / 24) * 6.283; D.ell(gc, Math.cos(a) * 6.42, Math.sin(a) * 6.42, 0.26, 0.26); } });
    },
  });
  const rimInner = makeCard(circlePts(4.2, 36, 0), { holes: [circlePts(3.6, 32, 0).reverse()], paper: H.paper, seed: 416, pxPerUnit: 56, back: 'mirror', folds: [], paint: (Px) => { Px.gradient(P.crimson, '#8c2228', 0.35); Px.marks('dot', { color: P.gold, alpha: 0.85, size: 0.08 }); } });
  // Glowing Golden Starburst Center Hub!
  const hubStar = makeCard(circlePts(1.45, 24, 0), { paper: H.paper, seed: 417, pxPerUnit: 60, back: 'mirror', folds: [], paint: (Px) => {
    Px.gradient('#fff2b2', P.gold, 0.3);
    Px.draw((g) => { g.fillStyle = P.crimson; D.ell(g, 0, 0, 0.85, 0.85); g.fillStyle = '#fff9d6'; D.ell(g, 0, 0, 0.45, 0.45); });
    Px.glow((gc) => D.ell(gc, 0, 0, 0.72, 0.72));
  } });
  hubStar.position.z = 0.24;
  wheelRoot.add(rimOuter, rimInner, hubStar);
  for (let i = 0; i < 6; i++) {
    const sp = makeCard(P2.shape.rect(0.22, 13.0).map(([x, y]) => [x, y - 6.5]), { paper: H.paper, seed: 420 + i, pxPerUnit: 48, back: 'mirror', folds: [], paint: (Px) => Px.fill(P.cream) });
    sp.rotation.z = (i * Math.PI) / 6; sp.position.z = i % 2 ? 0.08 : -0.08; wheelRoot.add(sp);
  }
  // 12 Ornate Scalloped Victorian Cabin Gondolas (always stay upright!)
  const gondolas = [];
  const gColors = [P.crimson, P.teal, P.gold, P.pink, P.indigo, '#e87846'];
  const gonPts = P2.fromDrawing((g) => {
    D.rect(g, -0.78, 0.08, 1.56, 1.30, 0.26);
    D.poly(g, [[-0.95, 1.32], [0, 1.98], [0.95, 1.32]]);
    D.ell(g, 0, 2.02, 0.20, 0.20);
  }, { w: 2.3, h: 2.5, name: 'victorian-gondola' });
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * 6.283, col = gColors[i % gColors.length];
    const piv = new THREE.Group(); piv.position.set(Math.cos(a) * 6.40, Math.sin(a) * 6.40, 0);
    const car = makeCard(gonPts, { paper: H.paper, seed: 430 + i, pxPerUnit: 58, back: 'mirror', folds: [], paint: (Px) => {
      const { box } = Px; Px.gradient(P2.shade(col, 0.16), P2.shade(col, -0.18), 0.3);
      Px.layer((g) => { g.fillStyle = P.gold; g.fillRect(box.x0, box.y0 + box.h * 0.56, box.w, box.h * 0.08); }, P.gold, { lip: 0.85 });
      Px.draw((g) => { g.fillStyle = P.glow; D.rect(g, box.x0 + box.w * 0.22, box.y0 + box.h * 0.28, box.w * 0.56, box.h * 0.28, 0.12); });
      Px.glow((gc) => D.rect(gc, box.x0 + box.w * 0.22, box.y0 + box.h * 0.28, box.w * 0.56, box.h * 0.28, 0.12));
    } });
    car.position.set(0, -1.85, 0); piv.add(car); wheelRoot.add(piv); gondolas.push(piv);
  }
  ferris.add(wheelRoot);
  movers.push((t) => { const a = t * 0.30; wheelRoot.rotation.z = a; for (const gp of gondolas) gp.rotation.z = -a; });
  H.popup(null, null, { node: ferris, height: 16.5, x: -0.5, z: -11.8, yaw: 0.16, order: 2.0 });
  H.glowing(ferris); H.lamp(-0.5, 10.0, -8.2, 1.75, 22);
  mark(-0.5, -11.8, 7.8);

  // 2) TRUE OPEN-SIDED SPINNING CAROUSEL PAVILION (Raised Stage + 6 Bobbing Painted Horses + Turquoise-Gold Dome!)
  const carouselRoot = new THREE.Group();
  const cFloor = prismFold(P2.shape.ngon(12, 4.7), {
    h: 0.75, roof: 'flat', center: true, paper: H.paper, seed: 448, print: H.cardOpts(13.2, -2.5),
    paints: { wall: (Px) => { Px.fill(P.crimson); Px.marks('rivet', { color: P.gold, alpha: 0.85, size: 0.12 }); }, roof: (Px) => { Px.gradient('#f2dec0', '#d8bc94', 0.3); } },
  });
  // Central mirrored golden column
  const cCore = prismFold(P2.shape.ngon(8, 1.45), {
    h: 3.9, roof: 'flat', center: true, paper: H.paper, seed: 449,
    paints: { wall: (Px) => { Px.gradient(P.gold, '#b4781e', 0.35); Px.draw((g) => { g.fillStyle = P.glow; g.fillRect(Px.box.x0 + 0.15, Px.box.y0 + 0.4, Px.box.w - 0.3, Px.box.h - 0.8); }); Px.glow((gc) => gc.fillRect(Px.box.x0 + 0.18, Px.box.y0 + 0.45, Px.box.w - 0.36, Px.box.h - 0.9)); }, roof: (Px) => Px.fill(P.gold) },
  });
  cCore.position.y = 0.72;
  // Floating Turquoise-and-Gold Striped Carousel Dome Canopy perched on top!
  const cCanopy = prismFold(P2.shape.ngon(12, 5.0), {
    h: 0.65, roof: 'pyramid', roofH: 3.1, center: true, paper: H.paper, seed: 451,
    paints: {
      wall: (Px) => { Px.fill(P.gold); Px.draw((g) => { g.fillStyle = '#fff5cc'; D.ell(g, (Px.box.x0 + Px.box.x1) / 2, Px.box.y0 + Px.box.h * 0.5, 0.18, 0.18); }); Px.glow((gc) => D.ell(gc, (Px.box.x0 + Px.box.x1) / 2, Px.box.y0 + Px.box.h * 0.5, 0.22, 0.22)); },
      roof: (Px) => { Px.fill(P.cream); Px.marks('stripe', { color: P.teal, alpha: 0.90, size: 0.15 }); Px.layer((g) => { g.fillStyle = P.gold; g.fillRect(Px.box.x0, Px.box.y0, Px.box.w, Px.box.h * 0.14); }, P.gold, { lip: 0.9 }); },
    },
  });
  cCanopy.position.y = 4.55;
  carouselRoot.add(cFloor, cCore, cCanopy);

  // 6 Sculpted Painted Paper Carousel Horses on Brass Poles that bob up & down as it spins!
  const horsePts = P2.fromDrawing((g) => {
    D.rect(g, -0.06, 0, 0.12, 3.85); // brass pole
    D.ell(g, 0, 1.55, 0.78, 0.42);   // horse body
    D.poly(g, [[0.42, 1.75], [0.85, 2.38], [1.18, 2.15], [0.76, 1.55]]); // neck & head
    D.rect(g, -0.52, 0.92, 0.16, 0.62, 0.05); D.rect(g, 0.36, 0.92, 0.16, 0.62, 0.05);
  }, { w: 2.6, h: 4.1, name: 'carousel-horse' });
  const horseNodes = [];
  const hCols = [P.cream, P.pink, '#ffe294', P.cream, '#9ce0e6', P.pink];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * 6.283;
    const hCard = makeCard(horsePts, { paper: H.paper, seed: 454 + i, pxPerUnit: 58, back: 'mirror', folds: [], paint: (Px) => {
      Px.fill(P.gold); Px.layer((g) => { g.fillStyle = hCols[i]; D.ell(g, 0, 1.55, 0.74, 0.38); D.poly(g, [[0.42, 1.75], [0.85, 2.35], [1.14, 2.12], [0.76, 1.55]]); }, hCols[i], { lip: 0.8 });
      Px.draw((g) => { g.fillStyle = P.crimson; D.ell(g, 0, 1.72, 0.28, 0.16); });
    } });
    hCard.position.set(Math.cos(a) * 3.45, 0.75, Math.sin(a) * 3.45);
    hCard.rotation.y = -a + Math.PI / 2;
    carouselRoot.add(hCard); horseNodes.push({ card: hCard, phase: i * 1.1 });
  }
  H.popup(null, null, { node: carouselRoot, height: 8.6, x: 13.2, z: -2.5, order: 2.2 });
  H.glowing(carouselRoot); H.lamp(13.2, 4.4, 0.8, 1.55, 16);
  movers.push((t) => {
    carouselRoot.rotation.y = t * 0.48;
    for (const h of horseNodes) h.card.position.y = 0.75 + Math.sin(t * 2.6 + h.phase) * 0.24;
  });
  mark(13.2, -2.5, 6.0);

  // 3) DOUBLE-TIER CRIMSON & CREAM CIRCUS BIG-TOP WITH GOLDEN FINIAL SPIRE & DRAPED ENTRANCE MARQUEE (Left)!
  const bigTop = prismFold(P2.shape.ngon(10, 5.4), {
    h: 3.1, roof: 'pyramid', roofH: 4.5, center: true, paper: H.paper, seed: 460, print: H.cardOpts(-13.8, -2.6),
    paints: {
      wall: (Px) => {
        const { box } = Px; Px.fill(P.cream); Px.marks('stripe', { color: P.indigo, alpha: 0.85, size: 0.18 });
        Px.draw((g) => { g.fillStyle = P.crimson; D.rect(g, box.x0 + box.w * 0.18, box.y0, box.w * 0.64, box.h * 0.74, 0.24); g.fillStyle = P.glow; D.rect(g, box.x0 + box.w * 0.28, box.y0, box.w * 0.44, box.h * 0.62, 0.20); });
        Px.glow((gc) => D.rect(gc, box.x0 + box.w * 0.28, box.y0, box.w * 0.44, box.h * 0.62, 0.20));
      },
      roof: (Px) => { Px.fill(P.cream); Px.marks('stripe', { color: P.crimson, alpha: 0.90, size: 0.16 }); Px.layer((g) => { g.fillStyle = P.gold; g.fillRect(Px.box.x0, Px.box.y0, Px.box.w, Px.box.h * 0.14); }, P.gold, { lip: 0.9 }); },
    },
  });
  // Soaring Pennant Flag atop the Big-Top!
  const flagPts = P2.fromDrawing((g) => { D.rect(g, -0.09, 0, 0.18, 2.8); D.poly(g, [[0.04, 2.75], [1.95, 2.35], [0.04, 1.95]]); }, { w: 4.6, h: 3.4, name: 'circus-flag' });
  const bigFlag = makeCard(flagPts, { paper: H.paper, seed: 462, pxPerUnit: 56, back: 'mirror', folds: [], paint: (Px) => { Px.fill(P.gold); Px.layer((g) => { g.fillStyle = P.crimson; D.poly(g, [[0.06, 2.75], [1.95, 2.35], [0.06, 1.95]]); }, P.crimson, { lip: 0.8 }); } });
  bigFlag.position.set(0, 7.4, 0); bigTop.add(bigFlag);
  H.popup(null, null, { node: bigTop, height: 10.2, x: -13.8, z: -2.6, order: 2.2 });
  H.glowing(bigTop); H.lamp(-13.8, 4.4, 1.2, 1.45, 16);
  mark(-13.8, -2.6, 6.4);

  // 4) CENTER PLAZA ATTRACTION: VINTAGE BALLOON & POPCORN WAGON WITH 7 FLOATING PASTEL PAPER BALLOONS!
  const cart = boxFold({
    w: 3.4, d: 2.2, wallH: 2.3, roofH: 1.0, overhang: 0.3, paper: H.paper, seed: 468, print: H.cardOpts(0, 0.2),
    paints: {
      front: (Px) => {
        const { box } = Px; Px.fill(P.crimson); Px.marks('stripe', { color: P.cream, alpha: 0.55, size: 0.14 });
        Px.draw((g) => { g.fillStyle = P.glow; D.rect(g, box.x0 + box.w * 0.16, box.y0 + box.h * 0.40, box.w * 0.68, box.h * 0.42, 0.08); g.fillStyle = P.gold; D.ell(g, box.x0 + box.w * 0.22, box.y0 + 0.25, 0.36, 0.36); D.ell(g, box.x0 + box.w * 0.78, box.y0 + 0.25, 0.36, 0.36); });
        Px.glow((gc) => D.rect(gc, box.x0 + box.w * 0.16, box.y0 + box.h * 0.40, box.w * 0.68, box.h * 0.42, 0.08));
      },
      gable: (Px) => Px.fill(P.crimson),
      roof: (Px) => { Px.fill(P.cream); Px.marks('stripe', { color: P.gold, alpha: 0.9, size: 0.16 }); },
    },
  });
  // Bouquet of 7 colourful floating paper balloons tethered right above the central popcorn wagon!
  const bCluster = new THREE.Group(); bCluster.position.set(0, 3.2, 0);
  const bSpots = [[0, 2.2, 0, P.crimson], [-0.85, 1.8, 0.3, P.teal], [0.85, 1.85, -0.2, P.gold], [-0.45, 2.55, -0.35, P.pink], [0.50, 2.50, 0.35, '#86d8e8'], [-1.1, 1.2, -0.2, P.gold], [1.1, 1.25, 0.25, P.crimson]];
  bSpots.forEach(([bx, by, bz, col], idx) => {
    const bPts = P2.fromDrawing((g) => { D.rect(g, -0.03, 0, 0.06, by); D.ell(g, 0, by, 0.52, 0.62); }, { w: 1.4, h: by + 1.0, name: 'toy-balloon' });
    const bc = makeCard(bPts, { paper: H.paper, seed: 470 + idx, pxPerUnit: 58, back: 'mirror', folds: [], paint: (Px) => {
      Px.fill(P.cream); Px.layer((g) => { g.fillStyle = col; D.ell(g, 0, by, 0.48, 0.58); }, col, { lip: 0.85 });
      Px.draw((g) => { g.fillStyle = '#ffffff'; D.ell(g, -0.14, by + 0.18, 0.10, 0.14); });
      Px.glow((gc) => D.ell(gc, 0, by, 0.32, 0.36));
    } });
    bc.position.set(bx, 0, bz); bCluster.add(bc);
  });
  cart.add(bCluster);
  H.popup(null, null, { node: cart, height: 6.4, x: 0, z: 0.2, yaw: 0.12, order: 2.3 });
  H.glowing(cart); H.lamp(0, 4.2, 1.2, 1.35, 14);
  movers.push((t) => { bCluster.rotation.z = Math.sin(t * 1.8) * 0.07; bCluster.rotation.x = Math.cos(t * 1.4) * 0.05; });
  mark(0, 0.2, 3.4);

  // 5) VARIED HANDCRAFTED FAIRGROUND ATTRACTIONS & ILLUMINATED ENTRANCE MARQUEE ARCH (ZERO Copy-Paste Boxes!)
  // Grand Illuminated Carnival Entrance Arch welcoming guests from the south!
  const archPts = P2.fromDrawing((g) => {
    D.rect(g, -4.4, 0, 1.25, 5.2, 0.10); D.rect(g, 3.15, 0, 1.25, 5.2, 0.10);
    D.rect(g, -4.8, 4.4, 9.6, 1.45, 0.22); D.ell(g, 0, 5.95, 2.4, 1.15);
  }, { w: 10.6, h: 7.8, name: 'carnival-arch' });
  const archH = H.popup(archPts, (Px) => {
    const { box } = Px; const cx = (box.x0 + box.x1) / 2;
    Px.gradient(P.crimson, '#8a2228', 0.35); Px.felt(0.65);
    Px.layer((g) => { g.fillStyle = P.gold; D.rect(g, box.x0 + box.w * 0.12, box.y0 + box.h * 0.62, box.w * 0.76, box.h * 0.16, 0.14); }, P.gold, { lip: 0.85 });
    Px.draw((g) => {
      g.fillStyle = '#fff5cc';
      for (let i = 0; i < 9; i++) D.ell(g, box.x0 + box.w * (0.14 + i * 0.09), box.y0 + box.h * 0.70, 0.18, 0.18);
      D.ell(g, cx, box.y0 + box.h * 0.82, 0.55, 0.55);
    });
    Px.glow((gc) => { for (let i = 0; i < 9; i++) D.ell(gc, box.x0 + box.w * (0.14 + i * 0.09), box.y0 + box.h * 0.70, 0.22, 0.22); D.ell(gc, cx, box.y0 + box.h * 0.82, 0.65, 0.65); });
  }, { x: 0, z: 7.8, yaw: 0, order: 2.1 });
  H.glowing(archH.group); H.lamp(0, 5.2, 8.6, 1.35, 14); mark(0, 7.8, 4.8);

  // 4 Richly Detailed Open-Front Fairground Stalls (Cotton Candy, Ring-Toss, Candy Apples, Fortune Teller)
  buildCraftStall(H, { x: -9.8, z: 5.8, yaw: 0.38, awningA: P.crimson, awningB: P.cream, counter: P.indigo, seed: 480 }); mark(-9.8, 5.8, 3.0);
  buildCraftStall(H, { x: 9.8,  z: 5.8, yaw: -0.38, awningA: P.teal,    awningB: P.cream, counter: P.crimson, seed: 482 }); mark(9.8, 5.8, 3.0);
  buildCraftStall(H, { x: -16.8, z: 4.8, yaw: 0.55, awningA: P.gold,    awningB: P.cream, counter: P.teal, seed: 484 }); mark(-16.8, 4.8, 3.0);
  buildCraftStall(H, { x: 16.8, z: 4.8, yaw: -0.55, awningA: P.pink,    awningB: P.cream, counter: P.indigo, seed: 486 }); mark(16.8, 4.8, 3.0);

  // Vintage Lamp Posts ringing the midway!
  for (const [lx, lz] of [[-6.8, -3.5], [6.8, -3.5], [-6.2, 3.4], [6.2, 3.4], [-11.5, -10.5], [11.2, -10.5]]) {
    buildStreetLamp(H, { x: lx, z: lz, h: 4.4, pole: P.indigo, glow: P.glow }); mark(lx, lz, 1.5);
  }

  // Festive Fairground Visitors (chunky colourful silhouettes strolling the starburst midway!)
  const visitorPts = P2.fromDrawing((g) => { D.rect(g, -0.26, 0, 0.20, 0.75, 0.06); D.rect(g, 0.06, 0, 0.20, 0.75, 0.06); D.rect(g, -0.34, 0.65, 0.68, 0.95, 0.16); D.ell(g, 0, 1.88, 0.28, 0.28); }, { w: 1.0, h: 2.4, name: 'visitor' });
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * 6.283 + 0.18, r = 4.6 + (i % 3) * 2.4;
    const vx = Math.cos(a) * r, vz = 0.8 + Math.sin(a) * r * 0.62, col = gColors[i % gColors.length];
    H.popup(visitorPts, (Px) => { Px.fill(col); Px.draw((g) => { g.fillStyle = '#f2d8bc'; D.ell(g, 0, 1.88, 0.24, 0.24); }); }, { x: vx, z: vz, scale: 0.96 });
  }

  // 6) LUSH FAIRY-LIT TWILIGHT PARK TREES, CYPRESSES & FLOWERBEDS (Craft-Kit Botanicals instead of Dark Blobs!)
  for (const [hx, hz, hw, hh, yaw] of [[-26, -26, 19, 9.6, 0.22], [0, -31, 21, 10.0, 0], [26, -26, 19, 9.6, -0.22], [-31, -4, 16, 8.2, 0.3], [31, -4, 16, 8.2, -0.3]]) {
    buildLayeredSails(H, rnd, { x: hx, z: hz, w: hw, h: hh, col: '#5c4f86', yaw });
  }
  for (let z = -24; z <= 20; z += 4.6) {
    for (let x = -32; x <= 32; x += 4.8) {
      const px = x + (rnd() - 0.5) * 2.8, pz = z + (rnd() - 0.5) * 2.6;
      if (!H.inFrame(px, pz, 0.15) || Math.hypot(px, pz + 2.0) < 19.6) continue;
      if (Math.abs(px) < 6.4 && pz > 6.5) continue; // keep entrance promenade open!
      if (keepOut.some(([kx, kz, kr]) => Math.hypot(px - kx, pz - kz) < kr + 0.4)) continue;
      const u = rnd();
      if (u < 0.38) buildCraftTree(H, rnd, { x: px, z: pz, h: between(6.2, 8.6), crown: '#5c588e', deep: '#34325c', accentA: P.gold, accentB: P.pink, fruit: true });
      else if (u < 0.68) buildCraftCypress(H, rnd, { x: px, z: pz, h: between(7.4, 10.5), leaf: '#38466e', hi: '#7884b4' });
      else buildCraftBush(H, rnd, { x: px, z: pz, w: between(4.2, 5.8), base: '#4c4674', bloomA: P.gold, bloomB: P.pink });
      mark(px, pz, 2.45);
    }
  }

  const life = createLife({ scene: H.scene, camera: H.camera, heroHeight: 3.6, seed: 46, wind: [0.85, 0.3] });
  life.motes({ count: 75, cut: 'disc', colors: ['#ffe485', '#ff98b4', '#86e8f2'], size: [0.06, 0.14], height: [0.6, 9.2], rise: 0.25, glow: 2.3, day: 1, night: 1 });
  life.fallers({ count: 38, cut: 'confetti', colors: [P.crimson, P.gold, P.teal, P.pink], size: [0.12, 0.20], fall: [0.42, 0.72], sway: 0.9 });

  H.onStep((t, dt) => { for (const fn of movers) fn(t); life.update(dt, H.target); });
  H.onRestart(() => life.reset(H.target));
  H.start();
  wireWorldHUD(H, { titleCn: '暮光摩天轮乐园', titleEn: 'Twilight Paper Carnival', sub: '16米维多利亚发光摩天轮 · 开放式旋转木马 · 马戏团与气球花车' });
  return H;
}

// ========================================================================================================
// WORLD 05 [PURE NATURAL MONUMENT CANYON]: 《红岩热气球峡谷》 Monument Canyon & 12 3D Hot-Air Balloons
// Museum-grade Cappadocia / Monument Valley vista (340+ cards!): smooth organic multi-layer sandstone
// natural arch, iconic flat-topped stepped red-rock buttes, lush emerald oasis cottonwood riverbanks
// along turquoise rapids, stargazer oasis teepee camp with glowing campfire, explorer canoe, flowering
// saguaro cacti & 12 true 3D 6-ribbed volumetric patchwork glowing paper hot-air balloons!
// ========================================================================================================
export function bootCanyonWorld() {
  const P = {
    ground: '#dda878', oasis: '#6c8c58', mesaA: '#c9653e', mesaB: '#9e442c', mesaC: '#e3965a',
    river: '#268e98', riverDeep: '#165a6a', crimson: '#d14338', cobalt: '#275888',
    saffron: '#f2b238', teal: '#2c928c', cream: '#faf0da', plum: '#7e4884', ink: '#321810',
  };
  const H = createHarness({
    stock: '#f8efe0', ground: P.ground, mood: 'golden',
    view: { pitch: 40, dist: 79, target: [0, 4.0, -5.2], fov: 27 },
    bounds: { x0: -88, x1: 88, z0: -84, z1: 56 },
    roam: true,
  });
  const { THREE } = H;
  const rnd = P2.rng(505);
  const between = (a, b) => a + rnd() * (b - a);
  const riverX = (z) => -2.2 - z * 0.54 + Math.sin(z * 0.14) * 3.8 + Math.sin(z * 0.22 + 1.1) * 2.0;

  // Dramatic Topographic Terracotta Canyon Floor + Emerald Oasis Riverbanks + Winding Rim Trail!
  H.printGround(({ g, ppu, X, Z, rnd: gr, washes, torn, band, ribbon, drifts }) => {
    washes(['#ce8e5c', '#e4bc8a', '#be7248', '#db9f6c']);
    // Lush emerald-olive oasis meadow hugging the turquoise riverbanks (gorgeous warm-cool contrast!)
    torn(band(riverX, (z) => 7.2 + Math.sin(z * 0.26) * 0.8), P2.rgba(P.oasis, 0.72), 'rgba(244,230,196,0.55)');
    // Golden sandy river shore -> vibrant turquoise canyon rapids -> deep teal channel!
    torn(band(riverX, (z) => 4.3 + Math.sin(z * 0.35) * 0.35), '#f2dec0', 'rgba(255,248,232,0.75)');
    torn(band(riverX, (z) => 3.5 + Math.sin(z * 0.3) * 0.25), P.river, 'rgba(255,248,232,0.62)');
    ribbon(riverX, 2.5, P2.rgba(P.riverDeep, 0.68), undefined, undefined, 0.35);
    // Sparkling whitewater foam rapids along the canyon bends!
    for (let k = 0; k < 240; k++) {
      const z = -66 + gr() * 114, x = riverX(z) + (gr() - 0.5) * 4.4, l = (0.7 + gr() * 1.4) * ppu;
      g.strokeStyle = P2.rgba(P.cream, 0.86); g.lineWidth = 0.13 * ppu;
      g.beginPath(); g.moveTo(X(x) - l / 2, Z(z)); g.quadraticCurveTo(X(x), Z(z) - 0.14 * ppu, X(x) + l / 2, Z(z)); g.stroke();
    }
    // Sweeping topographic sandstone contour rings & canyon floor ripples!
    for (let k = 0; k < 120; k++) {
      const x = -56 + gr() * 112, z = -56 + gr() * 96, l = (2.4 + gr() * 4.6) * ppu;
      g.strokeStyle = P2.rgba('#924628', 0.26); g.lineWidth = 0.18 * ppu;
      g.beginPath(); g.moveTo(X(x) - l / 2, Z(z)); g.quadraticCurveTo(X(x), Z(z) - 0.26 * ppu, X(x) + l / 2, Z(z)); g.stroke();
    }
    drifts((x, y) => { g.fillStyle = P2.rgba('#8c4224', 0.42); g.beginPath(); g.arc(x, y, 2.0, 0, 7); g.fill(); });
  });

  const keepOut = [], movers = [];
  const mark = (x, z, r) => keepOut.push([x, z, r]);

  const paintStrata = (baseCol) => (Px) => {
    const { box } = Px; Px.gradient(P2.shade(baseCol, 0.18), P2.shade(baseCol, -0.22), 0.42); Px.felt(0.75);
    for (let i = 0; i < 7; i++) {
      const col = i % 2 ? P2.shade(baseCol, -0.20) : P2.shade(baseCol, 0.22);
      Px.layer((g) => { g.fillStyle = col; g.fillRect(box.x0 - 0.1, box.y0 + box.h * (0.10 + i * 0.125), box.w + 0.2, box.h * 0.058); }, col, { lip: 0.78, shadow: 0.75 });
    }
    Px.innerShade(P.ink, { alpha: 0.34, blurPx: 9 });
  };

  // 1) SMOOTH ORGANIC SCULPTED 3-LAYER NATURAL RED-ROCK STONE ARCH SPANNING THE RAPIDS (Unobstructed!)
  const archPts = P2.fromDrawing((g) => {
    g.beginPath();
    g.moveTo(-8.2, 0);
    g.bezierCurveTo(-8.0, 5.8, -4.8, 9.4, 0.0, 9.5);
    g.bezierCurveTo(4.8, 9.4, 8.0, 5.8, 8.2, 0);
    g.lineTo(4.4, 0);
    g.bezierCurveTo(4.2, 4.2, 2.6, 6.2, 0.0, 6.3);
    g.bezierCurveTo(-2.6, 6.2, -4.2, 4.2, -4.4, 0);
    g.closePath(); g.fill();
  }, { w: 17.6, h: 10.6, name: 'organic-red-arch' });
  const archNode = layeredCard([
    { pts: archPts, paint: paintStrata(P.mesaB), z: -0.78 },
    { pts: archPts.map(([x, y]) => [x * 0.98, y * 0.99]), paint: paintStrata(P.mesaA), z: 0 },
    { pts: archPts.map(([x, y]) => [x * 0.94, y * 0.96]), paint: paintStrata(P.mesaC), z: 0.78 },
  ], H.cardOpts(riverX(-5.2), -5.2));
  H.popup(null, null, { node: archNode, height: 10.2, x: riverX(-5.2), z: -5.2, yaw: 0.46, order: 2.0 });
  mark(riverX(-5.2), -5.2, 7.2);

  // 2) 12 TRUE 3D VOLUMETRIC 6-RIBBED PATCHWORK HOT-AIR BALLOONS (3 Intersecting Radial Teardrop Gores!)
  const gorePts = P2.fromDrawing((g) => {
    // Lush curved teardrop envelope + woven basket + suspension cables!
    g.beginPath();
    g.moveTo(0, 6.15);
    g.bezierCurveTo(2.45, 6.15, 2.75, 3.85, 1.55, 2.25);
    g.bezierCurveTo(1.12, 1.65, 0.76, 1.35, 0.62, 1.25);
    g.lineTo(-0.62, 1.25);
    g.bezierCurveTo(-0.76, 1.35, -1.12, 1.65, -1.55, 2.25);
    g.bezierCurveTo(-2.75, 3.85, -2.45, 6.15, 0, 6.15);
    g.closePath(); g.fill();
    D.rect(g, -0.50, 0.82, 0.11, 0.52); D.rect(g, 0.39, 0.82, 0.11, 0.52);
    D.rect(g, -0.60, 0.0, 1.20, 0.88, 0.14);
  }, { w: 5.8, h: 6.7, name: 'volumetric-balloon' });

  function buildVolumetricBalloon(x, z, y, sc, colA, colB, colC, seed) {
    const grp = new THREE.Group();
    const scaledPts = gorePts.map(([px, py]) => [px * sc, py * sc]);
    const paintGore = (Px) => {
      const { box } = Px; const cx = (box.x0 + box.x1) / 2;
      Px.gradient(P2.shade(colA, 0.18), P2.shade(colA, -0.18), 0.35); Px.felt(0.60);
      // Rich patchwork bands & diamond pennant belt around the equator!
      Px.layer((g) => { g.fillStyle = colB; g.fillRect(box.x0 - 0.1, box.y0 + box.h * 0.48, box.w + 0.2, box.h * 0.18); g.fillRect(box.x0 - 0.1, box.y0 + box.h * 0.78, box.w + 0.2, box.h * 0.12); }, colB, { lip: 0.90, shadow: 0.85 });
      Px.layer((g) => { g.fillStyle = colC; g.fillRect(box.x0 - 0.1, box.y0 + box.h * 0.35, box.w + 0.2, box.h * 0.08); g.fillRect(box.x0 - 0.1, box.y0 + box.h * 0.69, box.w + 0.2, box.h * 0.07); }, colC, { lip: 0.85 });
      Px.draw((g) => {
        // Decorative diamond harlequin motif along the central equatorial band!
        g.fillStyle = P.cream;
        for (let i = 0; i < 5; i++) {
          const dx = box.x0 + box.w * (0.16 + i * 0.17), dy = box.y0 + box.h * 0.57;
          D.poly(g, [[dx, dy + 0.26 * sc], [dx + 0.22 * sc, dy], [dx, dy - 0.26 * sc], [dx - 0.22 * sc, dy]]);
        }
        // Woven wicker basket & glowing warm amber burner throat!
        g.fillStyle = '#804d28'; g.fillRect(box.x0 + box.w * 0.32, box.y0, box.w * 0.36, box.h * 0.15);
        g.fillStyle = '#ffe082'; D.ell(g, cx, box.y0 + box.h * 0.25, box.w * 0.15, box.h * 0.08);
      });
      Px.glow((gc) => { D.ell(gc, cx, box.y0 + box.h * 0.26, box.w * 0.20, box.h * 0.12); D.ell(gc, cx, box.y0 + box.h * 0.56, box.w * 0.24, box.h * 0.16); });
      Px.innerShade(P.ink, { alpha: 0.26, blurPx: 7 });
    };
    // 3 intersecting planes at 0°, 60°, 120° = lush round 6-ribbed 3D sculptural paper balloon!
    for (let k = 0; k < 3; k++) {
      const c = makeCard(scaledPts, { paper: H.paper, thickness: 0.06, edgeWidth: 0.045, seed: seed * 10 + k, pxPerUnit: 52, back: 'mirror', folds: [], paint: paintGore });
      c.rotation.y = (k * Math.PI) / 3;
      grp.add(c);
    }
    const h = H.popup(null, null, { node: grp, height: 6.7 * sc, x, z, order: 2.5 });
    h.group.position.y = y; H.glowing(grp); H.lamp(x, y + 2.0 * sc, z, 0.85, 13);
    movers.push((t) => { h.group.position.y = y + Math.sin(t * 1.15 + seed) * 0.45; h.group.rotation.y = t * 0.12 + seed; });
  }
  // Poetic Sky-Lanes composition (CLEAR sightline to the red-rock arch + zero near-lens blurry collisions!)
  const bList = [
    [-11.8, -11.5, 6.2, 1.38, P.crimson, P.saffron, P.cream, 1],
    [7.8,  -12.8,  7.4, 1.36, P.cobalt,  P.saffron, P.cream, 2],
    [-2.4, -18.5,  8.6, 1.40, P.saffron, P.teal,    P.cream, 3],
    [-17.8, -2.8,  6.4, 1.24, P.teal,    P.crimson, P.cream, 4],
    [15.8,  -4.2,  5.8, 1.26, P.plum,    P.saffron, P.cream, 5],
    [11.2,   4.8,  5.2, 1.20, P.crimson, P.teal,    P.cream, 6],
    [-12.5,  5.2,  5.0, 1.18, P.cobalt,  P.cream,   P.crimson, 7],
    [19.2, -15.5,  7.8, 1.22, P.saffron, P.crimson, P.cream, 8],
    [-20.5,-15.8,  8.0, 1.22, P.teal,    P.saffron, P.cream, 9],
    [6.8,   -2.4,  5.6, 1.16, '#d96c7e', P.cream,   P.cobalt, 10],
    [-14.5,-20.0,  9.2, 1.18, P.cobalt,  P.saffron, P.cream, 11],
    [14.2, -20.5,  9.0, 1.16, P.crimson, P.cream,   P.teal, 12],
  ];
  for (const [bx, bz, by, sc, cA, cB, cC, sd] of bList) buildVolumetricBalloon(bx, bz, by, sc, cA, cB, cC, sd);

  // 3) DESERT STARGAZER OASIS CAMP (3 Striped Glamping Bell-Tents, Flickering Campfire & Explorer Canoe on Rapids!)
  const tentSpecs = [
    [riverX(2.4) + 7.2, 2.4, 2.1, P.cream, P.crimson, 540],
    [riverX(6.4) + 6.8, 6.4, 1.85, P.cream, P.teal, 544],
    [riverX(-0.8) - 8.2, -0.8, 1.95, P.cream, P.saffron, 548],
  ];
  for (const [tx, tz, tr, tBase, tStripe, sd] of tentSpecs) {
    const tent = prismFold(P2.shape.ngon(8, tr), {
      h: 0.9, roof: 'pyramid', roofH: 2.5, center: true, paper: H.paper, seed: sd, print: H.cardOpts(tx, tz),
      paints: {
        wall: (Px) => { Px.fill(tBase); Px.draw((g) => { g.fillStyle = '#ffd574'; D.rect(g, Px.box.x0 + Px.box.w * 0.25, Px.box.y0, Px.box.w * 0.5, Px.box.h * 0.85, 0.14); }); Px.glow((gc) => D.rect(gc, Px.box.x0 + Px.box.w * 0.25, Px.box.y0, Px.box.w * 0.5, Px.box.h * 0.85, 0.14)); },
        roof: (Px) => { Px.fill(tBase); Px.marks('stripe', { color: tStripe, alpha: 0.85, size: 0.18 }); },
      },
    });
    H.popup(null, null, { node: tent, height: 3.4, x: tx, z: tz, order: 2.0 });
    H.glowing(tent); H.lamp(tx, 1.5, tz, 0.75, 9); mark(tx, tz, 3.0);
  }
  // Glowing Campfire Ring beside the Oasis Tents!
  const firePts = P2.fromDrawing((g) => { D.rect(g, -0.75, 0, 1.50, 0.30, 0.10); D.ell(g, 0, 0.72, 0.52, 0.68); }, { w: 1.9, h: 1.7, name: 'campfire' });
  const fireH = H.popup(firePts, (Px) => {
    Px.fill('#6e4228'); Px.layer((g) => { g.fillStyle = '#f26a2e'; D.ell(g, 0, 0.72, 0.48, 0.62); }, '#f26a2e', { lip: 0.7 });
    Px.draw((g) => { g.fillStyle = '#ffe582'; D.ell(g, 0, 0.62, 0.28, 0.40); }); Px.glow((gc) => D.ell(gc, 0, 0.68, 0.42, 0.52));
  }, { x: riverX(4.4) + 5.0, z: 4.4, cross: true });
  H.glowing(fireH.group); H.lamp(riverX(4.4) + 5.0, 1.2, 4.4, 1.1, 10); mark(riverX(4.4) + 5.0, 4.4, 1.8);

  // Explorer Canoe drifting on the turquoise canyon rapids!
  const raftPts = P2.fromDrawing((g) => { D.poly(g, [[-1.65, 0.52], [1.65, 0.52], [1.15, 0], [-1.15, 0]]); D.rect(g, -0.25, 0.45, 0.50, 0.88, 0.14); D.ell(g, 0, 1.52, 0.26, 0.26); }, { w: 3.7, h: 2.1, name: 'canoe' });
  const raftH = H.popup(raftPts, (Px) => { Px.fill('#a86234'); Px.draw((g) => { g.fillStyle = P.crimson; D.rect(g, -0.25, 0.48, 0.50, 0.82, 0.12); g.fillStyle = '#f2d8bc'; D.ell(g, 0, 1.52, 0.22, 0.22); }); }, { x: riverX(4.8), z: 4.8, yaw: 0.45 });
  movers.push((t) => { raftH.group.position.y = 0.05 + Math.sin(t * 2.2) * 0.06; raftH.group.rotation.z = Math.sin(t * 1.8) * 0.06; });

  // 4) ICONIC MONUMENT VALLEY FLAT-TOPPED STEPPED BUTTES, OASIS COTTONWOOD TREES, SAGUARO CACTI & HOODOO SPIRES!
  function buildSteppedButte(x, z, w, h, yaw, seed) {
    const butteShape = (ww, hh) => [
      [-ww * 0.50, 0], [ww * 0.50, 0], [ww * 0.36, hh * 0.44], [ww * 0.32, hh * 0.48],
      [ww * 0.28, hh * 0.96], [-ww * 0.28, hh * 0.96], [-ww * 0.32, hh * 0.48], [-ww * 0.36, hh * 0.44],
    ];
    const node = layeredCard([
      { pts: P2.roughen(butteShape(w, h), rnd, { amp: 0.06, keepBase: true }), z: -0.65, paint: paintStrata(P.mesaB) },
      { pts: P2.roughen(butteShape(w * 0.84, h * 0.82), rnd, { amp: 0.06, keepBase: true }), z: 0.10, paint: paintStrata(P.mesaA) },
      { pts: P2.roughen(butteShape(w * 0.66, h * 0.56), rnd, { amp: 0.06, keepBase: true }), z: 0.82, paint: paintStrata(P.mesaC) },
    ], H.cardOpts(x, z));
    H.popup(null, null, { node, height: h, x, z, yaw });
    mark(x, z, w * 0.36);
  }
  for (const [mx, mz, mw, mh, yaw, sd] of [
    [-28, -26, 20, 13.5, 0.22, 560], [-5, -32, 22, 14.2, 0.04, 562], [19, -29, 21, 13.6, -0.16, 564],
    [32, -19, 18, 12.2, -0.26, 566], [-23, -10, 15, 10.6, 0.30, 568], [23, -8, 16, 10.8, -0.30, 570],
    [-25, 8, 15, 9.0, 0.28, 572], [25, 8, 15, 9.0, -0.28, 574],
  ]) buildSteppedButte(mx, mz, mw, mh, yaw, sd);

  // Lush Golden-Green Oasis Cottonwood Trees lining the turquoise canyon banks!
  for (const [oz, side] of [[-13.5, -5.8], [-11.0, 5.6], [-1.8, 5.8], [1.2, -5.8], [7.8, -5.6], [9.5, 5.8], [13.2, -5.5]]) {
    const ox = riverX(oz) + side;
    if (keepOut.some(([kx, kz, kr]) => Math.hypot(ox - kx, oz - kz) < kr)) continue;
    buildCraftTree(H, rnd, { x: ox, z: oz, h: between(5.6, 7.6), crown: '#6e9452', deep: '#3f5e36', accentA: P.saffron, accentB: '#eb8d44', fruit: true });
    mark(ox, oz, 2.6);
  }

  // Flowering Saguaro Cacti, Desert Agave Rosettes & Layered Hoodoo Spires across the canyon floor!
  const cactusPts = (h) => P2.fromDrawing((g) => {
    D.rect(g, -0.36, 0, 0.72, h, 0.32);
    D.rect(g, -1.18, h * 0.38, 0.96, 0.48, 0.22); D.rect(g, -1.18, h * 0.38, 0.50, h * 0.38, 0.22);
    D.rect(g, 0.22, h * 0.48, 0.96, 0.48, 0.22); D.rect(g, 0.68, h * 0.48, 0.50, h * 0.36, 0.22);
  }, { w: 2.9, h: h + 0.5, name: 'saguaro' });
  const agavePts = P2.fromDrawing((g) => {
    for (let i = -3; i <= 3; i++) {
      const a = i * 0.36;
      D.poly(g, [[i * 0.16 - 0.14, 0], [i * 0.16 + 0.14, 0], [Math.sin(a) * 1.65, 1.75 - Math.abs(i) * 0.18]]);
    }
  }, { w: 3.8, h: 2.2, name: 'agave' });

  for (let z = -22; z <= 20; z += 4.6) {
    for (let x = -30; x <= 30; x += 5.0) {
      const px = x + (rnd() - 0.5) * 3.0, pz = z + (rnd() - 0.5) * 2.8;
      if (!H.inFrame(px, pz, 0.15) || Math.abs(px - riverX(pz)) < 4.6) continue;
      if (keepOut.some(([kx, kz, kr]) => Math.hypot(px - kx, pz - kz) < kr + 0.4)) continue;
      const u = rnd();
      if (u < 0.42) {
        H.popup(cactusPts(between(3.4, 5.2)), (Px) => { Px.gradient('#588a50', '#345c36', 0.35); Px.felt(0.75); Px.marks('stripe', { color: '#203824', alpha: 0.38, size: 0.12 }); Px.marks('dot', { color: P.saffron, alpha: 0.90, size: 0.06 }); }, { x: px, z: pz, cross: true });
      } else if (u < 0.72) {
        H.popup(agavePts, (Px) => { Px.gradient('#789c68', '#466a4e', 0.35); Px.felt(0.75); Px.marks('dot', { color: P.saffron, alpha: 0.7, size: 0.05 }); }, { x: px, z: pz, cross: 'half' });
      } else {
        buildCraftBush(H, rnd, { x: px, z: pz, w: between(3.6, 5.2), base: '#7d8a52', bloomA: P.saffron, bloomB: '#e87846' });
      }
      mark(px, pz, 2.5);
    }
  }

  const life = createLife({ scene: H.scene, camera: H.camera, heroHeight: 3.6, seed: 52, wind: [0.94, 0.24] });
  life.motes({ count: 60, cut: 'disc', colors: ['#ffe8a2', '#ffad58'], size: [0.06, 0.13], height: [0.5, 8.2], rise: 0.22, glow: 2.2, day: 1, night: 1 });
  life.flock({ size: 6, every: 14, cross: 11, height: 3.6, wing: 0.38, colors: ['#523224', P.cream] });

  H.onStep((t, dt) => { for (const fn of movers) fn(t); life.update(dt, H.target); });
  H.onRestart(() => life.reset(H.target));
  H.start();
  wireWorldHUD(H, { titleCn: '红岩热气球峡谷', titleEn: 'Monument Balloon Canyon', sub: '三层天然红岩石拱 · 阶梯方山 · 绿洲营地与12只3D立体热气球' });
  return H;
}

// ========================================================================================================
// WORLD 06 [SUN-DRENCHED SEASIDE HARBOR TOWN]: 《蔚蓝海岸小镇》 Azure Coast Harbor Town
// Museum-grade coastal paradise (380+ cards!): curving turquoise Mediterranean bay & golden surf cove,
// lush hillside olive/lemon terraces, towering red-and-cream striped lighthouse with rotating beacon,
// 10 Cinque-Terre pastel cliffside row-houses with shutters & flower-boxes, prominent Santorini blue-dome
// chapel with bell-arch, open timber harbor pier with docked fishing trawler, offshore rocky sea-stack
// islet & red harbor buoy, 8 bobbing striped sailboats, vibrant beach parasols & beached dinghy,
// waterfront cafés, harbour pennant banner, townspeople, bougainvillea & circling seagulls!
// ========================================================================================================
export function bootSeasideWorld() {
  const P = {
    ground: '#d4caa8', grass: '#92a874', grassDeep: '#768f5c',
    cobble: '#efe6d0', plaza: '#e4cca4', sand: '#f3dfb4', wetSand: '#d9be8c',
    sea: '#2e93a8', seaDeep: '#1a5f7d', seaShallow: '#68c4c6', foam: '#faf7ef',
    quay: '#cfc2a6', red: '#cf4838', cobalt: '#285a8f', lemon: '#f2c144',
    peach: '#eba074', mint: '#74b39b', sky: '#7aa6cc', coral: '#e06b58',
    cream: '#faf4e6', boug: '#de4d7a', olive: '#4b7d54', cypress: '#326448',
    wood: '#94623c', glow: '#ffd26e', ink: '#261f22',
  };
  const COAST_LIGHT = {
    key: '#ffe5ba', ki: 3.30, dir: [-0.76, 0.86, 0.54],
    fill: '#cfe4f4', fi: 0.96, sky: '#edf5fc', skyG: '#b4a58b', si: 0.54,
    leak: '#52687e', wrap: 0.31, glow: 0.68, lamp: 1.5,
    post: { exposure: 0.86, tint: [1.01, 1.0, 1.01], saturation: 1.08, contrast: 1.17, haze: '#c4dce8', hazeStart: 38, hazeEnd: 106, hazeAmount: 0.26, vignette: 0.05, vignetteColor: '#1a2e44', shadowTint: '#284360' },
  };
  const H = createHarness({
    stock: '#faf5ea', ground: P.ground, mood: 'coast', moods: { ...MOODS, coast: COAST_LIGHT },
    view: { pitch: 43, dist: 79, target: [2.8, 1.8, -3.5], fov: 27 },
    bounds: { x0: -86, x1: 86, z0: -82, z1: 56 },
    roam: true,
  });
  const rnd = P2.rng(606);
  const between = (a, b) => a + rnd() * (b - a);

  // Curving Coastline: lush Mediterranean hillside & pastel town on the left, sparkling turquoise sea on the right!
  const coastX = (z) => 3.6 - z * 0.48 + Math.sin(z * 0.13 + 0.5) * 3.4 + Math.sin(z * 0.23 - 0.8) * 1.7;
  const promX = (z) => coastX(z) - 4.4;

  H.printGround(({ g, ppu, X, Z, rnd: gr, washes, torn, band, ribbon, drifts }) => {
    washes(['#cfd4b4', '#ddd8bc', '#c8cfb0', '#e2d8be']);

    // Lush Mediterranean coastal hillside meadow behind the town (creates rich green contrast under pastel houses!)
    const hillPoly = [[-86, -82], [-86, 56]];
    for (let z = 56; z >= -82; z -= 1.6) hillPoly.push([coastX(z) - 8.6 + Math.sin(z * 0.25) * 1.2, z]);
    torn(hillPoly, P.grass, 'rgba(248,244,230,0.68)');
    const hillUpper = [[-86, -82], [-86, 56]];
    for (let z = 56; z >= -82; z -= 1.8) hillUpper.push([coastX(z) - 18.0 + Math.cos(z * 0.19) * 1.8, z]);
    torn(hillUpper, P2.rgba(P.grassDeep, 0.58), 'rgba(255,250,238,0.45)');

    // Full ocean polygon covering everything east of coastX(z) all the way past the right/bottom edges!
    const seaPoly = (dx) => {
      const pts = [];
      for (let z = -82; z <= 58; z += 1.2) pts.push([coastX(z) + dx, z]);
      pts.push([94, 58], [94, -82]);
      return pts;
    };
    // Warm golden sand cove & tide edge
    torn(seaPoly(-3.0), P.sand, 'rgba(255,250,238,0.78)');
    torn(seaPoly(-0.6), P.wetSand, 'rgba(255,250,240,0.68)');
    // Sparkling shallow aqua surf -> main turquoise bay -> deep sapphire offshore!
    torn(seaPoly(0.4), P.seaShallow, 'rgba(252,250,244,0.92)');
    torn(seaPoly(2.5), P.sea, 'rgba(246,252,250,0.62)');
    torn(seaPoly(10.2), P2.rgba(P.seaDeep, 0.78), 'rgba(0,0,0,0)');

    // Crisp Stone Harbor Quay Promenade & Sunlit Terracotta Town Plaza along the waterfront!
    const quayPoly = [];
    for (let z = -34; z <= 5.5; z += 1.0) quayPoly.push([coastX(z) - 9.8, z]);
    for (let z = 5.5; z >= -34; z -= 1.0) quayPoly.push([coastX(z) + 0.6, z]);
    torn(quayPoly, P.cobble, 'rgba(255,250,240,0.88)');
    // Warm terracotta sunlit plaza square in front of the harbor pier
    const pZ = -3.8, pX = coastX(pZ) - 4.4;
    torn(circlePts(4.2, 24).map(([dx, dz]) => [pX + dx * 0.85, pZ + dz * 1.15]), P.plaza, 'rgba(255,250,238,0.85)');
    // Decorative compass-rose mosaic printed right on the harbor plaza!
    g.save(); g.translate(X(pX), Z(pZ));
    g.strokeStyle = P2.rgba(P.cobalt, 0.36); g.lineWidth = 0.14 * ppu;
    g.beginPath(); g.arc(0, 0, 1.8 * ppu, 0, Math.PI * 2); g.stroke();
    g.beginPath(); g.arc(0, 0, 1.15 * ppu, 0, Math.PI * 2); g.stroke();
    for (let a = 0; a < 8; a++) {
      const ang = (a / 8) * Math.PI * 2;
      g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(ang) * 1.8 * ppu, Math.sin(ang) * 1.8 * ppu); g.stroke();
    }
    g.restore();

    // Stone quay seawall coping & upper village cobblestone lane
    ribbon((z) => coastX(z) + 0.25, 0.95, P.quay, -34, 5.5, 0.05);
    torn(band((z) => promX(z) - 9.8, (z) => 1.7 + Math.sin(z * 0.38) * 0.14), P.cobble, 'rgba(255,250,240,0.78)');

    // Sparkling white foam surf curls & wave slivers across the turquoise bay!
    for (let k = 0; k < 340; k++) {
      const z = -68 + gr() * 118;
      const sx = coastX(z) + 1.2 + gr() * 48;
      const l = (0.85 + gr() * 1.8) * ppu;
      const isFoam = sx < coastX(z) + 4.8 || k % 3 !== 0;
      g.strokeStyle = isFoam ? P2.rgba(P.foam, 0.84) : P2.rgba(P.seaDeep, 0.68);
      g.lineWidth = (isFoam ? 0.13 : 0.10) * ppu;
      g.beginPath(); g.moveTo(X(sx) - l / 2, Z(z)); g.quadraticCurveTo(X(sx), Z(z) - 0.15 * ppu, X(sx) + l / 2, Z(z)); g.stroke();
    }
    // Delicate striped beach towels & picnic blankets on the golden sandy cove
    for (const [tx, tz, ang, col] of [
      [coastX(7.0) - 2.3, 7.0, 0.22, P.coral],
      [coastX(9.6) - 2.6, 9.6, -0.20, P.cobalt],
      [coastX(12.2) - 2.4, 12.2, 0.18, P.lemon],
      [coastX(14.8) - 2.8, 14.8, -0.28, P.mint],
    ]) {
      g.save(); g.translate(X(tx), Z(tz)); g.rotate(ang);
      g.fillStyle = P2.rgba(col, 0.90); g.fillRect(-0.88 * ppu, -0.52 * ppu, 1.76 * ppu, 1.04 * ppu);
      g.fillStyle = P2.rgba(P.cream, 0.92); g.fillRect(-0.88 * ppu, -0.16 * ppu, 1.76 * ppu, 0.32 * ppu);
      g.restore();
    }
    drifts((x, y) => {
      g.fillStyle = gr() < 0.5 ? P2.rgba(P.boug, 0.72) : P2.rgba(P.lemon, 0.72);
      g.beginPath(); g.arc(x, y, 2.0, 0, 7); g.fill();
    });
  });

  const keepOut = [], movers = [], chimneys = [];
  const mark = (x, z, r) => keepOut.push([x, z, r]);
  const isSea = (x, z, margin = 0) => x > coastX(z) - margin;

  // 1) ICONIC CENTERPIECE: RED-AND-CREAM STRIPED COASTAL LIGHTHOUSE ON ROCKY HEADLAND (with Live Rotating Beacon!)
  const lhZ = -13.8, lhX = coastX(lhZ) + 2.0;
  const lhBase = prismFold(P2.shape.ngon(10, 2.65), {
    h: 9.0, roof: 'flat', center: true, paper: H.paper, seed: 610, print: H.cardOpts(lhX, lhZ, 1.12),
    paints: {
      wall: (Px) => {
        const { box } = Px; Px.gradient(P.cream, '#e5d8c0', 0.3); Px.felt(0.7);
        for (const f of [0.16, 0.48, 0.78]) {
          Px.layer((g) => { g.fillStyle = P.red; g.fillRect(box.x0 - 0.1, box.y0 + box.h * f, box.w + 0.2, box.h * 0.16); }, P.red, { lip: 0.85, shadow: 0.8 });
        }
        const cx = (box.x0 + box.x1) / 2;
        Px.draw((g) => {
          g.fillStyle = P.cobalt; D.rect(g, cx - box.w * 0.20, box.y0, box.w * 0.40, box.h * 0.15, 0.12);
          g.fillStyle = P.glow; D.rect(g, cx - box.w * 0.14, box.y0 + box.h * 0.36, box.w * 0.28, box.h * 0.10, 0.04);
          D.rect(g, cx - box.w * 0.14, box.y0 + box.h * 0.66, box.w * 0.28, box.h * 0.10, 0.04);
        });
        Px.glow((gc) => { D.rect(gc, cx - box.w * 0.14, box.y0 + box.h * 0.36, box.w * 0.28, box.h * 0.10, 0.04); D.rect(gc, cx - box.w * 0.14, box.y0 + box.h * 0.66, box.w * 0.28, box.h * 0.10, 0.04); });
      },
      roof: (Px) => { Px.fill(P.cobalt); Px.marks('rivet', { color: P.cream, alpha: 0.65, size: 0.14 }); },
    },
  });
  const cupola = prismFold(P2.shape.ngon(8, 1.6), {
    h: 2.2, roof: 'pyramid', roofH: 2.0, center: true, paper: H.paper, seed: 615,
    paints: {
      wall: (Px) => {
        const { box } = Px; Px.fill('#fff4be');
        Px.layer((g) => { g.fillStyle = P.cobalt; g.fillRect(box.x0, box.y0, box.w, box.h * 0.16); g.fillRect(box.x0, box.y1 - box.h * 0.14, box.w, box.h * 0.14); g.fillRect(box.x0, box.y0, box.w * 0.10, box.h); }, P.cobalt, { lip: 0.7 });
        Px.glow((gc) => gc.fillRect(box.x0 + box.w * 0.12, box.y0 + box.h * 0.18, box.w * 0.76, box.h * 0.66));
      },
      roof: (Px) => { Px.gradient(P.red, '#8c2820', 0.3); P2.scallopTiles(Px, Px.box, { color: P.red, rows: 4 }); },
    },
  });
  H.popup(null, null, { node: lhBase, height: 9.2, x: lhX, z: lhZ, order: 2.0 });
  H.popup(null, null, { node: cupola, height: 4.2, parent: lhBase.userData.top, x: 0, z: 0, order: 3.0 });
  H.glowing(lhBase); H.glowing(cupola); H.lamp(lhX, 10.6, lhZ, 1.6, 19);
  movers.push((t) => { cupola.rotation.y = t * 0.78; });
  mark(lhX, lhZ, 5.2);

  // 2) PROMINENT SANTORINI-STYLE BLUE-DOME CLIFFSIDE CHAPEL (Unobstructed on Upper Sea-View Bluff + Bell Arch!)
  const chZ = -19.8, chX = coastX(chZ) - 8.2;
  const chapel = prismFold(P2.shape.ngon(8, 3.2), {
    h: 4.4, roof: 'flat', center: true, paper: H.paper, seed: 660, print: H.cardOpts(chX, chZ),
    paints: {
      wall: (Px) => {
        const { box } = Px; Px.gradient('#fdf9f0', '#e6dfd0', 0.35); Px.felt(0.65);
        const cx = (box.x0 + box.x1) / 2;
        Px.layer((g) => { g.fillStyle = P.cobalt; g.fillRect(box.x0 - 0.1, box.y1 - box.h * 0.10, box.w + 0.2, box.h * 0.10); }, P.cobalt, { lip: 0.75 });
        Px.draw((g) => { g.fillStyle = P.cobalt; D.rect(g, cx - box.w * 0.22, box.y0, box.w * 0.44, box.h * 0.48, 0.22); g.fillStyle = P.glow; D.ell(g, cx, box.y0 + box.h * 0.68, box.w * 0.17, box.h * 0.12); });
        Px.glow((gc) => D.ell(gc, cx, box.y0 + box.h * 0.68, box.w * 0.19, box.h * 0.14));
      },
      roof: (Px) => Px.fill('#faf4e6'),
    },
  });
  H.popup(null, null, { node: chapel, height: 4.6, x: chX, z: chZ, order: 2.2 });
  H.dome(0, 0, { r: 2.95, h: 3.1, n: 6, parent: chapel.userData.top, order: 3.0, paint: (Px) => { Px.gradient('#3478b5', '#1a4472', 0.35); Px.marks('scale', { color: '#143054', alpha: 0.34, size: 0.14, light: '#a2d4f8' }); } });
  H.glowing(chapel); mark(chX, chZ, 5.4);

  // 3) TWO TIERS OF 10 COLOURFUL CINQUE-TERRE / AMALFI PASTEL SEASIDE ROW-HOUSES (Generous spacing + varied heights!)
  const townHouses = [
    // Front Harbor Promenade Row (facing the turquoise sea, with clean walkway breathing room behind stalls)
    [coastX(-12.2) - 8.0, -12.2, 0.34, 4.6, 3.6, 4.0, 2.0, P.peach,  P.red,    P.cobalt, 620],
    [coastX(-7.4)  - 7.8, -7.4,  0.30, 4.8, 3.6, 4.8, 2.1, P.lemon,  P.coral,  P.olive,  625],
    [coastX(-2.4)  - 8.0, -2.4,  0.28, 4.6, 3.5, 3.7, 1.9, P.mint,   P.red,    P.cobalt, 630],
    [coastX(2.4)   - 8.2,  2.4,  0.32, 4.9, 3.6, 4.3, 2.1, P.coral,  P.cobalt, P.cream,  635],
    [coastX(7.2)   - 8.6,  7.2,  0.34, 4.6, 3.5, 3.5, 1.9, P.cream,  P.olive,  P.coral,  638],
    // Upper Hillside Terraced Row (staggered behind & higher along the sunlit cliffside!)
    [coastX(-14.6) - 16.0,-14.6, 0.24, 5.0, 3.8, 4.6, 2.1, P.lemon,  P.cobalt, P.cream,  640],
    [coastX(-9.2)  - 16.2, -9.2, 0.26, 5.2, 3.8, 4.2, 2.1, P.sky,    P.red,    P.cream,  643],
    [coastX(-3.6)  - 16.5, -3.6, 0.28, 5.0, 3.6, 3.9, 2.0, P.cream,  P.cobalt, P.coral,  645],
    [coastX(2.2)   - 16.4,  2.2, 0.30, 4.8, 3.6, 3.8, 2.0, P.peach,  P.olive,  P.cobalt, 650],
    // Coastal Stone Windmill / Watch-Cottage on the Northern Cliff behind the Lighthouse!
    [coastX(-22.5) - 2.0, -22.5, 0.20, 4.6, 3.6, 3.6, 2.0, P.peach,  P.red,    P.cobalt, 655],
  ];
  for (const [hx, hz, yaw, w, d, wh, rh, wall, roof, shut, sd] of townHouses) {
    const h = buildCraftHouse(H, { x: hx, z: hz, yaw, w, d, wallH: wh, roofH: rh, wall, roof, shutter: shut, trim: P.wood, seed: sd });
    if (h.chimneyTop) chimneys.push(h.chimneyTop);
    mark(hx, hz, 3.9);
  }

  // 4) OPEN TIMBER HARBOR PIER + DOCKED FISHING TRAWLER + WATERFRONT CAFÉ & GELATO STALLS!
  const pierZ = -3.8, pierX = coastX(pierZ) + 5.2;
  const pier = platform({
    w: 10.2, d: 3.4, h: 0.98, paper: H.paper, seed: 670, print: H.cardOpts(pierX, pierZ),
    paints: {
      face: (Px) => { Px.gradient(P.wood, '#5c3a22', 0.3); Px.felt(0.7); Px.marks('stripe', { color: '#3b2414', alpha: 0.45, size: 0.16 }); },
      deck: (Px) => { Px.gradient('#ba8454', P.wood, 0.3); Px.felt(0.75); Px.marks('stripe', { color: '#5c3a22', alpha: 0.40, size: 0.12 }); },
      support: (Px) => Px.fill('#5c3a22'),
    },
  });
  H.popup(null, null, { node: pier, height: 1.0, x: pierX, z: pierZ, yaw: 0.18, order: 1.8 });
  mark(pierX, pierZ, 4.8);

  // Handcrafted Painted Harbor Fishing Trawler docked beside the pier (with wheelhouse, life-ring & steam puff!)
  const trawlerX = pierX + 2.2, trawlerZ = pierZ + 3.6;
  const trawlerPts = P2.fromDrawing((g) => {
    D.poly(g, [[-2.4, 0.95], [2.4, 0.95], [1.85, 0.0], [-1.95, 0.0]]);
    D.rect(g, -1.2, 0.90, 1.75, 1.35, 0.12);
    D.rect(g, -0.55, 2.20, 0.46, 0.95, 0.08); // smokestack
    D.rect(g, 0.85, 0.92, 0.14, 1.95, 0.04);  // mast
  }, { w: 5.4, h: 3.5, name: 'trawler' });
  const trawlerH = H.popup(trawlerPts, (Px) => {
    const { box } = Px; Px.gradient(P.cream, '#e5d8c0', 0.3); Px.felt(0.65);
    Px.layer((g) => { g.fillStyle = P.cobalt; g.fillRect(box.x0 - 0.1, box.y0, box.w + 0.2, box.h * 0.28); g.fillStyle = P.red; g.fillRect(box.x0 - 0.1, box.y0 + box.h * 0.22, box.w + 0.2, box.h * 0.07); }, P.cobalt, { lip: 0.85 });
    Px.layer((g) => { g.fillStyle = P.red; g.fillRect(box.x0 + box.w * 0.36, box.y0 + box.h * 0.66, box.w * 0.14, box.h * 0.26); }, P.red, { lip: 0.8 });
    Px.draw((g) => {
      g.fillStyle = P.glow; D.rect(g, box.x0 + box.w * 0.30, box.y0 + box.h * 0.40, box.w * 0.22, box.h * 0.16, 0.05);
      g.fillStyle = P.coral; D.ell(g, box.x0 + box.w * 0.64, box.y0 + box.h * 0.26, 0.24, 0.24);
      g.fillStyle = P.cream; D.ell(g, box.x0 + box.w * 0.64, box.y0 + box.h * 0.26, 0.11, 0.11);
    });
    Px.glow((gc) => D.rect(gc, box.x0 + box.w * 0.30, box.y0 + box.h * 0.40, box.w * 0.22, box.h * 0.16, 0.05));
    Px.innerShade(P.ink, { alpha: 0.30, blurPx: 6 });
  }, { x: trawlerX, z: trawlerZ, yaw: -0.22, order: 2.0 });
  H.glowing(trawlerH.group);
  movers.push((t) => { trawlerH.group.position.y = 0.06 + Math.sin(t * 1.5 + 1.2) * 0.06; trawlerH.group.rotation.z = Math.sin(t * 1.1 + 1.2) * 0.04; });

  // Waterfront Café, Gelato & Fish Market Stalls along the quay (spaced cleanly away from house facades!)
  buildCraftStall(H, { x: coastX(-7.8) - 2.3, z: -7.8, yaw: 0.34, awningA: P.cobalt, awningB: P.cream, counter: P.coral, seed: 675 }); mark(coastX(-7.8) - 2.3, -7.8, 2.7);
  buildCraftStall(H, { x: coastX(0.8)  - 2.4, z:  0.8, yaw: 0.38, awningA: P.lemon,  awningB: P.cream, counter: P.cobalt, seed: 678 }); mark(coastX(0.8) - 2.4, 0.8, 2.7);
  buildCraftStall(H, { x: coastX(4.8)  - 3.4, z:  4.8, yaw: 0.35, awningA: P.coral,  awningB: P.cream, counter: P.mint, seed: 680 }); mark(coastX(4.8) - 3.4, 4.8, 2.7);

  // Harbor Streetlamps along the promenade & pier tip
  for (const [lx, lz] of [
    [coastX(-10.2) - 1.4, -10.2], [coastX(-5.2) - 1.5, -5.2],
    [coastX(-1.4) - 1.5, -1.4],   [coastX(3.2) - 1.8, 3.2],
    [pierX + 4.3, pierZ + 0.6],   [pierX + 0.2, pierZ - 1.3],
  ]) {
    buildStreetLamp(H, { x: lx, z: lz, h: 3.9, pole: P.cobalt, glow: P.glow }); mark(lx, lz, 1.3);
  }

  // 5) OFFSHORE ROCKY LIMESTONE SEA-STACK ISLET + BOBBING RED HARBOR BUOY + FLEET OF 7 STRIPED SAILBOATS!
  const isletZ = -9.5, isletX = coastX(isletZ) + 21.5;
  buildLayeredSails(H, rnd, { x: isletX, z: isletZ, w: 9.8, h: 5.8, n: 3, col: '#b8aa90', crest: P.cream, yaw: -0.25, lobes: 3 });
  buildCraftCypress(H, rnd, { x: isletX - 1.2, z: isletZ + 0.8, h: 5.4, leaf: P.cypress, hi: '#6a9c72' });
  // Bobbing red-and-white striped harbor channel buoy!
  const buoyPts = P2.fromDrawing((g) => { D.poly(g, [[-0.75, 0], [0.75, 0], [0.42, 1.45], [-0.42, 1.45]]); D.ell(g, 0, 1.65, 0.26, 0.26); }, { w: 1.9, h: 2.2, name: 'buoy' });
  const buoyH = H.popup(buoyPts, (Px) => {
    const { box } = Px; Px.fill(P.red);
    Px.layer((g) => { g.fillStyle = P.cream; g.fillRect(box.x0, box.y0 + box.h * 0.35, box.w, box.h * 0.22); }, P.cream, { lip: 0.7 });
    Px.draw((g) => { g.fillStyle = P.glow; D.ell(g, (box.x0 + box.x1) / 2, box.y0 + box.h * 0.78, 0.22, 0.22); });
    Px.glow((gc) => D.ell(gc, (box.x0 + box.x1) / 2, box.y0 + box.h * 0.78, 0.26, 0.26));
  }, { x: coastX(-1.0) + 12.2, z: -1.0, cross: true });
  H.glowing(buoyH.group);
  movers.push((t) => { buoyH.group.position.y = 0.04 + Math.sin(t * 2.1) * 0.08; buoyH.group.rotation.z = Math.sin(t * 1.7) * 0.09; });

  function buildSailboat(x, z, yaw, sc, hullCol, sailCol, seed) {
    const pts = P2.fromDrawing((g) => {
      D.poly(g, [[-1.9, 0.62], [1.9, 0.62], [1.32, 0.0], [-1.32, 0.0]]);
      D.rect(g, -0.09, 0.58, 0.18, 3.05, 0.04);
      D.poly(g, [[0.06, 0.84], [0.06, 3.55], [1.68, 1.02]]);
      D.poly(g, [[-0.06, 0.96], [-0.06, 2.95], [-1.28, 1.15]]);
    }, { w: 4.3, h: 3.9, name: 'sailboat' }).map(([px, py]) => [px * sc, py * sc]);
    const h = H.popup(pts, (Px) => {
      const { box } = Px; Px.gradient(P.cream, '#e5d8c0', 0.3); Px.felt(0.65);
      Px.marks('stripe', { color: sailCol, alpha: 0.78, size: 0.10 });
      Px.layer((g) => { g.fillStyle = hullCol; g.fillRect(box.x0 - 0.1, box.y0, box.w + 0.2, box.h * 0.20); g.fillStyle = P.cream; g.fillRect(box.x0 - 0.1, box.y0 + box.h * 0.11, box.w + 0.2, box.h * 0.035); }, hullCol, { lip: 0.85 });
      Px.innerShade(P.ink, { alpha: 0.30, blurPx: 6 });
    }, { x, z, yaw, order: 1.7 });
    movers.push((t) => { h.group.position.y = 0.05 + Math.sin(t * 1.6 + seed) * 0.06; h.group.rotation.z = Math.sin(t * 1.2 + seed) * 0.055; });
  }
  for (const [bx, bz, yaw, sc, hCol, sCol, sd] of [
    [coastX(2.4)   + 11.2,  2.4, -0.32, 1.32, P.cobalt,  P.red,    681],
    [coastX(-8.5)  + 10.2, -8.5,  0.28, 1.20, P.red,     P.cobalt, 682],
    [coastX(7.8)   + 14.5,  7.8, -0.22, 1.36, '#267876', P.lemon,  683],
    [coastX(-1.8)  + 19.5, -1.8,  0.38, 1.26, P.coral,   P.cobalt, 684],
    [coastX(-16.2) + 12.8,-16.2, -0.30, 1.10, P.cobalt,  P.lemon,  685],
    [coastX(12.6)  + 8.2,  12.6,  0.25, 1.15, P.red,     P.coral,  686],
    [coastX(4.0)   + 22.8,  4.0, -0.18, 1.22, P.cobalt,  P.red,    687],
  ]) buildSailboat(bx, bz, yaw, sc, hCol, sCol, sd);

  // 6) VIBRANT STRIPED BEACH PARASOLS + BEACHED WOODEN DINGHY + STROLLING TOWNSPEOPLE!
  const paraPts = P2.fromDrawing((g) => { D.rect(g, -0.09, 0, 0.18, 1.95); D.ell(g, 0, 1.98, 1.48, 0.62); }, { w: 3.3, h: 2.8, name: 'parasol' });
  for (const [px, pz, colA, colB] of [
    [coastX(6.4)  - 2.2,  6.4, P.coral,  P.cream],
    [coastX(9.0)  - 2.4,  9.0, P.cobalt, P.cream],
    [coastX(11.6) - 2.2, 11.6, P.red,    P.lemon],
    [coastX(14.2) - 2.5, 14.2, P.mint,   P.cream],
  ]) {
    H.popup(paraPts, (Px) => {
      const { box } = Px; Px.fill(colA);
      Px.marks('stripe', { color: colB, alpha: 0.90, size: 0.22 });
      Px.layer((g) => { g.fillStyle = P.wood; g.fillRect((box.x0 + box.x1) / 2 - 0.10, box.y0, 0.20, box.h * 0.62); }, P.wood, { lip: 0.5 });
      Px.innerShade(P.ink, { alpha: 0.26, blurPx: 5 });
    }, { x: px, z: pz, cross: true });
    mark(px, pz, 1.9);
  }
  // Wooden rowboat pulled up onto the golden sand!
  const dinghyPts = P2.fromDrawing((g) => { D.poly(g, [[-1.3, 0.58], [1.3, 0.58], [0.95, 0], [-0.95, 0]]); }, { w: 2.9, h: 0.9, name: 'dinghy' });
  H.popup(dinghyPts, (Px) => { Px.fill(P.cobalt); Px.layer((g) => { g.fillStyle = P.cream; g.fillRect(-1.4, 0.36, 2.8, 0.18); }, P.cream, { lip: 0.7 }); }, { x: coastX(7.6) - 0.8, z: 7.6, yaw: 0.55 });

  const personPts = P2.fromDrawing((g) => { D.rect(g, -0.24, 0, 0.18, 0.72, 0.06); D.rect(g, 0.06, 0, 0.18, 0.72, 0.06); D.rect(g, -0.32, 0.64, 0.64, 0.90, 0.16); D.ell(g, 0, 1.80, 0.26, 0.26); }, { w: 0.95, h: 2.25, name: 'stroller' });
  const pCols = [P.cobalt, P.coral, P.lemon, P.mint, P.red];
  const peopleSpots = [
    [coastX(-9.2) - 2.6, -9.2], [coastX(-6.0) - 3.6, -6.0], [coastX(-4.0) - 4.4, -4.0],
    [coastX(-2.2) - 3.2, -2.2], [coastX(-0.2) - 3.8, -0.2], [coastX(2.4) - 2.8, 2.4],
    [coastX(5.2) - 2.2, 5.2],   [coastX(8.0) - 3.2, 8.0],   [pierX + 3.4, pierZ - 0.5],
    [pierX - 0.8, pierZ + 0.4], [coastX(-4.8) - 12.2, -4.8], [coastX(-10.5) - 11.8, -10.5],
  ];
  peopleSpots.forEach(([px, pz], i) => {
    H.popup(personPts, (Px) => { Px.fill(pCols[i % pCols.length]); Px.draw((g) => { g.fillStyle = '#f2d8bc'; D.ell(g, 0, 1.80, 0.22, 0.22); }); }, { x: px, z: pz, scale: 0.94 });
  });

  // 7) SUNLIT COASTAL LIMESTONE CLIFF SAILS, LEMON & OLIVE GROVES, CYPRESSES & BOUGAINVILLEA BUSHES (350+ cards!)
  for (const [cx, cz, cw, ch, yaw] of [
    [-28, -28, 19, 10.8, 0.24], [-8, -32, 20, 11.2, 0.08], [12, -31, 18, 10.2, -0.14],
    [-33, -10, 16, 9.0, 0.32],  [-30, 8, 16, 8.2, 0.28],
  ]) {
    buildLayeredSails(H, rnd, { x: cx, z: cz, w: cw, h: ch, col: '#c7b89e', crest: P.cream, yaw }); mark(cx, cz, cw * 0.38);
  }
  for (let z = -28; z <= 22; z += 4.1) {
    for (let x = -34; x <= 18; x += 4.4) {
      const px = x + (rnd() - 0.5) * 2.8, pz = z + (rnd() - 0.5) * 2.6;
      if (!H.inFrame(px, pz, 0.16) || isSea(px, pz, 2.8)) continue;
      if (keepOut.some(([kx, kz, kr]) => Math.hypot(px - kx, pz - kz) < kr + 0.35)) continue;
      const u = rnd();
      if (u < 0.36) buildCraftTree(H, rnd, { x: px, z: pz, h: between(6.0, 8.2), crown: P.olive, deep: '#2b4f37', accentA: P.lemon, accentB: '#f28a36', fruit: true });
      else if (u < 0.62) buildCraftCypress(H, rnd, { x: px, z: pz, h: between(7.2, 10.4), leaf: P.cypress, hi: '#6a9c72' });
      else buildCraftBush(H, rnd, { x: px, z: pz, w: between(3.8, 5.5), base: P.olive, bloomA: P.boug, bloomB: P.lemon });
      mark(px, pz, 2.35);
    }
  }
  // Macro-blurred foreground corner bougainvillea & lemon tree framing!
  buildCraftTree(H, rnd, { x: -20, z: 18, h: 8.8, crown: P.olive, accentA: P.lemon, accentB: P.boug });
  buildCraftBush(H, rnd, { x: -11, z: 20, w: 6.0, base: P.olive, bloomA: P.boug, bloomB: P.cream });

  const life = createLife({ scene: H.scene, camera: H.camera, heroHeight: 3.6, seed: 68, wind: [0.92, 0.30] });
  life.flock({ size: 8, every: 12, cross: 11, height: 3.2, wing: 0.36, colors: ['#ffffff', '#e6eef5'] });
  life.fallers({ count: 36, cut: 'petal', colors: [P.boug, P.cream, P.lemon], size: [0.13, 0.22], fall: [0.35, 0.62], sway: 0.85 });
  life.puffs({ at: chimneys, perEmitter: 3, life: 4.6, rise: 0.40, size: [0.16, 0.38], colors: ['#f8f4ea', '#eae4d8'] });

  H.onStep((t, dt) => { for (const fn of movers) fn(t); life.update(dt, H.target); });
  H.onRestart(() => life.reset(H.target));
  H.start();
  wireWorldHUD(H, { titleCn: '蔚蓝海岸小镇', titleEn: 'Azure Coast Harbor', sub: '红白条纹灯塔 · 10座海崖彩屋 · 蓝顶教堂 · 渔船码头与7艘帆船' });
  return H;
}
