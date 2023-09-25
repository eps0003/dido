import { IO, map } from "../index";

export function filter<Input>(
  module: IO<Input, boolean>
): IO<Input[], Input[]> {
  return async (input) => {
    const results = await map(module)(input);
    return input.filter((_, index) => results[index]);
  };
}
