import { Fn } from "../index";

/**
 * Returns a boolean depending on if every element in the input array pass the predicate.
 *
 * @param predicate Predicate processed for each input element
 * @returns `true` if all input elements pass the predicate, otherwise `false`
 * @example
 *
 * const pipeline = every<number>((input) => input % 2 === 0);
 *
 * await pipeline([2, 4, 6]); // true
 * await pipeline([2, 4, 7]); // false
 */
export function every<Input>(
  predicate: Fn<Input, boolean>
): Fn<Input[], boolean> {
  return async (input) => {
    const promises = input.map(predicate);
    const results = await Promise.all(promises);
    return results.every(Boolean);
  };
}
