import { IO } from "../index";

export function pipe<T1, T2, T3, T4, T5, T6, T7, T8, TOutput>(
  ...funcs: [
    f1: IO<T1, T2>,
    f2: IO<T2, T3>,
    f3: IO<T3, T4>,
    f4: IO<T4, T5>,
    f5: IO<T5, T6>,
    f6: IO<T6, T7>,
    f7: IO<T7, T8>,
    ...fn: IO<unknown, unknown>[],
    fLast: IO<unknown, TOutput>
  ]
): IO<T1, TOutput>;
export function pipe<T1, T2, T3, T4, T5, T6, T7, T8>(
  f1: IO<T1, T2>,
  f2: IO<T2, T3>,
  f3: IO<T3, T4>,
  f4: IO<T4, T5>,
  f5: IO<T5, T6>,
  f6: IO<T6, T7>,
  f7: IO<T7, T8>
): IO<T1, T8>;
export function pipe<T1, T2, T3, T4, T5, T6, T7>(
  f1: IO<T1, T2>,
  f2: IO<T2, T3>,
  f3: IO<T3, T4>,
  f4: IO<T4, T5>,
  f5: IO<T5, T6>,
  f6: IO<T6, T7>
): IO<T1, T7>;
export function pipe<T1, T2, T3, T4, T5, T6>(
  f1: IO<T1, T2>,
  f2: IO<T2, T3>,
  f3: IO<T3, T4>,
  f4: IO<T4, T5>,
  f5: IO<T5, T6>
): IO<T1, T6>;
export function pipe<T1, T2, T3, T4, T5>(
  f1: IO<T1, T2>,
  f2: IO<T2, T3>,
  f3: IO<T3, T4>,
  f4: IO<T4, T5>
): IO<T1, T5>;
export function pipe<T1, T2, T3, T4>(
  f1: IO<T1, T2>,
  f2: IO<T2, T3>,
  f3: IO<T3, T4>
): IO<T1, T4>;
export function pipe<T1, T2, T3>(f1: IO<T1, T2>, f2: IO<T2, T3>): IO<T1, T3>;
export function pipe<T1, T2>(f1: IO<T1, T2>): IO<T1, T2>;
export function pipe<T1>(...fn: IO<T1, T1>[]): IO<T1, T1>;

export function pipe(...modules: IO<unknown, unknown>[]): IO<unknown, unknown> {
  return async (input) => {
    let output = input;
    for (const module of modules) {
      output = await module(output);
    }
    return output;
  };
}
