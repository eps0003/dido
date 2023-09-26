import { IO, identity, route, throwError } from "../index";

/**
 * Throws an error if the assertion is false. Returns the input if the assertion is true.
 *
 * @param assertion Boolean assertion which determines if an error is thrown
 * @param error Error to throw
 * @returns Input if the assertion is true
 * @throws Error if the assertion is false
 * @example
 *
 * const assertion = identity();
 * const error = literal(new Error("Assertion failed!"));
 *
 * const pipeline = assert(assertion, error);
 *
 * await pipeline(true); // true
 * await pipeline(false); // Error: Assertion failed!
 *
 */
export function assert<Input>(
  assertion: IO<Input, boolean>,
  error: IO<Input, unknown>
): IO<Input, Input> {
  return route({
    predicate: assertion,
    onTrue: identity(),
    onFalse: throwError(error),
  });
}
