import { IO } from "../index";

export function identity<Input>(): IO<Input, Input> {
  return (input) => input;
}
