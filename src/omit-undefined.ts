import type { ExcludeUndefined, IfNoDeepValue } from './helpers.js';
import type { IfNever, IfTuple } from './type-check.js';

/**
 * OmitUndefined<T> is a type that omits all properties with a value of type "undefined".
 */
export type OmitUndefined<T> = {
  [K in keyof T as IfNever<ExcludeUndefined<T[K]>, never, K>]: T[K];
};

/**
 * Omit all "never" and "undefined" properties in T deeply
 */
export type DeepOmitUndefined<T> = {
  [K in keyof T as IfNever<ExcludeUndefined<T[K]>, never, K>]: IfNoDeepValue<
    // Do not deep process No-Deep values
    ExcludeUndefined<T[K]>
  > extends true
    ? T[K]
    : // Deep process objects
      DeepOmitUndefined<ExcludeUndefined<T[K]>>;
};

/**
 * Omit all "never" and "undefined" properties in T deeply including arrays
 */
export type DeeperOmitUndefined<T> = {
  [K in keyof T as IfNever<ExcludeUndefined<T[K]>, never, K>]: IfNever<
    NonNullable<T[K]>
  > extends true // A property typed only null
    ? T[K]
    : IfTuple<NonNullable<T[K]>> extends true // Deep process tuples positionally
      ? DeeperOmitUndefinedTuple<NonNullable<T[K]>>
      : NonNullable<T[K]> extends readonly (infer U)[] // Deep process arrays
        ? NonNullable<T[K]> extends any[]
          ? // was mutable - DeeperOmitUndefined doesn't touch mutability
            null extends T[K]
            ? DeeperOmitUndefined<U>[] | null
            : DeeperOmitUndefined<U>[]
          : null extends T[K] // was readonly - preserve that
            ? readonly DeeperOmitUndefined<U>[] | null
            : readonly DeeperOmitUndefined<U>[]
        : // Do not deep process No-Deep values
          IfNoDeepValue<ExcludeUndefined<T[K]>> extends true
          ? T[K]
          : // Deep process objects (Exclude, not NonNullable - preserves a `| null` member)
            DeeperOmitUndefined<ExcludeUndefined<T[K]>>;
};

export type DeeperOmitUndefinedTuple<T> = T extends readonly [
  infer Head,
  ...infer Rest,
]
  ? [
      IfNoDeepValue<NonNullable<Head>> extends true
        ? Head
        : DeeperOmitUndefined<NonNullable<Head>>,
      ...DeeperOmitUndefinedTuple<Rest>,
    ]
  : [];
