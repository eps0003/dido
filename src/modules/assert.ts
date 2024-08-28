import { Fn } from "../index";

export type Assertion<Input> = {
  assertion: Fn<Input, boolean>;
  error: Fn<Input, unknown>;
};

export function assert<Input>(
  ...assertions: Assertion<Input>[]
): Fn<Input, Input> {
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
