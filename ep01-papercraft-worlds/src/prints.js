// Astral Tide Lantern Island — 100% original layered paper collage prints & silhouettes.
// Every piece follows SKILL.md law 4: 3-5 inks, 3+ value steps, bold countable motifs,
// layered cut lips + short warm shadows, quiet paper fibre, and glowing emissive masks (P.glow).
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { C } from './palette.js';

const D = P2.draw2;

// ---- Reusable silhouette generators --------------------------------------------------------------------
export function blossomTreeOutline(rnd, { w = 6.2, h = 8.2, lobes = 7 } = {}) {
  const crownH = h * 0.72, trunkW = w * 0.20, trunkTop = h - crownH + 0.35;
  const cx = 0, cy = h - crownH * 0.52, rx = w * 0.50, ry = crownH * 0.50;
  const pts = [[-trunkW * 0.62, 0], [trunkW * 0.62, 0], [trunkW * 0.44, trunkTop]];
  const N = 56;
  for (let i = 0; i <= N; i++) {
    const a = -0.32 * Math.PI + (i / N) * (1.64 * Math.PI);
    const wave = 1 + 0.13 * Math.sin(a * lobes + 0.4) + 0.05 * Math.cos(a * (lobes - 2) - 0.8);
    const x = cx + Math.cos(a) * rx * wave;
    const y = Math.max(trunkTop * 0.72, cy + Math.sin(a) * ry * wave);
    pts.push([x, y]);
  }
  pts.push([-trunkW * 0.44, trunkTop]);
  return P2.roughen(pts, rnd, { amp: 0.055, keepBase: true }).map(([x, y]) => [x, y < 0.04 ? 0 : y]);
}

export function coastalPineOutline(rnd, { w = 5.4, h = 9.0, tiers = 4 } = {}) {
  const tw = w * 0.18, baseH = h * 0.18;
  const right = [[tw * 0.65, 0], [tw * 0.48, baseH]];
  const left = [];
  for (let i = 0; i < tiers; i++) {
    const t0 = i / tiers, t1 = (i + 1) / tiers;
    const y0 = baseH + (h - baseH) * t0 * 0.88;
    const y1 = baseH + (h - baseH) * Math.min(1, t1 * 0.94);
    const w0 = (w * 0.52) * (1 - t0 * 0.66) * (0.94 + rnd() * 0.12);
    const wIn = w0 * 0.54;
    // Chunky scalloped cloud-pine bough (never needle spikes)
    right.push([w0 * 0.82, y0 - 0.12], [w0, y0 + (y1 - y0) * 0.25], [w0 * 0.84, y0 + (y1 - y0) * 0.65]);
    if (i < tiers - 1) right.push([wIn, y1 - 0.08]);
    left.push([-w0 * 0.82, y0 - 0.12], [-w0, y0 + (y1 - y0) * 0.25], [-w0 * 0.84, y0 + (y1 - y0) * 0.65]);
    if (i < tiers - 1) left.push([-wIn, y1 - 0.08]);
  }
  const pts = [[-tw * 0.65, 0], ...right, [0, h], ...left.reverse(), [-tw * 0.48, baseH]];
  return P2.roughen(pts, rnd, { amp: 0.05, keepBase: true }).map(([x, y]) => [x, y < 0.04 ? 0 : y]);
}

export function cliffSailOutline(rnd, { w = 10, h = 7.5, lean = 0.18 } = {}) {
  const pts = [[w / 2, 0]];
  const N = 26;
  for (let i = 1; i < N; i++) {
    const t = i / N, x = w / 2 - t * w;
    const k = Math.min(1, Math.abs(x / (w / 2) - lean));
    const shoulder = 1 - Math.pow(k, 1.55);
    const bump = 0.93 + 0.07 * Math.sin(t * 9.5 + 0.6) + 0.04 * Math.cos(t * 17);
    pts.push([x, Math.max(0.15, h * shoulder * bump)]);
  }
  pts.push([-w / 2, 0]);
  return P2.roughen(pts, rnd, { amp: 0.07, keepBase: true }).map(([x, y]) => [x, y < 0.04 ? 0 : y]);
}

// ---- Layered collage printers --------------------------------------------------------------------------

/** Sakura / Magnolia Blossom Tree: mahogany limbs + 18-24 layered chunky petals in 3 blush-cream tones. */
export function paintBlossomTree({ crown = C.blossomA, accent = C.blossomB, deep = C.blossomC, trunk = C.timberDark } = {}) {
  return (P) => {
    const { box, r } = P;
    P.gradient(P2.shade(crown, 0.14), P2.shade(crown, -0.14), 0.42);
    P.felt(0.75);

    // Inner darker blossom canopy ring for layered depth
    P.layer((g) => {
      g.fillStyle = P2.shade(deep, -0.05);
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + 0.3;
        const cx = (box.x0 + box.x1) / 2 + Math.cos(a) * box.w * 0.25;
        const cy = box.y0 + box.h * 0.60 + Math.sin(a) * box.h * 0.18;
        D.ell(g, cx, cy, box.w * 0.18, box.h * 0.13);
      }
    }, deep, { lip: 0.6, shadow: 0.85 });

    // Chunky mahogany trunk & spreading limbs reaching toward crown rim
    P.layer((g) => {
      const cx = (box.x0 + box.x1) / 2;
      const yBase = box.y0 - 0.1, ySplit = box.y0 + box.h * 0.36;
      g.fillStyle = trunk;
      P2.fillLimb(g, cx, yBase, cx - box.w * 0.02, (yBase + ySplit) / 2, cx, ySplit + box.h * 0.12, box.w * 0.16, box.w * 0.09);
      const branches = [
        [-0.30, 0.72, -0.16, 0.56], [-0.14, 0.82, -0.08, 0.62], [0.04, 0.84, 0.02, 0.64],
        [0.24, 0.76, 0.14, 0.58], [0.32, 0.60, 0.18, 0.48], [-0.28, 0.54, -0.16, 0.46],
      ];
      for (const [tx, ty, mx, my] of branches) {
        P2.fillLimb(g, cx, ySplit, cx + box.w * mx, box.y0 + box.h * my, cx + box.w * tx, box.y0 + box.h * ty, box.w * 0.065, box.w * 0.024);
      }
    }, trunk, { lip: 0.65, shadow: 1.0 });

    // Countable bold blossom clusters (18-24 chunky 5-petal rosettes & leaves)
    const cx0 = (box.x0 + box.x1) / 2, cy0 = box.y0 + box.h * 0.61;
    const spots = [];
    for (let i = 0; i < 22; i++) {
      const a = (i / 22) * Math.PI * 2 + (r() - 0.5) * 0.35;
      const rad = (i % 3 === 0 ? 0.16 : i % 3 === 1 ? 0.30 : 0.40) * (0.85 + r() * 0.25);
      const x = cx0 + Math.cos(a) * box.w * rad;
      const y = cy0 + Math.sin(a) * box.h * (rad * 0.82);
      if (y > box.y0 + box.h * 0.30) spots.push([x, y, box.w * (0.068 + r() * 0.028), i % 3]);
    }
    // Batch 1: deep coral blossoms
    P.layer((g) => {
      g.fillStyle = deep;
      for (const [x, y, s, k] of spots) if (k === 0) {
        for (let p = 0; p < 5; p++) { const pa = (p / 5) * 6.283 + x; D.ell(g, x + Math.cos(pa) * s * 0.48, y + Math.sin(pa) * s * 0.48, s * 0.46, s * 0.36); }
      }
    }, deep, { lip: 0.9, shadow: 0.9 });
    // Batch 2: pale cream-pink blossoms
    P.layer((g) => {
      g.fillStyle = accent;
      for (const [x, y, s, k] of spots) if (k !== 0) {
        for (let p = 0; p < 5; p++) { const pa = (p / 5) * 6.283 + y; D.ell(g, x + Math.cos(pa) * s * 0.5, y + Math.sin(pa) * s * 0.5, s * 0.46, s * 0.36); }
      }
    }, accent, { lip: 1.0, shadow: 0.95 });
    // Tiny brass-gold flower stamens
    P.draw((g) => {
      g.fillStyle = C.brass;
      for (const [x, y, s] of spots) D.ell(g, x, y, s * 0.22, s * 0.22);
    });
    P.innerShade(C.ink, { alpha: 0.32, blurPx: 9 });
  };
}

/** Coastal Cloud-Pine Tree: layered jade-pine scalloped boughs with pale celadon cut lips & golden cones. */
export function paintCoastalPine({ leaf = C.pine, hi = C.pineLight, trunk = C.timberDark } = {}) {
  return (P) => {
    const { box, r } = P;
    P.gradient(P2.shade(leaf, 0.14), P2.shade(leaf, -0.18), 0.35);
    P.felt(0.75);

    // Trunk base
    P.layer((g) => {
      const cx = (box.x0 + box.x1) / 2;
      g.fillStyle = trunk;
      D.rect(g, cx - box.w * 0.11, box.y0 - 0.1, box.w * 0.22, box.h * 0.26, 0.04);
    }, trunk, { lip: 0.5, shadow: 0.8 });

    // 4 stepped scalloped foliage tiers with pale cut-edge rim
    const tiers = 4;
    for (let i = 0; i < tiers; i++) {
      const f = i / tiers;
      const y = box.y0 + box.h * (0.20 + f * 0.62);
      const tw = box.w * (0.86 - f * 0.48), th = box.h * 0.22;
      const col = i % 2 === 0 ? P2.shade(leaf, 0.04 + f * 0.08) : P2.mix(leaf, hi, 0.45);
      P.layer((g) => {
        g.fillStyle = col;
        const cx = (box.x0 + box.x1) / 2;
        const blobs = 5 - Math.floor(i * 0.6);
        for (let b = 0; b < blobs; b++) {
          const u = blobs === 1 ? 0 : (b / (blobs - 1) - 0.5) * tw * 0.72;
          D.ell(g, cx + u, y + (b % 2 ? th * 0.18 : 0), tw * 0.24, th * 0.52);
        }
      }, col, { lip: 1.0, rim: 0.55, shadow: 1.0 });
    }

    // Accent needles / golden-cream pine buds
    P.draw((g) => {
      g.fillStyle = P2.rgba(C.cream, 0.75);
      for (let i = 0; i < 16; i++) {
        const f = 0.24 + r() * 0.66;
        const span = (1 - f) * box.w * 0.42;
        const x = (box.x0 + box.x1) / 2 + (r() - 0.5) * 2 * span;
        const y = box.y0 + box.h * f;
        D.ell(g, x, y, box.w * 0.028, box.w * 0.042);
      }
    });
    P.innerShade(C.ink, { alpha: 0.36, blurPx: 9 });
  };
}

/** Hydrangea / Coastal Shrub: scalloped dark foliage rim + lighter inner panel + flower clusters. */
export function paintHydrangea({ base = C.hydrangeaB, bloom = C.hydrangea, accent = C.cream, withFlowers = true } = {}) {
  return (P) => {
    const { box, r } = P;
    P.gradient(P2.shade(base, 0.14), P2.shade(base, -0.18), 0.35);
    P.felt(0.75);
    // Bold leaf silhouettes
    P.layer((g) => {
      g.fillStyle = P2.shade(base, -0.18);
      for (let i = 0; i < 12; i++) {
        const x = box.x0 + box.w * (0.12 + r() * 0.76);
        const y = box.y0 + box.h * (0.16 + r() * 0.68);
        P2.fillLeaf(g, x, y, box.w * 0.17, (r() - 0.5) * 2.4, 0.38);
      }
    }, P2.shade(base, -0.18), { lip: 0.8, shadow: 0.85 });

    if (withFlowers) {
      P.layer((g) => {
        for (let c = 0; c < 6; c++) {
          const cx = box.x0 + box.w * (0.18 + (c / 5) * 0.64 + (r() - 0.5) * 0.06);
          const cy = box.y0 + box.h * (0.36 + (c % 2) * 0.26 + (r() - 0.5) * 0.08);
          const rad = box.w * 0.085;
          g.fillStyle = c % 3 === 0 ? accent : bloom;
          for (let p = 0; p < 5; p++) {
            const a = (p / 5) * 6.283 + c;
            D.ell(g, cx + Math.cos(a) * rad * 0.55, cy + Math.sin(a) * rad * 0.55, rad * 0.45, rad * 0.42);
          }
        }
      }, bloom, { lip: 1.0, shadow: 0.9 });
      P.draw((g) => {
        g.fillStyle = C.brass;
        for (let c = 0; c < 6; c++) {
          const cx = box.x0 + box.w * (0.18 + (c / 5) * 0.64);
          const cy = box.y0 + box.h * (0.36 + (c % 2) * 0.26);
          D.ell(g, cx, cy, box.w * 0.022, box.w * 0.022);
        }
      });
    }
    P.innerShade(C.ink, { alpha: 0.34, blurPx: 8 });
  };
}

/** Coastal Slate Cliff Sail: stepped rock facets + pale mineral crest + coastal lichen dots. */
export function paintCoastalCliff(col = C.cliff, crest = C.cream) {
  return (P) => {
    const { box, pts } = P;
    P.gradient(P2.shade(col, 0.14), P2.shade(col, -0.18), 0.45);
    P.felt(0.8);
    // Darker shadowed rock facet on the right side
    P.layer((g) => {
      g.fillStyle = P2.shade(col, -0.22);
      g.beginPath();
      g.moveTo(box.x0 + box.w * 0.54, box.y1 + 0.1);
      g.lineTo(box.x1 + 0.2, box.y0 - 0.1);
      g.lineTo(box.x0 + box.w * 0.40, box.y0 - 0.1);
      g.closePath();
      g.fill();
    }, P2.shade(col, -0.22), { lip: 0.75, shadow: 0.9 });
    // Pale limestone crest stripe along the top ridge
    P.layer((g) => {
      g.strokeStyle = P2.mix(col, crest, 0.65);
      g.lineWidth = box.h * 0.09;
      g.beginPath();
      pts.forEach(([x, y], i) => { if (y > box.h * 0.12) (i === 0 ? g.moveTo : g.lineTo).call(g, x, y - box.h * 0.03); });
      g.stroke();
    }, crest, { lip: 0.9, shadow: 0.5 });
    P.marks('tick', { color: P2.shade(col, -0.42), alpha: 0.35, size: 0.055, angle: 0.65 });
    P.innerShade(C.ink, { alpha: 0.38, blurPx: 10 });
  };
}

/** Observatory Base Stone Wall: ashlar stone masonry + glowing arched lancet window + brass trim. */
export function paintObservatoryBaseWall({ hasDoor = false, hasWindow = true } = {}) {
  return (P) => {
    const { box } = P;
    P.gradient(P2.shade(C.stoneWarm, 0.10), P2.shade(C.stone, -0.14), 0.35);
    P.felt(0.75);
    P.marks('brick', { color: P2.shade(C.stone, -0.38), alpha: 0.48, size: 0.09 });

    // Carved indigo plinth band at base & brass cornice at top
    P.layer((g) => {
      g.fillStyle = C.indigoDark;
      g.fillRect(box.x0 - 0.1, box.y0, box.w + 0.2, box.h * 0.13);
      g.fillStyle = C.brass;
      g.fillRect(box.x0 - 0.1, box.y1 - box.h * 0.10, box.w + 0.2, box.h * 0.075);
    }, C.indigoDark, { lip: 0.85, shadow: 0.85 });

    const cx = (box.x0 + box.x1) / 2;
    if (hasDoor) {
      const dw = box.w * 0.42, dh = box.h * 0.56;
      P.layer((g) => {
        g.fillStyle = C.vermilion;
        D.rect(g, cx - dw * 0.58, box.y0, dw * 1.16, dh * 1.06, dw * 0.32);
      }, C.vermilion, { lip: 0.9, shadow: 0.95 });
      P.layer((g) => {
        g.fillStyle = C.timberDark;
        D.rect(g, cx - dw * 0.44, box.y0, dw * 0.88, dh * 0.94, dw * 0.26);
      }, C.timberDark, { lip: 0.5, shadow: 0.6 });
      // Glowing transom fanlight above door
      P.draw((g) => {
        g.fillStyle = C.lanternGlow;
        D.ell(g, cx, box.y0 + dh * 0.72, dw * 0.24, dh * 0.14);
        g.fillStyle = C.brass;
        D.ell(g, cx + dw * 0.18, box.y0 + dh * 0.42, dw * 0.05, dw * 0.05);
      });
      P.glow((gc) => { D.ell(gc, cx, box.y0 + dh * 0.72, dw * 0.24, dh * 0.14); });
    } else if (hasWindow) {
      const ww = box.w * 0.36, wh = box.h * 0.42, wy = box.y0 + box.h * 0.30;
      P.layer((g) => {
        g.fillStyle = C.indigo;
        D.rect(g, cx - ww * 0.62, wy - wh * 0.08, ww * 1.24, wh * 1.16, ww * 0.34);
      }, C.indigo, { lip: 0.9, shadow: 0.9 });
      P.draw((g) => {
        g.fillStyle = C.lanternGlow;
        D.rect(g, cx - ww * 0.42, wy + wh * 0.04, ww * 0.84, wh * 0.92, ww * 0.24);
        g.fillStyle = '#fff3c4';
        D.rect(g, cx - ww * 0.26, wy + wh * 0.18, ww * 0.52, wh * 0.58, ww * 0.12);
        // Lattice muntins
        g.fillStyle = C.indigoDark;
        g.fillRect(cx - ww * 0.05, wy, ww * 0.10, wh);
        g.fillRect(cx - ww * 0.44, wy + wh * 0.46, ww * 0.88, wh * 0.08);
      });
      P.glow((gc) => { D.rect(gc, cx - ww * 0.42, wy + wh * 0.04, ww * 0.84, wh * 0.92, ww * 0.24); });
    }
    P.innerShade(C.ink, { alpha: 0.30, blurPx: 8 });
  };
}

/** Observatory Upper Star-Chart Drum Wall: deep indigo + gold constellation lines + glowing porthole/arch. */
export function paintObservatoryDrumWall() {
  return (P) => {
    const { box } = P;
    P.gradient(P2.shade(C.indigo, 0.12), C.indigoDark, 0.4);
    P.felt(0.7);
    // Burnished gold astral trim top & bottom
    P.layer((g) => {
      g.fillStyle = C.brass;
      g.fillRect(box.x0 - 0.1, box.y0, box.w + 0.2, box.h * 0.11);
      g.fillRect(box.x0 - 0.1, box.y1 - box.h * 0.12, box.w + 0.2, box.h * 0.12);
    }, C.brass, { lip: 0.9, shadow: 0.85 });

    // Glowing round celestial oculus window
    const cx = (box.x0 + box.x1) / 2, cy = box.y0 + box.h * 0.52, rr = Math.min(box.w, box.h) * 0.24;
    P.layer((g) => {
      g.fillStyle = C.vermilion;
      D.ell(g, cx, cy, rr * 1.32, rr * 1.32);
    }, C.vermilion, { lip: 0.85, shadow: 0.9 });
    P.draw((g) => {
      g.fillStyle = C.lanternGlow;
      D.ell(g, cx, cy, rr * 0.95, rr * 0.95);
      g.fillStyle = '#fff5ce';
      D.ell(g, cx, cy, rr * 0.56, rr * 0.56);
      // Star-compass cross inside window
      g.fillStyle = C.indigoDark;
      g.fillRect(cx - rr * 0.09, cy - rr, rr * 0.18, rr * 2);
      g.fillRect(cx - rr, cy - rr * 0.09, rr * 2, rr * 0.18);
      // Tiny gold star dots on indigo wall
      g.fillStyle = P2.rgba(C.cream, 0.85);
      D.ell(g, box.x0 + box.w * 0.18, box.y0 + box.h * 0.74, rr * 0.14, rr * 0.14);
      D.ell(g, box.x0 + box.w * 0.82, box.y0 + box.h * 0.28, rr * 0.14, rr * 0.14);
    });
    P.glow((gc) => { D.ell(gc, cx, cy, rr * 0.95, rr * 0.95); });
    P.innerShade('#0e1624', { alpha: 0.35, blurPx: 8 });
  };
}

/** Flat tiled stone terrace / roof lid print (observatory roof deck). */
export function paintCompassRoofLid() {
  return (P) => {
    const { box } = P;
    P.gradient(P2.shade(C.stone, 0.10), P2.shade(C.stone, -0.10), 0.3);
    P.felt(0.7);
    const cx = (box.x0 + box.x1) / 2, cy = (box.y0 + box.y1) / 2, r0 = Math.min(box.w, box.h) * 0.38;
    P.layer((g) => {
      g.fillStyle = C.indigo;
      D.ell(g, cx, cy, r0, r0);
    }, C.indigo, { lip: 0.8, shadow: 0.8 });
    P.layer((g) => {
      g.fillStyle = C.brass;
      D.ell(g, cx, cy, r0 * 0.72, r0 * 0.72);
    }, C.brass, { lip: 0.9, shadow: 0.75 });
    P.draw((g) => {
      g.fillStyle = C.plaster;
      D.ell(g, cx, cy, r0 * 0.42, r0 * 0.42);
    });
    P.innerShade(C.ink, { alpha: 0.25, blurPx: 6 });
  };
}

/** Observatory Layered Dome Ribs: burnished teal-indigo copper segments with gold seams. */
export function paintDomeSlice(shadeShift = 0) {
  return (P) => {
    const { box } = P;
    const base = P2.shade('#2c6b78', shadeShift);
    P.gradient(P2.shade(base, 0.16), P2.shade(base, -0.18), 0.35);
    P.felt(0.7);
    P.marks('scale', { color: P2.shade(base, -0.30), alpha: 0.42, size: 0.13, light: P2.rgba(C.cream, 0.55) });
    P.layer((g) => {
      g.fillStyle = C.brass;
      g.fillRect(box.x0 - 0.1, box.y0, box.w + 0.2, box.h * 0.14);
    }, C.brass, { lip: 0.9, shadow: 0.8 });
    P.innerShade(C.ink, { alpha: 0.35, blurPx: 8 });
  };
}

/** Burnished Brass-Gold Paper Orrery Ring print. */
export function paintBrassRing() {
  return (P) => {
    P.gradient(P2.shade(C.brass, 0.18), C.brassDark, 0.4);
    P.felt(0.55);
    P.marks('rivet', { color: C.ink, alpha: 0.55, size: 0.10, light: C.cream });
    P.innerShade(C.timberDark, { alpha: 0.28, blurPx: 6 });
  };
}

/** Tea-House / Studio Facade: warm cream plaster, vermilion & cedar timber framing, glowing shoji windows. */
export function paintTeahouseFacade({ wall = C.plaster, trim = C.vermilion, windows = 2, hasDoor = true } = {}) {
  return (P) => {
    const { box } = P;
    P.gradient(P2.shade(wall, 0.08), P2.shade(wall, -0.12), 0.35);
    P.felt(0.75);
    P.marks('dot', { color: P2.shade(wall, -0.30), alpha: 0.28, size: 0.035, density: 0.45 });

    // Timber wainscot plinth & vermilion upper frieze beam
    P.layer((g) => {
      g.fillStyle = C.timber;
      g.fillRect(box.x0 - 0.1, box.y0, box.w + 0.2, box.h * 0.18);
      g.fillStyle = trim;
      g.fillRect(box.x0 - 0.1, box.y1 - box.h * 0.13, box.w + 0.2, box.h * 0.13);
      // Corner timber posts
      g.fillStyle = C.timberDark;
      g.fillRect(box.x0, box.y0, box.w * 0.08, box.h);
      g.fillRect(box.x1 - box.w * 0.08, box.y0, box.w * 0.08, box.h);
    }, C.timber, { lip: 0.85, shadow: 0.85 });

    // Glowing Shoji lattice windows
    const count = hasDoor ? windows : windows;
    const wy = box.y0 + box.h * 0.42, wh = box.h * 0.34, ww = box.w * (hasDoor ? 0.22 : 0.26);
    const xs = hasDoor
      ? [box.x0 + box.w * 0.22, box.x0 + box.w * 0.78]
      : count === 1 ? [box.x0 + box.w * 0.5] : [box.x0 + box.w * 0.30, box.x0 + box.w * 0.70];
    for (const wx of xs) {
      P.layer((g) => {
        g.fillStyle = C.timberDark;
        D.rect(g, wx - ww * 0.56, wy - wh * 0.08, ww * 1.12, wh * 1.16, 0.05);
      }, C.timberDark, { lip: 0.75, shadow: 0.85 });
      P.draw((g) => {
        g.fillStyle = C.lanternGlow;
        g.fillRect(wx - ww * 0.44, wy, ww * 0.88, wh);
        g.fillStyle = '#fff5cc';
        g.fillRect(wx - ww * 0.30, wy + wh * 0.16, ww * 0.60, wh * 0.68);
        // Fine shoji lattice bars
        g.fillStyle = C.timberDark;
        g.fillRect(wx - ww * 0.04, wy, ww * 0.08, wh);
        g.fillRect(wx - ww * 0.44, wy + wh * 0.33, ww * 0.88, wh * 0.07);
        g.fillRect(wx - ww * 0.44, wy + wh * 0.66, ww * 0.88, wh * 0.07);
      });
      P.glow((gc) => { gc.fillRect(wx - ww * 0.44, wy, ww * 0.88, wh); });
    }

    if (hasDoor) {
      const cx = (box.x0 + box.x1) / 2, dw = box.w * 0.24, dh = box.h * 0.54;
      P.layer((g) => {
        g.fillStyle = trim;
        D.rect(g, cx - dw * 0.58, box.y0, dw * 1.16, dh * 1.06, 0.06);
      }, trim, { lip: 0.85, shadow: 0.9 });
      P.draw((g) => {
        g.fillStyle = C.lanternGlow;
        g.fillRect(cx - dw * 0.38, box.y0 + dh * 0.28, dw * 0.76, dh * 0.62);
        // Noren curtain flaps in indigo with cream crescent crest!
        g.fillStyle = C.indigo;
        g.fillRect(cx - dw * 0.42, box.y0 + dh * 0.64, dw * 0.38, dh * 0.32);
        g.fillRect(cx + dw * 0.04, box.y0 + dh * 0.64, dw * 0.38, dh * 0.32);
        g.fillStyle = C.cream;
        D.ell(g, cx - dw * 0.23, box.y0 + dh * 0.78, dw * 0.08, dw * 0.08);
        D.ell(g, cx + dw * 0.23, box.y0 + dh * 0.78, dw * 0.08, dw * 0.08);
      });
      P.glow((gc) => { gc.fillRect(cx - dw * 0.38, box.y0 + dh * 0.28, dw * 0.76, dh * 0.36); });
    }
    P.innerShade(C.ink, { alpha: 0.28, blurPx: 8 });
  };
}

/** Ceramic Scalloped Tile Roof (indigo slate or vermilion terracotta) with pale cut lips. */
export function paintCeramicRoof(col = C.indigoRoof) {
  return (P) => {
    const { box } = P;
    P.gradient(P2.shade(col, 0.14), P2.shade(col, -0.18), 0.3);
    P.felt(0.7);
    P2.scallopTiles(P, box, { color: col, rows: 6 });
    // Vermilion or brass eave accent trim
    P.layer((g) => {
      g.fillStyle = col === C.indigoRoof ? C.brass : C.cream;
      g.fillRect(box.x0 - 0.1, box.y0, box.w + 0.2, box.h * 0.09);
    }, C.brass, { lip: 0.9, shadow: 0.75 });
    P.innerShade(C.ink, { alpha: 0.34, blurPx: 8 });
  };
}

/** Striped Scalloped Market Awning print. */
export function paintStripedAwning(colA = C.vermilion, colB = C.cream) {
  return (P) => {
    const { box } = P;
    P.fill(colB);
    P.felt(0.65);
    const n = 7;
    P.layer((g) => {
      g.fillStyle = colA;
      for (let i = 0; i < n; i += 2) {
        g.fillRect(box.x0 + (box.w * i) / n, box.y0 - 0.1, box.w / n, box.h + 0.2);
      }
    }, colA, { lip: 0.75, shadow: 0.7 });
    P.innerShade(C.ink, { alpha: 0.28, blurPx: 7 });
  };
}

/** Moon-Gate Archway print: vermilion lacquer frame, golden cloud medallions, stone plinth feet. */
export function paintMoonGate() {
  return (P) => {
    const { box } = P;
    P.gradient(P2.shade(C.vermilion, 0.12), C.vermilionDark, 0.35);
    P.felt(0.75);
    // Stone plinth feet & golden roof frieze
    P.layer((g) => {
      g.fillStyle = C.stone;
      g.fillRect(box.x0 - 0.1, box.y0, box.w + 0.2, box.h * 0.15);
      g.fillStyle = C.indigoRoof;
      g.fillRect(box.x0 - 0.1, box.y1 - box.h * 0.19, box.w + 0.2, box.h * 0.19);
    }, C.indigoRoof, { lip: 0.9, shadow: 0.9 });
    // Golden brass lintel bar & cloud plaques
    P.layer((g) => {
      g.fillStyle = C.brass;
      const cx = (box.x0 + box.x1) / 2;
      g.fillRect(box.x0 + box.w * 0.08, box.y1 - box.h * 0.24, box.w * 0.84, box.h * 0.06);
      D.rect(g, cx - box.w * 0.14, box.y1 - box.h * 0.28, box.w * 0.28, box.h * 0.11, 0.06);
    }, C.brass, { lip: 1.0, shadow: 0.85 });
    P.draw((g) => {
      // Decorative gold crest dot on plaque
      const cx = (box.x0 + box.x1) / 2;
      g.fillStyle = C.indigoDark;
      D.ell(g, cx, box.y1 - box.h * 0.225, box.w * 0.04, box.h * 0.032);
    });
    P.innerShade(C.ink, { alpha: 0.34, blurPx: 8 });
  };
}

/** Standing Stone / Timber Paper Lantern Post (glows warmly!). */
export function lanternPostPiece(h = 3.6, style = 'tall') {
  const pts = style === 'stone'
    ? P2.fromDrawing((g) => {
        D.rect(g, -0.45, 0, 0.90, 0.30, 0.06);
        D.rect(g, -0.22, 0.26, 0.44, 0.95, 0.04);
        D.rect(g, -0.42, 1.15, 0.84, 0.65, 0.08);
        D.poly(g, [[-0.64, 1.72], [0, 2.25], [0.64, 1.72]]);
      }, { w: 1.4, h: 2.35, name: 'stone-lantern' }).map(([x, y]) => [x * (h / 2.35), y * (h / 2.35)])
    : P2.fromDrawing((g) => {
        D.rect(g, -0.24, 0, 0.48, 0.22, 0.05);
        D.rect(g, -0.09, 0.18, 0.18, 2.25, 0.03);
        D.rect(g, -0.32, 2.30, 0.64, 0.72, 0.14);
        D.poly(g, [[-0.44, 2.95], [0, 3.32], [0.44, 2.95]]);
      }, { w: 0.96, h: 3.38, name: 'tall-lantern' }).map(([x, y]) => [x * (h / 3.38), y * (h / 3.38)]);

  const paint = (P) => {
    const { box } = P;
    const baseCol = style === 'stone' ? C.stone : C.vermilionDark;
    P.gradient(P2.shade(baseCol, 0.14), P2.shade(baseCol, -0.18), 0.35);
    P.felt(0.7);
    if (style === 'stone') {
      P.marks('brick', { color: P2.shade(C.stone, -0.35), alpha: 0.4, size: 0.14 });
      const ly = box.y0 + box.h * 0.52, lh = box.h * 0.22, lw = box.w * 0.44;
      const cx = (box.x0 + box.x1) / 2;
      P.draw((g) => {
        g.fillStyle = C.lanternGlow;
        D.rect(g, cx - lw / 2, ly, lw, lh, 0.04);
        g.fillStyle = '#fff5cc';
        D.rect(g, cx - lw * 0.3, ly + lh * 0.2, lw * 0.6, lh * 0.6, 0.02);
      });
      P.glow((gc) => { D.rect(gc, cx - lw / 2, ly, lw, lh, 0.04); });
    } else {
      const ly = box.y0 + box.h * 0.69, lh = box.h * 0.19, lw = box.w * 0.56;
      const cx = (box.x0 + box.x1) / 2;
      P.layer((g) => {
        g.fillStyle = C.indigoRoof;
        g.fillRect(box.x0 - 0.1, box.y0 + box.h * 0.87, box.w + 0.2, box.h * 0.14);
      }, C.indigoRoof, { lip: 0.8, shadow: 0.8 });
      P.draw((g) => {
        g.fillStyle = C.lanternGlow;
        D.rect(g, cx - lw / 2, ly, lw, lh, 0.08);
        g.fillStyle = '#fff5cc';
        D.rect(g, cx - lw * 0.32, ly + lh * 0.18, lw * 0.64, lh * 0.64, 0.04);
        // Red paper lantern ribs
        g.fillStyle = C.vermilion;
        g.fillRect(cx - lw * 0.5, ly + lh * 0.46, lw, lh * 0.09);
      });
      P.glow((gc) => { D.rect(gc, cx - lw / 2, ly, lw, lh, 0.08); });
    }
    P.innerShade(C.ink, { alpha: 0.32, blurPx: 6 });
  };
  return [pts, paint];
}

/** Curved-Prow Paper Sampan Boat with glowing paper cabin lantern. */
export function sampanBoatPiece(scale = 1.0) {
  const pts = P2.fromDrawing((g) => {
    D.poly(g, [[-1.55, 0.52], [1.55, 0.52], [1.10, 0.0], [-1.10, 0.0]]);
    D.rect(g, -0.62, 0.46, 1.24, 0.72, 0.28);
    D.rect(g, 0.92, 0.48, 0.14, 0.84, 0.04);
    D.ell(g, 1.12, 1.20, 0.22, 0.26);
  }, { w: 3.3, h: 1.6, name: 'sampan' }).map(([x, y]) => [x * scale, y * scale]);

  const paint = (P) => {
    const { box } = P;
    P.gradient(P2.shade(C.timber, 0.12), C.timberDark, 0.3);
    P.felt(0.7);
    // Cream-and-indigo woven canopy arch
    P.layer((g) => {
      const cx = (box.x0 + box.x1) / 2;
      g.fillStyle = C.cream;
      D.rect(g, cx - box.w * 0.22, box.y0 + box.h * 0.30, box.w * 0.44, box.h * 0.44, 0.14);
      g.fillStyle = C.vermilion;
      g.fillRect(box.x0 - 0.1, box.y0 + box.h * 0.14, box.w + 0.2, box.h * 0.11);
    }, C.cream, { lip: 0.85, shadow: 0.8 });
    // Glowing prow lantern & warm cabin interior
    P.draw((g) => {
      const lx = box.x0 + box.w * 0.83, ly = box.y0 + box.h * 0.76, lr = box.w * 0.055;
      g.fillStyle = C.lanternGlow;
      D.ell(g, lx, ly, lr, lr * 1.15);
      D.rect(g, (box.x0 + box.x1) / 2 - box.w * 0.12, box.y0 + box.h * 0.36, box.w * 0.24, box.h * 0.20, 0.04);
    });
    P.glow((gc) => {
      const lx = box.x0 + box.w * 0.83, ly = box.y0 + box.h * 0.76, lr = box.w * 0.055;
      D.ell(gc, lx, ly, lr * 1.1, lr * 1.25);
      D.rect(gc, (box.x0 + box.x1) / 2 - box.w * 0.12, box.y0 + box.h * 0.36, box.w * 0.24, box.h * 0.20, 0.04);
    });
    P.innerShade(C.ink, { alpha: 0.32, blurPx: 6 });
  };
  return [pts, paint];
}

/** Floating Lotus Water-Lantern (glows softly on the canal surface!). */
export function lotusLanternPiece(scale = 1.0) {
  const pts = P2.fromDrawing((g) => {
    D.ell(g, 0, 0.22, 0.58, 0.19);
    D.poly(g, [[-0.48, 0.22], [-0.26, 0.66], [0, 0.78], [0.26, 0.66], [0.48, 0.22]]);
  }, { w: 1.7, h: 1.08, name: 'lotus-lantern' }).map(([x, y]) => [x * scale, y * scale]);

  const paint = (P) => {
    const { box } = P;
    const cx = (box.x0 + box.x1) / 2;
    P.gradient(C.blossomB, C.blossomA, 0.2);
    P.felt(0.5);
    P.draw((g) => {
      g.fillStyle = C.pine;
      g.fillRect(box.x0 - 0.1, box.y0, box.w + 0.2, box.h * 0.22);
      g.fillStyle = C.lanternGlow;
      D.ell(g, cx, box.y0 + box.h * 0.50, box.w * 0.24, box.h * 0.28);
      g.fillStyle = '#fff8d8';
      D.ell(g, cx, box.y0 + box.h * 0.52, box.w * 0.13, box.h * 0.16);
    });
    P.glow((gc) => { D.ell(gc, cx, box.y0 + box.h * 0.50, box.w * 0.28, box.h * 0.32); });
    P.innerShade(C.vermilionDark, { alpha: 0.25, blurPx: 4 });
  };
  return [pts, paint];
}

/** Chunky Paper White Crane critter (red crown, black wingtips, cream plumage). */
export function paperCranePiece(h = 2.0) {
  const [pts, paint] = P2.drawnPiece((g, ink) => {
    // Legs (chunky, never thin sticks)
    g.fillStyle = ink(C.ink);
    D.rect(g, -0.20, 0, 0.12, 0.66, 0.04);
    D.rect(g, 0.08, 0, 0.12, 0.66, 0.04);
    // Plumage body
    g.fillStyle = ink(C.cream);
    D.ell(g, -0.04, 0.86, 0.52, 0.34);
    // Neck & head
    D.rect(g, 0.24, 0.96, 0.20, 0.66, 0.08);
    D.ell(g, 0.36, 1.62, 0.22, 0.18);
    // Beak & vermilion crown
    g.fillStyle = ink(C.brass);
    D.poly(g, [[0.50, 1.68], [0.84, 1.60], [0.50, 1.52]]);
    g.fillStyle = ink(C.vermilion);
    D.ell(g, 0.32, 1.74, 0.12, 0.08);
    // Dark tail feather panel
    g.fillStyle = ink(C.indigoDark);
    D.poly(g, [[-0.64, 0.84], [-0.14, 0.98], [-0.28, 0.62]]);
    // Eye
    g.fillStyle = ink(C.ink, 'print');
    D.ell(g, 0.42, 1.64, 0.045, 0.045);
  }, { w: 1.7, h: 1.9, name: 'paper-crane' });
  const s = h / 1.9;
  return [pts.map(([x, y]) => [x * s, y * s]), paint];
}

/** Chunky Harbor Lantern-Cat critter (calico/ginger with vermilion collar). */
export function harborCatPiece(h = 1.7) {
  const [pts, paint] = P2.drawnPiece((g, ink) => {
    g.fillStyle = ink('#d9934c');
    D.rect(g, -0.34, 0, 0.68, 0.84, 0.24);
    D.ell(g, 0.04, 1.02, 0.34, 0.28);
    // Ears
    D.poly(g, [[-0.24, 1.18], [-0.16, 1.44], [0.0, 1.24]]);
    D.poly(g, [[0.08, 1.24], [0.24, 1.44], [0.32, 1.18]]);
    // Curled tail
    D.rect(g, -0.58, 0.16, 0.30, 0.56, 0.12);
    // Cream belly patch & vermilion collar + gold bell
    g.fillStyle = ink(C.cream);
    D.ell(g, 0.06, 0.42, 0.20, 0.26);
    g.fillStyle = ink(C.vermilion);
    D.rect(g, -0.22, 0.74, 0.52, 0.12, 0.05);
    g.fillStyle = ink(C.brass, 'print');
    D.ell(g, 0.06, 0.76, 0.07, 0.07);
    g.fillStyle = ink(C.ink, 'print');
    D.ell(g, -0.06, 1.04, 0.045, 0.045);
    D.ell(g, 0.18, 1.04, 0.045, 0.045);
  }, { w: 1.3, h: 1.55, name: 'harbor-cat' });
  const s = h / 1.55;
  return [pts.map(([x, y]) => [x * s, y * s]), paint];
}

/** Coastal Basalt Stone / Lantern Bollard / Porcelain Urn props. */
export function porcelainUrnCluster(scale = 1.0) {
  const [pts, paint] = P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.cream);
    D.ell(g, -0.28, 0.52, 0.36, 0.48);
    D.rect(g, -0.44, 0.90, 0.32, 0.18, 0.05);
    g.fillStyle = ink(C.indigo);
    D.rect(g, -0.60, 0.44, 0.64, 0.14, 0.03);
    g.fillStyle = ink(C.vermilion);
    D.ell(g, 0.32, 0.38, 0.28, 0.36);
    g.fillStyle = ink(C.brass);
    D.rect(g, 0.12, 0.36, 0.40, 0.10, 0.02);
  }, { w: 1.5, h: 1.2, name: 'urns' });
  return [pts.map(([x, y]) => [x * scale, y * scale]), paint];
}

export function woodenSignPiece(scale = 1.0) {
  const [pts, paint] = P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.timberDark);
    D.rect(g, -0.11, 0, 0.22, 1.75, 0.04);
    g.fillStyle = ink(C.timber);
    D.rect(g, -0.78, 1.08, 1.56, 0.62, 0.08);
    g.fillStyle = ink(C.cream);
    D.rect(g, -0.64, 1.20, 1.28, 0.38, 0.04);
    g.fillStyle = ink(C.vermilion, 'print');
    D.ell(g, -0.34, 1.39, 0.11, 0.11);
    g.fillStyle = ink(C.indigoDark, 'print');
    g.fillRect(-0.10, 1.42, 0.62, 0.07);
    g.fillRect(-0.10, 1.28, 0.46, 0.07);
  }, { w: 1.7, h: 1.9, name: 'sign' });
  return [pts.map(([x, y]) => [x * scale, y * scale]), paint];
}

export function coastalRockPrint(col = C.cliff) {
  return (P) => {
    const { box } = P;
    P.gradient(P2.shade(col, 0.18), P2.shade(col, -0.18), 0.42);
    P.felt(0.75);
    P.layer((g) => {
      g.fillStyle = P2.shade(col, -0.24);
      g.beginPath();
      g.moveTo(box.x0 + box.w * 0.52, box.y1);
      g.lineTo(box.x1 + 0.1, box.y0);
      g.lineTo(box.x0 + box.w * 0.38, box.y0);
      g.closePath();
      g.fill();
    }, P2.shade(col, -0.24), { lip: 0.8, shadow: 0.8 });
    P.marks('dot', { color: C.hydrangeaB, alpha: 0.45, size: 0.06, density: 0.45 });
    P.innerShade(C.ink, { alpha: 0.36, blurPx: 8 });
  };
}
