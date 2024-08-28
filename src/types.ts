export type Fn<Input, Output> = (input: Input) => Output | Promise<Output>;

export type ArrayFn<Input, Output> = Fn<
  [value: Input, index: number, array: Input[]],
  Output
>;

type KeepOptional<T> = {
  [K in keyof T]-?: undefined extends T[K] ? K : never;
};

export type OptionalProps<T> = {
  [K in keyof T as K extends KeepOptional<T>[keyof T] ? K : never]-?: T[K];
};
