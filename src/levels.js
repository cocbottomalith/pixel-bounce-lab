// Gameplay & level preset constants (preserve exported names)
export const GAME_CONFIG = {
  arenaRadius: 390,
  playerSpeed: 5.7,
  tickMs: 16,
};

export const LEVELS = [
  { id: 1, name: 'Apex Ring', orbs: 10, orbSpeed: 2.6, spawnRate: 1.05 },
  { id: 2, name: 'Spark Gate', orbs: 14, orbSpeed: 3.2, spawnRate: 1.3 },
  { id: 3, name: 'Flare Core', orbs: 18, orbSpeed: 3.9, spawnRate: 1.55 },
  { id: 4, name: 'Orbit Pulse', orbs: 22, orbSpeed: 4.2, spawnRate: 1.65 },
  { id: 5, name: 'Nova Gate', orbs: 25, orbSpeed: 4.5, spawnRate: 1.75 },
  { id: 6, name: 'Echo Flare', orbs: 28, orbSpeed: 4.8, spawnRate: 1.85 },
];
