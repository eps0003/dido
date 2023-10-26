import { IO } from "../index";

export function validate<Output>(
  validator: IO<unknown, boolean>
): IO<unknown, Output> {
  return async (input) => {
    if (!(await validator(input))) {
      throw new TypeError(`Type assertion failed: ${JSON.stringify(input)}`);
    }
    return input as Output;
  };
}
