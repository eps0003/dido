import { Fn } from "../index";

/**
 * Processes modules in parallel, returning the input once complete.
 *
 * @param modules Modules to process
 * @returns Input
 */
export function fork<Input>(
  ...modules: Fn<Input, unknown>[]
): Fn<Input, Input> {
  return async (input) => {
    const promises = modules.map((module) => module(input));
    await Promise.all(promises);
    return input;
  };
}
