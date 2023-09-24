import { IO } from "../types";

export function throwError<Input>(error: IO<Input, unknown>): IO<Input, never> {
  return async (input) => {
    throw await error(input);
  };
}
