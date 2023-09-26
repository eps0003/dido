import {
  IO,
  LogSeverity,
  branch,
  fork,
  identity,
  literal,
  pipe,
} from "../index";

/**
 * Logs the result of the module to the console if specified, otherwise logs the input to the console.
 *
 * @param severity Log severity
 * @param message Message to log
 * @returns Input
 * @example
 *
 * const severity = literal<LogSeverity>("error");
 * const message = (input: string) => input.toUpperCase();
 *
 * const pipeline = consoleLog(severity, message);
 *
 * await pipeline("Hello World!"); // Hello World!
 *
 * // Console output:
 * // > HELLO WORLD!
 */

export function consoleLog<Input>(
  severity: IO<Input, LogSeverity> = literal("log"),
  message: IO<Input, any> = identity()
): IO<Input, Input> {
  return fork(
    pipe(branch(severity, message), ([sev, mes]) => console[sev](mes))
  );
}
