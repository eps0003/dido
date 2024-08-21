import { IO, literal } from "../index";

export function route<Input, Output>(props: {
  predicate: IO<Input, boolean>;
  onTrue: IO<Input, Output>;
}): IO<Input, Input | Output>;
export function route<Input, Output>(props: {
  predicate: IO<Input, boolean>;
  onFalse: IO<Input, Output>;
}): IO<Input, Input | Output>;
export function route<Input, TrueOutput, FalseOutput>(props: {
  predicate: IO<Input, boolean>;
  onTrue: IO<Input, TrueOutput>;
  onFalse: IO<Input, FalseOutput>;
}): IO<Input, TrueOutput | FalseOutput>;

export function route(props: {
  predicate: IO<unknown, boolean>;
  onTrue?: IO<unknown, unknown>;
  onFalse?: IO<unknown, unknown>;
}): IO<unknown, unknown> {
  return async (input) => {
    if (await props.predicate(input)) {
      if (props.onTrue) {
        return props.onTrue(input);
      }
    } else {
      if (props.onFalse) {
        return props.onFalse(input);
      }
    }
    return input;
  };
}
