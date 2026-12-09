// Astral Tide Lantern Island — Custom 3D folded paper architectural structures & zero-clipping Hero.
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { makeCard, boxFold, prismFold, platform } from 'papercraft/lib/paperkit-3d.js';
import { C } from './palette.js';
import {
  paintObservatoryBaseWall,
  paintObservatoryDrumWall,
  paintCompassRoofLid,
  paintDomeSlice,
  paintBrassRing,
  paintTeahouseFacade,
  paintCeramicRoof,
  paintStripedAwning,
  paintMoonGate,
} from './prints.js';

const D = P2.draw2;
const smooth01 = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

// Helper: ring polygon (outer circle + inner circular hole) for die-cut brass paper orrery rings
function circlePts(r, n = 28, cy = 0) {
  const pts = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    pts.push([Math.cos(a) * r, cy + Math.sin(a) * r]);
  }
  return pts;
}

// ---- 1. CENTERPIECE: 3-Tier Octagonal Paper Observatory + Live Rotating Celestial Orrery ---------------
export function buildAstralObservatory(H, { x = -7.5, z = -11.5, yaw = 0.28, seed = 401 } = {}) {
  const { THREE } = H;
  const print = H.cardOpts(x, z, 1, null, 1.15);

  // Tier 1: 8-sided stone plinth prism with flat compass roof lid
  const fp1 = P2.shape.ngon(8, 3.35);
  const walls1 = [
    paintObservatoryBaseWall({ hasDoor: true }),
    paintObservatoryBaseWall({ hasWindow: true }),
    paintObservatoryBaseWall({ hasWindow: false }),
    paintObservatoryBaseWall({ hasWindow: true }),
    paintObservatoryBaseWall({ hasWindow: false }),
    paintObservatoryBaseWall({ hasWindow: true }),
    paintObservatoryBaseWall({ hasWindow: false }),
    paintObservatoryBaseWall({ hasWindow: true }),
  ];
  const basePrism = prismFold(fp1, {
    h: 3.3, roof: 'flat', center: true, paper: H.paper, seed, print,
    paints: { wall: walls1, roof: paintCompassRoofLid() },
  });
  const baseHandle = H.popup(null, null, {
    node: basePrism, height: 3.5, x, z, yaw, solid: 3.5, order: 2.2,
  });
  H.glowing(basePrism);

  // Tier 2: Smaller 8-sided deep-indigo star-chart drum riding on Tier 1's roof lid!
  const fp2 = P2.shape.ngon(8, 2.35);
  const drumPrism = prismFold(fp2, {
    h: 2.9, roof: 'flat', center: true, paper: H.paper, seed: seed + 40, print,
    paints: { wall: paintObservatoryDrumWall(), roof: paintCompassRoofLid() },
  });
  const drumHandle = H.popup(null, null, {
    node: drumPrism, height: 3.0, parent: basePrism.userData.top, x: 0, z: 0, yaw: Math.PI / 8, order: 3.2,
  });
  H.glowing(drumPrism);

  // Tier 3: Layered Paper Dome slices riding on Tier 2's lid
  const domeGroup = new THREE.Group();
  const domeN = 5, domeR = 2.05, domeH = 2.25;
  for (let i = 0; i < domeN; i++) {
    const d = -domeR * 0.78 + (2 * i / (domeN - 1)) * domeR * 0.78;
    const k = Math.sqrt(Math.max(0.18, 1 - (d / domeR) ** 2));
    const rw = domeR * k, rh = domeH * k;
    const pts = [];
    for (let s = 0; s <= 18; s++) {
      const a = (Math.PI * s) / 18;
      pts.push([-Math.cos(a) * rw, Math.sin(a) * rh]);
    }
    const sl = makeCard(pts, {
      paper: H.paper, thickness: 0.075, edgeWidth: 0.06, seed: seed + 90 + i * 7,
      pxPerUnit: 56, back: 'mirror', folds: ['bottom'], paint: paintDomeSlice((i - 2) * 0.06),
    });
    sl.position.z = d * 0.72;
    domeGroup.add(sl);
  }

  // Crown: Live 3-Axis Rotating Paper Celestial Orrery mounted above the dome!
  const orreryRoot = new THREE.Group();
  orreryRoot.position.set(0, domeH + 1.55, 0);

  // Brass pedestal post connecting dome apex to orrery
  const postCard = makeCard(P2.shape.rect(0.32, 1.05), {
    paper: H.paper, thickness: 0.06, edgeWidth: 0.04, seed: seed + 140,
    pxPerUnit: 56, back: 'mirror', folds: ['bottom'], paint: paintBrassRing(),
  });
  postCard.position.set(0, domeH - 0.15, 0);
  domeGroup.add(postCard);

  // Outer brass ring (die-cut with circular hole!)
  const ringOuter = new THREE.Group();
  const outerCard = makeCard(circlePts(1.55, 32, 0), {
    holes: [circlePts(1.22, 28, 0).reverse()],
    paper: H.paper, thickness: 0.065, edgeWidth: 0.045, seed: seed + 150,
    pxPerUnit: 60, back: 'mirror', folds: [], paint: paintBrassRing(),
  });
  ringOuter.add(outerCard);

  // Inner brass ring (orthogonal gimbal)
  const ringInner = new THREE.Group();
  const innerCard = makeCard(circlePts(1.08, 28, 0), {
    holes: [circlePts(0.80, 24, 0).reverse()],
    paper: H.paper, thickness: 0.06, edgeWidth: 0.04, seed: seed + 160,
    pxPerUnit: 60, back: 'mirror', folds: [], paint: (P) => {
      P.gradient(C.cream, C.brass, 0.35);
      P.felt(0.5);
      P.marks('rivet', { color: C.vermilionDark, alpha: 0.55, size: 0.12, light: '#fff6d8' });
    },
  });
  ringInner.add(innerCard);

  // Glowing golden 8-point paper star core at center of orrery
  const starPts = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const rad = i % 2 === 0 ? 0.50 : 0.24;
    starPts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
  }
  const starPaint = (P) => {
    P.gradient('#fff3be', C.lanternGlow, 0.3);
    P.draw((g) => {
      g.fillStyle = '#fff9de';
      D.ell(g, 0, 0, 0.22, 0.22);
    });
    P.glow((gc) => { D.ell(gc, 0, 0, 0.38, 0.38); });
  };
  const starCore = new THREE.Group();
  const starA = makeCard(starPts, {
    paper: H.paper, thickness: 0.05, edgeWidth: 0.03, seed: seed + 170,
    pxPerUnit: 64, back: 'mirror', folds: [], paint: starPaint,
  });
  const starB = makeCard(starPts, {
    paper: H.paper, thickness: 0.05, edgeWidth: 0.03, seed: seed + 171,
    pxPerUnit: 64, back: 'mirror', folds: [], paint: starPaint,
  });
  starB.rotation.y = Math.PI / 2;
  starCore.add(starA, starB);

  // Orbiting miniature paper crescent moon on outer ring arm
  const moonPivot = new THREE.Group();
  const moonPts = [];
  for (let i = 0; i <= 14; i++) {
    const a = -0.68 * Math.PI + (i / 14) * 1.36 * Math.PI;
    moonPts.push([Math.cos(a) * 0.36, Math.sin(a) * 0.36]);
  }
  for (let i = 14; i >= 0; i--) {
    const a = -0.68 * Math.PI + (i / 14) * 1.36 * Math.PI;
    moonPts.push([0.14 + Math.cos(a) * 0.25, Math.sin(a) * 0.25]);
  }
  const moonCard = makeCard(moonPts, {
    paper: H.paper, thickness: 0.05, edgeWidth: 0.03, seed: seed + 180,
    pxPerUnit: 64, back: 'mirror', folds: [], paint: (P) => {
      P.gradient('#fff7d6', C.brass, 0.3);
      P.glow((gc) => { D.ell(gc, -0.06, 0, 0.28, 0.28); });
    },
  });
  moonCard.position.set(1.92, 0.2, 0);
  moonPivot.add(moonCard);

  orreryRoot.add(ringOuter, ringInner, starCore, moonPivot);
  domeGroup.add(orreryRoot);

  const domeHandle = H.popup(null, null, {
    node: domeGroup, height: 5.2, parent: drumPrism.userData.top, x: 0, z: 0, yaw: 0, order: 4.1,
  });
  H.glowing(domeGroup);

  // Register warm practical lamps around the observatory entrance & crown
  H.lamp(x + Math.sin(yaw) * 3.8, 2.8, z + Math.cos(yaw) * 3.8, 1.25, 13);
  H.lamp(x, 8.8, z, 1.1, 14);

  return {
    baseHandle, drumHandle, domeHandle,
    update(t) {
      ringOuter.rotation.y = t * 0.42;
      ringOuter.rotation.x = 0.24 * Math.sin(t * 0.31);
      ringInner.rotation.y = -t * 0.68;
      ringInner.rotation.z = t * 0.35;
      starCore.rotation.y = t * 0.9;
      moonPivot.rotation.y = t * 0.58;
      moonPivot.rotation.z = 0.28 * Math.sin(t * 0.45);
    },
  };
}

// ---- 2. Lantern Tea-House / Paper Craft Workshop (Folded Box + Chimney Smoke) --------------------------
export function buildLanternTeahouse(H, {
  x, z, yaw = 0, w = 5.2, d = 3.8, wallH = 3.2, roofH = 2.1,
  wall = C.plaster, roofCol = C.indigoRoof, trim = C.vermilion,
  chimney = true, seed = 501, order = null,
} = {}) {
  const print = H.cardOpts(x, z, 1, null, 1.05);
  const g = boxFold({
    w, d, wallH, roofH, overhang: 0.42, paper: H.paper, seed, print,
    paints: {
      front: paintTeahouseFacade({ wall, trim, windows: 2, hasDoor: true }),
      gable: paintTeahouseFacade({ wall, trim, windows: 1, hasDoor: false }),
      roof: paintCeramicRoof(roofCol),
    },
  });

  // Decorative vermilion ridge crest + kiln chimney riding on the ridge frame!
  const crest = makeCard(P2.shape.rect(w * 0.72, 0.34), {
    paper: H.paper, thickness: 0.06, edgeWidth: 0.04, seed: seed + 12,
    pxPerUnit: 56, back: 'mirror', folds: ['bottom'],
    paint: (P) => {
      P.gradient(C.vermilion, C.vermilionDark, 0.3);
      P.marks('rivet', { color: C.brass, alpha: 0.85, size: 0.28, light: C.cream });
    },
  });
  crest.position.set(0, -0.05, 0);
  g.userData.ridge.add(crest);

  let chimneyTop = null;
  if (chimney) {
    const ch = makeCard(P2.shape.rect(w * 0.14, roofH * 0.62), {
      paper: H.paper, thickness: 0.075, edgeWidth: 0.05, seed: seed + 19,
      pxPerUnit: 56, back: 'kraft', folds: ['bottom'],
      paint: (P) => {
        P.gradient(C.stone, P2.shade(C.stone, -0.18), 0.3);
        P.marks('brick', { color: C.indigoDark, alpha: 0.45, size: 0.14 });
        P.draw((gg) => {
          gg.fillStyle = C.vermilion;
          gg.fillRect(P.box.x0 - 0.1, P.box.y1 - P.box.h * 0.14, P.box.w + 0.2, P.box.h * 0.15);
        });
      },
    });
    ch.position.set(-w * 0.27, -roofH * 0.14, 0);
    g.userData.ridge.add(ch);
    chimneyTop = { object: ch, offset: [0, roofH * 0.64, 0] };
  }

  const handle = H.popup(null, null, {
    node: g, height: wallH + roofH, x, z, yaw, solid: Math.max(w, d) * 0.56, order,
  });
  H.glowing(g);
  H.lamp(x + Math.sin(yaw) * (d * 0.72), 2.2, z + Math.cos(yaw) * (d * 0.72), 1.15, 11);
  return { handle, group: g, chimneyTop };
}

// ---- 3. Walkable Curved Moon-Arch Bridge (Open Deck + Leaning Vermilion-Stone Parapets + Lanterns) -----
export function buildMoonArchBridge(H, { x, z, yaw = 0, span = 10.6, width = 3.2, seed = 601 } = {}) {
  const { THREE } = H;
  const g = new THREE.Group();
  const hs = span / 2, hw = width / 2, D2R = Math.PI / 180;
  const rampAngle = 25, crownAngle = 7, rampShare = 0.54, railH = 1.15, lean = 17, arch = 0.64;
  const A1 = rampAngle * D2R, A2 = crownAngle * D2R;
  const thickness = 0.08, EDGE = 0.15;
  const L1 = (rampShare * hs) / Math.cos(A1), z1 = hs - L1 * Math.cos(A1), h1 = L1 * Math.sin(A1);
  const L2 = z1 / Math.cos(A2) + thickness;
  const deckH = (u) => {
    u = Math.abs(u);
    return u >= hs ? 0 : u >= z1 ? (hs - u) * Math.tan(A1) : h1 + (z1 - u) * Math.tan(A2);
  };
  const print = H.cardOpts(x, z, 1, null, 1.1);
  const base = { paper: H.paper, thickness, edgeWidth: 0.06, pxPerUnit: print.pxPerUnit, effects: print.effects };

  const paintPlanks = (n) => (P) => {
    const { box } = P;
    P.gradient(P2.shade(C.timber, 0.14), P2.shade(C.timber, -0.14), 0.35);
    P.felt(0.75);
    P.layer((gg) => {
      for (let i = 0; i < n; i++) {
        gg.fillStyle = i % 2 ? P2.shade(C.timber, -0.07) : P2.shade(C.timber, 0.06);
        const f0 = i / n, f1 = (i + 1) / n;
        gg.fillRect(box.x0 - 0.1, box.y0 + box.h * f0 + box.h * 0.009, box.w + 0.2, box.h * (f1 - f0) - box.h * 0.018);
      }
    }, C.timber, { lip: 0.7, depth: 0.75 });
    P.innerShade(C.ink, { alpha: 0.26, blurPx: 6 });
  };

  // Walkable ramps & arched crown panels
  const ramps = [];
  for (const s of [1, -1]) {
    const F = new THREE.Group();
    F.position.set(0, 0.012, s * hs);
    F.rotation.y = s > 0 ? 0 : Math.PI;
    const rp = new THREE.Group();
    F.add(rp);
    rp.add(makeCard(P2.shape.rect(width, L1), {
      ...base, seed: seed + (s > 0 ? 1 : 2), paint: paintPlanks(Math.max(4, Math.round(L1 / 0.55))),
      folds: ['bottom', 'top'], back: 'kraft',
    }));
    const cp = new THREE.Group();
    cp.position.set(0, L1, thickness * 0.6);
    rp.add(cp);
    cp.add(makeCard(P2.shape.rect(width, L2), {
      ...base, seed: seed + (s > 0 ? 3 : 4), paint: paintPlanks(Math.max(3, Math.round(L2 / 0.55))),
      folds: ['bottom'], back: 'kraft',
    }));
    g.add(F);
    ramps.push({ rp, cp });
  }

  // Side parapet cards with stone arch underneath + vermilion rail on top
  const sideOutline = (top) => {
    const ext = hs * 1.06;
    const aw = hs * arch, ah = Math.max(0.15, deckH(0) * 0.74);
    const pts = [[-ext, 0], [-aw, 0]];
    for (let i = 1; i < 16; i++) {
      const a = Math.PI - (Math.PI * i) / 16;
      pts.push([Math.cos(a) * aw, Math.sin(a) * ah]);
    }
    pts.push([aw, 0], [ext, 0]);
    for (let i = 0; i <= 26; i++) {
      const ux = ext - (2 * ext * i) / 26;
      pts.push([ux, deckH(ux) + top * (Math.abs(ux) > hs ? 0.88 : 1)]);
    }
    return pts;
  };

  const paintBridgeSide = (outer) => (P) => {
    const { box } = P;
    P.gradient(P2.shade(C.stoneWarm, 0.1), P2.shade(C.stone, -0.15), 0.35);
    P.felt(0.75);
    P.marks('brick', { color: P2.shade(C.stone, -0.38), alpha: 0.46, size: 0.08 });
    // Vermilion lacquer balustrade band following the arch curve!
    P.layer((gg) => {
      gg.fillStyle = outer ? C.vermilionDark : C.vermilion;
      gg.beginPath();
      for (let i = 0; i <= 40; i++) {
        const ux = box.x0 + (box.w * i) / 40;
        (i ? gg.lineTo : gg.moveTo).call(gg, ux, deckH(ux) + 0.08);
      }
      gg.lineTo(box.x1 + 0.2, box.y1 + 0.2);
      gg.lineTo(box.x0 - 0.2, box.y1 + 0.2);
      gg.closePath();
      gg.fill();
    }, C.vermilion, { lip: 0.9, rim: 0.65, shadow: 0.9 });
    // Brass handrail cap dots along parapet
    P.draw((gg) => {
      gg.fillStyle = C.brass;
      for (let i = -3; i <= 3; i++) {
        const ux = (i / 3.4) * hs;
        D.ell(gg, ux, deckH(ux) + (outer ? 0.42 : 0.68), 0.14, 0.14);
      }
    });
    P.innerShade(C.ink, { alpha: 0.30, blurPx: 7 });
  };

  const sideCards = [];
  for (const sg of [1, -1]) {
    for (const outer of [false, true]) {
      const F = new THREE.Group();
      F.position.set(sg * (hw + 0.10 + (outer ? 0.26 : 0)), 0, 0);
      F.rotation.y = sg > 0 ? -Math.PI / 2 : Math.PI / 2;
      const pv = new THREE.Group();
      F.add(pv);
      const pts = sideOutline(outer ? railH * 0.64 : railH);
      const card = makeCard(pts, {
        ...base, seed: seed + 10 + (sg > 0 ? 0 : 6) + (outer ? 2 : 0),
        paint: paintBridgeSide(outer), back: 'mirror', folds: ['bottom'],
      });
      if (outer) for (const m of [].concat(card.material)) m.color.multiplyScalar(0.84);
      pv.add(card);

      // Glowing bridge-post lanterns at the 4 corners!
      if (!outer) {
        for (const ex of [-hs * 0.96, hs * 0.96]) {
          const postH = railH * 1.65;
          const post = makeCard(P2.shape.rect(0.54, postH), {
            ...base, seed: seed + 30 + (ex > 0 ? 1 : 2), folds: ['bottom'], back: 'mirror',
            paint: (P) => {
              const { box } = P;
              P.gradient(C.vermilion, C.vermilionDark, 0.3);
              P.layer((gg) => {
                gg.fillStyle = C.indigoRoof;
                gg.fillRect(box.x0 - 0.1, box.y1 - box.h * 0.18, box.w + 0.2, box.h * 0.18);
              }, C.indigoRoof, { lip: 0.7, shadow: 0.7 });
              P.draw((gg) => {
                gg.fillStyle = C.lanternGlow;
                D.rect(gg, box.x0 + box.w * 0.16, box.y0 + box.h * 0.56, box.w * 0.68, box.h * 0.24, 0.05);
              });
              P.glow((gc) => { D.rect(gc, box.x0 + box.w * 0.16, box.y0 + box.h * 0.56, box.w * 0.68, box.h * 0.24, 0.05); });
            },
          });
          const pg = new THREE.Group();
          pg.position.set(ex, 0, -0.22);
          pg.rotation.y = ex > 0 ? Math.PI / 2 : -Math.PI / 2;
          pg.add(post);
          pv.add(pg);
        }
      }
      g.add(F);
      sideCards.push({ pv, outer });
    }
  }

  g.userData.follow = (p) => {
    const kr = smooth01(0, 0.6, p), ks = smooth01(0.35, 1, p);
    for (const { rp, cp } of ramps) { rp.rotation.x = -Math.PI / 2 + A1 * kr; cp.rotation.x = -(A1 - A2) * kr; }
    for (const { pv } of sideCards) pv.rotation.x = -Math.PI / 2 + 0.01 + (Math.PI / 2 - 0.01 - lean * D2R) * ks;
  };
  g.userData.follow(1);
  g.userData.walk = {
    heightAt: (lx, lz) => (Math.abs(lx) <= hw - 0.14 && Math.abs(lz) <= hs + EDGE ? deckH(lz) + thickness : null),
    halfSpan: hs, halfWidth: hw, deckH,
  };
  g.name = 'moon-arch-bridge';

  const handle = H.popup(null, null, { node: g, height: deckH(0) + railH, x, z, yaw, self: true, order: 1.8 });
  H.walk.add(g);
  H.glowing(g);

  // Add warm point-light pools at the bridge entrances
  const cos = Math.cos(yaw), sin = Math.sin(yaw);
  for (const s of [-1, 1]) {
    H.lamp(x + sin * (s * hs * 0.85), 2.5, z + cos * (s * hs * 0.85), 1.0, 10);
  }
  return handle;
}

// ---- 4. Walkable Crimson Moon-Gate Archway (Open Passage + Cut Lantern Windows) ------------------------
export function buildMoonGateArch(H, { x, z, yaw = 0, w = 6.2, h = 5.4, seed = 650 } = {}) {
  const { THREE } = H;
  const hw = w / 2, archR = 1.68, archCy = 1.75;
  // Trace open U-arch silhouette so hero walks freely through the passage at y = 0!
  const pts = [[-hw, 0], [-archR, 0]];
  for (let i = 0; i <= 20; i++) {
    const a = Math.PI - (i / 20) * Math.PI;
    const ay = Math.max(0.05, archCy + Math.sin(a) * archR);
    const ax = Math.cos(a) * archR;
    pts.push([ax, ay]);
  }
  pts.push([archR, 0], [hw, 0], [hw, h * 0.78], [hw + 0.65, h * 0.84], [hw * 0.86, h], [-hw * 0.86, h], [-hw - 0.65, h * 0.84], [-hw, h * 0.78]);

  // Decorative cut circular lantern windows in the two flanking pillars!
  const holeL = circlePts(0.42, 16, 2.35).map(([hx, hy]) => [hx - (archR + hw) * 0.5, hy]).reverse();
  const holeR = circlePts(0.42, 16, 2.35).map(([hx, hy]) => [hx + (archR + hw) * 0.5, hy]).reverse();

  const g = new THREE.Group();
  const print = H.cardOpts(x, z, 1, null, 1.1);
  const gateCard = makeCard(pts, {
    holes: [holeL, holeR],
    paper: H.paper, thickness: 0.11, edgeWidth: 0.065, seed, pxPerUnit: print.pxPerUnit,
    effects: print.effects, back: 'mirror', folds: ['bottom'], paint: paintMoonGate(),
  });
  g.add(gateCard);

  // Twin side buttress cards (half-cross thickness on the outer pillars only, clear of the walkthrough arch!)
  for (const s of [-1, 1]) {
    const strut = makeCard(P2.shape.rect(1.15, h * 0.76), {
      paper: H.paper, thickness: 0.08, edgeWidth: 0.05, seed: seed + (s > 0 ? 5 : 9),
      pxPerUnit: 52, back: 'mirror', folds: ['bottom'], paint: paintMoonGate(),
    });
    strut.position.set(s * (hw - 0.45), 0, -0.58);
    strut.rotation.y = Math.PI / 2;
    g.add(strut);
  }

  // Twin glowing paper hanging lanterns suspended from the eaves!
  const lanterns = [];
  for (const s of [-1, 1]) {
    const lPts = P2.fromDrawing((gg) => {
      D.rect(gg, -0.05, 0.72, 0.10, 0.38);
      D.ell(gg, 0, 0.42, 0.34, 0.38);
      D.rect(gg, -0.07, 0.0, 0.14, 0.14);
    }, { w: 0.8, h: 1.15, name: 'hang-lantern' });
    const lCard = makeCard(lPts, {
      paper: H.paper, thickness: 0.05, edgeWidth: 0.03, seed: seed + 20 + s,
      pxPerUnit: 64, back: 'mirror', folds: [],
      paint: (P) => {
        const { box } = P;
        const cx = (box.x0 + box.x1) / 2, cy = box.y0 + box.h * 0.42;
        P.fill(C.vermilion);
        P.draw((gg) => {
          gg.fillStyle = C.lanternGlow;
          D.ell(gg, cx, cy, box.w * 0.34, box.h * 0.24);
          gg.fillStyle = '#fff5cc';
          D.ell(gg, cx, cy, box.w * 0.20, box.h * 0.14);
        });
        P.glow((gc) => { D.ell(gc, cx, cy, box.w * 0.36, box.h * 0.26); });
      },
    });
    const piv = new THREE.Group();
    piv.position.set(s * (hw + 0.25), h * 0.82, 0.10);
    lCard.position.set(0, -1.05, 0);
    piv.add(lCard);
    g.add(piv);
    lanterns.push(piv);
  }

  const handle = H.popup(null, null, { node: g, height: h, x, z, yaw, order: 1.2 });
  H.glowing(g);
  // Register ONLY the two side pillars as solids so the center arch is 100% walkable!
  const cos = Math.cos(yaw), sin = Math.sin(yaw);
  for (const s of [-1, 1]) {
    const px = s * (archR + 0.75);
    H.walk.solid(x + cos * px, z - sin * px, 0.85);
  }
  H.lamp(x, 3.8, z + 0.6, 1.15, 11);

  return {
    handle,
    update(t) {
      lanterns[0].rotation.z = Math.sin(t * 1.9 + 0.4) * 0.09;
      lanterns[1].rotation.z = Math.sin(t * 1.9 + 1.8) * 0.09;
    },
  };
}

// ---- 5. Night-Market Craft Stall (Folded Timber Counter + Striped Awning + Glowing Wares) --------------
export function buildMarketStall(H, {
  x, z, yaw = 0, awningA = C.vermilion, awningB = C.cream, wares = 'lanterns', seed = 701, order = null,
} = {}) {
  const { THREE } = H;
  const g = new THREE.Group();
  const w = 3.4, d = 2.0, h = 2.8;
  const print = H.cardOpts(x, z, 1, null, 1.05);
  const base = { paper: H.paper, thickness: 0.075, edgeWidth: 0.055, pxPerUnit: print.pxPerUnit, effects: print.effects };

  // Front counter & open booth frame
  const frontCard = makeCard(P2.shape.rect(w, h), {
    ...base, seed, back: 'kraft', folds: ['bottom'],
    paint: (P) => {
      const { box } = P;
      P.gradient(C.timber, C.timberDark, 0.35);
      P.felt(0.7);
      // Warm interior back-wall recess
      P.layer((gg) => {
        gg.fillStyle = P2.shade(C.plaster, -0.10);
        gg.fillRect(box.x0 + box.w * 0.10, box.y0 + box.h * 0.34, box.w * 0.80, box.h * 0.56);
      }, C.plaster, { lip: 0.6, shadow: 0.9 });
      // Counter apron with indigo noren cloth
      P.layer((gg) => {
        gg.fillStyle = C.indigo;
        gg.fillRect(box.x0 + box.w * 0.05, box.y0 + box.h * 0.04, box.w * 0.90, box.h * 0.30);
        gg.fillStyle = C.brass;
        gg.fillRect(box.x0, box.y0 + box.h * 0.32, box.w, box.h * 0.07);
      }, C.indigo, { lip: 0.8, shadow: 0.85 });
      // Printed stall wares (glowing lanterns or blue-and-white porcelain jars!)
      if (wares === 'lanterns') {
        P.draw((gg) => {
          for (let i = 0; i < 4; i++) {
            const lx = box.x0 + box.w * (0.22 + i * 0.19);
            const ly = box.y0 + box.h * (0.68 - (i % 2) * 0.06);
            gg.fillStyle = i % 2 ? C.lanternGlow : C.blossomA;
            D.ell(gg, lx, ly, box.w * 0.07, box.h * 0.09);
            gg.fillStyle = '#fff5cc';
            D.ell(gg, lx, ly, box.w * 0.04, box.h * 0.05);
          }
        });
        P.glow((gc) => {
          for (let i = 0; i < 4; i++) {
            const lx = box.x0 + box.w * (0.22 + i * 0.19);
            const ly = box.y0 + box.h * (0.68 - (i % 2) * 0.06);
            D.ell(gc, lx, ly, box.w * 0.075, box.h * 0.095);
          }
        });
      } else {
        P.draw((gg) => {
          for (let i = 0; i < 4; i++) {
            const px = box.x0 + box.w * (0.22 + i * 0.19);
            gg.fillStyle = C.cream;
            D.ell(gg, px, box.y0 + box.h * 0.48, box.w * 0.065, box.h * 0.09);
            gg.fillStyle = C.indigo;
            gg.fillRect(px - box.w * 0.055, box.y0 + box.h * 0.46, box.w * 0.11, box.h * 0.04);
          }
          // Warm paper hanging bulb
          gg.fillStyle = C.lanternGlow;
          D.ell(gg, (box.x0 + box.x1) / 2, box.y0 + box.h * 0.76, box.w * 0.07, box.h * 0.08);
        });
        P.glow((gc) => { D.ell(gc, (box.x0 + box.x1) / 2, box.y0 + box.h * 0.76, box.w * 0.09, box.h * 0.10); });
      }
      P.innerShade(C.ink, { alpha: 0.30, blurPx: 6 });
    },
  });
  g.add(frontCard);

  // Side timber cheeks for true 3D volume
  for (const s of [-1, 1]) {
    const side = makeCard(P2.shape.rect(d, h * 0.92), {
      ...base, seed: seed + (s > 0 ? 4 : 7), back: 'kraft', folds: ['bottom'],
      paint: (P) => { P.gradient(C.timber, C.timberDark, 0.35); P.felt(0.7); P.marks('brick', { color: C.ink, alpha: 0.25, size: 0.14 }); },
    });
    side.position.set(s * (w / 2), 0, -d / 2);
    side.rotation.y = Math.PI / 2;
    g.add(side);
  }

  // Slanted striped scalloped paper awning mounted atop the booth
  const awningPts = P2.shape.rect(w + 0.55, d + 0.85);
  const awning = makeCard(awningPts, {
    ...base, seed: seed + 13, back: 'mirror', folds: ['top'],
    paint: paintStripedAwning(awningA, awningB),
  });
  awning.position.set(0, h + 0.15, -d * 0.45);
  awning.rotation.x = -Math.PI / 2 + 0.34;
  g.add(awning);

  const handle = H.popup(null, null, { node: g, height: h + 0.6, x, z, yaw, solid: 1.9, order });
  H.glowing(g);
  H.lamp(x + Math.sin(yaw) * 1.4, 2.1, z + Math.cos(yaw) * 1.4, 0.85, 9);
  return handle;
}

// ---- 6. Open Timber Jetty + Live Rotating 8-Spoke Paper Tide-Wheel -------------------------------------
export function buildTideWheelJetty(H, { x, z, yaw = 0, w = 4.2, d = 3.2, h = 1.05, seed = 750 } = {}) {
  const { THREE } = H;
  const print = H.cardOpts(x, z, 1, null, 1.05);

  // Open timber-posts jetty face (cut gaps between pilings!)
  const facePts = P2.shape.rect(w, h);
  const gap1 = P2.shape.rect(w * 0.24, h * 0.70).map(([px, py]) => [px - w * 0.22, py + 0.08]).reverse();
  const gap2 = P2.shape.rect(w * 0.24, h * 0.70).map(([px, py]) => [px + w * 0.22, py + 0.08]).reverse();

  const paintTimberDeck = (P) => {
    const { box } = P;
    P.gradient(P2.shade(C.timber, 0.14), P2.shade(C.timber, -0.14), 0.3);
    P.felt(0.75);
    P.layer((gg) => {
      for (let i = 0; i < 6; i++) {
        gg.fillStyle = i % 2 ? P2.shade(C.timber, -0.08) : P2.shade(C.timber, 0.06);
        gg.fillRect(box.x0 - 0.1, box.y0 + (box.h * i) / 6 + 0.04, box.w + 0.2, box.h / 6 - 0.08);
      }
    }, C.timber, { lip: 0.7, depth: 0.75 });
  };

  const jetty = platform({
    w, d, h, paper: H.paper, seed, print,
    facePts, holes: { face: [gap1, gap2] },
    paints: { face: paintTimberDeck, deck: paintTimberDeck, support: paintTimberDeck },
  });
  jetty.name = 'tide-jetty';

  // Live Rotating Cut-Paper Waterwheel mounted beside the jetty dipping into the canal!
  const wheelPivot = new THREE.Group();
  wheelPivot.position.set(w * 0.5 + 0.55, 0.78, -d * 0.5);
  wheelPivot.rotation.y = Math.PI / 2;

  const wheelRim = makeCard(circlePts(1.38, 24, 0), {
    holes: [circlePts(0.95, 20, 0).reverse()],
    paper: H.paper, thickness: 0.07, edgeWidth: 0.045, seed: seed + 31,
    pxPerUnit: 56, back: 'mirror', folds: [],
    paint: (P) => {
      P.gradient(C.timber, C.timberDark, 0.35);
      P.marks('rivet', { color: C.brass, alpha: 0.85, size: 0.12, light: C.cream });
    },
  });
  wheelPivot.add(wheelRim);

  // 4 crossed spoke & paddle blades
  for (let i = 0; i < 4; i++) {
    const blade = makeCard(P2.shape.rect(0.28, 3.05).map(([bx, by]) => [bx, by - 1.525]), {
      paper: H.paper, thickness: 0.055, edgeWidth: 0.035, seed: seed + 40 + i,
      pxPerUnit: 52, back: 'mirror', folds: [],
      paint: (P) => { P.gradient(C.vermilion, C.timberDark, 0.3); P.felt(0.5); },
    });
    blade.rotation.z = (i * Math.PI) / 4;
    blade.position.z = (i % 2 ? 0.06 : -0.06);
    wheelPivot.add(blade);
  }
  jetty.userData.deck.add(wheelPivot);

  const handle = H.popup(null, null, { node: jetty, height: h + 1.4, x, z, yaw, order: 2.0 });
  H.walk.add(jetty);

  return {
    handle, jetty,
    update(t) {
      wheelPivot.rotation.z = -t * 0.85;
    },
  };
}

// ---- 7. ZERO-CLIPPING 3D PAPER HERO: Little Lantern-Keeper / Astronomer --------------------------------
// Built strictly per mechanisms.md section 12: T-crossed front + profile cards with clean Z-layer gaps
// so __papercraft.clips() reports 0 clips standing AND mid-stride, plus a real glowing handheld lantern!
export function buildLanternKeeperHero(H) {
  const { THREE } = H;
  const g = new THREE.Group();
  const body = new THREE.Group();
  g.add(body);

  const PROFILE = -Math.PI / 2;
  const T = 0.048, GAP = 0.034, SIDE = 0.015;
  const card = ([pts, paint], seed, { x = 0, y = 0, z = 0, ry = 0, parent = body, back = 'mirror', name = '' } = {}) => {
    const m = makeCard(pts, {
      paint, paper: H.paper, thickness: T, edgeWidth: 0.04, pxPerUnit: 64,
      seed, back, folds: [],
    });
    m.position.set(x, y, z);
    m.rotation.y = ry;
    m.name = name;
    parent.add(m);
    return m;
  };
  const ext = ([pts]) => pts.reduce(
    (e, [px, py]) => ({ x0: Math.min(e.x0, px), x1: Math.max(e.x1, px), y0: Math.min(e.y0, py), y1: Math.max(e.y1, py) }),
    { x0: Infinity, x1: -Infinity, y0: Infinity, y1: -Infinity },
  );
  const behind = (piece, z0) => z0 - T / 2 - GAP - ext(piece).x1;
  const plain = (col) => (P) => {
    P.gradient(P2.shade(col, 0.08), P2.shade(col, -0.10), 0.45);
    P.felt(0.55);
    P.innerShade(C.ink, { alpha: 0.24, blurPx: 7 });
  };

  // Strict front-to-back Z layers so nothing ever cuts into another card:
  // hat (+0.17) > face (+0.085) > cloak/arms (0.0) > legs (-0.17)
  const Z = { hat: 0.17, face: 0.085, cloak: 0.0, legs: -0.17 };

  // 1) Torso: Indigo star-embroidered cloak with crimson scarf & golden clasp
  const cloakFront = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(C.cloak);
    D.poly(gg, [[-0.44, 0], [0.44, 0], [0.34, 1.24], [-0.34, 1.24]]);
    gg.fillStyle = ink(C.cloakTrim);
    gg.fillRect(-0.43, 0.06, 0.86, 0.10);
    gg.fillStyle = ink(C.scarf);
    D.rect(gg, -0.34, 1.06, 0.68, 0.24, 0.08);
    gg.fillStyle = ink(C.brass, 'print');
    D.ell(gg, 0, 1.14, 0.07, 0.07);
    D.ell(gg, -0.18, 0.56, 0.05, 0.05);
    D.ell(gg, 0.18, 0.72, 0.045, 0.045);
    D.ell(gg, 0.08, 0.34, 0.05, 0.05);
  }, { w: 0.96, h: 1.35, name: 'cloak-front' });
  const cloakY = 0.78;
  const cloakBack = (P) => {
    const { box } = P;
    const cx = (box.x0 + box.x1) / 2;
    P.gradient(P2.shade(C.cloak, 0.04), P2.shade(C.cloak, -0.14), 0.4);
    P.felt(0.55);
    P.layer((gg) => {
      gg.fillStyle = C.scarf;
      D.rect(gg, cx - box.w * 0.34, box.y1 - box.h * 0.22, box.w * 0.68, box.h * 0.18, 0.06);
      D.rect(gg, cx - box.w * 0.09, box.y1 - box.h * 0.52, box.w * 0.18, box.h * 0.34, 0.05);
      gg.fillStyle = C.cloakTrim;
      gg.fillRect(box.x0 - 0.1, box.y0 + box.h * 0.05, box.w + 0.2, box.h * 0.08);
    }, C.scarf, { lip: 0.7, shadow: 0.8 });
    // Golden crescent & stars embroidered on the back of the astronomer's cloak!
    P.draw((gg) => {
      gg.fillStyle = C.brass;
      D.ell(gg, cx, box.y0 + box.h * 0.42, box.w * 0.13, box.w * 0.13);
      gg.fillStyle = P2.shade(C.cloak, -0.05);
      D.ell(gg, cx + box.w * 0.06, box.y0 + box.h * 0.44, box.w * 0.10, box.w * 0.10);
      gg.fillStyle = C.cream;
      D.ell(gg, cx - box.w * 0.20, box.y0 + box.h * 0.28, box.w * 0.035, box.w * 0.035);
      D.ell(gg, cx + box.w * 0.20, box.y0 + box.h * 0.58, box.w * 0.035, box.w * 0.035);
    });
    P.innerShade(C.ink, { alpha: 0.28, blurPx: 7 });
  };
  card(cloakFront, 901, { y: cloakY, z: Z.cloak, back: cloakBack, name: 'cloak-front' });

  const cloakSide = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(P2.shade(C.cloak, -0.08));
    D.rect(gg, -0.22, 0.04, 0.44, 1.18, 0.12);
    gg.fillStyle = ink(C.scarf);
    D.rect(gg, -0.22, 1.02, 0.44, 0.20, 0.06);
  }, { w: 0.55, h: 1.28, name: 'cloak-side' });
  card(cloakSide, 902, { y: cloakY, z: behind(cloakSide, Z.cloak), ry: PROFILE, name: 'cloak-side' });

  // 2) Head: Warm paper face with lively eyes & dark bob hair
  const headY = cloakY + 1.28;
  const headFront = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(C.hair);
    D.ell(gg, 0, 0.48, 0.44, 0.44);
    gg.fillStyle = ink(C.skin);
    D.ell(gg, 0, 0.42, 0.36, 0.35);
    gg.fillStyle = ink(C.blossomA, 'print');
    D.ell(gg, -0.18, 0.33, 0.065, 0.045);
    D.ell(gg, 0.18, 0.33, 0.065, 0.045);
    gg.fillStyle = ink(C.ink, 'print');
    D.ell(gg, -0.13, 0.45, 0.045, 0.055);
    D.ell(gg, 0.13, 0.45, 0.045, 0.055);
  }, { w: 0.94, h: 0.96, name: 'head-front' });
  card(headFront, 903, { y: headY, z: Z.face, back: plain(C.hair), name: 'head-front' });

  const headSide = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(C.hair);
    D.ell(gg, -0.04, 0.46, 0.34, 0.36);
  }, { w: 0.76, h: 0.86, name: 'head-side' });
  card(headSide, 904, { y: headY, z: behind(headSide, Z.face), ry: PROFILE, name: 'head-side' });

  // 3) Wide Conical Woven-Paper Hat (sits cleanly on hat layer +0.17)
  const hatY = headY + 0.66;
  const hatFront = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(C.hat);
    D.poly(gg, [[-0.82, 0.06], [0.82, 0.06], [0, 0.72]]);
    gg.fillStyle = ink(C.vermilion);
    D.rect(gg, -0.44, 0.18, 0.88, 0.12, 0.04);
    gg.fillStyle = ink(C.brass, 'print');
    D.ell(gg, 0, 0.68, 0.08, 0.08);
  }, { w: 1.72, h: 0.82, name: 'hat-front' });
  card(hatFront, 905, { y: hatY, z: Z.hat, back: plain(P2.shade(C.hat, -0.06)), name: 'hat-front' });

  // 4) Striding Boots / Legs on hip pivots (on Z.legs = -0.17, clear of cloak!)
  const legPiece = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(C.indigoDark);
    D.rect(gg, -0.11, 0.24, 0.22, 0.60, 0.06);
    gg.fillStyle = ink(C.boots);
    D.rect(gg, -0.12, 0, 0.25, 0.30, 0.08);
  }, { w: 0.34, h: 0.88, name: 'leg' });
  const legL = new THREE.Group(), legR = new THREE.Group();
  legL.position.set(-0.20, 0.82, Z.legs);
  legR.position.set(0.20, 0.82, Z.legs);
  body.add(legL, legR);
  card(legPiece, 906, { y: -0.82, parent: legL, name: 'leg-L' });
  card(legPiece, 907, { y: -0.82, parent: legR, name: 'leg-R' });

  // 5) Articulated Arms hanging BESIDE the cloak (x = ±0.50, never sweeping into torso)
  const armPiece = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(C.cloak);
    D.rect(gg, -0.10, 0.18, 0.20, 0.68, 0.07);
    gg.fillStyle = ink(C.skin);
    D.ell(gg, 0, 0.14, 0.10, 0.10);
  }, { w: 0.28, h: 0.90, name: 'arm' });
  const armL = new THREE.Group(), armR = new THREE.Group();
  armL.position.set(-0.50 - SIDE, cloakY + 1.10, Z.cloak);
  armR.position.set(0.50 + SIDE, cloakY + 1.10, Z.cloak);
  body.add(armL, armR);
  card(armPiece, 908, { y: -0.82, parent: armL, name: 'arm-L' });
  card(armPiece, 909, { y: -0.82, parent: armR, name: 'arm-R' });

  // 6) Glowing Handheld Miniature Paper Lantern carried in front of right hand!
  const handLantern = new THREE.Group();
  handLantern.position.set(0.16, -0.76, 0.26); // well forward & outside right arm: zero clipping!
  const hlPts = P2.fromDrawing((gg) => {
    D.rect(gg, -0.04, 0.50, 0.08, 0.26);
    D.ell(gg, 0, 0.30, 0.22, 0.26);
    D.rect(gg, -0.05, 0.0, 0.10, 0.09);
  }, { w: 0.54, h: 0.80, name: 'hand-lantern' });
  const hlCard = makeCard(hlPts, {
    paper: H.paper, thickness: 0.04, edgeWidth: 0.025, seed: 915, pxPerUnit: 64,
    back: 'mirror', folds: [],
    paint: (P) => {
      const { box } = P;
      const cx = (box.x0 + box.x1) / 2, cy = box.y0 + box.h * 0.38;
      P.fill(C.vermilion);
      P.draw((gg) => {
        gg.fillStyle = C.lanternGlow;
        D.ell(gg, cx, cy, box.w * 0.36, box.h * 0.28);
        gg.fillStyle = '#fff9d6';
        D.ell(gg, cx, cy, box.w * 0.22, box.h * 0.16);
      });
      P.glow((gc) => { D.ell(gc, cx, cy, box.w * 0.40, box.h * 0.32); });
    },
  });
  hlCard.name = 'hand-lantern';
  hlCard.position.set(0, -0.58, 0);
  handLantern.add(hlCard);

  // Real warm dynamic light attached to the hero's handheld lantern!
  const lanternLight = new THREE.PointLight('#ffb866', 0, 12, 1.0);
  lanternLight.position.set(0, -0.30, 0.15);
  handLantern.add(lanternLight);
  armR.add(handLantern);

  H.glowing(g);

  g.userData.lanternLight = lanternLight;
  g.userData.stride = (walked, gait) => {
    const ph = walked * 2.1;
    const sw = Math.sin(ph) * 0.42 * gait;
    legL.rotation.x = sw;
    legR.rotation.x = -sw;
    armL.rotation.x = -sw * 0.85;
    armR.rotation.x = sw * 0.35 - 0.18 * gait; // lantern arm swings gentler and holds lantern slightly forward
    handLantern.rotation.x = -armR.rotation.x * 0.75; // lantern stays nearly vertical like a real pendulum
    body.position.y = Math.abs(Math.sin(ph)) * 0.07 * gait;
  };
  return g;
}
