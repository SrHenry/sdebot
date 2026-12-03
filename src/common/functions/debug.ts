// biome-ignore  lint/suspicious/noExplicitAny: `any` is used to match `console.log` method signature.
export function debug(...args: any[]) {
  console.log(...args);
}
