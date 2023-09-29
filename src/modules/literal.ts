import { IO } from "../index";

export function literal<Output>(value: Output): IO<any, Output> {
  return () => value;
}
