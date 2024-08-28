import { Fn } from "../index";

export function literal<Output>(value: Output): Fn<unknown, Output> {
  return () => value;
}
