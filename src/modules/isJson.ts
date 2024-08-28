import { Fn } from "../index";

export function isJson<Input>(text: Fn<Input, string>): Fn<Input, boolean> {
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
