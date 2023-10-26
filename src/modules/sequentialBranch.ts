import { IO } from "../index";

/**
 * Processes modules concurrently, returning the output of all modules.
 *
 * @param modules Modules to process
 * @returns Array of module outputs
 * @example
 *
 * const double = (input: number) => input * 2;
 * const halve = (input: number) => input / 2;
 * const stringify = (input: number) => input.toString();
 *
 * const pipeline = sequentialBranch(double, halve, stringify);
 *
 * await pipeline(4); // [ 8, 2, '4' ]
 */
export function sequentialBranch<
  Input,
  A,
  B,
  C,
  D,
  E,
  F,
  G,
  H,
  I,
  J,
  K,
  L,
  M,
  N,
  O,
  P
>(
  a: IO<Input, A>,
  b: IO<Input, B>,
  c: IO<Input, C>,
  d: IO<Input, D>,
  e: IO<Input, E>,
  f: IO<Input, F>,
  g: IO<Input, G>,
  h: IO<Input, H>,
  i: IO<Input, I>,
  j: IO<Input, J>,
  k: IO<Input, K>,
  l: IO<Input, L>,
  m: IO<Input, M>,
  n: IO<Input, N>,
  o: IO<Input, O>,
  p: IO<Input, P>,
  ...fn: IO<Input, unknown>[]
): IO<Input, [A, B, C, D, E, F, G, H, I, J, K, L, M, N, O, P, ...unknown[]]>;
export function sequentialBranch<
  Input,
  A,
  B,
  C,
  D,
  E,
  F,
  G,
  H,
  I,
  J,
  K,
  L,
  M,
  N,
  O
>(
  a: IO<Input, A>,
  b: IO<Input, B>,
  c: IO<Input, C>,
  d: IO<Input, D>,
  e: IO<Input, E>,
  f: IO<Input, F>,
  g: IO<Input, G>,
  h: IO<Input, H>,
  i: IO<Input, I>,
  j: IO<Input, J>,
  k: IO<Input, K>,
  l: IO<Input, L>,
  m: IO<Input, M>,
  n: IO<Input, N>,
  o: IO<Input, O>
): IO<Input, [A, B, C, D, E, F, G, H, I, J, K, L, M, N, O]>;
export function sequentialBranch<
  Input,
  A,
  B,
  C,
  D,
  E,
  F,
  G,
  H,
  I,
  J,
  K,
  L,
  M,
  N
>(
  a: IO<Input, A>,
  b: IO<Input, B>,
  c: IO<Input, C>,
  d: IO<Input, D>,
  e: IO<Input, E>,
  f: IO<Input, F>,
  g: IO<Input, G>,
  h: IO<Input, H>,
  i: IO<Input, I>,
  j: IO<Input, J>,
  k: IO<Input, K>,
  l: IO<Input, L>,
  m: IO<Input, M>,
  n: IO<Input, N>
): IO<Input, [A, B, C, D, E, F, G, H, I, J, K, L, M, N]>;
export function sequentialBranch<Input, A, B, C, D, E, F, G, H, I, J, K, L, M>(
  a: IO<Input, A>,
  b: IO<Input, B>,
  c: IO<Input, C>,
  d: IO<Input, D>,
  e: IO<Input, E>,
  f: IO<Input, F>,
  g: IO<Input, G>,
  h: IO<Input, H>,
  i: IO<Input, I>,
  j: IO<Input, J>,
  k: IO<Input, K>,
  l: IO<Input, L>,
  m: IO<Input, M>
): IO<Input, [A, B, C, D, E, F, G, H, I, J, K, L, M]>;
export function sequentialBranch<Input, A, B, C, D, E, F, G, H, I, J, K, L>(
  a: IO<Input, A>,
  b: IO<Input, B>,
  c: IO<Input, C>,
  d: IO<Input, D>,
  e: IO<Input, E>,
  f: IO<Input, F>,
  g: IO<Input, G>,
  h: IO<Input, H>,
  i: IO<Input, I>,
  j: IO<Input, J>,
  k: IO<Input, K>,
  l: IO<Input, L>
): IO<Input, [A, B, C, D, E, F, G, H, I, J, K, L]>;
export function sequentialBranch<Input, A, B, C, D, E, F, G, H, I, J, K>(
  a: IO<Input, A>,
  b: IO<Input, B>,
  c: IO<Input, C>,
  d: IO<Input, D>,
  e: IO<Input, E>,
  f: IO<Input, F>,
  g: IO<Input, G>,
  h: IO<Input, H>,
  i: IO<Input, I>,
  j: IO<Input, J>,
  k: IO<Input, K>
): IO<Input, [A, B, C, D, E, F, G, H, I, J, K]>;
export function sequentialBranch<Input, A, B, C, D, E, F, G, H, I, J>(
  a: IO<Input, A>,
  b: IO<Input, B>,
  c: IO<Input, C>,
  d: IO<Input, D>,
  e: IO<Input, E>,
  f: IO<Input, F>,
  g: IO<Input, G>,
  h: IO<Input, H>,
  i: IO<Input, I>,
  j: IO<Input, J>
): IO<Input, [A, B, C, D, E, F, G, H, I, J]>;
export function sequentialBranch<Input, A, B, C, D, E, F, G, H, I>(
  a: IO<Input, A>,
  b: IO<Input, B>,
  c: IO<Input, C>,
  d: IO<Input, D>,
  e: IO<Input, E>,
  f: IO<Input, F>,
  g: IO<Input, G>,
  h: IO<Input, H>,
  i: IO<Input, I>
): IO<Input, [A, B, C, D, E, F, G, H, I]>;
export function sequentialBranch<Input, A, B, C, D, E, F, G, H>(
  a: IO<Input, A>,
  b: IO<Input, B>,
  c: IO<Input, C>,
  d: IO<Input, D>,
  e: IO<Input, E>,
  f: IO<Input, F>,
  g: IO<Input, G>,
  h: IO<Input, H>
): IO<Input, [A, B, C, D, E, F, G, H]>;
export function sequentialBranch<Input, A, B, C, D, E, F, G>(
  a: IO<Input, A>,
  b: IO<Input, B>,
  c: IO<Input, C>,
  d: IO<Input, D>,
  e: IO<Input, E>,
  f: IO<Input, F>,
  g: IO<Input, G>
): IO<Input, [A, B, C, D, E, F, G]>;
export function sequentialBranch<Input, A, B, C, D, E, F>(
  a: IO<Input, A>,
  b: IO<Input, B>,
  c: IO<Input, C>,
  d: IO<Input, D>,
  e: IO<Input, E>,
  f: IO<Input, F>
): IO<Input, [A, B, C, D, E, F]>;
export function sequentialBranch<Input, A, B, C, D, E>(
  a: IO<Input, A>,
  b: IO<Input, B>,
  c: IO<Input, C>,
  d: IO<Input, D>,
  e: IO<Input, E>
): IO<Input, [A, B, C, D, E]>;
export function sequentialBranch<Input, A, B, C, D>(
  a: IO<Input, A>,
  b: IO<Input, B>,
  c: IO<Input, C>,
  d: IO<Input, D>
): IO<Input, [A, B, C, D]>;
export function sequentialBranch<Input, A, B, C>(
  a: IO<Input, A>,
  b: IO<Input, B>,
  c: IO<Input, C>
): IO<Input, [A, B, C]>;
export function sequentialBranch<Input, A, B>(
  a: IO<Input, A>,
  b: IO<Input, B>
): IO<Input, [A, B]>;
export function sequentialBranch<Input, A>(a: IO<Input, A>): IO<Input, [A]>;
export function sequentialBranch<Input>(): IO<Input, []>;
export function sequentialBranch<Input, T>(
  ...fn: IO<Input, T>[]
): IO<Input, T[]>;

export function sequentialBranch(
  ...modules: IO<unknown, unknown>[]
): IO<unknown, unknown> {
  return async (input) => {
    const allOutputs: unknown[] = [];
    for (const module of modules) {
      const output = await module(input);
      allOutputs.push(output);
    }
    return allOutputs;
  };
}
