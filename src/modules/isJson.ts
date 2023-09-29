import { IO } from "../index";

export function isJson<Input>(text: IO<Input, string>): IO<Input, boolean> {
  return async (input) => {
    const str = await text(input);
    try {
      JSON.parse(str);
      return true;
    } catch {
      return false;
    }
  };
}
