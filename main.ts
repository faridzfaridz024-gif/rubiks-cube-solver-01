// Rubik's Cube solver entry for rubiks-cube-solver-01.
// Reads /input/<id>/cube.txt, writes /output/<id>/solution.txt for each of the 10 cubes.
// Two-phase solver (solver.ts): searches for the shortest solution within a fixed node budget
// per cube, so the two grading executions write identical bytes. No clock, no randomness.

import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Cube, moveName, solve, initTables } from './solver.ts';

// Fixed work budget per cube (nodes), not wall time: deterministic across executions.
// 50M nodes/cube: ~2.1s each on this machine, ~22s for the set, well inside the 60s wall.
const NODES_PER_CUBE = 50000000;
const MAX_LENGTH = 22;

const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

initTables();
for (const id of readdirSync(I).sort()) {
  const cube = Cube.fromFacelets(readFileSync(join(I, id, 'cube.txt'), 'utf8').trim());
  if (cube === null) throw new Error(`${id}/cube.txt names no cube`);
  const { moves } = solve(cube, { maxLength: MAX_LENGTH, nodes: NODES_PER_CUBE });
  mkdirSync(join(O, id), { recursive: true });
  writeFileSync(join(O, id, 'solution.txt'), (moves ?? []).map(moveName).join(' ') + '\n');
}
