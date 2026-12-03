/**
 * BaseError — subclass-preserving fluent error with typed context & cause.
 */

// biome-ignore-all lint/complexity/noBannedTypes: As previously, the very same type annotation has a default value that
//   should be the empty object literal, as it fits the Record constraint and is a null-ish value on this context
// biome-ignore-all lint/suspicious/noExplicitAny: This is a sort of an internal lib-like class, and the places where
//   `any` is used are legitimate.

import { type Merge, deepMerge } from '../functions/deepMerge';
import { join, pipe } from '@srhenry/type-utils/experimental';
import { split } from '../pipelines/split';
import { slice } from '../pipelines/slice';

/**
 * BaseError
 *
 * @template TContext - shape of this.context
 * @template TCause   - typed cause (narrow view of Error.cause)
 * @template Self     - concrete subclass type (F-bounded); defaults to `this`-like behavior
 */
export class BaseError<
  TContext extends Record<string, unknown> = {},
  TCause extends Error | undefined = never,
  Self extends BaseError<{}, never, null> | null = BaseError<{}, never, null>,
> extends Error {
  readonly context: TContext;
  declare readonly cause?: TCause;

  constructor(message: string);
  constructor(
    message: string,
    options: {
      context?: TContext;
      cause?: TCause;
    },
  );
  constructor(
    message: string,
    options: {
      context?: TContext;
      cause?: TCause;
    } = {},
  ) {
    // exactOptionalPropertyTypes-safe cause passing
    // biome-ignore lint/suspicious/noPrototypeBuiltins: need to check 'cause' property inside the prototype for the builtin Error(or subclass) instance
    if (Object.prototype.hasOwnProperty.call(options, 'cause')) {
      super(message, { cause: options.cause });
    } else {
      super(message);
    }

    this.name = this.constructor.name;
    this.context = (options.context ?? {}) as TContext;
  }

  // -------------------------
  // Protected clone hook
  // -------------------------
  /**
   * Subclasses may override to mutate the provided clone. The parameter is `this`
   * (polymorphic) so subclass authors get proper typing without hacks.
   */
  protected cloneHook(_clone: this): void {
    // noop by default
  }

  // -------------------------
  // Internal clone engine
  // -------------------------
  /**
   * Creates a cloned instance of the same concrete subclass (polymorphically),
   * preserving runtime instance fields and respecting exactOptionalPropertyTypes
   * when passing `cause` to the native Error constructor.
   *
   * Returns the clone typed as `this` (polymorphic `this`), so callers preserve subclass types.
   */
  protected _clone<
    NewContext extends Record<string, unknown> = TContext,
    NewCause extends Error | undefined = TCause,
  >(opts: {
    message?: string;
    name?: string;
    context?: NewContext;
    cause?: NewCause;
    stack?: string;
  }): this {
    // Use the runtime constructor to build the same concrete subclass.
    const Ctor = this.constructor as new (
      message: string,
      o?: { context?: NewContext; cause?: NewCause },
    ) => this;

    // Decide cause semantics respecting exactOptionalPropertyTypes
    // biome-ignore lint/suspicious/noPrototypeBuiltins: need to check 'cause' property inside the prototype for the builtin Error(or subclass) instance
    const causeProvidedInArgs = Object.prototype.hasOwnProperty.call(
      opts,
      'cause',
    );
    // biome-ignore lint/suspicious/noPrototypeBuiltins: need to check 'cause' property inside the prototype for the builtin Error(or subclass) instance
    const hasCauseOnThis = Object.prototype.hasOwnProperty.call(this, 'cause');

    //@ts-expect-error
    const computedOpts: {
      context?: NewContext | TContext;
      cause?: NewCause | undefined;
    } = {
      context: opts.context ?? this.context,
      ...(causeProvidedInArgs
        ? { cause: opts.cause }
        : hasCauseOnThis
          ? { cause: this.cause }
          : {}),
    };

    // Construct a new instance of the same subclass
    const created = new Ctor(
      opts.message ?? (this.message as string),
      //@ts-expect-error
      computedOpts,
    );

    // Cast to `this` polymorphically — this is safe because we constructed with the same ctor
    const clone = created as this;

    // Copy runtime own enumerable properties (subclass instance fields)
    try {
      Object.assign(clone, this);
    } catch {
      /* ignore */
    }

    // Apply explicit overrides
    clone.name = opts.name ?? this.name;

    if (opts.stack) {
      try {
        clone.stack = opts.stack;
      } catch {
        /* ignore */
      }
    } else if ('stack' in this) {
      try {
        clone.stack = this.stack;
      } catch {
        /* ignore */
      }
    }

    // Ensure canonical context (ctor already got it, but set to be safe)
    //@ts-expect-error
    clone.context = computedOpts.context ?? this.context;

    // If cause was explicitly provided in opts, set it on clone as runtime property
    if (causeProvidedInArgs) {
      // biome-ignore lint/suspicious/noPrototypeBuiltins: need to check 'cause' property inside the prototype for the builtin Error(or subclass) instance
      if (Object.prototype.hasOwnProperty.call(computedOpts, 'cause')) {
        try {
          (clone as any).cause = (computedOpts as any).cause;
        } catch {
          /* ignore */
        }
      }
    }

    // Call the subclass hook with correct `this`-typed clone
    try {
      // cloneHook expects `this` type; calling directly is proper typing-wise
      (this.cloneHook as (c: this) => void).call(this, clone);
    } catch {
      /* extensions must not throw during clone */
    }

    return clone;
  }

  // -------------------------
  // Fluent API (polymorphic returns)
  // -------------------------
  withContext<TAdded extends Record<string, any>>(
    added: TAdded,
  ): BaseError<Merge<TContext, TAdded>, TCause, Self> & this {
    // deep merge then return clone
    const merged = deepMerge(
      this.context as Record<string, any>,
      added,
    ) as Merge<TContext, TAdded>;
    return this._clone({ context: merged }) as BaseError<
      Merge<TContext, TAdded>,
      TCause,
      Self
    > &
      this;
  }

  withCause<NewCause extends Error>(
    cause: NewCause,
  ): BaseError<TContext, NewCause, Self> & this {
    return this._clone({ cause }) as BaseError<TContext, NewCause, Self> & this;
  }

  causedBy<NewCause extends Error>(
    cause: NewCause,
  ): BaseError<TContext, NewCause, Self> & this {
    return this.withCause(cause);
  }

  withMessage(message: string): this {
    return this._clone({ message });
  }

  withName(name: string): this {
    return this._clone({ name });
  }

  withStack(stack: string): this {
    return this._clone({ stack });
  }

  // -------------------------
  // Cause chain utilities
  // -------------------------
  rootCause(): Error {
    let err: any = this;
    const seen = new Set<Error>();
    while (err?.cause && !seen.has(err.cause)) {
      seen.add(err);
      err = err.cause;
    }
    return err;
  }

  flattenCauses(): Error[] {
    const chain: Error[] = [];
    let err: any = this;
    const seen = new Set<Error>();
    while (err && !seen.has(err)) {
      chain.push(err);
      seen.add(err);
      err = err.cause;
    }
    return chain;
  }

  fullContext(): Record<string, any> {
    const chain = this.flattenCauses();
    let result: Record<string, any> = {};
    for (const e of chain) {
      if (e instanceof BaseError) {
        result = deepMerge(result, (e as BaseError<any, any>).context);
      }
    }
    return result;
  }

  prettyStack(): string {
    const chain = this.flattenCauses();

    const formatStackTraceStr = <T extends Error>(err: T) => {
      const traceHeader = `${err.name}: ${err.message}`;

      if (!err.stack) return traceHeader;

      return pipe(err.stack)
        .pipe(split('\n'))
        .pipe(slice(1))
        .pipe(join('\n'))
        .pipe(traceBody => [traceHeader, traceBody])
        .pipe(join('\n'))
        .depipe();
    };

    return chain
      .map(err => formatStackTraceStr(err))
      .join('\n\nCaused By:\n\n');
  }

  toJSON(): Record<string, any> {
    const base: Record<string, any> = {
      name: this.name,
      message: this.message,
      context: this.context,
    };

    // biome-ignore lint/suspicious/noPrototypeBuiltins: need to check 'cause' property inside the prototype for the builtin Error(or subclass) instance
    if (Object.prototype.hasOwnProperty.call(this, 'cause')) {
      base.cause = (this as any).cause;
    }

    if ('stack' in this) {
      base.stack = (this as any).stack;
    }

    return base;
  }

  [Symbol.for('nodejs.util.inspect.custom')](
    _depth: number,
    _options: import('node:util').InspectContext,
  ) {
    const base: Record<string, unknown> = {
      name: this.name,
      message: this.message,
    };

    // biome-ignore lint/suspicious/noPrototypeBuiltins: need to check 'cause' property inside the prototype for the builtin Error(or subclass) instance
    if (Object.prototype.hasOwnProperty.call(this, 'cause')) {
      base.cause = this.cause;
    }

    if (this.context && Object.keys(this.context).length > 0) {
      base.context = this.context;
    }

    if ('stack' in this) {
      base.stack = this.stack;
    }

    return base;
  }
}
