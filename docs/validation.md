# Validation

## Assertions

## Schema validation

### `validate()`

[Valibot](https://valibot.dev/) is a schema validation library. The `valibot()` module validates the input based on the provided Valibot schema definition.

Valibot must be installed to be able to provide a schema to this module. Follow the [installation instructions](https://valibot.dev/guides/installation/) to add Valibot to your project.

## Boolean modules

Modules that output a boolean value are useful when performing assertions.

### `isJSON()`

This module returns true if the input string can be parsed as JSON.

### `some()`

This module returns true if any element of the input array satisfies the predicate.

### `every()`

This module returns true if all elements of the input array satisfy the predicate, including for empty arrays.

### `not()`

This module performs a logical NOT (`!`) operation to negate the boolean input.

Avoid using `not()` in a `pipe()`. The added step to negate the input will add a tiny amount of delay to the pipeline due to it awaiting each step. Instead, wrap an existing module with `not()` or, if possible, return the negated value to remove the need for this module.
