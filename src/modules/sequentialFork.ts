import { Fn } from "../index";

/**
 * Processes modules concurrently, returning the input once complete.
 *
 * @param modules Modules to process
 * @returns Input
 */
export function sequentialFork<Input>(
  ...modules: Fn<Input, unknown>[]
): Fn<Input, Input> {
  return async (input) => {
    for (const module of modules) {
      await module(input);
    }
    return input;
  };
}
