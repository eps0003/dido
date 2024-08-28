import { Fn, OptionalProps } from "../index";

/**
 * Provides default values to all optional parameters in the input.
 *
 * @param module Default values for optional parameters
 * @returns Input with entirely required parameters
 * @example
 *
 * type Input = {
 *   optional1?: string;
 *   optional2?: string;
 *   required: string;
 * };
 *
 * const pipeline = defaults<Input>(literal({ optional1: "b", optional2: "b" }));
 *
 * await pipeline({ optional1: "a", required: "a" });
 * // { optional1: 'a', optional2: 'b', required: 'a' }
 */
export function defaults<Input extends Record<string, unknown>>(
  module: Fn<Input, OptionalProps<Input>>
): Fn<Input, Required<Input>> {
  return async (input) => {
    return {
      ...(await module(input)),
      ...input,
    } as unknown as Required<Input>;
  };
}
