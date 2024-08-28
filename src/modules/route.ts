import { Fn, literal } from "../index";

export function route<Input, Output>(props: {
  predicate: Fn<Input, boolean>;
  onTrue: Fn<Input, Output>;
}): Fn<Input, Input | Output>;
export function route<Input, Output>(props: {
  predicate: Fn<Input, boolean>;
  onFalse: Fn<Input, Output>;
}): Fn<Input, Input | Output>;
export function route<Input, TrueOutput, FalseOutput>(props: {
  predicate: Fn<Input, boolean>;
  onTrue: Fn<Input, TrueOutput>;
  onFalse: Fn<Input, FalseOutput>;
}): Fn<Input, TrueOutput | FalseOutput>;

export function route(props: {
  predicate: Fn<unknown, boolean>;
  onTrue?: Fn<unknown, unknown>;
  onFalse?: Fn<unknown, unknown>;
}): Fn<unknown, unknown> {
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
