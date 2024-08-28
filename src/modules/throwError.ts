import { Fn } from "../index";

export function throwError<Input>(error: Fn<Input, unknown>): Fn<Input, never> {
  return async (input) => {
    throw await error(input);
  };
}
