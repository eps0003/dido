import { promises as fs, WriteFileOptions } from "fs";
import { branch, IO, literal } from "../index";

export function writeFile<Input>(props: {
  path: IO<Input, string>;
  data: IO<Input, string>;
  options?: IO<Input, WriteFileOptions>;
}): IO<Input, Input> {
  return async (input) => {
    const [path, data, options] = await branch<
      Input,
      [string, string, WriteFileOptions | undefined]
    >([props.path, props.data, props.options ?? literal(undefined)])(input);
    fs.writeFile(path, data, options);
    return input;
  };
}
