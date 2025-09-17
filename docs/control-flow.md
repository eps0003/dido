# Control Flow

**Legend:**

- `IN` `OUT` Input and output
- `A` `B` `C` Modules (represented by any letter)
- `──►` Direction of flow of data
- `─●─` Predicate resolves to true
- `─◌─` Predicate resolves to false

## Identity

```ts
identity();
```

```
IN ──► OUT
```

## Literal

```ts
literal(A);
```

```
A ──► OUT
```

## Pipe

```ts
pipe([A, B, C]);
```

```
IN ──► A ──► B ──► C ──► OUT
```

## Fork

```ts
fork(A, B, C);
```

```
IN ─┬──────► OUT
    ├─► A
    ├─► B
    └─► C
```

The following module can be used to perform each forked module sequentially rather than concurrently.

```ts
sequentialFork(A, B, C);
```

```
IN ─┬────────────► OUT
    ├─► A
    ├────► B
    └───────► C
```

## Branch

```ts
branch([A, B, C]);
```

```
IN ─┬─► A ──┬─► OUT
    ├─► B ──┤
    └─► C ──┘
```

The following scenario is useful for fetching data from an API alongside the input data, so they can both be merged afterwards.

```ts
branch([identity(), A, B, C]);
```

```
IN ─┬───────┬─► OUT
    ├─► A ──┤
    ├─► B ──┤
    └─► C ──┘
```

The following module can be used to perform each branched module sequentially rather than concurrently.

```ts
sequentialBranch(A, B, C);
```

```
IN ─┬─► A ──────────┬─► OUT
    ├─────► B ──────┤
    └─────────► C ──┘
```

## Route

When providing a module for only the `onTrue` or `onFalse` property, the module must return the same type as the input. This is because the route that is unaccounted for will pass the input straight to the output.

```ts
route({
  predicate: P,
  onTrue: T,
});
```

```
IN ─┬─► P
    ├───●─► T ──► OUT
    └───◌───────► OUT
```

```ts
route({
  predicate: P,
  onFalse: F,
});
```

```
IN ─┬─► P
    ├───●───────► OUT
    └───◌─► F ──► OUT
```

When providing a module for both `onTrue` and `onFalse` properties, the modules can return a different type than the input, but both modules must return the same type. This is because both routes are accounted for, so there is flexibility as to what type can be returned.

```ts
route({
  predicate: P,
  onTrue: T,
  onFalse: F,
});
```

```
IN ─┬─► P
    ├───●─► T ──► OUT
    └───◌─► F ──► OUT
```

## Loop

The module optionally provided in the `onLoop` property can alter the input of each successive iteration.

```ts
loop({
  predicate: P,
  onLoop: L,
});
```

```
IN ─┬─► P
    ├────────┬─◌─► OUT
    └── L ◄─●┘
```

The module, or set of modules, that should be run can either be specified in the `predicate` or `onLoop` properties. Specifying the module in the `predicate` property emulates a [`do...while`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/do...while) loop, whereas specifying the module in the `onLoop` property emulates a [`while`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/while) loop.

Use cases of this module include:

- **Repeating a module a set number of times**
  The current number of iterations is provided as input to the both the `predicate` and `onLoop` modules which can be used to accomplish this.
- **Polling an external service**
  Some APIs may trigger a long-running task that must be polled to check for its completion.

When using this module, be wary of the following:

- **Infinite loops with no base case**
  This can be avoided by having the `predicate` module return false after a maximum number of iterations.
- **Looping without a delay between iterations**
  This is especially problematic if the `onLoop` module performs an API request. Performing API requests in quick succession is bad practice and could overwhelm the API. This can be avoided by using a `wait()` module in the `onLoop` property, potentially scaling the delay based on the current number of iterations.
