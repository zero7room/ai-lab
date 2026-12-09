// Shared high-craft layered paper print & architectural builders for our 6 original worlds.
// Every builder follows SKILL.md law 4: 3-5 inks, layered cut lips + short warm shadows, countable bold motifs,
// rich window frames/shutters/flower-boxes, scalloped tile roofs, and glowing emissive masks.
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { makeCard, boxFold, prismFold, layeredCard } from 'papercraft/lib/paperkit-3d.js';

const D = P2.draw2;

export function circlePts(r, n = 28, cy = 0) {
  return Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    return [Math.cos(a) * r, cy + Math.sin(a) * r];
  });
}

/** High-craft broadleaf / citrus / olive / sunflower / blossom tree (slotted full cross). */
export function buildCraftTree(H, rnd, {
  x, z, h = 8.0, crown = '#5a8a56', deep = '#3c633b', accentA = '#f4e3a8', accentB = '#e88b48',
  trunk = '#6e472d', ink = '#2b201c', fruit = true, scale = 1, sway = 0.42, order = null,
} = {}) {
  const w = h * (0.76 + rnd() * 0.14);
  const crownH = h * 0.70, trunkW = w * 0.20, trunkTop = h - crownH + 0.35;
  const cy = h - crownH * 0.50, rx = w * 0.50, ry = crownH * 0.50;
  const lobes = 6 + Math.floor(rnd() * 3);
  const pts = [[-trunkW * 0.62, 0], [trunkW * 0.62, 0], [trunkW * 0.44, trunkTop]];
  for (let i = 0; i <= 48; i++) {
    const a = -0.32 * Math.PI + (i / 48) * (1.64 * Math.PI);
    const wave = 1 + 0.13 * Math.sin(a * lobes + 0.5) + 0.05 * Math.cos(a * (lobes - 2) - 0.7);
    pts.push([Math.cos(a) * rx * wave, Math.max(trunkTop * 0.72, cy + Math.sin(a) * ry * wave)]);
  }
  pts.push([-trunkW * 0.44, trunkTop]);
  const outline = P2.roughen(pts, rnd, { amp: 0.055, keepBase: true }).map(([px, py]) => [px, py < 0.04 ? 0 : py]);

  const paint = (P) => {
    const { box, r } = P;
    P.gradient(P2.shade(crown, 0.15), P2.shade(crown, -0.16), 0.4);
    P.felt(0.75);
    // Deep shadow canopy lobes
    P.layer((g) => {
      g.fillStyle = deep;
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * 6.283 + 0.3;
        D.ell(g, (box.x0 + box.x1) / 2 + Math.cos(a) * box.w * 0.24, box.y0 + box.h * 0.60 + Math.sin(a) * box.h * 0.17, box.w * 0.17, box.h * 0.13);
      }
    }, deep, { lip: 0.65, shadow: 0.85 });
    // Tapered branching trunk
    P.layer((g) => {
      const cx = (box.x0 + box.x1) / 2, ySplit = box.y0 + box.h * 0.36;
      g.fillStyle = trunk;
      P2.fillLimb(g, cx, box.y0 - 0.1, cx - box.w * 0.02, (box.y0 + ySplit) / 2, cx, ySplit + box.h * 0.12, box.w * 0.15, box.w * 0.085);
      for (const [tx, ty, mx, my] of [[-0.28, 0.72, -0.14, 0.55], [-0.10, 0.82, -0.05, 0.62], [0.12, 0.80, 0.08, 0.60], [0.30, 0.64, 0.16, 0.50]]) {
        P2.fillLimb(g, cx, ySplit, cx + box.w * mx, box.y0 + box.h * my, cx + box.w * tx, box.y0 + box.h * ty, box.w * 0.06, box.w * 0.022);
      }
    }, trunk, { lip: 0.65, shadow: 0.95 });
    // Bold countable leaves + contrasting blossoms/fruits!
    const cx0 = (box.x0 + box.x1) / 2, cy0 = box.y0 + box.h * 0.62;
    P.layer((g) => {
      g.fillStyle = P2.shade(crown, 0.18);
      for (let i = 0; i < 18; i++) {
        const a = (i / 18) * 6.283 + (r() - 0.5) * 0.35;
        const rad = (i % 2 ? 0.20 : 0.37) * (0.85 + r() * 0.25);
        const lx = cx0 + Math.cos(a) * box.w * rad, ly = cy0 + Math.sin(a) * box.h * rad * 0.8;
        if (ly > box.y0 + box.h * 0.32) P2.fillLeaf(g, lx, ly, box.w * 0.16, a, 0.36);
      }
    }, P2.shade(crown, 0.18), { lip: 0.9, shadow: 0.85 });
    if (fruit) {
      P.layer((g) => {
        for (let i = 0; i < 12; i++) {
          const a = (i / 12) * 6.283 + r() * 0.4;
          const rad = (i % 3 === 0 ? 0.16 : 0.32) * (0.8 + r() * 0.3);
          const fx = cx0 + Math.cos(a) * box.w * rad, fy = cy0 + Math.sin(a) * box.h * rad * 0.78;
          if (fy > box.y0 + box.h * 0.34) {
            g.fillStyle = i % 3 === 0 ? accentA : accentB;
            D.ell(g, fx, fy, box.w * 0.058, box.w * 0.058);
          }
        }
      }, accentB, { lip: 0.95, shadow: 0.85 });
    }
    P.innerShade(ink, { alpha: 0.30, blurPx: 8 });
  };
  return H.popup(outline, paint, { x, z, cross: true, scale, sway, order });
}

/** High-craft Cypress / Conifer Tree (tiered scalloped boughs with pale cut lips). */
export function buildCraftCypress(H, rnd, {
  x, z, h = 9.0, leaf = '#3f6e52', hi = '#6f9c74', trunk = '#5c3c28', ink = '#241c18', scale = 1, sway = 0.38,
} = {}) {
  const w = h * (0.40 + rnd() * 0.12), tw = w * 0.20, baseH = h * 0.15;
  const tiers = 5;
  const right = [[tw * 0.65, 0], [tw * 0.48, baseH]], left = [];
  for (let i = 0; i < tiers; i++) {
    const t0 = i / tiers, t1 = (i + 1) / tiers;
    const y0 = baseH + (h - baseH) * t0 * 0.88, y1 = baseH + (h - baseH) * Math.min(1, t1 * 0.94);
    const w0 = (w * 0.54) * (1 - t0 * 0.65) * (0.94 + rnd() * 0.12);
    right.push([w0 * 0.84, y0 - 0.1], [w0, y0 + (y1 - y0) * 0.28], [w0 * 0.82, y0 + (y1 - y0) * 0.68]);
    if (i < tiers - 1) right.push([w0 * 0.55, y1 - 0.06]);
    left.push([-w0 * 0.84, y0 - 0.1], [-w0, y0 + (y1 - y0) * 0.28], [-w0 * 0.82, y0 + (y1 - y0) * 0.68]);
    if (i < tiers - 1) left.push([-w0 * 0.55, y1 - 0.06]);
  }
  const pts = P2.roughen([[-tw * 0.65, 0], ...right, [0, h], ...left.reverse(), [-tw * 0.48, baseH]], rnd, { amp: 0.045, keepBase: true }).map(([px, py]) => [px, py < 0.04 ? 0 : py]);
  const paint = (P) => {
    const { box } = P;
    P.gradient(P2.shade(leaf, 0.14), P2.shade(leaf, -0.18), 0.35);
    P.felt(0.75);
    P.layer((g) => { g.fillStyle = trunk; D.rect(g, (box.x0 + box.x1) / 2 - box.w * 0.12, box.y0, box.w * 0.24, box.h * 0.22, 0.04); }, trunk, { lip: 0.5 });
    for (let i = 0; i < tiers; i++) {
      const f = i / tiers, y = box.y0 + box.h * (0.18 + f * 0.64), bw = box.w * (0.86 - f * 0.48);
      const col = i % 2 ? P2.mix(leaf, hi, 0.42) : P2.shade(leaf, 0.04 + f * 0.07);
      P.layer((g) => {
        g.fillStyle = col;
        for (let b = 0; b < 4; b++) D.ell(g, (box.x0 + box.x1) / 2 + (b / 3 - 0.5) * bw * 0.65, y + (b % 2 ? 0.12 : 0), bw * 0.26, box.h * 0.10);
      }, col, { lip: 0.95, rim: 0.5, shadow: 0.9 });
    }
    P.innerShade(ink, { alpha: 0.34, blurPx: 8 });
  };
  return H.popup(pts, paint, { x, z, cross: true, scale, sway });
}

/** High-craft Layered Storybook Bush / Flowerbed Stack (2 cards on one hinge, rich blossoms). */
export function buildCraftBush(H, rnd, {
  x, z, w = 5.0, base = '#52805a', bloomA = '#f4e3a8', bloomB = '#e27462', yaw = 0, scale = 1, sway = 0.55,
} = {}) {
  const m = (ww, hh, l) => P2.roughen(P2.shape.mound(rnd, { w: ww, h: hh, lobes: l, depth: 0.18 }), rnd);
  const paintBack = (P) => { P.gradient(P2.shade(base, 0.08), P2.shade(base, -0.22), 0.35); P.felt(0.75); P.innerShade('#201816', { alpha: 0.32, blurPx: 7 }); };
  const paintFront = (P) => {
    const { box, r } = P;
    P.gradient(P2.shade(base, 0.18), P2.shade(base, -0.10), 0.35); P.felt(0.75);
    P.layer((g) => {
      for (let i = 0; i < 9; i++) {
        const fx = box.x0 + box.w * (0.14 + (i / 8) * 0.72 + (r() - 0.5) * 0.05);
        const fy = box.y0 + box.h * (0.34 + (i % 2) * 0.28 + (r() - 0.5) * 0.08);
        g.fillStyle = i % 2 ? bloomA : bloomB;
        const rad = box.w * 0.068;
        for (let p = 0; p < 5; p++) { const a = (p / 5) * 6.283; D.ell(g, fx + Math.cos(a) * rad * 0.5, fy + Math.sin(a) * rad * 0.5, rad * 0.44, rad * 0.40); }
      }
    }, bloomA, { lip: 0.95, shadow: 0.85 });
    P.draw((g) => {
      g.fillStyle = '#f2c255';
      for (let i = 0; i < 9; i++) D.ell(g, box.x0 + box.w * (0.14 + (i / 8) * 0.72), box.y0 + box.h * (0.34 + (i % 2) * 0.28), box.w * 0.02, box.w * 0.02);
    });
    P.innerShade('#201816', { alpha: 0.28, blurPx: 7 });
  };
  const node = layeredCard([
    { pts: m(w, w * 0.44, 6), paint: paintBack },
    { pts: m(w * 0.76, w * 0.34, 5), paint: paintFront, z: 0.36 },
  ], H.cardOpts(x, z, scale));
  return H.popup(null, null, { node, height: w * 0.44, x, z, yaw, scale, sway });
}

/** High-craft Layered Mountain / Mesa / Cloud-Bank Sails (4 stepped cards, never flat!). */
export function buildLayeredSails(H, rnd, {
  x, z, w = 15, h = 8.5, n = 4, col = '#7a8a9c', crest = '#f4ead6', yaw = 0, lobes = 4, isCloud = false,
} = {}) {
  const layers = Array.from({ length: n }, (_, k) => {
    const ww = w * (1 - k * 0.11), hh = h * (1 - k * 0.18);
    const pts = isCloud
      ? P2.roughen(P2.shape.mound(rnd, { w: ww, h: hh, lobes: 5 + (k % 2), depth: 0.24 }), rnd, { amp: 0.06, keepBase: true })
      : P2.roughen(P2.shape.mound(rnd, { w: ww, h: hh, lobes, depth: 0.14 }), rnd, { amp: 0.06, keepBase: true });
    const c = isCloud ? P2.shade(col, -0.10 + k * 0.08) : P2.shade(col, -0.20 + k * 0.11);
    return {
      pts: pts.map(([px, py]) => [px + (k - 1.5) * w * 0.08, py < 0.04 ? 0 : py]),
      z: k * 0.56,
      paint: (P) => {
        const { box } = P;
        P.gradient(P2.shade(c, 0.14), P2.shade(c, -0.18), 0.42);
        P.felt(0.75);
        if (!isCloud) {
          P.layer((g) => {
            g.fillStyle = P2.shade(c, -0.22);
            g.beginPath(); g.moveTo(box.x0 + box.w * 0.54, box.y1); g.lineTo(box.x1 + 0.1, box.y0); g.lineTo(box.x0 + box.w * 0.38, box.y0); g.closePath(); g.fill();
          }, P2.shade(c, -0.22), { lip: 0.75, shadow: 0.8 });
          P.marks('tick', { color: P2.shade(c, -0.38), alpha: 0.34, size: 0.055, angle: 0.6 });
        } else {
          P.layer((g) => {
            g.fillStyle = crest;
            for (let i = 0; i < 4; i++) D.ell(g, box.x0 + box.w * (0.22 + i * 0.19), box.y0 + box.h * (0.58 + (i % 2) * 0.12), box.w * 0.18, box.h * 0.22);
          }, crest, { lip: 0.9, shadow: 0.65 });
        }
        P.innerShade('#201824', { alpha: 0.30, blurPx: 9 });
      },
    };
  });
  return H.popup(null, null, { node: layeredCard(layers, H.cardOpts(x, z)), height: h, x, z, yaw });
}

/** High-craft Detailed Storybook House (`boxFold` with shutters, flower boxes, scallop tiles & chimney). */
export function buildCraftHouse(H, {
  x, z, yaw = 0, w = 5.4, d = 3.8, wallH = 3.3, roofH = 2.2,
  wall = '#efe2ca', roof = '#c8553d', shutter = '#4b7a68', trim = '#8a5838',
  windowCol = '#ffc966', ink = '#2b201c', chimney = true, seed = 101, order = 2.2,
} = {}) {
  const print = H.cardOpts(x, z, 1, null, 1.05);
  const paintFacade = (hasDoor) => (P) => {
    const { box } = P;
    P.gradient(P2.shade(wall, 0.10), P2.shade(wall, -0.13), 0.35);
    P.felt(0.75);
    P.marks('brick', { color: P2.shade(wall, -0.30), alpha: 0.34, size: 0.095 });
    // Stone plinth & timber cornice
    P.layer((g) => {
      g.fillStyle = P2.shade(wall, -0.22);
      g.fillRect(box.x0 - 0.1, box.y0, box.w + 0.2, box.h * 0.14);
      g.fillStyle = trim;
      g.fillRect(box.x0 - 0.1, box.y1 - box.h * 0.10, box.w + 0.2, box.h * 0.10);
      g.fillRect(box.x0, box.y0, box.w * 0.07, box.h);
      g.fillRect(box.x1 - box.w * 0.07, box.y0, box.w * 0.07, box.h);
    }, trim, { lip: 0.8, shadow: 0.85 });

    // Shuttered glowing windows with flower boxes!
    const xs = hasDoor ? [box.x0 + box.w * 0.22, box.x0 + box.w * 0.78] : [box.x0 + box.w * 0.50];
    const ww = box.w * (hasDoor ? 0.20 : 0.28), wh = box.h * 0.32, wy = box.y0 + box.h * 0.44;
    for (const wx of xs) {
      P.layer((g) => {
        g.fillStyle = shutter;
        D.rect(g, wx - ww * 0.88, wy, ww * 0.34, wh, 0.03);
        D.rect(g, wx + ww * 0.54, wy, ww * 0.34, wh, 0.03);
        g.fillStyle = trim;
        D.rect(g, wx - ww * 0.56, wy - wh * 0.16, ww * 1.12, wh * 0.18, 0.04); // flower box
      }, shutter, { lip: 0.85, shadow: 0.85 });
      P.draw((g) => {
        g.fillStyle = windowCol;
        D.rect(g, wx - ww * 0.48, wy, ww * 0.96, wh, 0.04);
        g.fillStyle = '#fff6ce';
        D.rect(g, wx - ww * 0.30, wy + wh * 0.18, ww * 0.60, wh * 0.62, 0.02);
        g.fillStyle = ink;
        g.fillRect(wx - ww * 0.04, wy, ww * 0.08, wh);
        g.fillRect(wx - ww * 0.48, wy + wh * 0.48, ww * 0.96, wh * 0.07);
        // Little pink & yellow blooms in the flower box!
        g.fillStyle = '#e87882'; D.ell(g, wx - ww * 0.24, wy - wh * 0.02, ww * 0.14, ww * 0.12);
        g.fillStyle = '#f5d264'; D.ell(g, wx + ww * 0.04, wy - wh * 0.01, ww * 0.13, ww * 0.11);
        g.fillStyle = '#e87882'; D.ell(g, wx + ww * 0.28, wy - wh * 0.02, ww * 0.13, ww * 0.11);
      });
      P.glow((gc) => { D.rect(gc, wx - ww * 0.48, wy, ww * 0.96, wh, 0.04); });
    }
    if (hasDoor) {
      const cx = (box.x0 + box.x1) / 2, dw = box.w * 0.24, dh = box.h * 0.54;
      P.layer((g) => { g.fillStyle = shutter; D.rect(g, cx - dw * 0.54, box.y0, dw * 1.08, dh, dw * 0.32); }, shutter, { lip: 0.85, shadow: 0.9 });
      P.draw((g) => {
        g.fillStyle = windowCol; D.ell(g, cx, box.y0 + dh * 0.68, dw * 0.24, dh * 0.14);
        g.fillStyle = '#e6b24c'; D.ell(g, cx + dw * 0.20, box.y0 + dh * 0.38, dw * 0.06, dw * 0.06);
      });
      P.glow((gc) => { D.ell(gc, cx, box.y0 + dh * 0.68, dw * 0.24, dh * 0.14); });
    }
    P.innerShade(ink, { alpha: 0.28, blurPx: 8 });
  };

  const g = boxFold({
    w, d, wallH, roofH, overhang: 0.38, paper: H.paper, seed, print,
    paints: {
      front: paintFacade(true),
      gable: paintFacade(false),
      roof: (P) => {
        P.gradient(P2.shade(roof, 0.14), P2.shade(roof, -0.18), 0.32);
        P.felt(0.7);
        P2.scallopTiles(P, P.box, { color: roof, rows: 6 });
        P.innerShade(ink, { alpha: 0.32, blurPx: 8 });
      },
    },
  });

  let chimneyTop = null;
  if (chimney) {
    const ch = makeCard(P2.shape.rect(w * 0.14, roofH * 0.62), {
      paper: H.paper, seed: seed + 19, pxPerUnit: 54, back: 'kraft', folds: ['bottom'],
      paint: (P) => { P.gradient('#b57d62', '#825440', 0.3); P.marks('brick', { color: ink, alpha: 0.45, size: 0.16 }); },
    });
    ch.position.set(-w * 0.26, -roofH * 0.15, 0);
    g.userData.ridge.add(ch);
    chimneyTop = { object: ch, offset: [0, roofH * 0.64, 0] };
  }

  const handle = H.popup(null, null, { node: g, height: wallH + roofH, x, z, yaw, order });
  H.glowing(g);
  H.lamp(x + Math.sin(yaw) * (d * 0.72), 2.3, z + Math.cos(yaw) * (d * 0.72), 1.05, 11);
  return { handle, group: g, chimneyTop };
}

/** High-craft Striped Market / Conservatory Stall with Scalloped Awning & Glowing Interior. */
export function buildCraftStall(H, {
  x, z, yaw = 0, awningA = '#c94e3b', awningB = '#f6eedc', counter = '#3a5c78', seed = 301, order = 2.0,
} = {}) {
  const { THREE } = H;
  const g = new THREE.Group();
  const w = 3.5, d = 2.0, h = 2.8;
  const base = { paper: H.paper, thickness: 0.075, edgeWidth: 0.055, pxPerUnit: 56 };
  const front = makeCard(P2.shape.rect(w, h), {
    ...base, seed, back: 'kraft', folds: ['bottom'],
    paint: (P) => {
      const { box } = P;
      P.gradient('#8c5c3c', '#5c3a24', 0.35); P.felt(0.7);
      P.layer((gg) => { gg.fillStyle = '#efe3cc'; gg.fillRect(box.x0 + box.w * 0.10, box.y0 + box.h * 0.36, box.w * 0.80, box.h * 0.54); }, '#efe3cc', { lip: 0.6, shadow: 0.85 });
      P.layer((gg) => { gg.fillStyle = counter; gg.fillRect(box.x0 + box.w * 0.05, box.y0 + box.h * 0.04, box.w * 0.90, box.h * 0.30); }, counter, { lip: 0.8 });
      P.draw((gg) => {
        for (let i = 0; i < 4; i++) {
          const px = box.x0 + box.w * (0.22 + i * 0.19);
          gg.fillStyle = i % 2 ? '#e88b52' : '#f2c962';
          D.ell(gg, px, box.y0 + box.h * 0.54, box.w * 0.07, box.h * 0.09);
        }
        gg.fillStyle = '#ffd270'; D.ell(gg, (box.x0 + box.x1) / 2, box.y0 + box.h * 0.78, box.w * 0.075, box.h * 0.085);
      });
      P.glow((gc) => { D.ell(gc, (box.x0 + box.x1) / 2, box.y0 + box.h * 0.78, box.w * 0.09, box.h * 0.10); });
    },
  });
  g.add(front);
  for (const s of [-1, 1]) {
    const side = makeCard(P2.shape.rect(d, h * 0.92), { ...base, seed: seed + s + 5, back: 'kraft', folds: ['bottom'], paint: (P) => { P.fill('#7a4e32'); P.felt(0.7); } });
    side.position.set(s * (w / 2), 0, -d / 2); side.rotation.y = Math.PI / 2; g.add(side);
  }
  const awning = makeCard(P2.shape.rect(w + 0.55, d + 0.85), {
    ...base, seed: seed + 12, back: 'mirror', folds: ['top'],
    paint: (P) => {
      const { box } = P; P.fill(awningB); P.felt(0.65);
      P.layer((gg) => { gg.fillStyle = awningA; for (let i = 0; i < 7; i += 2) gg.fillRect(box.x0 + (box.w * i) / 7, box.y0 - 0.1, box.w / 7, box.h + 0.2); }, awningA, { lip: 0.75 });
    },
  });
  awning.position.set(0, h + 0.15, -d * 0.45); awning.rotation.x = -Math.PI / 2 + 0.34; g.add(awning);
  const handle = H.popup(null, null, { node: g, height: h + 0.6, x, z, yaw, order });
  H.glowing(g);
  return handle;
}

/** High-craft Glowing Paper Streetlamp (slotted full cross + practical light). */
export function buildStreetLamp(H, { x, z, h = 4.0, pole = '#363238', glow = '#ffd06b', seed = 401 } = {}) {
  const pts = P2.fromDrawing((g) => {
    D.rect(g, -0.24, 0, 0.48, 0.24, 0.05);
    D.rect(g, -0.09, 0.20, 0.18, 2.35, 0.03);
    D.rect(g, -0.34, 2.40, 0.68, 0.76, 0.12);
    D.poly(g, [[-0.46, 3.08], [0, 3.45], [0.46, 3.08]]);
  }, { w: 1.1, h: 3.6, name: 'lamp' }).map(([px, py]) => [px * (h / 3.6), py * (h / 3.6)]);
  const paint = (P) => {
    const { box } = P; P.fill(pole); P.felt(0.6);
    const cx = (box.x0 + box.x1) / 2, ly = box.y0 + box.h * 0.68, lh = box.h * 0.20, lw = box.w * 0.54;
    P.draw((g) => { g.fillStyle = glow; D.rect(g, cx - lw / 2, ly, lw, lh, 0.06); g.fillStyle = '#fff8d6'; D.rect(g, cx - lw * 0.3, ly + lh * 0.18, lw * 0.6, lh * 0.62, 0.03); });
    P.glow((gc) => { D.rect(gc, cx - lw / 2, ly, lw, lh, 0.06); });
  };
  const handle = H.popup(pts, paint, { x, z, cross: true, order: 2.1 });
  H.glowing(handle.group);
  H.lamp(x, h * 0.82, z, 0.95, 11);
  return handle;
}

/** High-craft Decorative Paper Arch Bridge spanning a river or canal. */
export function buildStoneArchBridge(H, { x, z, yaw = 0, span = 10.2, width = 3.2, stone = '#c7bba6', rail = '#a85a40', deck = '#996a42', seed = 501 } = {}) {
  const { THREE } = H;
  const g = new THREE.Group();
  const hs = span / 2, hw = width / 2;
  const deckH = (u) => Math.max(0, 1.85 * Math.cos((u / hs) * (Math.PI / 2)));
  const base = { paper: H.paper, thickness: 0.08, edgeWidth: 0.055, pxPerUnit: 56 };
  // Arched plank deck (5 stepped segments)
  const segs = 6, segL = span / segs;
  for (let i = 0; i < segs; i++) {
    const z0 = -hs + i * segL, z1 = z0 + segL, y0 = deckH(z0), y1 = deckH(z1);
    const L = Math.hypot(segL, y1 - y0), ang = Math.atan2(y1 - y0, segL);
    const pl = makeCard(P2.shape.rect(width, L + 0.08), {
      ...base, seed: seed + i, back: 'kraft', folds: ['bottom', 'top'],
      paint: (P) => { P.gradient(P2.shade(deck, 0.12), P2.shade(deck, -0.14), 0.3); P.felt(0.75); P.marks('stripe', { color: P2.shade(deck, -0.4), alpha: 0.42, size: 0.18 }); },
    });
    pl.position.set(0, y0, z0);
    pl.rotation.x = Math.PI / 2 - ang;
    g.add(pl);
  }
  // Leaning stone + coloured parapet side cards with arched opening!
  const aw = hs * 0.64, ah = 1.45, ext = hs * 1.06;
  const sidePts = [[-ext, 0], [-aw, 0]];
  for (let i = 1; i < 16; i++) { const a = Math.PI - (Math.PI * i) / 16; sidePts.push([Math.cos(a) * aw, Math.sin(a) * ah]); }
  sidePts.push([aw, 0], [ext, 0]);
  for (let i = 0; i <= 24; i++) { const ux = ext - (2 * ext * i) / 24; sidePts.push([ux, deckH(ux) + 1.1]); }
  const sidePaint = (P) => {
    const { box } = P;
    P.gradient(P2.shade(stone, 0.12), P2.shade(stone, -0.16), 0.35); P.felt(0.75);
    P.marks('brick', { color: P2.shade(stone, -0.4), alpha: 0.45, size: 0.08 });
    P.layer((gg) => {
      gg.fillStyle = rail; gg.beginPath();
      for (let i = 0; i <= 32; i++) { const ux = box.x0 + (box.w * i) / 32; (i ? gg.lineTo : gg.moveTo).call(gg, ux, deckH(ux) + 0.12); }
      gg.lineTo(box.x1 + 0.2, box.y1 + 0.2); gg.lineTo(box.x0 - 0.2, box.y1 + 0.2); gg.closePath(); gg.fill();
    }, rail, { lip: 0.9, shadow: 0.85 });
  };
  for (const sg of [-1, 1]) {
    const sc = makeCard(sidePts, { ...base, seed: seed + 20 + sg, back: 'mirror', folds: ['bottom'], paint: sidePaint });
    const f = new THREE.Group(); f.position.set(sg * (hw + 0.12), 0, 0); f.rotation.y = sg > 0 ? -Math.PI / 2 : Math.PI / 2;
    sc.rotation.x = -0.22; f.add(sc); g.add(f);
  }
  return H.popup(null, null, { node: g, height: 3.1, x, z, yaw, order: 1.9 });
}

/** High-craft Rotating Exposed Clockwork Brass Gear Card (with real cut central axle hole!). */
export function buildClockworkGear(H, { r = 1.6, teeth = 10, col = '#e6b24d', seed = 601 } = {}) {
  const pts = [];
  const N = teeth * 4;
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2;
    const rad = (i % 4 === 1 || i % 4 === 2) ? r : r * 0.78;
    pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
  }
  return makeCard(pts, {
    holes: [circlePts(r * 0.36, 18, 0).reverse()],
    paper: H.paper, thickness: 0.07, edgeWidth: 0.04, seed, pxPerUnit: 58, back: 'mirror', folds: [],
    paint: (P) => {
      P.gradient(P2.shade(col, 0.18), P2.shade(col, -0.22), 0.4); P.felt(0.55);
      P.marks('rivet', { color: '#3b2416', alpha: 0.58, size: 0.12, light: '#fff4d6' });
    },
  });
}
