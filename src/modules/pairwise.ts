import { IO } from "../index";

export function pairwise<Input, Output>(
  module: IO<Input, Output>
): IO<Input, [Input, Output]> {
  return async (input) => {
    return [input, await module(input)];
  };
}
