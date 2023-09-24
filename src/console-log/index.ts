import { IO, branch, fork, identity, literal, pipe } from "../index";

export function consoleLog<Input>(
  severity: IO<Input, "debug" | "info" | "log" | "error"> = literal("log"),
  message: IO<Input, any> = identity()
): IO<Input, Input> {
  return fork(
    pipe(branch(severity, message), ([sev, mes]) => console[sev](mes))
  );
}
