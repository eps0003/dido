import { ArrayIO, IO, map } from "../index";

export function group<Input, Group extends string>(
  grouping: ArrayIO<Input, Group | Group[]>
): IO<Input[], Record<Group, Input[]>> {
  return async (input) => {
    const output: Record<string, Input[]> = {};

    const allGroups = await map(grouping)(input);

    input.forEach((value, index) => {
      const anyGroup = allGroups[index];
      const groups = typeof anyGroup === "string" ? [anyGroup] : anyGroup;

      for (const group of groups) {
        output[group] ??= [];
        output[group].push(value);
      }
    });

    return output;
  };
}
