// biome-ignore-all lint/suspicious/noExplicitAny: Here is a valid use of any since the generic type annotation is
//   supposed to be any object that resembles a Record with string keys
//
// biome-ignore-all lint/complexity/noBannedTypes: As previously, the very same type annotation has a default value that
//   should be the empty object literal, as it fits the Record constraint and is a null-ish value on this context

import { BaseError } from '@/common/errors/BaseError';
export class FetchConteudosError<
  TContext extends Record<string, any> = {},
  TCause extends Error = Error,
> extends BaseError<TContext, TCause> {}
