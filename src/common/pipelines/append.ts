export function append<K extends string, V>(key: K, value: V) {
  const appendToBase = <Target extends {}>(base: Target) =>
    Object.assign(base, { [key]: value }) as Target & {
      [k in K]: V;
    } as Prettify<Omit<Target, K> & { [k in K]: V }>;

  return Object.assign(appendToBase, { to: appendToBase });
}

export function appendInline<K extends string, V, Target extends {}>(
  key: K,
  value: V,
  target: Target,
) {
  return append(key, value)(target);
}

export function appendMerge<U extends {}>(o: U) {
  return <T extends {}>(into: T) =>
    Object.assign(into, o) as Prettify<Omit<U, keyof T> & T>;
}

/** pipeline to force async pipeline */
export function appendAsync<T extends {}>(
  o: T,
): <U extends {}>(o: U) => Promise<U & T> {
  return base => Promise.resolve(Object.assign(base, o));
}
