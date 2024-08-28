import { ArrayFn, Fn, map, pipe } from "../index";

export function routeMany<Input, Output, Group extends string>(
  grouping: ArrayFn<Input, Group>,
  routes: Record<Group, Fn<Input, Output>>
): Fn<Input[], Output[]> {
  return async (input) => {
    const groups = await map(grouping)(input);
    return await map<Group, Output>(([group, index]) =>
      routes[group](input[index])
    )(groups);
  };
}
