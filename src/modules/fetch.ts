import { IO, branch, literal, pipe } from "../index";

export function fetch<Input>(
  request: IO<Input, RequestInfo>,
  options: IO<Input, RequestInit | undefined> = literal(undefined)
): IO<Input, [response: Response, input: Input]> {
  return async (input) => {
    return pipe(
      branch(request, options),
      ([req, opt]) => global.fetch(req, opt),
      (res): [Response, Input] => [res, input]
    )(input);
  };
}
