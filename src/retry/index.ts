import { IO, IO2 } from "../types";

export function retry<Input, Output>(props: {
  module: IO<Input, Output>;
  maxRetries: IO<Input, number>;
  onRetry?: IO2<[input: Input, error: unknown, retries: number], unknown>;
}): IO<Input, Output> {
  return async (input) => {
    let retries = 0;
    let maxRetries: number;

    while (true) {
      try {
        return await props.module(input);
      } catch (error) {
        maxRetries ??= await props.maxRetries(input);

        if (retries++ >= maxRetries) {
          throw error;
        }

        if (props.onRetry) {
          await props.onRetry(input, error, retries);
        }
      }
    }
  };
}
