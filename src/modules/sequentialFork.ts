import { IO } from "../index";

/**
 * Processes modules concurrently, returning the input once complete.
 *
 * @param modules Modules to process
 * @returns Input
 */
export function sequentialFork<Input>(
  ...modules: IO<Input, unknown>[]
): IO<Input, Input> {
  return async (input) => {
    for (const module of modules) {
      await module(input);
    }
    return input;
  };
}
