import { Fn } from "../index";

/**
 * Returns a boolean depending on if any element in the input array passes the predicate.
 *
 * @param predicate Predicate processed for each input element
 * @returns `true` if any input elements passes the predicate, otherwise `false`
 * @example
 *
 * const pipeline = some<number>((input) => input % 2 === 0);
 *
 * await pipeline([1, 2, 3]); // true
 * await pipeline([1, 3, 5]); // false
 */
export function some<Input>(
  predicate: Fn<Input, boolean>
): Fn<Input[], boolean> {
  return async (input) => {
    const promises = input.map(predicate);
    const results = await Promise.all(promises);
    return results.some(Boolean);
  };
}
