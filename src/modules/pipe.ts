import { Fn } from "../index";

export type Pipe<Values extends unknown[]> = Values extends [
  infer A,
  infer B,
  ...infer Rest
]
  ? [Fn<A, B>, ...Pipe<[B, ...Rest]>]
  : [];

export type PipeInput<Values extends unknown[]> = Values extends [
  infer First,
  ...unknown[]
]
  ? First
  : never;

export type PipeOutput<Values extends unknown[]> = Values extends [
  ...unknown[],
  infer Last
]
  ? Last
  : never;

export function pipe<Values extends unknown[]>(
  modules: Pipe<Values>
): Fn<PipeInput<Values>, PipeOutput<Values>> {
  return async (input) => {
    let output: Values[number] = input;
    for (const module of modules) {
      output = await module(output);
    }
    return output as PipeOutput<Values>;
  };
}
