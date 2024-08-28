import { Fn, identity } from "../index";

/**
 * Logs the result of the module to the console if specified, otherwise logs the input to the console.
 *
 * @param message Message to log
 * @returns Input
 * @example
 *
 * const message = (input: string) => input.toUpperCase();
 *
 * const pipeline = consoleLog(message);
 *
 * await pipeline("Hello World!"); // Hello World!
 *
 * // Console output:
 * // > HELLO WORLD!
 */

export function consoleLog<Input>(
  message: Fn<Input, unknown> = identity()
): Fn<Input, Input> {
  return async (input) => {
    console.log(await message(input));
    return input;
  };
}
