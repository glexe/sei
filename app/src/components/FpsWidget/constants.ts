import type { Level } from './types';

// The lowest frame rate of each level, best first.
export const LEVELS: [Level, number][] = [
  ['good', 50],
  ['fair', 30],
  ['poor', 0],
];
