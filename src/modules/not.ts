import { IO } from "../index";

export function not<Input>(module: IO<Input, boolean>): IO<Input, boolean> {
  return async (input) => {
    return !(await module(input));
  };
}
