import { IO, identity, route, throwError } from "../index";

export function assert<Input>(
  assertion: IO<Input, boolean>,
  error: IO<Input, unknown>
): IO<Input, Input> {
  return route({
    predicate: assertion,
    onTrue: identity(),
    onFalse: throwError(error),
  });
}
