export type IO<Input, Output> = IO2<[input: Input], Output>;
export type IO2<T extends unknown[], Output> = (
  ...args: T
) => Output | Promise<Output>;

export type ArrayIO<Input, Output> = IO2<
  [value: Input, index: number, array: Input[]],
  Output
>;

type KeepOptional<T> = {
  [K in keyof T]-?: undefined extends T[K] ? K : never;
};

export type OptionalProps<T> = {
  [K in keyof T as K extends KeepOptional<T>[keyof T] ? K : never]-?: T[K];
};

export type LogSeverity = "debug" | "info" | "log" | "error";
