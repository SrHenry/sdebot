// biome-ignore-all lint/suspicious/noExplicitAny: any is used intentionally to annotate utility types to enforce their arg type obeys the defined shape.

import type { TypeGuard, Fn } from '@srhenry/type-utils';

declare global {
  declare type GetTypeFromSchema<T extends Fn<any[], TypeGuard>> =
    T extends Fn<any[], TypeGuard<infer Type>> ? Type : never;

  declare type Prettify<T> = {
    [K in keyof T]: T[K];
  } & {};
}

export {};
