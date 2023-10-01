import { IO } from "../index";

export function loop<Input>(props: {
  predicate: IO<[input: Input, iterations: number], boolean>;
  onLoop?: IO<[input: Input, iterations: number], Input>;
}): IO<Input, Input> {
  return async (input) => {
    let iterations = 0;

    while (await props.predicate([input, iterations])) {
      if (props.onLoop) {
        input = await props.onLoop([input, iterations]);
        iterations++;
      }
    }

    return input;
  };
}
