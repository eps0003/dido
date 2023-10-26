import { IO } from "../index";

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
    a: IO<A, B>,
    b: IO<B, C>,
    c: IO<C, D>,
    d: IO<D, E>,
    e: IO<E, F>,
    f: IO<F, G>,
    g: IO<G, H>,
    h: IO<H, I>,
    i: IO<I, J>,
    j: IO<J, K>,
    k: IO<K, L>,
    l: IO<L, M>,
    m: IO<M, N>,
    n: IO<N, O>,
    o: IO<O, P>,
    p: IO<P, Q>,
    ...x: IO<unknown, unknown>[],
    z: IO<unknown, Z>
  ]
): IO<A, [B, C, D, E, F, G, H, I, J, K, L, M, N, O, P, Q, ...unknown[], Z]>;
export function pipedBranch<A, B, C, D, E, F, G, H, I, J, K, L, M, N, O, P, Q>(
  a: IO<A, B>,
  b: IO<B, C>,
  c: IO<C, D>,
  d: IO<D, E>,
  e: IO<E, F>,
  f: IO<F, G>,
  g: IO<G, H>,
  h: IO<H, I>,
  i: IO<I, J>,
  j: IO<J, K>,
  k: IO<K, L>,
  l: IO<L, M>,
  m: IO<M, N>,
  n: IO<N, O>,
  o: IO<O, P>,
  p: IO<P, Q>
): IO<A, [B, C, D, E, F, G, H, I, J, K, L, M, N, O, P, Q]>;
export function pipedBranch<A, B, C, D, E, F, G, H, I, J, K, L, M, N, O, P>(
  a: IO<A, B>,
  b: IO<B, C>,
  c: IO<C, D>,
  d: IO<D, E>,
  e: IO<E, F>,
  f: IO<F, G>,
  g: IO<G, H>,
  h: IO<H, I>,
  i: IO<I, J>,
  j: IO<J, K>,
  k: IO<K, L>,
  l: IO<L, M>,
  m: IO<M, N>,
  n: IO<N, O>,
  o: IO<O, P>
): IO<A, [B, C, D, E, F, G, H, I, J, K, L, M, N, O, P]>;
export function pipedBranch<A, B, C, D, E, F, G, H, I, J, K, L, M, N, O>(
  a: IO<A, B>,
  b: IO<B, C>,
  c: IO<C, D>,
  d: IO<D, E>,
  e: IO<E, F>,
  f: IO<F, G>,
  g: IO<G, H>,
  h: IO<H, I>,
  i: IO<I, J>,
  j: IO<J, K>,
  k: IO<K, L>,
  l: IO<L, M>,
  m: IO<M, N>,
  n: IO<N, O>
): IO<A, [B, C, D, E, F, G, H, I, J, K, L, M, N, O]>;
export function pipedBranch<A, B, C, D, E, F, G, H, I, J, K, L, M, N>(
  a: IO<A, B>,
  b: IO<B, C>,
  c: IO<C, D>,
  d: IO<D, E>,
  e: IO<E, F>,
  f: IO<F, G>,
  g: IO<G, H>,
  h: IO<H, I>,
  i: IO<I, J>,
  j: IO<J, K>,
  k: IO<K, L>,
  l: IO<L, M>,
  m: IO<M, N>
): IO<A, [B, C, D, E, F, G, H, I, J, K, L, M, N]>;
export function pipedBranch<A, B, C, D, E, F, G, H, I, J, K, L, M>(
  a: IO<A, B>,
  b: IO<B, C>,
  c: IO<C, D>,
  d: IO<D, E>,
  e: IO<E, F>,
  f: IO<F, G>,
  g: IO<G, H>,
  h: IO<H, I>,
  i: IO<I, J>,
  j: IO<J, K>,
  k: IO<K, L>,
  l: IO<L, M>
): IO<A, [B, C, D, E, F, G, H, I, J, K, L, M]>;
export function pipedBranch<A, B, C, D, E, F, G, H, I, J, K, L>(
  a: IO<A, B>,
  b: IO<B, C>,
  c: IO<C, D>,
  d: IO<D, E>,
  e: IO<E, F>,
  f: IO<F, G>,
  g: IO<G, H>,
  h: IO<H, I>,
  i: IO<I, J>,
  j: IO<J, K>,
  k: IO<K, L>
): IO<A, [B, C, D, E, F, G, H, I, J, K, L]>;
export function pipedBranch<A, B, C, D, E, F, G, H, I, J, K>(
  a: IO<A, B>,
  b: IO<B, C>,
  c: IO<C, D>,
  d: IO<D, E>,
  e: IO<E, F>,
  f: IO<F, G>,
  g: IO<G, H>,
  h: IO<H, I>,
  i: IO<I, J>,
  j: IO<J, K>
): IO<A, [B, C, D, E, F, G, H, I, J, K]>;
export function pipedBranch<A, B, C, D, E, F, G, H, I, J>(
  a: IO<A, B>,
  b: IO<B, C>,
  c: IO<C, D>,
  d: IO<D, E>,
  e: IO<E, F>,
  f: IO<F, G>,
  g: IO<G, H>,
  h: IO<H, I>,
  i: IO<I, J>
): IO<A, [B, C, D, E, F, G, H, I, J]>;
export function pipedBranch<A, B, C, D, E, F, G, H, I>(
  a: IO<A, B>,
  b: IO<B, C>,
  c: IO<C, D>,
  d: IO<D, E>,
  e: IO<E, F>,
  f: IO<F, G>,
  g: IO<G, H>,
  h: IO<H, I>
): IO<A, [B, C, D, E, F, G, H, I]>;
export function pipedBranch<A, B, C, D, E, F, G, H>(
  a: IO<A, B>,
  b: IO<B, C>,
  c: IO<C, D>,
  d: IO<D, E>,
  e: IO<E, F>,
  f: IO<F, G>,
  g: IO<G, H>
): IO<A, [B, C, D, E, F, G, H]>;
export function pipedBranch<A, B, C, D, E, F, G>(
  a: IO<A, B>,
  b: IO<B, C>,
  c: IO<C, D>,
  d: IO<D, E>,
  e: IO<E, F>,
  f: IO<F, G>
): IO<A, [B, C, D, E, F, G]>;
export function pipedBranch<A, B, C, D, E, F>(
  a: IO<A, B>,
  b: IO<B, C>,
  c: IO<C, D>,
  d: IO<D, E>,
  e: IO<E, F>
): IO<A, [B, C, D, E, F]>;
export function pipedBranch<A, B, C, D, E>(
  a: IO<A, B>,
  b: IO<B, C>,
  c: IO<C, D>,
  d: IO<D, E>
): IO<A, [B, C, D, E]>;
export function pipedBranch<A, B, C, D>(
  a: IO<A, B>,
  b: IO<B, C>,
  c: IO<C, D>
): IO<A, [B, C, D]>;
export function pipedBranch<A, B, C>(a: IO<A, B>, b: IO<B, C>): IO<A, [B, C]>;
export function pipedBranch<A, B>(a: IO<A, B>): IO<A, [B]>;
export function pipedBranch<A>(): IO<A, []>;
export function pipedBranch<A>(...modules: IO<A, A>[]): IO<A, A[]>;

export function pipedBranch(
  ...modules: IO<unknown, unknown>[]
): IO<unknown, unknown> {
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
