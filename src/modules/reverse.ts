import { IO } from "../index";

export function reverse<Input>(): IO<Input[], Input[]> {
  return (input) => [...input].reverse();
}
