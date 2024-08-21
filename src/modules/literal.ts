import { IO } from "../index";

export function literal<Output>(value: Output): IO<unknown, Output> {
  return () => value;
}
