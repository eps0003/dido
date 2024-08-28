import { promises as fs, WriteFileOptions } from "fs";
import { branch, Fn, literal } from "../index";

export function writeFile<Input>(props: {
  path: Fn<Input, string>;
  data: Fn<Input, string>;
  options?: Fn<Input, WriteFileOptions>;
}): Fn<Input, Input> {
  return async (input) => {
    const [path, data, options] = await branch<
      Input,
      [string, string, WriteFileOptions | undefined]
    >([props.path, props.data, props.options ?? literal(undefined)])(input);
    fs.writeFile(path, data, options);
    return input;
  };
}
