import { Fn } from "../index";

export function loop<Input>(props: {
  predicate: Fn<[input: Input, iterations: number], boolean>;
  onLoop?: Fn<[input: Input, iterations: number], Input>;
}): Fn<Input, Input> {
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
