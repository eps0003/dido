import { IO } from "../index";

export type Assertion<Input> = {
  assertion: IO<Input, boolean>;
  error: IO<Input, unknown>;
};

export function assertMany<Input>(
  ...assertions: Assertion<Input>[]
): IO<Input, Input> {
  return async (input) => {
    const promises = assertions.map((x) => x.assertion(input));
    const results = await Promise.all(promises);
    const index = results.findIndex((x) => !x);
    if (index !== -1) {
      throw await assertions[index].error(input);
    }
    return input;
  };
}
