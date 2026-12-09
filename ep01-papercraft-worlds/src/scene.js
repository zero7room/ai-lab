// Astral Tide Lantern Island (星潮灯屿) — Wide Panoramic 3D Pop-Up Papercraft World
// Upgraded with a wider panoramic macro vista (dist: 82), secondary Lotus Pond & Wooden Pier,
// full autonomous hero walking across Moon-Gate -> Moon-Arch Bridge -> Compass Plaza -> Pond Pier,
// live Proximity Pop-Up wave unfolding ahead of the hero's footsteps, and seamless Golden -> Dusk -> Night morph!

import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { layeredCard, clusterLayout, platform } from 'papercraft/lib/paperkit-3d.js';
import { glideSchedule, polarCameraPos } from 'papercraft/lib/paper-motion.js';
import { createLife } from 'papercraft/lib/paper-life.js';
import { FeltPianoPlayer, renderScoreOffline } from 'papercraft/lib/paper-music.js';
import { createHarness } from './harness.js';
import { C, ISLAND_MOODS, MOOD_ORDER, ISLAND_SCORE } from './palette.js';
import {
  blossomTreeOutline,
  coastalPineOutline,
  cliffSailOutline,
  paintBlossomTree,
  paintCoastalPine,
  paintHydrangea,
  paintCoastalCliff,
  lanternPostPiece,
  sampanBoatPiece,
  lotusLanternPiece,
  paperCranePiece,
  harborCatPiece,
  porcelainUrnCluster,
  woodenSignPiece,
  coastalRockPrint,
} from './prints.js';
import {
  buildAstralObservatory,
  buildLanternTeahouse,
  buildMoonArchBridge,
  buildMoonGateArch,
  buildMarketStall,
  buildTideWheelJetty,
  buildLanternKeeperHero,
} from './structures.js';

export function bootAstralWorld() {
  const Q = new URLSearchParams(location.search);
  const DIRECTOR_INIT = Q.has('director');
  const PROX_INIT = Q.has('proximity') || DIRECTOR_INIT; // Director tour showcases live walk + pop-up unfolding!
  const START_MOOD = Q.get('mood') || 'golden';

  // ---- 1. Leading Lines: Wide S-Curving Porcelain Tidal Canal & Grand Flagstone Promenade ----------------
  const canalX = (z) => -5.5 - z * 0.72 + Math.sin(z * 0.14) * 2.6 + Math.sin(z * 0.22 + 1.8) * 2.1;
  const promenadeX = (z) => 3.0 + z * 0.86 + Math.sin(z * 0.15 + 0.7) * 1.9 + Math.sin(z * 0.24 - 0.5) * 1.35;

  // Solve exact canal/promenade crossing for bridge placement
  let bzLo = -16, bzHi = 4;
  for (let i = 0; i < 32; i++) {
    const m = (bzLo + bzHi) / 2;
    if (promenadeX(m) - canalX(m) > 0) bzHi = m;
    else bzLo = m;
  }
  const BRIDGE_Z = (bzLo + bzHi) / 2;
  const BRIDGE_X = canalX(BRIDGE_Z);
  const bridgeSlopeX = promenadeX(BRIDGE_Z + 0.5) - promenadeX(BRIDGE_Z - 0.5);
  const BRIDGE_YAW = Math.atan2(bridgeSlopeX, 1.0);

  // Landmark anchors across the wider panoramic island
  const OBS_X = BRIDGE_X - 9.2;
  const OBS_Z = BRIDGE_Z - 7.4;
  const PLAZA_X = OBS_X + 2.6;
  const PLAZA_Z = OBS_Z + 4.8;
  const GATE_Z = BRIDGE_Z + 7.4;
  const GATE_X = promenadeX(GATE_Z);
  const GATE_YAW = Math.atan2(promenadeX(GATE_Z + 0.4) - promenadeX(GATE_Z - 0.4), 0.8);
  const HERO_START_Z = GATE_Z + 4.2;
  const HERO_START_X = promenadeX(HERO_START_Z);

  // Secondary scenic Lotus Pond on the left meadow (expands the wide panoramic composition!)
  const POND = { x: OBS_X - 9.5, z: BRIDGE_Z + 5.8, rx: 6.4, rz: 3.8 };
  const inPond = (x, z, k = 1) => ((x - POND.x) / (POND.rx * k)) ** 2 + ((z - POND.z) / (POND.rz * k)) ** 2 < 1;
  const pondPts = (k) => Array.from({ length: 40 }, (_, i) => {
    const a = (i / 40) * Math.PI * 2;
    const w = 1 + 0.06 * Math.sin(a * 3 + 1.2) + 0.04 * Math.cos(a * 5);
    return [POND.x + Math.cos(a) * POND.rx * k * w, POND.z + Math.sin(a) * POND.rz * k * w];
  });

  // ---- 2. Create Harness (Wider Panoramic Macro Vista: dist 82, fov 27, play ALWAYS true!) ---------------
  const H = createHarness({
    stock: C.stock,
    ground: C.ground,
    mood: START_MOOD,
    moods: ISLAND_MOODS,
    view: { pitch: 44, dist: 82, target: [BRIDGE_X + 0.5, 1.4, BRIDGE_Z - 0.5], fov: 27 },
    bounds: { x0: -88, x1: 88, z0: -82, z1: 56 },
    play: true,        // ALWAYS true so hero walks smoothly via WASD AND via director steer()!
    roam: true,
    autoOpen: !PROX_INIT,
    crossTurn: 34,
    walkArea: { x0: -32, x1: 32, z0: -32, z1: 18 },
    camBox: { x0: BRIDGE_X - 10, x1: BRIDGE_X + 12, z0: BRIDGE_Z - 10, z1: BRIDGE_Z + 8 },
    subject: [BRIDGE_X, BRIDGE_Z],
    focus: [BRIDGE_X - 0.5, 2.0, BRIDGE_Z + 0.5],
  });
  const { walk, THREE } = H;
  let RES = 1;
  const popup = (pts, paint, o = {}) => H.popup(pts, paint, { res: RES, ...o });

  // ---- 3. Printed Ground Sheet: Wide Tidal Canal, Lotus Pond, Terraced Blossom Fields & Compass Plaza ----
  H.printGround(({ g, ppu, X, Z, rnd, washes, torn, band, ribbon, drifts }) => {
    washes([C.washA, C.washB, C.washB, C.washC, C.washA]);

    // Terraced blossom & tea-garden patchwork fields on the outer meadows (adds rich wide-angle scale!)
    const gardens = [
      [BRIDGE_X + 20, BRIDGE_Z - 11, 13, 8, 0.22, '#d5c7a2'],
      [BRIDGE_X + 21, BRIDGE_Z + 9, 12, 7.5, -0.24, '#cbd2b6'],
      [OBS_X - 17, OBS_Z - 6, 12, 7.5, 0.16, '#d9c5bd'],
    ];
    for (const [fx, fz, fw, fd, fa, col] of gardens) {
      const ca = Math.cos(fa), sa = Math.sin(fa);
      const corner = ([u, v]) => [fx + u * ca - v * sa, fz + u * sa + v * ca];
      torn([[-fw / 2, -fd / 2], [fw / 2, -fd / 2], [fw / 2, fd / 2], [-fw / 2, fd / 2]].map(corner), P2.rgba(col, 0.82));
      g.save();
      g.translate(X(fx), Z(fz));
      g.rotate(fa);
      g.strokeStyle = P2.rgba(P2.shade(col, -0.28), 0.42);
      g.lineWidth = 0.20 * ppu;
      for (let k = -fd / 2 + 0.8; k < fd / 2 - 0.5; k += 1.0) {
        g.beginPath(); g.moveTo((-fw / 2 + 0.7) * ppu, k * ppu); g.lineTo((fw / 2 - 0.7) * ppu, (k + 0.18) * ppu); g.stroke();
      }
      g.restore();
    }

    // Observatory Circular Compass Courtyard Plaza
    const plazaPts = Array.from({ length: 44 }, (_, i) => {
      const a = (i / 44) * Math.PI * 2;
      const wob = 1 + 0.04 * Math.sin(a * 5 + 0.6) + 0.03 * Math.cos(a * 9);
      return [PLAZA_X + Math.cos(a) * 6.8 * wob, PLAZA_Z + Math.sin(a) * 6.0 * wob];
    });
    torn(plazaPts, C.plaza, 'rgba(255,248,234,0.82)');
    g.save();
    g.translate(X(PLAZA_X), Z(PLAZA_Z));
    g.strokeStyle = P2.rgba(C.indigo, 0.36); g.lineWidth = 0.24 * ppu;
    g.beginPath(); g.arc(0, 0, 4.6 * ppu, 0, Math.PI * 2); g.stroke();
    g.strokeStyle = P2.rgba(C.brass, 0.52); g.lineWidth = 0.16 * ppu;
    g.beginPath(); g.arc(0, 0, 3.3 * ppu, 0, Math.PI * 2); g.stroke();
    g.fillStyle = P2.rgba(C.indigo, 0.22);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2, len = (i % 2 === 0 ? 4.3 : 2.8) * ppu;
      g.beginPath(); g.moveTo(0, 0);
      g.lineTo(Math.cos(a - 0.14) * 0.65 * ppu, Math.sin(a - 0.14) * 0.65 * ppu);
      g.lineTo(Math.cos(a) * len, Math.sin(a) * len);
      g.lineTo(Math.cos(a + 0.14) * 0.65 * ppu, Math.sin(a + 0.14) * 0.65 * ppu);
      g.closePath(); g.fill();
    }
    g.fillStyle = P2.rgba(C.vermilion, 0.34);
    g.beginPath(); g.arc(0, 0, 0.62 * ppu, 0, Math.PI * 2); g.fill();
    g.restore();

    // Right-bank Market Quay Apron
    torn([
      [BRIDGE_X + 3.4, BRIDGE_Z - 7.8], [BRIDGE_X + 18.0, BRIDGE_Z - 5.4],
      [BRIDGE_X + 17.6, BRIDGE_Z + 8.8], [BRIDGE_X + 4.2, BRIDGE_Z + 7.4],
    ], P2.rgba(C.plaza, 0.85), 'rgba(255,248,234,0.65)');

    // Porcelain-Jade Tidal Canal
    torn(band(canalX, (z) => 4.0 + Math.sin(z * 0.35) * 0.22), C.quay, 'rgba(255,248,236,0.75)');
    torn(band(canalX, (z) => 3.35 + Math.sin(z * 0.3 + 1.1) * 0.22), C.water, 'rgba(246,238,220,0.45)');
    ribbon(canalX, 2.95, P2.rgba(C.waterDeep, 0.62), undefined, undefined, 0.35);

    // Secondary Lotus Pond on the left meadow (torn rim + porcelain water + ripples + lily pads!)
    torn(pondPts(1.13), C.quay, 'rgba(255,248,236,0.75)');
    torn(pondPts(1.0), C.water, 'rgba(246,238,220,0.42)');
    torn(pondPts(0.58), P2.rgba(C.waterDeep, 0.55), 'rgba(0,0,0,0)');
    for (let k = 0; k < 56; k++) {
      const a = rnd() * 6.283, r = Math.sqrt(rnd()) * 0.84;
      const x = POND.x + Math.cos(a) * POND.rx * r, z = POND.z + Math.sin(a) * POND.rz * r;
      const l = (0.45 + rnd() * 0.75) * ppu;
      g.strokeStyle = P2.rgba(C.foam, 0.78); g.lineWidth = 0.1 * ppu;
      g.beginPath(); g.moveTo(X(x) - l / 2, Z(z)); g.quadraticCurveTo(X(x), Z(z) - 0.1 * ppu, X(x) + l / 2, Z(z)); g.stroke();
    }
    for (let k = 0; k < 10; k++) {
      const a = rnd() * 6.283, r = 0.50 + rnd() * 0.34;
      const x = POND.x + Math.cos(a) * POND.rx * r, z = POND.z + Math.sin(a) * POND.rz * r;
      const rr = (0.38 + rnd() * 0.22) * ppu;
      g.fillStyle = '#4e7c66';
      g.beginPath(); g.moveTo(X(x), Z(z)); g.arc(X(x), Z(z), rr, a, a + 5.6); g.closePath(); g.fill();
      if (k % 3 === 0) {
        g.fillStyle = C.blossomB;
        g.beginPath(); g.arc(X(x) + rr * 0.25, Z(z) - rr * 0.18, rr * 0.30, 0, 7); g.fill();
      }
    }

    // Canal ripple slivers & warm lantern reflections
    for (let k = 0, n = Math.round(3.2 * (H.bounds.z1 - H.bounds.z0)); k < n; k++) {
      const z = H.bounds.z0 + rnd() * (H.bounds.z1 - H.bounds.z0);
      const x = canalX(z) + (rnd() - 0.5) * 4.9;
      const l = (0.65 + rnd() * 1.15) * ppu;
      const pale = k % 3 !== 0;
      g.strokeStyle = pale ? P2.rgba(C.foam, 0.78) : P2.rgba(C.waterDeep, 0.72);
      g.lineWidth = (pale ? 0.11 : 0.09) * ppu;
      g.beginPath(); g.moveTo(X(x) - l / 2, Z(z)); g.quadraticCurveTo(X(x), Z(z) - 0.11 * ppu, X(x) + l / 2, Z(z)); g.stroke();
    }
    for (let k = 0; k < 32; k++) {
      const z = BRIDGE_Z - 12 + rnd() * 24;
      const x = canalX(z) + (rnd() - 0.5) * 3.8;
      const l = (0.38 + rnd() * 0.85) * ppu;
      g.strokeStyle = P2.rgba(C.lanternGlow, 0.34 + rnd() * 0.22);
      g.lineWidth = 0.13 * ppu;
      g.beginPath(); g.moveTo(X(x) - l / 2, Z(z)); g.lineTo(X(x) + l / 2, Z(z)); g.stroke();
    }

    // Flagstone Promenade strip
    torn(band(promenadeX, (z) => 1.55 + Math.sin(z * 0.45) * 0.12), C.path, 'rgba(255,250,240,0.75)');
    ribbon(promenadeX, 0.85, P2.rgba('#f8f2e4', 0.48), undefined, undefined, 0.15);
    for (const sd of [-1, 1]) {
      ribbon((z) => promenadeX(z) + sd * 1.72, 0.32, P2.rgba(C.pathEdge, 0.34), undefined, undefined, 0.12);
    }
    for (let z = H.bounds.z0 + 2; z < H.bounds.z1 - 2; z += 1.05) {
      const x = promenadeX(z) + (rnd() - 0.5) * 0.65;
      const sw = (0.65 + rnd() * 0.45) * ppu, sh = (0.38 + rnd() * 0.25) * ppu;
      g.fillStyle = rnd() < 0.5 ? P2.rgba(C.stone, 0.32) : P2.rgba('#fbf5e8', 0.5);
      g.beginPath(); g.ellipse(X(x), Z(z), sw * 0.5, sh * 0.5, rnd() * 0.4, 0, Math.PI * 2); g.fill();
    }

    // Fallen sakura petals, coastal moss & wildflowers
    drifts((x, y) => {
      const u = rnd();
      if (u < 0.52) {
        g.strokeStyle = P2.rgba(rnd() < 0.5 ? '#75917a' : '#8ea38b', 0.65); g.lineWidth = 1.4;
        g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd() - 0.5) * 3, y - 4.5 - rnd() * 4); g.stroke();
      } else if (u < 0.82) {
        g.fillStyle = P2.rgba(rnd() < 0.5 ? C.blossomA : C.blossomB, 0.78);
        g.beginPath(); g.ellipse(x, y, 2.5, 1.5, rnd() * 3.14, 0, Math.PI * 2); g.fill();
      } else {
        g.fillStyle = P2.rgba(C.cream, 0.72);
        for (let q = 0; q < 4; q++) { const t = (q / 4) * 6.283; g.beginPath(); g.arc(x + Math.cos(t) * 2.0, y + Math.sin(t) * 2.0, 1.4, 0, 7); g.fill(); }
      }
    });
  });

  // ---- 4. Collision / Keep-out & Distance Helpers --------------------------------------------------------
  const canalDist = (x, z) => {
    let d = 1e9;
    for (let s = -7; s <= 7; s += 0.28) d = Math.min(d, Math.hypot(x - canalX(z + s), s));
    return d;
  };
  const promDist = (x, z) => {
    let d = 1e9;
    for (let s = -5; s <= 5; s += 0.28) d = Math.min(d, Math.hypot(x - promenadeX(z + s), s));
    return d;
  };
  const keepOut = [];
  const mark = (x, z, r) => keepOut.push([x, z, r]);
  const sightCorridor = (x, z) =>
    z > BRIDGE_Z + 2.0 && z < BRIDGE_Z + 24 && Math.abs(x - (BRIDGE_X - 1.0)) < 11.0;
  const free = (x, z, m = 0) =>
    canalDist(x, z) > 4.4 + m &&
    !inPond(x, z, 1.18) &&
    promDist(x, z) > 2.4 + m &&
    Math.hypot(x - BRIDGE_X, z - BRIDGE_Z) > 6.4 + m &&
    Math.hypot(x - PLAZA_X, z - PLAZA_Z) > 5.6 + m &&
    keepOut.every(([hx, hz, r]) => Math.hypot(x - hx, z - hz) > r + m);

  walk.block((x, z) => canalDist(x, z) < 3.2 || inPond(x, z, 0.96));

  // ---- 5. Piece Factory ----------------------------------------------------------------------------------
  let rnd = P2.rng(2026);
  const between = (a, b) => a + rnd() * (b - a);
  const mound = (w, h, lobes = 7, depth = 0.16) => P2.shape.mound(rnd, { w, h, lobes, depth });
  const LIFE_ANCHORS = { chimneys: [], flowers: [], floaters: [], creatures: [] };
  const MOVERS = [];

  const K = {
    blossom: () => {
      const h = between(6.6, 8.6), w = h * between(0.78, 0.90);
      const palettes = [
        { crown: C.blossomA, accent: C.blossomB, deep: C.blossomC },
        { crown: '#e4889a', accent: C.cream, deep: '#c85b70' },
        { crown: '#efaab6', accent: '#f8e4e8', deep: '#d67486' },
      ];
      return [blossomTreeOutline(rnd, { w, h, lobes: 6 + Math.floor(rnd() * 3) }), paintBlossomTree(palettes[Math.floor(rnd() * palettes.length)])];
    },
    pine: () => {
      const h = between(7.2, 9.6), w = h * between(0.56, 0.66);
      return [coastalPineOutline(rnd, { w, h, tiers: 4 + (rnd() < 0.35 ? 1 : 0) }), paintCoastalPine({ leaf: rnd() < 0.5 ? C.pine : '#3e695b', hi: C.pineLight })];
    },
    rock: () => { const w = between(3.2, 4.8); return [P2.roughen(mound(w, w * 0.56, 4, 0.12), rnd), coastalRockPrint(rnd() < 0.5 ? C.cliff : C.stone)]; },
    reeds: () => [P2.shape.mound(rnd, { w: between(2.8, 3.8), h: between(2.4, 3.3), lobes: 8, depth: 0.42 }), paintHydrangea({ base: '#5a7f6c', bloom: C.cream, withFlowers: false })],
    tuft: () => [P2.shape.mound(rnd, { w: between(2.8, 3.8), h: between(1.5, 2.1), lobes: 7, depth: 0.35 }), paintHydrangea({ base: '#799985', bloom: C.blossomB, withFlowers: rnd() < 0.4 })],
    urns: () => porcelainUrnCluster(between(1.25, 1.55)),
    sign: () => woodenSignPiece(between(1.35, 1.6)),
    crane: () => paperCranePiece(between(1.85, 2.2)),
    cat: () => harborCatPiece(between(1.55, 1.85)),
  };

  function hydrangeaStack(x, z, { yaw = 0, scale = 1, sway = 0.55, order = null } = {}) {
    const w = between(4.4, 6.0);
    const isPink = rnd() < 0.35;
    const col = isPink ? '#6f8f7e' : C.hydrangeaB;
    const bloom = isPink ? C.blossomA : C.hydrangea;
    const node = layeredCard([
      { pts: P2.roughen(mound(w, w * 0.42, 6, 0.18), rnd), paint: paintHydrangea({ base: P2.shade(col, -0.10), bloom, withFlowers: false }) },
      { pts: P2.roughen(mound(w * 0.76, w * 0.32, 5, 0.14), rnd), paint: paintHydrangea({ base: P2.shade(col, 0.08), bloom, accent: C.cream, withFlowers: true }), z: 0.36 },
    ], H.cardOpts(x, z, scale, null, RES));
    LIFE_ANCHORS.flowers.push([x, z]);
    return popup(null, null, { node, height: w * 0.42, x, z, yaw, scale, sway, order });
  }

  function coastalCliffStack(x, z, { w = 12, h = 7.6, n = 4, yaw = 0, lean = 0.18 } = {}) {
    const layers = Array.from({ length: n }, (_, k) => ({
      pts: cliffSailOutline(rnd, { w: w * (1 - k * 0.11), h: h * (1 - k * 0.18), lean: lean + (k % 2 ? 0.08 : -0.05) }),
      paint: paintCoastalCliff(P2.shade(C.cliff, -0.18 + k * 0.11), C.cream),
      z: k * 0.55,
    }));
    const node = layeredCard(
      layers.map((L, k) => ({ ...L, pts: L.pts.map(([px, py]) => [px + (k - 1.5) * w * 0.09, py]) })),
      H.cardOpts(x, z, 1, null, RES),
    );
    return popup(null, null, { node, height: h, x, z, yaw, solid: w * 0.42 });
  }

  const DEPTH_RANK = ['hydrangea', 'rock', 'urns', 'sign', 'tuft', 'crane', 'cat'];
  function placeGroup(x, z, kinds, size = 1, ok = free) {
    const sorted = kinds.slice().sort((a, b) => (DEPTH_RANK.indexOf(a) + 100) % 100 - (DEPTH_RANK.indexOf(b) + 100) % 100);
    clusterLayout(x, z, { n: sorted.length, size: size * 4.8, seed: Math.round(x * 17 + z * 11) & 1023 }).forEach((c, i) => {
      if (!ok(c.x, c.z, 0.15)) return;
      const kind = sorted[i];
      if (kind === 'hydrangea') { hydrangeaStack(c.x, c.z, { yaw: c.yaw, scale: c.scale * size }); return; }
      const [pts, paint] = K[kind]();
      const h = popup(pts, paint, { x: c.x, z: c.z, yaw: c.yaw, scale: c.scale * size, sway: ['tuft', 'reeds'].includes(kind) ? 0.55 : 0 });
      if (kind === 'crane') LIFE_ANCHORS.creatures.push([h, 'peck']);
      if (kind === 'cat') LIFE_ANCHORS.creatures.push([h, 'pet']);
    });
  }

  // ---- 6. Build Hand-Crafted Landmarks across the Expanded Panoramic Island ------------------------------
  const observatory = buildAstralObservatory(H, { x: OBS_X, z: OBS_Z, yaw: 0.34, seed: 401 });
  MOVERS.push(observatory);
  mark(OBS_X, OBS_Z, 5.4);
  H.spots.observatory = [OBS_X, OBS_Z];

  const bridgeHandle = buildMoonArchBridge(H, { x: BRIDGE_X, z: BRIDGE_Z, yaw: BRIDGE_YAW, span: 10.8, width: 3.4, seed: 601 });
  mark(BRIDGE_X, BRIDGE_Z, 6.0);
  H.spots.bridge = [BRIDGE_X, BRIDGE_Z];

  const moonGate = buildMoonGateArch(H, { x: GATE_X, z: GATE_Z, yaw: GATE_YAW * 0.42, w: 6.4, h: 5.5, seed: 650 });
  MOVERS.push(moonGate);
  mark(GATE_X, GATE_Z, 3.8);
  H.spots.gate = [GATE_X, GATE_Z];

  // Tea-House & Paper Workshop on right bank
  const teahouseX = BRIDGE_X + 10.6, teahouseZ = BRIDGE_Z - 1.4;
  const teahouse = buildLanternTeahouse(H, {
    x: teahouseX, z: teahouseZ, yaw: -0.32, w: 5.6, d: 4.0, wallH: 3.4, roofH: 2.3,
    wall: C.plaster, roofCol: C.indigoRoof, trim: C.vermilion, chimney: true, seed: 501, order: 2.4,
  });
  if (teahouse.chimneyTop) LIFE_ANCHORS.chimneys.push(teahouse.chimneyTop);
  mark(teahouseX, teahouseZ, 4.6);
  H.spots.teahouse = [teahouseX, teahouseZ];

  // Left-cove Craft Pavilion overlooking the Lotus Pond!
  const pavilionX = OBS_X - 10.5, pavilionZ = OBS_Z + 6.4;
  const pavilion = buildLanternTeahouse(H, {
    x: pavilionX, z: pavilionZ, yaw: 0.40, w: 4.8, d: 3.5, wallH: 2.9, roofH: 2.0,
    wall: '#e9dec6', roofCol: '#993d32', trim: C.indigo, chimney: true, seed: 530, order: 2.8,
  });
  if (pavilion.chimneyTop) LIFE_ANCHORS.chimneys.push(pavilion.chimneyTop);
  mark(pavilionX, pavilionZ, 4.2);

  // Upper-Right Harbour Storefront & Far-Right Tea-Farm Cottage (fills wide vista richly!)
  const upperHouseX = BRIDGE_X + 14.5, upperHouseZ = BRIDGE_Z - 9.8;
  buildLanternTeahouse(H, {
    x: upperHouseX, z: upperHouseZ, yaw: -0.42, w: 5.0, d: 3.6, wallH: 3.0, roofH: 2.1,
    wall: C.stoneWarm, roofCol: C.indigoRoof, trim: C.vermilion, chimney: false, seed: 555, order: 3.6,
  });
  mark(upperHouseX, upperHouseZ, 4.5);

  const farRightX = BRIDGE_X + 21.5, farRightZ = BRIDGE_Z + 1.8;
  const farCottage = buildLanternTeahouse(H, {
    x: farRightX, z: farRightZ, yaw: -0.55, w: 4.6, d: 3.4, wallH: 2.8, roofH: 1.9,
    wall: C.plaster, roofCol: '#a64434', trim: C.indigo, chimney: true, seed: 580, order: 3.1,
  });
  if (farCottage.chimneyTop) LIFE_ANCHORS.chimneys.push(farCottage.chimneyTop);
  mark(farRightX, farRightZ, 4.4);

  // Market Stalls clear of the promenade walk corridor
  buildMarketStall(H, { x: BRIDGE_X + 9.2, z: BRIDGE_Z + 3.8, yaw: -0.42, awningA: C.vermilion, awningB: C.cream, wares: 'lanterns', seed: 701, order: 1.9 });
  mark(BRIDGE_X + 9.2, BRIDGE_Z + 3.8, 2.8);
  buildMarketStall(H, { x: BRIDGE_X + 14.2, z: BRIDGE_Z + 4.8, yaw: -0.22, awningA: C.indigo, awningB: C.cream, wares: 'porcelain', seed: 715, order: 2.1 });
  mark(BRIDGE_X + 14.2, BRIDGE_Z + 4.8, 2.8);

  // Open Timber Jetty + Live Spinning Paper Tide-Wheel dipping into upstream canal
  const jettyZ = BRIDGE_Z - 7.4;
  const jettyX = canalX(jettyZ) + 4.2;
  const jetty = buildTideWheelJetty(H, { x: jettyX, z: jettyZ, yaw: -1.15, w: 4.4, d: 3.1, h: 1.05, seed: 750 });
  MOVERS.push(jetty);
  mark(jettyX, jettyZ, 5.2);
  H.spots.jetty = [jettyX, jettyZ];

  // Small Wooden Pier jutting into the left Lotus Pond!
  const pondPier = platform({
    w: 2.4, d: 3.4, h: 0.48, paper: H.paper, seed: 788, print: H.cardOpts(POND.x + 3.8, POND.z),
    paints: {
      face: (P) => { P.fill(C.timberDark); P.felt(0.7); },
      deck: (P) => { P.gradient(P2.shade(C.timber, 0.14), P2.shade(C.timber, -0.12), 0.3); P.felt(0.7); P.marks('stripe', { color: C.timberDark, alpha: 0.35, size: 0.14 }); },
      support: (P) => { P.fill(C.timberDark); },
    },
  });
  popup(null, null, { node: pondPier, height: 0.5, x: POND.x + 5.2, z: POND.z - 0.6, yaw: 1.45, order: 2.2 });
  walk.add(pondPier);

  // Promenade, Plaza & Pond Glowing Lantern Posts
  const lanternSpots = [
    [PLAZA_X - 4.8, PLAZA_Z + 2.4, 'tall'],
    [PLAZA_X + 4.4, PLAZA_Z - 1.8, 'tall'],
    [BRIDGE_X + 5.2, BRIDGE_Z + 1.3, 'tall'],
    [GATE_X - 3.8, GATE_Z + 1.8, 'stone'],
    [GATE_X + 4.6, GATE_Z - 1.2, 'tall'],
    [teahouseX - 3.6, teahouseZ + 2.6, 'stone'],
    [pavilionX + 3.4, pavilionZ + 2.2, 'stone'],
    [POND.x + 6.4, POND.z - 2.2, 'stone'],
  ];
  for (const [lx, lz, style] of lanternSpots) {
    const [pts, paint] = lanternPostPiece(style === 'tall' ? 4.1 : 2.9, style);
    const h = popup(pts, paint, { x: lx, z: lz, cross: true, solid: 0.45, order: 2.1 });
    H.glowing(h.group);
    H.lamp(lx, style === 'tall' ? 3.5 : 2.2, lz, style === 'tall' ? 1.05 : 0.75, 11.5);
    mark(lx, lz, 1.3);
  }

  // Floating Paper Sampan Boats & Glowing Lotus Lanterns on canal AND pond!
  const boatSpots = [
    [canalX(BRIDGE_Z + 5.6) - 0.2, BRIDGE_Z + 5.6, 0.32, 1.22],
    [canalX(BRIDGE_Z - 12.0) + 0.3, BRIDGE_Z - 12.0, -0.40, 1.12],
    [canalX(BRIDGE_Z + 12.5) + 0.5, BRIDGE_Z + 12.5, 0.25, 1.15],
    [POND.x - 1.2, POND.z + 0.6, 0.18, 0.95],
  ];
  for (const [bx, bz, yaw, sc] of boatSpots) {
    const [pts, paint] = sampanBoatPiece(sc);
    const h = popup(pts, paint, { x: bx, z: bz, yaw, order: 1.6 });
    H.glowing(h.group);
    H.lamp(bx, 1.4, bz, 0.72, 9);
    LIFE_ANCHORS.floaters.push({ group: h.group, x0: bx, z0: bz, yaw0: yaw, ph: bx * 0.7 + bz * 0.4 });
  }

  const lotusSpots = [
    [canalX(BRIDGE_Z + 3.6) + 1.1, BRIDGE_Z + 3.6],
    [canalX(BRIDGE_Z + 8.8) - 1.1, BRIDGE_Z + 8.8],
    [canalX(BRIDGE_Z + 10.6) + 1.0, BRIDGE_Z + 10.6],
    [canalX(BRIDGE_Z - 3.8) - 1.1, BRIDGE_Z - 3.8],
    [canalX(BRIDGE_Z - 6.4) + 1.1, BRIDGE_Z - 6.4],
    [canalX(BRIDGE_Z - 10.2) - 1.0, BRIDGE_Z - 10.2],
    [POND.x + 1.5, POND.z - 1.1],
    [POND.x - 2.6, POND.z - 0.8],
  ];
  lotusSpots.forEach(([lx, lz], i) => {
    const [pts, paint] = lotusLanternPiece(0.88 + (i % 3) * 0.14);
    const h = popup(pts, paint, { x: lx, z: lz, cross: true, order: 1.5 });
    H.glowing(h.group);
    LIFE_ANCHORS.floaters.push({ group: h.group, x0: lx, z0: lz, yaw0: i * 0.8, ph: i * 1.37 });
  });

  // ---- 7. Focal Trees, Story Groups, Reeds & Coastal Sea-Cliffs ------------------------------------------
  const signatureTrees = [
    [OBS_X - 5.6, OBS_Z - 2.8, 'blossom', 1.10],
    [OBS_X + 5.8, OBS_Z - 4.2, 'pine', 1.06],
    [OBS_X - 6.6, OBS_Z + 3.4, 'pine', 0.94],
    [BRIDGE_X - 10.5, BRIDGE_Z + 2.8, 'blossom', 1.02],
    [BRIDGE_X + 11.2, BRIDGE_Z - 8.0, 'blossom', 1.00],
    [GATE_X + 6.8, GATE_Z + 1.2, 'pine', 0.98],
    [teahouseX + 5.4, teahouseZ + 0.8, 'blossom', 1.06],
    [pavilionX - 4.8, pavilionZ - 1.8, 'pine', 1.02],
    [upperHouseX - 4.8, upperHouseZ + 1.4, 'pine', 1.04],
    [farRightX - 3.8, farRightZ + 4.4, 'blossom', 1.02],
  ];
  for (const [tx, tz, kind, sc] of signatureTrees) {
    const [pts, paint] = K[kind]();
    popup(pts, paint, { x: tx, z: tz, cross: true, scale: sc, sway: 0.42, solid: 0.85 });
    mark(tx, tz, 2.5);
  }

  const safeGroupOk = (x, z) => canalDist(x, z) > 4.2 && !inPond(x, z, 1.1) && Math.hypot(x - BRIDGE_X, z - BRIDGE_Z) > 6.4;
  placeGroup(PLAZA_X - 4.8, PLAZA_Z + 3.6, ['hydrangea', 'rock', 'urns', 'crane'], 0.92, safeGroupOk);
  placeGroup(teahouseX - 2.4, teahouseZ + 3.4, ['hydrangea', 'urns', 'sign', 'cat'], 0.90, safeGroupOk);
  placeGroup(POND.x + 3.2, POND.z + 4.4, ['hydrangea', 'rock', 'tuft', 'crane'], 0.92, safeGroupOk);
  placeGroup(GATE_X + 5.6, GATE_Z + 4.4, ['hydrangea', 'rock', 'tuft', 'cat'], 0.92, safeGroupOk);
  placeGroup(pavilionX + 1.8, pavilionZ + 3.8, ['hydrangea', 'urns', 'tuft'], 0.88, safeGroupOk);

  // Canal & Pond edge reeds
  for (let z = -34; z <= 22; z += 3.3) {
    for (const side of [-1, 1]) {
      const rx = canalX(z) + side * (3.7 + rnd() * 0.7);
      if (Math.hypot(rx - BRIDGE_X, z - BRIDGE_Z) < 5.6 || Math.hypot(rx - jettyX, z - jettyZ) < 3.8 || promDist(rx, z) < 2.2) continue;
      const [pts, paint] = rnd() < 0.68 ? K.reeds() : K.rock();
      popup(pts, paint, { x: rx, z, scale: between(0.74, 1.02), sway: 0.55 });
    }
  }
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    const rx = POND.x + Math.cos(a) * (POND.rx + 0.8), rz = POND.z + Math.sin(a) * (POND.rz + 0.7);
    if (Math.hypot(rx - (POND.x + 5.2), rz - (POND.z - 0.6)) < 2.5) continue;
    const [pts, paint] = i % 3 === 0 ? K.rock() : K.reeds();
    popup(pts, paint, { x: rx, z: rz, scale: between(0.75, 1.0), sway: 0.5 });
  }

  // Nested Coastal Sea-Cliff Sails ringing the wide panoramic perimeter
  const cliffSpots = [
    [-34, -34, 15, 9.8, 0.24], [-18, -36, 15, 9.5, 0.14], [-2, -37, 15, 9.2, 0.02],
    [14, -36, 15, 9.4, -0.14], [30, -33, 15, 9.2, -0.26],
    [-36, -16, 13, 7.8, 0.32], [35, -15, 13, 7.6, -0.32],
    [-34, 4, 12, 6.8, 0.28], [34, 6, 12, 6.8, -0.25],
  ];
  for (const [cx, cz, cw, ch, yaw] of cliffSpots) {
    coastalCliffStack(cx, cz, { w: cw, h: ch, n: 4, yaw });
    mark(cx, cz, cw * 0.44);
  }

  // Wide Poisson-jittered fill across the full panoramic vista
  const fillPass = (check) => {
    for (let z = -42; z <= 28; z += 5.4) {
      for (let x = -46; x <= 46; x += 5.8) {
        const px = x + (rnd() - 0.5) * 3.8, pz = z + (rnd() - 0.5) * 3.6;
        if (!check(px, pz) || !free(px, pz, 0.4) || sightCorridor(px, pz)) continue;
        const kind = rnd() < 0.50 ? 'blossom' : 'pine';
        const [pts, paint] = K[kind]();
        popup(pts, paint, { x: px, z: pz, cross: true, scale: between(0.84, 1.12), sway: 0.4, solid: 0.78 });
        mark(px, pz, 3.0);
      }
    }
    const recipes = [['hydrangea', 'rock', 'tuft'], ['hydrangea', 'tuft', 'urns'], ['rock', 'tuft', 'crane'], ['hydrangea', 'rock', 'tuft']];
    for (let z = -36; z <= 24; z += 5.4) {
      for (let x = -42; x <= 42; x += 5.8) {
        const px = x + (rnd() - 0.5) * 3.4, pz = z + (rnd() - 0.5) * 3.2;
        if (!check(px, pz) || !free(px, pz, 0.1)) continue;
        placeGroup(px, pz, recipes[Math.floor(rnd() * recipes.length)], between(0.82, 1.06));
        mark(px, pz, 2.8);
      }
    }
  };
  fillPass((x, z) => H.inFrame(x, z, 0.16));
  RES = 0.74;
  fillPass((x, z) => H.inReach(x, z, 0.12) && !H.inFrame(x, z, 0.16));
  RES = 1;

  // Outer bottom-corner foreground framing only (wide center vista stays crystal clear!)
  for (const [fx, fz, kind, sc] of [
    [BRIDGE_X - 24.5, BRIDGE_Z + 22.0, 'blossom', 1.24],
    [BRIDGE_X + 25.0, BRIDGE_Z + 21.5, 'pine', 1.22],
    [BRIDGE_X - 17.5, BRIDGE_Z + 24.5, 'hydrangea', 1.22],
    [BRIDGE_X + 18.5, BRIDGE_Z + 24.0, 'hydrangea', 1.18],
  ]) {
    if (kind === 'hydrangea') hydrangeaStack(fx, fz, { scale: sc, sway: 0.5 });
    else { const [pts, paint] = K[kind](); popup(pts, paint, { x: fx, z: fz, cross: true, scale: sc, sway: 0.35 }); }
  }

  // ---- 8. Zero-Clipping 3D Paper Hero (Little Lantern-Keeper) --------------------------------------------
  const heroModel = buildLanternKeeperHero(H);
  const heroHandle = H.popup(null, null, {
    node: heroModel, height: 3.6, x: HERO_START_X, z: HERO_START_Z, yaw: Math.PI, level: true, order: 0.4,
  });
  H.setHero(heroHandle, {
    stride: heroModel.userData.stride,
    surface: (x, z, ws) => (ws ? 'wood' : promDist(x, z) < 2.2 || Math.hypot(x - PLAZA_X, z - PLAZA_Z) < 6.4 ? 'stone' : 'grass'),
  });

  // ---- 9. Living Paper World -----------------------------------------------------------------------------
  const life = createLife({ scene: H.scene, camera: H.camera, heroHeight: 3.6, seed: 88, wind: [0.88, 0.42] });
  life.fallers({ count: 48, cut: 'petal', colors: [C.blossomA, C.blossomB, C.cream], size: [0.16, 0.27], fall: [0.45, 0.85], sway: 0.72, day: 1, night: 0.35 });
  life.flyers({ count: 26, colors: ['#ffe285', '#ffbe55'], size: 0.13, roam: 2.4, height: [0.4, 1.5], glow: 2.4, anchors: LIFE_ANCHORS.flowers.length ? LIFE_ANCHORS.flowers : [[BRIDGE_X, BRIDGE_Z]], day: 0.0, night: 1.0 });
  life.motes({ count: 28, colors: ['#ffd275', '#ff9e5e'], cut: 'disc', size: [0.075, 0.125], speed: [0.12, 0.28], height: [1.0, 5.2], rise: 0.24, glow: 2.2, day: 0.0, night: 1.0 });
  life.flock({ size: 5, every: 20, cross: 13, height: 3.2, wing: 0.35, colors: [C.cream, '#f2e8d4'], day: 1, night: 0.45 });
  if (LIFE_ANCHORS.chimneys.length) {
    life.puffs({ at: LIFE_ANCHORS.chimneys, perEmitter: 4, life: 4.8, rise: 0.42, size: [0.18, 0.44], colors: [C.cream, '#e8dfd0'], day: 1, night: 0.85 });
  }
  for (const [ch, beh] of LIFE_ANCHORS.creatures) {
    life.critter(ch.group, { behaviour: beh, hero: heroHandle.group.position });
  }

  // ---- 10. Audio & State ---------------------------------------------------------------------------------
  const musicPlayer = new FeltPianoPlayer(ISLAND_SCORE);
  H.setMusicRenderer((seconds, sampleRate, from) => renderScoreOffline(ISLAND_SCORE, seconds, { sampleRate, from }));

  const state = {
    timeOfDay: Math.max(0, MOOD_ORDER.indexOf(START_MOOD)),
    autoCycle: false,
    proximity: PROX_INIT,
    director: DIRECTOR_INIT,
    bookOpen: true,
    musicOn: false,
  };

  function applyTimeOfDay(val) {
    state.timeOfDay = ((val % 4) + 4) % 4;
    const i0 = Math.floor(state.timeOfDay) % 4, i1 = (i0 + 1) % 4;
    const k = state.timeOfDay - Math.floor(state.timeOfDay);
    H.mixMood(MOOD_ORDER[i0], MOOD_ORDER[i1], k);
    const nightTable = [0.0, 0.22, 0.78, 1.0];
    const nightAmt = nightTable[i0] + (nightTable[i1] - nightTable[i0]) * k;
    life.setNight(nightAmt);
    if (heroModel.userData.lanternLight) heroModel.userData.lanternLight.intensity = 0.35 + nightAmt * 5.6;
  }

  // Proximity Pop-Up Mode: buildings, trees & lanterns spring-unfold out of flat paper as the hero approaches!
  const PROX_RADIUS = 19.5;
  const PROX_HYSTERESIS = 3.0;
  function initProximityState() {
    const hx = heroHandle.group.position.x, hz = heroHandle.group.position.z;
    for (const h of H.hinges) {
      if (h === heroHandle) { h._proxOpen = true; H.fold(h, true, 0); continue; }
      if (h.group.parent !== H.scene) { h._proxOpen = true; H.fold(h, true, 0.25); continue; } // child tiers ride parent!
      const shouldOpen = Math.hypot(h.x - hx, h.z - hz) < PROX_RADIUS;
      h._proxOpen = shouldOpen;
      H.fold(h, shouldOpen, shouldOpen ? 0.08 : 0);
    }
  }
  function updateProximityPopups() {
    if (!state.proximity) return;
    const hx = heroHandle.group.position.x, hz = heroHandle.group.position.z;
    for (const h of H.hinges) {
      if (h === heroHandle || h.group.parent !== H.scene) continue;
      const d = Math.hypot(h.x - hx, h.z - hz);
      const cur = h._proxOpen ?? false;
      if (!cur && d < PROX_RADIUS) {
        h._proxOpen = true;
        H.fold(h, true, 0);
      } else if (cur && d > PROX_RADIUS + PROX_HYSTERESIS) {
        // Keep key landmarks standing once discovered in Director mode so the vista blooms fuller & fuller!
        if (state.director) continue;
        h._proxOpen = false;
        H.fold(h, false, 0);
      }
    }
  }
  function setProximityMode(enabled) {
    state.proximity = enabled;
    if (enabled) initProximityState();
    else {
      for (const h of H.hinges) h._proxOpen = true;
      H.setOpen(true);
      state.bookOpen = true;
    }
  }

  // ---- 11. Wide Panoramic Director Tour: Hero Walks Moon-Gate -> Moon-Bridge -> Compass Plaza -> Pond! ---
  const DIRECTOR_DUR = 20.0;
  const glide = glideSchedule({ duration: DIRECTOR_DUR, fps: 60, holdStart: 1.2, easeIn: 1.8, easeOut: 1.8, holdEnd: 1.2 });
  const TOUR_WAYPOINTS = [
    [GATE_X, GATE_Z],
    [promenadeX(BRIDGE_Z + 3.4), BRIDGE_Z + 3.4],
    [BRIDGE_X, BRIDGE_Z],
    [PLAZA_X + 1.4, PLAZA_Z + 0.8],
    [PLAZA_X - 2.6, PLAZA_Z + 3.8],
    [POND.x + 6.4, POND.z - 0.6],
    [PLAZA_X - 1.0, PLAZA_Z + 2.0],
    [BRIDGE_X, BRIDGE_Z],
    [promenadeX(BRIDGE_Z + 3.6), BRIDGE_Z + 3.6],
    [teahouseX - 3.0, teahouseZ + 3.6],
  ];
  let tourIdx = 0;

  function directorCamera(t, dt, ctx) {
    // 1) Actively steer the Little Lantern-Keeper along the grand promenade!
    if (t > 0.7 && tourIdx < TOUR_WAYPOINTS.length) {
      const [wx, wz] = TOUR_WAYPOINTS[tourIdx];
      const hx = heroHandle.group.position.x, hz = heroHandle.group.position.z;
      const dx = wx - hx, dz = wz - hz, d = Math.hypot(dx, dz);
      if (d < 1.2) {
        tourIdx++;
        if (tourIdx >= TOUR_WAYPOINTS.length) window.__papercraft?.steer(null);
      } else {
        window.__papercraft?.steer(dx / d, dz / d);
      }
    } else {
      window.__papercraft?.steer(null);
    }

    // 2) Wide panoramic camera smoothly tracks the hero + gently sweeps across the island!
    const u = glide(Math.min(t, DIRECTOR_DUR));
    const hx = heroHandle.group.position.x, hz = heroHandle.group.position.z;
    const tx = THREE.MathUtils.lerp(GATE_X - 2.0, hx * 0.65 + OBS_X * 0.35 + 2.5, 0.55 + 0.45 * u);
    const tz = THREE.MathUtils.lerp(GATE_Z - 3.0, hz * 0.65 + OBS_Z * 0.35 + 2.0, 0.55 + 0.45 * u);
    const ty = 1.5 + Math.sin(u * Math.PI) * 0.7;
    ctx.target.set(tx, ty, tz);

    const azim = THREE.MathUtils.degToRad(-12 + 24 * u);
    const pitchDeg = 45 - 3.5 * Math.sin(u * Math.PI);
    const dist = 80 - 10 * Math.sin(u * Math.PI * 0.85);
    const [cx, cy, cz] = polarCameraPos({ target: [tx, ty, tz], azim, pitchDeg, dist, time: t, drift: 0.14 });
    ctx.camera.position.set(cx, cy, cz);
    ctx.camera.lookAt(ctx.target);
    ctx.camera.updateMatrixWorld();
    ctx.setFocus(hx * 0.55 + tx * 0.45, heroHandle.group.position.y + 1.5, hz * 0.55 + tz * 0.45);
    ctx.fitShadow(ctx.lights, ctx.shadowAt.copy(ctx.target));

    // 3) Seamless twilight transformation: Golden Hour (1.0) -> Dusk (2.0) -> Starry Lantern Night (3.0)
    const moodProg = 1.0 + 2.0 * THREE.MathUtils.smoothstep(u, 0.15, 0.88);
    applyTimeOfDay(moodProg);
  }

  if (DIRECTOR_INIT) {
    H.setCameraController(directorCamera);
  }

  H.onStep((t, dt) => {
    for (const m of MOVERS) m.update(t, dt);
    for (const f of LIFE_ANCHORS.floaters) {
      f.group.position.y = 0.04 + Math.sin(t * 1.45 + f.ph) * 0.05;
      f.group.rotation.z = Math.sin(t * 1.1 + f.ph) * 0.045;
    }
    life.update(dt, H.target);
    if (state.autoCycle && !state.director) {
      applyTimeOfDay(state.timeOfDay + dt * 0.16);
      syncHUD();
    }
    updateProximityPopups();
  });

  H.onRestart(() => {
    life.reset(H.target);
    tourIdx = 0;
    window.__papercraft?.steer(null);
    applyTimeOfDay(Math.max(0, MOOD_ORDER.indexOf(START_MOOD)));
    if (state.proximity) initProximityState();
    else { for (const h of H.hinges) h._proxOpen = true; }
    syncHUD();
  });

  H.start();
  applyTimeOfDay(state.timeOfDay);
  if (PROX_INIT) initProximityState();

  function syncHUD() {
    const slider = document.getElementById('tod-slider');
    if (slider && document.activeElement !== slider) slider.value = String(state.timeOfDay.toFixed(2));
    document.querySelectorAll('[data-mood]').forEach((el) => {
      const idx = MOOD_ORDER.indexOf(el.dataset.mood);
      el.classList.toggle('active', Math.round(state.timeOfDay) % 4 === idx);
    });
    document.getElementById('btn-prox')?.classList.toggle('active', state.proximity);
    document.getElementById('btn-director')?.classList.toggle('active', state.director);
    document.getElementById('btn-cycle')?.classList.toggle('active', state.autoCycle);
    document.getElementById('btn-music')?.classList.toggle('active', state.musicOn);
    const foldBtn = document.getElementById('btn-fold');
    if (foldBtn) foldBtn.textContent = state.bookOpen ? '合上立体书' : '展开立体书';
  }

  function wireHUD() {
    if (Q.has('capture')) {
      document.getElementById('hud')?.remove();
      document.getElementById('title-card')?.remove();
      document.getElementById('world-bar')?.remove();
      return;
    }
    const hud = document.getElementById('hud');
    if (!hud) return;
    ['pointerdown', 'pointerup', 'click'].forEach((ev) => hud.addEventListener(ev, (e) => e.stopPropagation()));
    document.querySelectorAll('[data-mood]').forEach((btn) => btn.addEventListener('click', () => { state.autoCycle = false; applyTimeOfDay(MOOD_ORDER.indexOf(btn.dataset.mood)); syncHUD(); }));
    document.getElementById('tod-slider')?.addEventListener('input', (e) => { state.autoCycle = false; applyTimeOfDay(parseFloat(e.target.value)); syncHUD(); });
    document.getElementById('btn-cycle')?.addEventListener('click', () => { state.autoCycle = !state.autoCycle; syncHUD(); });
    document.getElementById('btn-fold')?.addEventListener('click', () => { if (state.proximity) setProximityMode(false); state.bookOpen = !state.bookOpen; H.setOpen(state.bookOpen); syncHUD(); });
    document.getElementById('btn-prox')?.addEventListener('click', () => { setProximityMode(!state.proximity); syncHUD(); });
    document.getElementById('btn-director')?.addEventListener('click', () => {
      state.director = !state.director;
      if (state.director) {
        state.autoCycle = false;
        state.proximity = true;
        tourIdx = 0;
        H.setCameraController(directorCamera);
        window.__papercraft?.restart();
        window.__papercraft?.resume();
      } else {
        window.__papercraft?.steer(null);
        H.setCameraController(null);
      }
      syncHUD();
    });
    document.getElementById('btn-music')?.addEventListener('click', async () => {
      state.musicOn = !state.musicOn;
      if (state.musicOn) { musicPlayer.unlock(); await musicPlayer.start(); musicPlayer.chime([69, 74, 78, 81]); }
      else musicPlayer.stop();
      syncHUD();
    });
    syncHUD();
  }

  wireHUD();
  window.__island = { state, applyTimeOfDay, setProximityMode };
  return H;
}
