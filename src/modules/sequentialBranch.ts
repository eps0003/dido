import { Fn } from "../index";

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
  a: Fn<Input, A>,
  b: Fn<Input, B>,
  c: Fn<Input, C>,
  d: Fn<Input, D>,
  e: Fn<Input, E>,
  f: Fn<Input, F>,
  g: Fn<Input, G>,
  h: Fn<Input, H>,
  i: Fn<Input, I>,
  j: Fn<Input, J>,
  k: Fn<Input, K>,
  l: Fn<Input, L>,
  m: Fn<Input, M>,
  n: Fn<Input, N>,
  o: Fn<Input, O>,
  p: Fn<Input, P>,
  ...fn: Fn<Input, unknown>[]
): Fn<Input, [A, B, C, D, E, F, G, H, I, J, K, L, M, N, O, P, ...unknown[]]>;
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
  a: Fn<Input, A>,
  b: Fn<Input, B>,
  c: Fn<Input, C>,
  d: Fn<Input, D>,
  e: Fn<Input, E>,
  f: Fn<Input, F>,
  g: Fn<Input, G>,
  h: Fn<Input, H>,
  i: Fn<Input, I>,
  j: Fn<Input, J>,
  k: Fn<Input, K>,
  l: Fn<Input, L>,
  m: Fn<Input, M>,
  n: Fn<Input, N>,
  o: Fn<Input, O>
): Fn<Input, [A, B, C, D, E, F, G, H, I, J, K, L, M, N, O]>;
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
  a: Fn<Input, A>,
  b: Fn<Input, B>,
  c: Fn<Input, C>,
  d: Fn<Input, D>,
  e: Fn<Input, E>,
  f: Fn<Input, F>,
  g: Fn<Input, G>,
  h: Fn<Input, H>,
  i: Fn<Input, I>,
  j: Fn<Input, J>,
  k: Fn<Input, K>,
  l: Fn<Input, L>,
  m: Fn<Input, M>,
  n: Fn<Input, N>
): Fn<Input, [A, B, C, D, E, F, G, H, I, J, K, L, M, N]>;
export function sequentialBranch<Input, A, B, C, D, E, F, G, H, I, J, K, L, M>(
  a: Fn<Input, A>,
  b: Fn<Input, B>,
  c: Fn<Input, C>,
  d: Fn<Input, D>,
  e: Fn<Input, E>,
  f: Fn<Input, F>,
  g: Fn<Input, G>,
  h: Fn<Input, H>,
  i: Fn<Input, I>,
  j: Fn<Input, J>,
  k: Fn<Input, K>,
  l: Fn<Input, L>,
  m: Fn<Input, M>
): Fn<Input, [A, B, C, D, E, F, G, H, I, J, K, L, M]>;
export function sequentialBranch<Input, A, B, C, D, E, F, G, H, I, J, K, L>(
  a: Fn<Input, A>,
  b: Fn<Input, B>,
  c: Fn<Input, C>,
  d: Fn<Input, D>,
  e: Fn<Input, E>,
  f: Fn<Input, F>,
  g: Fn<Input, G>,
  h: Fn<Input, H>,
  i: Fn<Input, I>,
  j: Fn<Input, J>,
  k: Fn<Input, K>,
  l: Fn<Input, L>
): Fn<Input, [A, B, C, D, E, F, G, H, I, J, K, L]>;
export function sequentialBranch<Input, A, B, C, D, E, F, G, H, I, J, K>(
  a: Fn<Input, A>,
  b: Fn<Input, B>,
  c: Fn<Input, C>,
  d: Fn<Input, D>,
  e: Fn<Input, E>,
  f: Fn<Input, F>,
  g: Fn<Input, G>,
  h: Fn<Input, H>,
  i: Fn<Input, I>,
  j: Fn<Input, J>,
  k: Fn<Input, K>
): Fn<Input, [A, B, C, D, E, F, G, H, I, J, K]>;
export function sequentialBranch<Input, A, B, C, D, E, F, G, H, I, J>(
  a: Fn<Input, A>,
  b: Fn<Input, B>,
  c: Fn<Input, C>,
  d: Fn<Input, D>,
  e: Fn<Input, E>,
  f: Fn<Input, F>,
  g: Fn<Input, G>,
  h: Fn<Input, H>,
  i: Fn<Input, I>,
  j: Fn<Input, J>
): Fn<Input, [A, B, C, D, E, F, G, H, I, J]>;
export function sequentialBranch<Input, A, B, C, D, E, F, G, H, I>(
  a: Fn<Input, A>,
  b: Fn<Input, B>,
  c: Fn<Input, C>,
  d: Fn<Input, D>,
  e: Fn<Input, E>,
  f: Fn<Input, F>,
  g: Fn<Input, G>,
  h: Fn<Input, H>,
  i: Fn<Input, I>
): Fn<Input, [A, B, C, D, E, F, G, H, I]>;
export function sequentialBranch<Input, A, B, C, D, E, F, G, H>(
  a: Fn<Input, A>,
  b: Fn<Input, B>,
  c: Fn<Input, C>,
  d: Fn<Input, D>,
  e: Fn<Input, E>,
  f: Fn<Input, F>,
  g: Fn<Input, G>,
  h: Fn<Input, H>
): Fn<Input, [A, B, C, D, E, F, G, H]>;
export function sequentialBranch<Input, A, B, C, D, E, F, G>(
  a: Fn<Input, A>,
  b: Fn<Input, B>,
  c: Fn<Input, C>,
  d: Fn<Input, D>,
  e: Fn<Input, E>,
  f: Fn<Input, F>,
  g: Fn<Input, G>
): Fn<Input, [A, B, C, D, E, F, G]>;
export function sequentialBranch<Input, A, B, C, D, E, F>(
  a: Fn<Input, A>,
  b: Fn<Input, B>,
  c: Fn<Input, C>,
  d: Fn<Input, D>,
  e: Fn<Input, E>,
  f: Fn<Input, F>
): Fn<Input, [A, B, C, D, E, F]>;
export function sequentialBranch<Input, A, B, C, D, E>(
  a: Fn<Input, A>,
  b: Fn<Input, B>,
  c: Fn<Input, C>,
  d: Fn<Input, D>,
  e: Fn<Input, E>
): Fn<Input, [A, B, C, D, E]>;
export function sequentialBranch<Input, A, B, C, D>(
  a: Fn<Input, A>,
  b: Fn<Input, B>,
  c: Fn<Input, C>,
  d: Fn<Input, D>
): Fn<Input, [A, B, C, D]>;
export function sequentialBranch<Input, A, B, C>(
  a: Fn<Input, A>,
  b: Fn<Input, B>,
  c: Fn<Input, C>
): Fn<Input, [A, B, C]>;
export function sequentialBranch<Input, A, B>(
  a: Fn<Input, A>,
  b: Fn<Input, B>
): Fn<Input, [A, B]>;
export function sequentialBranch<Input, A>(a: Fn<Input, A>): Fn<Input, [A]>;
export function sequentialBranch<Input>(): Fn<Input, []>;
export function sequentialBranch<Input, T>(
  ...fn: Fn<Input, T>[]
): Fn<Input, T[]>;

export function sequentialBranch(
  ...modules: Fn<unknown, unknown>[]
): Fn<unknown, unknown> {
  return async (input) => {
    const allOutputs: unknown[] = [];
    for (const module of modules) {
      const output = await module(input);
      allOutputs.push(output);
    }
    return allOutputs;
  };
}
