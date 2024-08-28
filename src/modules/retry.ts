import { Fn } from "../index";

export class RetryError extends Error {}

export function retry<Input, Output>(props: {
  module: Fn<Input, Output>;
  maxRetries?: Fn<Input, number>;
  retryAllErrors?: Fn<Input, boolean>;
  onRetry?: Fn<[input: Input, error: unknown, retries: number], Input>;
}): Fn<Input, Output> {
  return async (input) => {
    let retries = 0;
    let maxRetries = 3;
    let retryAllErrors = true;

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
