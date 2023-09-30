import { ArrayIO, IO } from "../index";

/**
 * Processes the module for every input element in parallel, returning the input once complete.
 *
 * @param module Module to process for every input element
 * @returns Input
 * @example
 *
 * const pipeline = forEach(consoleLog());
 *
 * await pipeline([1, 2, 3]);
 *
 * // Console output:
 * // > 1
 * // > 2
 * // > 3
 */
export function forEach<Input>(
  module: ArrayIO<Input, unknown>
): IO<Input[], Input[]> {
  return async (input) => {
    const promises = input.map((v, i, a) => module([v, i, a]));
    await Promise.all(promises);
    return input;
  };
}
