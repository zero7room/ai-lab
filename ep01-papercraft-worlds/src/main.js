// Multi-world router: boots any of the 6 radically diverse pure-code 3D Papercraft genres via ?world=...
import { bootAstralWorld } from './scene.js';
import {
  WORLD_META,
  bootLibraryWorld,
  bootWhaleWorld,
  bootCarnivalWorld,
  bootCanyonWorld,
  bootSeasideWorld,
} from './worlds.js';

const Q = new URLSearchParams(location.search);
const WORLD = (Q.get('world') || 'astral').toLowerCase();

const BOOTERS = {
  astral: bootAstralWorld,
  library: bootLibraryWorld,
  whale: bootWhaleWorld,
  carnival: bootCarnivalWorld,
  canyon: bootCanyonWorld,
  seaside: bootSeasideWorld,
};

const bar = document.getElementById('world-bar');
if (bar && !Q.has('capture')) {
  for (const w of WORLD_META) {
    const a = document.createElement('a');
    a.href = w.id === 'astral' ? './index.html' : `./index.html?world=${w.id}`;
    a.className = `world-pill${w.id === WORLD ? ' active' : ''}`;
    a.textContent = w.cn;
    a.title = `${w.cn} · ${w.en}`;
    bar.appendChild(a);
  }
  const gal = document.createElement('a');
  gal.href = './gallery.html';
  gal.className = 'world-pill gallery-link';
  gal.textContent = '六界拼图墙 ⊞';
  bar.appendChild(gal);
}

const boot = BOOTERS[WORLD] || bootAstralWorld;
boot();
