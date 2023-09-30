import { IO } from "../index";

/**
 * Processes modules in parallel, returning the output of all modules.
 *
 * @param modules Modules to process
 * @returns Array of module outputs
 * @example
 *
 * const double = (input: number) => input * 2;
 * const halve = (input: number) => input / 2;
 * const stringify = (input: number) => input.toString();
 *
 * const pipeline = branch(double, halve, stringify);
 *
 * await pipeline(4); // [ 8, 2, '4' ]
 */
export function branch<Input, T1, T2, T3, T4, T5, T6, T7, T8>(
  f1: IO<Input, T1>,
  f2: IO<Input, T2>,
  f3: IO<Input, T3>,
  f4: IO<Input, T4>,
  f5: IO<Input, T5>,
  f6: IO<Input, T6>,
  f7: IO<Input, T7>,
  f8: IO<Input, T8>,
  ...fn: IO<Input, unknown>[]
): IO<Input, [T1, T2, T3, T4, T5, T6, T7, T8, ...unknown[]]>;
export function branch<Input, T1, T2, T3, T4, T5, T6, T7>(
  f1: IO<Input, T1>,
  f2: IO<Input, T2>,
  f3: IO<Input, T3>,
  f4: IO<Input, T4>,
  f5: IO<Input, T5>,
  f6: IO<Input, T6>,
  f7: IO<Input, T7>
): IO<Input, [T1, T2, T3, T4, T5, T6, T7]>;
export function branch<Input, T1, T2, T3, T4, T5, T6>(
  f1: IO<Input, T1>,
  f2: IO<Input, T2>,
  f3: IO<Input, T3>,
  f4: IO<Input, T4>,
  f5: IO<Input, T5>,
  f6: IO<Input, T6>
): IO<Input, [T1, T2, T3, T4, T5, T6]>;
export function branch<Input, T1, T2, T3, T4, T5>(
  f1: IO<Input, T1>,
  f2: IO<Input, T2>,
  f3: IO<Input, T3>,
  f4: IO<Input, T4>,
  f5: IO<Input, T5>
): IO<Input, [T1, T2, T3, T4, T5]>;
export function branch<Input, T1, T2, T3, T4>(
  f1: IO<Input, T1>,
  f2: IO<Input, T2>,
  f3: IO<Input, T3>,
  f4: IO<Input, T4>
): IO<Input, [T1, T2, T3, T4]>;
export function branch<Input, T1, T2, T3>(
  f1: IO<Input, T1>,
  f2: IO<Input, T2>,
  f3: IO<Input, T3>
): IO<Input, [T1, T2, T3]>;
export function branch<Input, T1, T2>(
  f1: IO<Input, T1>,
  f2: IO<Input, T2>
): IO<Input, [T1, T2]>;
export function branch<Input, T1>(f1: IO<Input, T1>): IO<Input, [T1]>;
export function branch<Input, T>(...fn: IO<Input, T>[]): IO<Input, T[]>;

export function branch(
  ...modules: IO<unknown, unknown>[]
): IO<unknown, unknown> {
  return async (input) => {
    const promises = modules.map((module) => module(input));
    return Promise.all(promises);
  };
}
