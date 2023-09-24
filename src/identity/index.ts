import { IO } from "../types";

export function identity<Input>(): IO<Input, Input> {
  return (input) => input;
}
