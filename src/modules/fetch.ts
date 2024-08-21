import { IO, branch, literal } from "../index";

export function fetch<Input>(
  request: IO<Input, RequestInfo>,
  options: IO<Input, RequestInit | undefined> = literal(undefined)
): IO<Input, [response: Response, input: Input]> {
  return async (input) => {
    const [req, opt] = await branch<
      Input,
      [RequestInfo, RequestInit | undefined]
    >([request, options])(input);
    const res = await global.fetch(req, opt);
    return [res, input];
  };
}
