import { IO, literal } from "../index";

export function pipe<A, B, C, D, E, F, G, H, I, J, K, L, M, N, O, P, Q, Z>(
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
): IO<A, Z>;
export function pipe<A, B, C, D, E, F, G, H, I, J, K, L, M, N, O, P, Q>(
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
): IO<A, Q>;
export function pipe<A, B, C, D, E, F, G, H, I, J, K, L, M, N, O, P>(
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
): IO<A, P>;
export function pipe<A, B, C, D, E, F, G, H, I, J, K, L, M, N, O>(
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
): IO<A, O>;
export function pipe<A, B, C, D, E, F, G, H, I, J, K, L, M, N>(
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
): IO<A, N>;
export function pipe<A, B, C, D, E, F, G, H, I, J, K, L, M>(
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
): IO<A, M>;
export function pipe<A, B, C, D, E, F, G, H, I, J, K, L>(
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
): IO<A, L>;
export function pipe<A, B, C, D, E, F, G, H, I, J, K>(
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
): IO<A, K>;
export function pipe<A, B, C, D, E, F, G, H, I, J>(
  a: IO<A, B>,
  b: IO<B, C>,
  c: IO<C, D>,
  d: IO<D, E>,
  e: IO<E, F>,
  f: IO<F, G>,
  g: IO<G, H>,
  h: IO<H, I>,
  i: IO<I, J>
): IO<A, J>;
export function pipe<A, B, C, D, E, F, G, H, I>(
  a: IO<A, B>,
  b: IO<B, C>,
  c: IO<C, D>,
  d: IO<D, E>,
  e: IO<E, F>,
  f: IO<F, G>,
  g: IO<G, H>,
  h: IO<H, I>
): IO<A, I>;
export function pipe<A, B, C, D, E, F, G, H>(
  a: IO<A, B>,
  b: IO<B, C>,
  c: IO<C, D>,
  d: IO<D, E>,
  e: IO<E, F>,
  f: IO<F, G>,
  g: IO<G, H>
): IO<A, H>;
export function pipe<A, B, C, D, E, F, G>(
  a: IO<A, B>,
  b: IO<B, C>,
  c: IO<C, D>,
  d: IO<D, E>,
  e: IO<E, F>,
  f: IO<F, G>
): IO<A, G>;
export function pipe<A, B, C, D, E, F>(
  a: IO<A, B>,
  b: IO<B, C>,
  c: IO<C, D>,
  d: IO<D, E>,
  e: IO<E, F>
): IO<A, F>;
export function pipe<A, B, C, D, E>(
  a: IO<A, B>,
  b: IO<B, C>,
  c: IO<C, D>,
  d: IO<D, E>
): IO<A, E>;
export function pipe<A, B, C, D>(
  a: IO<A, B>,
  b: IO<B, C>,
  c: IO<C, D>
): IO<A, D>;
export function pipe<A, B, C>(a: IO<A, B>, b: IO<B, C>): IO<A, C>;
export function pipe<A, B>(a: IO<A, B>): IO<A, B>;
export function pipe<A>(): IO<A, A>;
export function pipe<A>(...modules: IO<A, A>[]): IO<A, A>;

export function pipe(...modules: IO<unknown, unknown>[]): IO<unknown, unknown> {
  return async (input) => {
    let output = input;
    for (const module of modules) {
      output = await module(output);
    }
    return output;
  };
}
