export function merge<T extends {}>(base: T) {
  return {
    with: <U extends {}>(obj: U) =>
      Object.assign(base, obj) as Prettify<Omit<U, keyof T> & T>,
  };
}
