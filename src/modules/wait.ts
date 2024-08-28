import { Fn } from "../index";

export function wait<Input>(seconds: Fn<Input, number>): Fn<Input, Input> {
  return async (input) => {
    const secs = await seconds(input);
    await new Promise((resolve) => setTimeout(resolve, secs * 1000));
    return input;
  };
}
