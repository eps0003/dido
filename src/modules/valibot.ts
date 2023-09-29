import { BaseSchema, Output, parse } from "valibot";
import { IO } from "../index";

export function valibot<Schema extends BaseSchema>(
  schema: Schema
): IO<any, Output<Schema>> {
  return (input) => parse(schema, input);
}
