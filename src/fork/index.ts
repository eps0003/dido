import { IO } from "../types";

export function fork<Input>(
  ...modules: IO<Input, unknown>[]
): IO<Input, Input> {
  return async (input) => {
    const promises = modules.map((module) => module(input));
    await Promise.all(promises);
    return input;
  };
}
