// Gameplay & level preset constants (preserve exported names)
export const GAME_CONFIG = {
  arenaRadius: 450,
  playerSpeed: 6.5,
  tickMs: 16,
};

export const LEVELS = [
  { id: 1, name: 'Apex Ring', orbs: 10, orbSpeed: 2.7, spawnRate: 1.15 },
  { id: 2, name: 'Spark Gate', orbs: 14, orbSpeed: 3.3, spawnRate: 1.4 },
  { id: 3, name: 'Flare Core', orbs: 18, orbSpeed: 4.0, spawnRate: 1.65 },
  { id: 4, name: 'Orbit Pulse', orbs: 22, orbSpeed: 4.3, spawnRate: 1.75 },
  { id: 5, name: 'Nova Gate', orbs: 25, orbSpeed: 4.6, spawnRate: 1.85 },
  { id: 6, name: 'Echo Flare', orbs: 28, orbSpeed: 4.9, spawnRate: 1.95 },
  { id: 7, name: 'Bounce Core', orbs: 32, orbSpeed: 5.2, spawnRate: 2.1 },
];
