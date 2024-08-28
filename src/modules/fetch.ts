import { Fn, branch, literal } from "../index";

export function fetch<Input>(
  request: Fn<Input, RequestInfo>,
  options: Fn<Input, RequestInit | undefined> = literal(undefined)
): Fn<Input, [response: Response, input: Input]> {
  return async (input) => {
    const [req, opt] = await branch<
      Input,
      [RequestInfo, RequestInit | undefined]
    >([request, options])(input);
    const res = await global.fetch(req, opt);
    return [res, input];
  };
}
