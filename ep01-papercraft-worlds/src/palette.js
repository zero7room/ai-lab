// Astral Tide Lantern Island (星潮灯屿) — 100% original palette, lighting moods, and procedural felt-piano score.
// Derived specifically for a coastal porcelain-jade canal & vermilion-lantern observatory world.

export const C = {
  // Ground & water (pale, muted ground so the standing cards carry the saturation)
  stock: '#f5efe4',
  ground: '#ddd5c2',
  washA: '#c3ccbc',      // celadon mist wash
  washB: '#d8ceb6',      // warm shell-sand wash
  washC: '#c8c4b2',      // soft coastal pebble wash
  path: '#efe7d6',       // ivory flagstone promenade
  pathEdge: '#b8ae97',   // flagstone border
  plaza: '#e8dfc9',      // observatory compass courtyard
  water: '#3d8691',      // porcelain-jade tidal canal
  waterDeep: '#23596b',  // deep channel indigo-teal
  foam: '#f2ebdc',       // cream wave slivers & reflections
  quay: '#bfb39d',       // cut stone quay lip

  // Lead architectural families (vermilion lacquer + deep starlight indigo + burnished brass-gold)
  vermilion: '#c84b3a',
  vermilionDark: '#8f3026',
  indigo: '#315778',
  indigoDark: '#213a52',
  indigoRoof: '#3b4f69',
  brass: '#e6b14c',
  brassDark: '#b37e26',

  // Materials & accents
  stone: '#cabda8',
  stoneWarm: '#d6c8b1',
  plaster: '#efe4cf',
  timber: '#8a593a',
  timberDark: '#5b3924',
  blossomA: '#e998a7',   // blush sakura
  blossomB: '#f2c4cc',   // pale magnolia petal
  blossomC: '#d96b7e',   // deep camellia accent
  pine: '#467464',       // coastal jade pine
  pineLight: '#68937e',
  hydrangea: '#6c91ab',  // powder-blue hydrangea
  hydrangeaB: '#8ca99c', // celadon foliage
  cliff: '#6b7b8e',      // coastal sea-slate cliff
  cliffLight: '#8c99a8',
  lanternGlow: '#ffc966',
  lanternWarm: '#ffad54',
  cream: '#f6eedc',
  ink: '#2b2226',        // warm charcoal-plum ink (never pure black)

  // Hero (Little Lantern-Keeper / Paper Astronomer)
  cloak: '#2a4d73',
  cloakTrim: '#e5b24d',
  scarf: '#c84b3a',
  hat: '#d9b574',
  tunic: '#efe3ca',
  boots: '#4d3326',
  skin: '#f2d8bc',
  hair: '#352830',
};

// Custom lighting moods tuned to this coastal porcelain-indigo world (haze & shadows match our cliffs & canal)
export const ISLAND_MOODS = {
  day: {
    key: '#ffe2bd', ki: 3.05, dir: [-0.78, 0.92, 0.56],
    fill: '#e6e2dc', fi: 0.85,
    sky: '#f4efe6', skyG: '#9e9c92', si: 0.45,
    leak: '#6d5f7a', wrap: 0.30, glow: 0.42, lamp: 0.0,
    post: {
      exposure: 0.84, tint: [1.01, 0.99, 0.99], saturation: 0.98, contrast: 1.16,
      haze: '#cfd4cf', hazeStart: 36, hazeEnd: 102, hazeAmount: 0.28,
      vignette: 0.04, vignetteColor: '#2a2634', shadowTint: '#36324a', shadowLift: 0.0,
    },
  },
  golden: {
    key: '#ffc686', ki: 3.45, dir: [-0.88, 0.48, 0.52],
    fill: '#b7bdd9', fi: 0.85,
    sky: '#ffe4c4', skyG: '#83737a', si: 0.45,
    leak: '#7c4e5b', wrap: 0.32, glow: 0.82, lamp: 2.2,
    post: {
      exposure: 0.88, tint: [1.04, 0.98, 0.96], saturation: 1.04, contrast: 1.18,
      haze: '#deb89a', hazeStart: 30, hazeEnd: 92, hazeAmount: 0.34,
      vignette: 0.07, vignetteColor: '#2d1c2e', shadowTint: '#402847', shadowLift: 0.01,
    },
  },
  dusk: {
    key: '#ffab85', ki: 3.0, dir: [-0.90, 0.38, 0.48],
    fill: '#6e6ea8', fi: 1.35,
    sky: '#9ca0d6', skyG: '#4b4973', si: 0.95,
    leak: '#524685', wrap: 0.36, glow: 1.45, lamp: 5.8,
    post: {
      exposure: 0.98, tint: [1.02, 0.97, 1.02], saturation: 1.02, contrast: 1.16,
      haze: '#887ca8', hazeStart: 22, hazeEnd: 78, hazeAmount: 0.48,
      vignette: 0.12, vignetteColor: '#171430', shadowTint: '#202254', shadowLift: 0.02,
    },
  },
  night: {
    key: '#bed4ff', ki: 1.65, dir: [-0.62, 0.85, 0.55],
    fill: '#6c8cd0', fi: 0.78,
    sky: '#3252a8', skyG: '#1b223d', si: 0.88,
    leak: '#1f337d', wrap: 0.42, glow: 1.85, lamp: 6.2,
    post: {
      exposure: 0.96, tint: [0.96, 0.98, 1.05], saturation: 1.14, contrast: 1.16,
      haze: '#0f1d45', hazeStart: 16, hazeEnd: 58, hazeAmount: 0.82,
      vignette: 0.14, vignetteColor: '#090e26', shadowTint: '#121d4a', shadowLift: 0.04,
    },
  },
};

export const MOOD_ORDER = ['day', 'golden', 'dusk', 'night'];

// Procedural pentatonic-Lydian storybook felt-piano score (D major / B minor pentatonic colour)
// Feeds both FeltPianoPlayer (live) and renderScoreOffline (video export).
export const ISLAND_SCORE = {
  bpm: 72,
  gain: 0.54,
  dry: 0.84,
  wet: 0.36,
  reverbDuration: 2.3,
  seed: 42,
  chordVel: 0.15,
  bassVel: 0.21,
  melodyVel: 0.25,
  bars: [
    { beats: 4, chord: [62, 66, 69, 73], bass: [[0, 50], [2.5, 57, 0.16]], melody: [[0.5, 74], [1.5, 76], [2.5, 78, 0.27], [3.5, 76, 0.20]] },
    { beats: 4, chord: [59, 62, 66, 71], bass: [[0, 47], [2, 54, 0.16]], melody: [[0, 74, 0.26], [1.5, 71, 0.22], [3, 69, 0.21]] },
    { beats: 4, chord: [55, 62, 66, 69], bass: [[0, 43], [2.5, 50, 0.17]], melody: [[0.5, 71, 0.25], [1.5, 74, 0.26], [2.5, 78, 0.27], [3.5, 81, 0.23]] },
    { beats: 4, chord: [57, 61, 64, 69], bass: [[0, 45], [2, 52, 0.16]], melody: [[0, 76, 0.25], [2, 74, 0.23], [3, 73, 0.19]] },
    { beats: 4, chord: [62, 66, 69, 76], bass: [[0, 50], [2.5, 57, 0.16]], melody: [[0, 81, 0.26], [1.5, 78, 0.24], [2.5, 76, 0.22], [3.5, 74, 0.21]] },
    { beats: 4, chord: [59, 64, 66, 71], bass: [[0, 47], [2, 54, 0.15]], melody: [[0.5, 71, 0.23], [2, 74, 0.25], [3, 76, 0.22]] },
    { beats: 4, chord: [55, 59, 62, 69], bass: [[0, 43], [2, 50, 0.16]], melody: [[0, 74, 0.25], [1.5, 73, 0.21], [2.5, 71, 0.20], [3.5, 69, 0.19]] },
    { beats: 4, chord: [57, 62, 66, 69], bass: [[0, 45], [2.5, 50, 0.18]], melody: [[0, 69, 0.24], [2, 74, 0.26]] },
  ],
  flourishes: [
    { t: 1.4, notes: [69, 74, 78, 81, 86], step: 0.08, vel: 0.12, pan: -0.15 },
    { t: 9.5, notes: [66, 71, 74, 78, 81], step: 0.085, vel: 0.11, pan: 0.2 },
    { t: 17.5, notes: [69, 73, 76, 81, 85], step: 0.08, vel: 0.12, pan: -0.1 },
  ],
  bells: [
    { t: 4.5, midi: 86, vel: 0.09, pan: -0.25, dur: 2.6 },
    { t: 13.0, midi: 81, vel: 0.10, pan: 0.22, dur: 2.8 },
    { t: 21.0, midi: 86, vel: 0.11, pan: 0.0, dur: 3.0 },
  ],
};
