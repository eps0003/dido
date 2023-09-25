import { promises as fs, WriteFileOptions } from "fs";
import { branch, fork, IO, literal, pipe } from "../index";

export function writeFile<Input>(props: {
  path: IO<Input, string>;
  data: IO<Input, string>;
  options?: IO<Input, WriteFileOptions>;
}): IO<Input, Input> {
  return fork(
    pipe(
      branch(props.path, props.data, props.options ?? literal(undefined)),
      ([path, data, options]) => fs.writeFile(path, data, options)
    )
  );
}
