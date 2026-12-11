// Gameplay & level preset constants (preserve exported names)
export const GAME_CONFIG = {
  arenaRadius: 400,
  playerSpeed: 5.9,
  tickMs: 16,
};

export const LEVELS = [
  { id: 1, name: 'Apex Ring', orbs: 10, orbSpeed: 2.65, spawnRate: 1.1 },
  { id: 2, name: 'Spark Gate', orbs: 14, orbSpeed: 3.25, spawnRate: 1.35 },
  { id: 3, name: 'Flare Core', orbs: 18, orbSpeed: 3.95, spawnRate: 1.6 },
  { id: 4, name: 'Orbit Pulse', orbs: 22, orbSpeed: 4.25, spawnRate: 1.7 },
  { id: 5, name: 'Nova Gate', orbs: 25, orbSpeed: 4.55, spawnRate: 1.8 },
  { id: 6, name: 'Echo Flare', orbs: 28, orbSpeed: 4.85, spawnRate: 1.9 },
];
