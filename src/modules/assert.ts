import { IO } from "../index";

export type Assertion<Input> = {
  assertion: IO<Input, boolean>;
  error: IO<Input, unknown>;
};

export function assert<Input>(
  ...assertions: Assertion<Input>[]
): IO<Input, Input> {
  return async (input) => {
    const promises = assertions.map((x) => x.assertion(input));
    const results = await Promise.all(promises);
    const assertion = assertions.find((x, i) => !results[i]);
    if (assertion) {
      throw await assertion.error(input);
    }
    return input;
  };
}
