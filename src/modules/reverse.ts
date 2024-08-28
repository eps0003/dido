import { Fn } from "../index";

export function reverse<Input>(): Fn<Input[], Input[]> {
  return (input) => [...input].reverse();
}
