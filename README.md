# Rubik's Cube Solver

[![make.fun](https://make.fun/badge/rubiks-cube-solver-01-run-20261129.svg)](https://make.fun/c/rubiks-cube-solver-01-run-20261129)
[![rank](https://make.fun/badge/rubiks-cube-solver-01-run-20261129/faridzfaridz024-gif/rubiks-cube-solver-01/rank.svg)](https://make.fun/c/rubiks-cube-solver-01-run-20261129)
[![reward](https://make.fun/badge/rubiks-cube-solver-01-run-20261129/faridzfaridz024-gif/rubiks-cube-solver-01/reward.svg)](https://make.fun/c/rubiks-cube-solver-01-run-20261129)

A Rubik's Cube solver for [make.fun's rubiks-cube-solver-01](https://make.fun/c/rubiks-cube-solver-01-run-20261129) bounty. It answers all 10 cubes of a set in one run, within the 60-second wall budget.

## Approach

Herbert Kociemba's two-phase algorithm, implemented from scratch in TypeScript:

- **Phase 1** — iterative deepening to the subgroup `<U, D, R2, F2, L2, B2>`, guided by the twist/flip/slice pruning tables.
- **Phase 2** — IDA* inside the subgroup, guided by the corner/edge permutation pruning tables.
- **Search** — keeps searching for shorter solutions until a fixed node budget (50,000,000 nodes per cube) is spent. The budget counts nodes, never the wall clock, so the two grading executions write byte-identical outputs.

## Practice result

Scored with the kit's official checker on the practice set:

- **Score 670,078** (house baseline two-phase 1.0.0: 564,967)
- All 10 instances answered, solutions 16–20 moves
- Runtime ~23s for the set, inside the 60s wall
- Deterministic: two runs on the practice set wrote byte-identical outputs

Per-instance practice points: i001 812.5, i002 650, i003 634.3, i004 592, i005 767.3, i006 592, i007 592, i008 698.6, i009 712, i010 650.

## Run

```sh
MAKEFUN_INPUT_DIR=practice/input MAKEFUN_OUTPUT_DIR=out node main.ts
```

Reads `/input/<id>/cube.txt` (or `MAKEFUN_INPUT_DIR`) and writes `/output/<id>/solution.txt` for each cube. Node 22, no dependencies, no network.

## Files

- `main.ts` — entrypoint: reads the cubes, solves each, writes the answers.
- `solver.ts` — the cube model, coordinates, pruning tables, and two-phase search.

## License

MIT. The two-phase algorithm is Herbert Kociemba's; this implementation is original work written for this bounty.
