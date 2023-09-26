import { ArrayIO, IO } from "../index";

export function map<Input, Output>(
  module: ArrayIO<Input, Output>
): IO<Input[], Output[]> {
  return async (input) => {
    const promises = input.map(module);
    return Promise.all(promises);
  };
}
