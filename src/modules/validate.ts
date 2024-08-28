import { Fn } from "../index";

export function validate<Output>(
  validator: Fn<unknown, boolean>
): Fn<unknown, Output> {
  return async (input) => {
    if (!(await validator(input))) {
      throw new TypeError(`Type assertion failed: ${JSON.stringify(input)}`);
    }
    return input as Output;
  };
}
