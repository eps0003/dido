import { IO, IO2 } from "../index";

/**
 * Catches and handles thrown errors.
 *
 * @param props Module properties
 * @param props.module Module whose errors should be caught
 * @param props.errorHandler Module which runs when an error is caught
 * @returns Output of `props.module` if it does not throw an error, otherwise the output of `props.errorHandler`
 * @example
 *
 * const pipeline = catchError({
 *   module: throwError(literal("error thrown")),
 *   errorHandler: literal("error caught"),
 * });
 *
 * await pipeline("Hello World!"); // error caught
 */
export function catchError<Input, Output>(props: {
  module: IO<Input, Output>;
  errorHandler: IO2<[input: Input, error: unknown], Output>;
}): IO<Input, Output> {
  return async (input) => {
    try {
      return await props.module(input);
    } catch (error) {
      return props.errorHandler(input, error);
    }
  };
}
