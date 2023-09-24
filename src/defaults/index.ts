import { IO, OptionalProps } from "../index";

export function defaults<Input extends Record<string, unknown>>(
  module: IO<Input, OptionalProps<Input>>
): IO<Input, Required<Input>> {
  return async (input) => {
    return {
      ...(await module(input)),
      ...input,
    } as unknown as Required<Input>;
  };
}
