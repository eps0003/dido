import { IO } from "../index";

export function route<Input, Output>(props: {
  predicate: IO<Input, boolean>;
  onTrue: IO<Input, Output>;
  onFalse: IO<Input, Output>;
}): IO<Input, Output>;
export function route<Input, Output extends Input>(props: {
  predicate: IO<Input, boolean>;
  onTrue: IO<Input, Output>;
  onFalse?: IO<Input, Output>;
}): IO<Input, Output>;
export function route<Input, Output extends Input>(props: {
  predicate: IO<Input, boolean>;
  onFalse: IO<Input, Output>;
  onTrue?: IO<Input, Output>;
}): IO<Input, Output>;

export function route<Input, Output>(props: {
  predicate: IO<Input, boolean>;
  onTrue?: IO<Input, Output>;
  onFalse?: IO<Input, Output>;
}): IO<Input, Input | Output> {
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
