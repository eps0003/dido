import { ArrayIO, IO, map, pipe } from "../index";

export function routeMany<Input, Output, Group extends string>(
  grouping: ArrayIO<Input, Group>,
  routes: Record<Group, IO<Input, Output>>
): IO<Input[], Output[]> {
  return async (input) => {
    return pipe(
      map(grouping),
      map(([group, index]) => routes[group](input[index]))
    )(input);
  };
}
