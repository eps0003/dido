import { IO } from "../index";

export function wait<Input>(seconds: IO<Input, number>): IO<Input, Input> {
  return async (input) => {
    const secs = await seconds(input);
    await new Promise((resolve) => setTimeout(resolve, secs * 1000));
    return input;
  };
}
