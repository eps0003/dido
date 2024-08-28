import { Fn } from "../index";

export function identity<Input>(): Fn<Input, Input> {
  return (input) => input;
}
