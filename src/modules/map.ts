import { ArrayFn, Fn } from "../index";

export function map<Input, Output>(
  module: ArrayFn<Input, Output>
): Fn<Input[], Output[]> {
  return async (input) => {
    const promises = input.map((v, i, a) => module([v, i, a]));
    return Promise.all(promises);
  };
}
