// Gameplay & level preset constants (preserve exported names)
export const GAME_CONFIG = {
  arenaRadius: 460,
  playerSpeed: 6.8,
  tickMs: 16,
};

export const LEVELS = [
  { id: 1, name: 'Apex Ring', orbs: 11, orbSpeed: 2.8, spawnRate: 1.2 },
  { id: 2, name: 'Spark Gate', orbs: 15, orbSpeed: 3.4, spawnRate: 1.45 },
  { id: 3, name: 'Flare Core', orbs: 19, orbSpeed: 4.1, spawnRate: 1.7 },
  { id: 4, name: 'Orbit Pulse', orbs: 23, orbSpeed: 4.4, spawnRate: 1.8 },
  { id: 5, name: 'Nova Gate', orbs: 26, orbSpeed: 4.7, spawnRate: 1.9 },
  { id: 6, name: 'Echo Flare', orbs: 29, orbSpeed: 5.0, spawnRate: 2.0 },
  { id: 7, name: 'Bounce Core', orbs: 33, orbSpeed: 5.3, spawnRate: 2.15 },
];
