import { IO } from "../index";

export function loopWhile<Input>(props: {
  predicate: IO<Input, boolean>;
  onLoop?: IO<[input: Input, iterations: number], Input>;
}): IO<Input, Input> {
  return async (input) => {
    let iterations = 0;

    while (await props.predicate(input)) {
      if (props.onLoop) {
        input = await props.onLoop([input, ++iterations]);
      }
    }

    return input;
  };
}
