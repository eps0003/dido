import { IO, pipe } from "../index";

export function mediate<Input, ModuleOutput, Output>(props: {
  module: IO<Input, ModuleOutput>;
  mediator: IO<[input: Input, moduleOutput: ModuleOutput], Output>;
}): IO<Input, Output> {
  return async (input) => {
    return pipe(props.module, (moduleOutput) =>
      props.mediator([input, moduleOutput])
    )(input);
  };
}
