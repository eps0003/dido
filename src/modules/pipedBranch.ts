import { Fn } from "../index";

export function pipedBranch<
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
  P,
  Q,
  Z
>(
  ...modules: [
    a: Fn<A, B>,
    b: Fn<B, C>,
    c: Fn<C, D>,
    d: Fn<D, E>,
    e: Fn<E, F>,
    f: Fn<F, G>,
    g: Fn<G, H>,
    h: Fn<H, I>,
    i: Fn<I, J>,
    j: Fn<J, K>,
    k: Fn<K, L>,
    l: Fn<L, M>,
    m: Fn<M, N>,
    n: Fn<N, O>,
    o: Fn<O, P>,
    p: Fn<P, Q>,
    ...x: Fn<unknown, unknown>[],
    z: Fn<unknown, Z>
  ]
): Fn<A, [B, C, D, E, F, G, H, I, J, K, L, M, N, O, P, Q, ...unknown[], Z]>;
export function pipedBranch<A, B, C, D, E, F, G, H, I, J, K, L, M, N, O, P, Q>(
  a: Fn<A, B>,
  b: Fn<B, C>,
  c: Fn<C, D>,
  d: Fn<D, E>,
  e: Fn<E, F>,
  f: Fn<F, G>,
  g: Fn<G, H>,
  h: Fn<H, I>,
  i: Fn<I, J>,
  j: Fn<J, K>,
  k: Fn<K, L>,
  l: Fn<L, M>,
  m: Fn<M, N>,
  n: Fn<N, O>,
  o: Fn<O, P>,
  p: Fn<P, Q>
): Fn<A, [B, C, D, E, F, G, H, I, J, K, L, M, N, O, P, Q]>;
export function pipedBranch<A, B, C, D, E, F, G, H, I, J, K, L, M, N, O, P>(
  a: Fn<A, B>,
  b: Fn<B, C>,
  c: Fn<C, D>,
  d: Fn<D, E>,
  e: Fn<E, F>,
  f: Fn<F, G>,
  g: Fn<G, H>,
  h: Fn<H, I>,
  i: Fn<I, J>,
  j: Fn<J, K>,
  k: Fn<K, L>,
  l: Fn<L, M>,
  m: Fn<M, N>,
  n: Fn<N, O>,
  o: Fn<O, P>
): Fn<A, [B, C, D, E, F, G, H, I, J, K, L, M, N, O, P]>;
export function pipedBranch<A, B, C, D, E, F, G, H, I, J, K, L, M, N, O>(
  a: Fn<A, B>,
  b: Fn<B, C>,
  c: Fn<C, D>,
  d: Fn<D, E>,
  e: Fn<E, F>,
  f: Fn<F, G>,
  g: Fn<G, H>,
  h: Fn<H, I>,
  i: Fn<I, J>,
  j: Fn<J, K>,
  k: Fn<K, L>,
  l: Fn<L, M>,
  m: Fn<M, N>,
  n: Fn<N, O>
): Fn<A, [B, C, D, E, F, G, H, I, J, K, L, M, N, O]>;
export function pipedBranch<A, B, C, D, E, F, G, H, I, J, K, L, M, N>(
  a: Fn<A, B>,
  b: Fn<B, C>,
  c: Fn<C, D>,
  d: Fn<D, E>,
  e: Fn<E, F>,
  f: Fn<F, G>,
  g: Fn<G, H>,
  h: Fn<H, I>,
  i: Fn<I, J>,
  j: Fn<J, K>,
  k: Fn<K, L>,
  l: Fn<L, M>,
  m: Fn<M, N>
): Fn<A, [B, C, D, E, F, G, H, I, J, K, L, M, N]>;
export function pipedBranch<A, B, C, D, E, F, G, H, I, J, K, L, M>(
  a: Fn<A, B>,
  b: Fn<B, C>,
  c: Fn<C, D>,
  d: Fn<D, E>,
  e: Fn<E, F>,
  f: Fn<F, G>,
  g: Fn<G, H>,
  h: Fn<H, I>,
  i: Fn<I, J>,
  j: Fn<J, K>,
  k: Fn<K, L>,
  l: Fn<L, M>
): Fn<A, [B, C, D, E, F, G, H, I, J, K, L, M]>;
export function pipedBranch<A, B, C, D, E, F, G, H, I, J, K, L>(
  a: Fn<A, B>,
  b: Fn<B, C>,
  c: Fn<C, D>,
  d: Fn<D, E>,
  e: Fn<E, F>,
  f: Fn<F, G>,
  g: Fn<G, H>,
  h: Fn<H, I>,
  i: Fn<I, J>,
  j: Fn<J, K>,
  k: Fn<K, L>
): Fn<A, [B, C, D, E, F, G, H, I, J, K, L]>;
export function pipedBranch<A, B, C, D, E, F, G, H, I, J, K>(
  a: Fn<A, B>,
  b: Fn<B, C>,
  c: Fn<C, D>,
  d: Fn<D, E>,
  e: Fn<E, F>,
  f: Fn<F, G>,
  g: Fn<G, H>,
  h: Fn<H, I>,
  i: Fn<I, J>,
  j: Fn<J, K>
): Fn<A, [B, C, D, E, F, G, H, I, J, K]>;
export function pipedBranch<A, B, C, D, E, F, G, H, I, J>(
  a: Fn<A, B>,
  b: Fn<B, C>,
  c: Fn<C, D>,
  d: Fn<D, E>,
  e: Fn<E, F>,
  f: Fn<F, G>,
  g: Fn<G, H>,
  h: Fn<H, I>,
  i: Fn<I, J>
): Fn<A, [B, C, D, E, F, G, H, I, J]>;
export function pipedBranch<A, B, C, D, E, F, G, H, I>(
  a: Fn<A, B>,
  b: Fn<B, C>,
  c: Fn<C, D>,
  d: Fn<D, E>,
  e: Fn<E, F>,
  f: Fn<F, G>,
  g: Fn<G, H>,
  h: Fn<H, I>
): Fn<A, [B, C, D, E, F, G, H, I]>;
export function pipedBranch<A, B, C, D, E, F, G, H>(
  a: Fn<A, B>,
  b: Fn<B, C>,
  c: Fn<C, D>,
  d: Fn<D, E>,
  e: Fn<E, F>,
  f: Fn<F, G>,
  g: Fn<G, H>
): Fn<A, [B, C, D, E, F, G, H]>;
export function pipedBranch<A, B, C, D, E, F, G>(
  a: Fn<A, B>,
  b: Fn<B, C>,
  c: Fn<C, D>,
  d: Fn<D, E>,
  e: Fn<E, F>,
  f: Fn<F, G>
): Fn<A, [B, C, D, E, F, G]>;
export function pipedBranch<A, B, C, D, E, F>(
  a: Fn<A, B>,
  b: Fn<B, C>,
  c: Fn<C, D>,
  d: Fn<D, E>,
  e: Fn<E, F>
): Fn<A, [B, C, D, E, F]>;
export function pipedBranch<A, B, C, D, E>(
  a: Fn<A, B>,
  b: Fn<B, C>,
  c: Fn<C, D>,
  d: Fn<D, E>
): Fn<A, [B, C, D, E]>;
export function pipedBranch<A, B, C, D>(
  a: Fn<A, B>,
  b: Fn<B, C>,
  c: Fn<C, D>
): Fn<A, [B, C, D]>;
export function pipedBranch<A, B, C>(a: Fn<A, B>, b: Fn<B, C>): Fn<A, [B, C]>;
export function pipedBranch<A, B>(a: Fn<A, B>): Fn<A, [B]>;
export function pipedBranch<A>(): Fn<A, []>;
export function pipedBranch<A>(...modules: Fn<A, A>[]): Fn<A, A[]>;

export function pipedBranch(
  ...modules: Fn<unknown, unknown>[]
): Fn<unknown, unknown> {
  return async (input) => {
    const allOutputs: unknown[] = [];

    let output = input;
    for (const module of modules) {
      output = await module(output);
      allOutputs.push(output);
    }

    return allOutputs;
  };
}
