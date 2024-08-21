import { IO } from "../index";

export type Branch<Input, Outputs extends unknown[]> = Outputs extends [
  infer Output,
  ...infer Rest
]
  ? [IO<Input, Output>, ...Branch<Input, Rest>]
  : [];

/**
 * Processes modules in parallel, returning the output of all modules.
 *
 * @param modules Modules to process
 * @returns Array of module outputs
 * @example
 *
 * const double = (input: number) => input * 2;
 * const halve = (input: number) => input / 2;
 * const stringify = (input: number) => input.toString();
 *
 * const pipeline = branch<number, [number, number, string]>([double, halve, stringify]);
 *
 * await pipeline(4); // [ 8, 2, '4' ]
 */
export function branch<Input, Outputs extends unknown[]>(
  modules: Branch<Input, Outputs>
): IO<Input, Outputs> {
  return async (input) => {
    const promises = modules.map((module) => module(input));
    const outputs = await Promise.all(promises);
    return outputs as Outputs;
  };
}
