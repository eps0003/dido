import { IO, MapIO } from "../index";

export function map<Input, Output>(
  module: MapIO<Input, Output>
): IO<Input[], Output[]> {
  return async (input) => {
    const promises = input.map(module);
    return Promise.all(promises);
  };
}
