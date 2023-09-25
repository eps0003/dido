import { IO } from "../index";

export function literal<Input, Output>(value: Output): IO<Input, Output> {
  return () => value;
}
