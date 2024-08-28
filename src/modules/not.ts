import { Fn } from "../index";

export function not<Input>(module: Fn<Input, boolean>): Fn<Input, boolean> {
  return async (input) => {
    return !(await module(input));
  };
}
