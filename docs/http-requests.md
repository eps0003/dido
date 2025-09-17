# HTTP Requests

Here is a complete example of an HTTP request that includes the following parts:

1. Performing the request
2. Validating the `Response` object
3. Parsing the response data as JSON
4. Validating the JSON data
5. Retrying specific errors

```ts
type Todo = {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
};

retry({
  module: pipe([
    // 1. Performing the request
    fetch((todoId) => `https://jsonplaceholder.typicode.com/todos/${todoId}`),
    // 2. Validating the `Response` object
    assertMany(
      {
        assertion: ([res]) => res.status !== 404,
        error: ([res, todoId]) =>
          new Error(`To-do not found with ID ${todoId}`),
      },
      {
        // 5. Retrying specific errors
        assertion: ([res]) =>
          ![408, 425, 429, 500, 502, 503, 504].includes(res.status),
        error: ([res, todoId]) =>
          new RetryError(
            `Failed to fetch to-do with ID ${todoId} after several attempts`
          ),
      },
      {
        assertion: ([res]) => res.ok,
        error: ([res, todoId]) =>
          new Error(`Failed to fetch to-do with ID ${todoId}`),
      },
      {
        assertion: isJson(([res]) => res.clone().text()),
        error: ([res, todoId]) =>
          new Error(`Response for to-do with ID ${todoId} is not valid JSON`),
      }
    ),
    // 3. Parsing the response data as JSON
    ([res]): unknown => res.json(),
    // 4. Validating the JSON data
    validate<Todo>((input) => {
      const todo = input as Todo;
      return (
        todo &&
        typeof todo.userId === "number" &&
        typeof todo.id === "number" &&
        typeof todo.title === "string" &&
        typeof todo.completed === "boolean"
      );
    }),
  ]),
  onRetry: wait(literal(10)),
});
```

## Performing the request

## Validating the `Response` object

The `fetch()` module shadows the global [fetch()](https://developer.mozilla.org/en-US/docs/Web/API/fetch) method. The status code of responses from this module must be validated because HTTP errors do not throw an error.

This behaviour is explained in the [Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/fetch) MDN Web Docs:

> A `fetch()` promise only rejects when a network error is encountered (which is usually when there's a permissions issue or similar). A `fetch()` promise does not reject on HTTP errors (404, etc.). Instead, [you] must check the `Response.ok` and/or `Response.status` properties.

```ts
type Input = {
  todoId: number;
};

const pipeline = pipe([
  fetch((input: Input) => {
    return `https://jsonplaceholder.typicode.com/todos/${input.todoId}`;
  }),
  assert(
    ([res]) => res.ok,
    ([res, input]) => new Error(`Failed to fetch to-do with ID ${input.postId}`)
  ),
]);

await pipeline({ todoId: 1 });
```

## Validating `Response` object

There are multiple approaches to validating the `Response` object received from the `fetch()` module. The validation approaches mentioned here can be applied to data received from sources where the resulting shape of the data is unknown/unspecific or the result must be validated, such as from a database or file server.

### Sequential assertion

This approach is the most straightforward and simply performs assertions sequentially. This can become slower than the other approaches when there are many assertions to be made.

```ts
pipe([
  fetch((todoId) => `https://jsonplaceholder.typicode.com/todos/${todoId}`),
  assert({
    assertion: ([res]) => res.status !== 404,
    error: ([res, todoId]) => new Error(`To-do not found with ID ${todoId}`),
  }),
  assert({
    assertion: ([res]) => res.ok,
    error: ([res, todoId]) =>
      new Error(`Failed to fetch to-do with ID ${todoId}`),
  }),
  assert({
    assertion: isJson(([res]) => res.clone().text()),
    error: ([res, todoId]) =>
      new Error(`Response for to-do with ID ${todoId} is not valid JSON`),
  }),
  ([res]) => res.json(),
]);
```

### Forked assertion

With this approach, an error is thrown as soon as an assertion fails rather than waiting for all assertions to finish processing. The disadvantage of this approach is it does not ensure the error of the first of multiple failed assertion is thrown.

For example, if the first of two assertions take longer to fail than the second assertion, the error of the second assertion will be thrown. However, if both assertions immediately return a value, the error of the first assertion will be thrown.

```ts
pipe([
  fetch((todoId) => `https://jsonplaceholder.typicode.com/todos/${todoId}`),
  fork(
    assert({
      assertion: ([res]) => res.status !== 404,
      error: ([res, todoId]) => new Error(`To-do not found with ID ${todoId}`),
    }),
    assert({
      assertion: ([res]) => res.ok,
      error: ([res, todoId]) =>
        new Error(`Failed to fetch to-do with ID ${todoId}`),
    }),
    assert({
      assertion: isJson(([res]) => res.clone().text()),
      error: ([res, todoId]) =>
        new Error(`Response for to-do with ID ${todoId} is not valid JSON`),
    })
  ),
  ([res]) => res.json(),
]);
```

### Multiple assertions

This approach uses a single `assert()` module to perform assertions concurrently but throw the error of the first failed assertion listed. The disadvantage of this approach is it waits for all assertions to finish processing, even if one has already failed.

```ts
pipe([
  fetch((todoId) => `https://jsonplaceholder.typicode.com/todos/${todoId}`),
  assert(
    {
      assertion: ([res]) => res.status !== 404,
      error: ([res, todoId]) => new Error(`To-do not found with ID ${todoId}`),
    },
    {
      assertion: ([res]) => res.ok,
      error: ([res, todoId]) =>
        new Error(`Failed to fetch to-do with ID ${todoId}`),
    },
    {
      assertion: isJson(([res]) => res.clone().text()),
      error: ([res, todoId]) =>
        new Error(`Response for to-do with ID ${todoId} is not valid JSON`),
    }
  ),
  ([res]) => res.json(),
]);
```

## Validating response body

The data retrieved from APIs, databases, and file servers should be validated to ensure it is structured as expected. Validation will provide both runtime and compile-time errors when the data is incorrectly shaped.

```ts
type Todo = {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
};

pipe([
  fetchTodo(), // Imagine it outputs JSON with a type of `unknown` or `any`
  validate<Todo>((input) => {
    const todo = input as Todo;
    return (
      todo &&
      typeof todo.userId === "number" &&
      typeof todo.id === "number" &&
      typeof todo.title === "string" &&
      typeof todo.completed === "boolean"
    );
  }),
]);
```

## Retrying requests

Wrap request and response validation in a `Retry()` modules. Either set the `retryAllErrors` property to a module that resolves to `true` or throw `new RetryError()` for specific errors that should be retried. Be sure to use a `wait()` module in the `onRetry` property to add a delay between retries to not spam the API in quick succession.

For example, throw `new RetryError()` for errors that may be transient, which may include the following status codes depending on those used by the API for specific types of errors:

- 408 Request Timeout
- 425 Too Early
- 429 Too Many Requests
- 500 Internal Server Error
- 502 Bad Gateway
- 503 Service Unavailable
- 504 Gateway Timeout

```ts
retry({
  module: pipe([
    fetch((todoId) => `https://jsonplaceholder.typicode.com/todos/${todoId}`),
    assert(
      {
        assertion: ([res]) => res.status !== 404,
        error: ([res, todoId]) =>
          new Error(`To-do not found with ID ${todoId}`),
      },
      {
        assertion: ([res]) =>
          ![408, 425, 429, 500, 502, 503, 504].includes(res.status),
        error: ([res, todoId]) =>
          new RetryError(
            `Failed to fetch to-do with ID ${todoId} after several attempts`
          ),
      },
      {
        assertion: ([res]) => res.ok,
        error: ([res, todoId]) =>
          new Error(`Failed to fetch to-do with ID ${todoId}`),
      },
      {
        assertion: isJson(([res]) => res.clone().text()),
        error: ([res, todoId]) =>
          new Error(`Response for to-do with ID ${todoId} is not valid JSON`),
      }
    ),
    ([res]) => res.json(),
  ]),
  onRetry: wait(10),
});
```

## Batching requests

## Input enrichment

You may need to perform API requests, either sequentially or in parallel, without discarding the initial input data. The `branch()` with an `identity()` module provides the means to do this.

### Sequential requests

### Concurrent requests

## Asynchronous tasks

Use the `loop()` module with a `wait()` in the `onLoop` property to poll for the completion of the asynchronous task.
