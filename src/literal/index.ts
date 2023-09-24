import { IO } from "../types";

export function literal<Input, Output>(value: Output): IO<Input, Output> {
  return () => value;
}
