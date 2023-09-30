import { IO } from "../index";

export class RetryError extends Error {}

export function retry<Input, Output>(props: {
  module: IO<Input, Output>;
  maxRetries?: IO<Input, number>;
  retryAllErrors?: IO<Input, boolean>;
  onRetry?: IO<[input: Input, error: unknown, retries: number], Input>;
}): IO<Input, Output> {
  return async (input) => {
    let retries = 0;
    let maxRetries = 3;
    let retryAllErrors = false;

    while (true) {
      try {
        return await props.module(input);
      } catch (error) {
        if (retries === 0 && props.retryAllErrors) {
          retryAllErrors = await props.retryAllErrors(input);
        }

        if (!retryAllErrors && !(error instanceof RetryError)) {
          throw error;
        }

        if (retries === 0 && props.maxRetries) {
          maxRetries = await props.maxRetries(input);
        }

        if (retries++ >= maxRetries) {
          throw error;
        }

        if (props.onRetry) {
          input = await props.onRetry([input, error, retries]);
        }
      }
    }
  };
}
