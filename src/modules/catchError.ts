import { IO, IO2 } from "../index";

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
