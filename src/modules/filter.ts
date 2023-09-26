import { ArrayIO, IO, map } from "../index";

/**
 * Filters the input array using the predicate.
 *
 * @param predicate Predicate which determines whether an element is filtered out
 * @returns Filtered input array
 * @example
 *
 * const pipeline = filter<number>((input) => input % 2 === 0);
 *
 * await pipeline([1, 2, 3, 4, 5, 6]); // [ 1, 3, 5 ]
 */
export function filter<Input>(
  predicate: ArrayIO<Input, boolean>
): IO<Input[], Input[]> {
  return async (input) => {
    const results = await map(predicate)(input);
    return input.filter((_, index) => results[index]);
  };
}
