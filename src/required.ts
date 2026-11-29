import type { ExcludeUndefined, IfNoDeepValue } from './helpers.js';
import type { Or } from './logical.js';
import type { IfEquals, IfNever, IfTuple } from './type-check.js';

/**
 * Marks given keys as required
 */
export type RequiredSome<T, K extends keyof T> = Required<Pick<T, K>> &
  Omit<T, K>;

/**
 * Make all properties in T required deeply
 */
export type DeepRequired<T> = {
  [K in keyof T as IfNever<ExcludeUndefined<T[K]>, never, K>]-?: IfNoDeepValue<
    ExcludeUndefined<T[K]>
  > extends true // Do not deep process No-Deep values
    ? ExcludeUndefined<T[K]>
    : // Deep process objects (Exclude, not NonNullable - preserves a `| null` member)
      DeepRequired<ExcludeUndefined<T[K]>>;
};

/**
 * Make all properties in T required deeply including arrays
 */
export type DeeperRequired<T> = {
  [K in keyof T as IfNever<ExcludeUndefined<T[K]>, never, K>]-?: IfNever<
    NonNullable<T[K]>
  > extends true // A property typed only null
    ? T[K]
    : IfTuple<NonNullable<T[K]>> extends true // Deep process tuples positionally
      ? DeeperRequiredTuple<NonNullable<T[K]>>
      : NonNullable<T[K]> extends readonly (infer U)[] // Deep process arrays
        ? NonNullable<T[K]> extends any[]
          ? // was mutable - DeeperRequired doesn't touch mutability
            null extends T[K]
            ? DeeperRequired<U>[] | null
            : DeeperRequired<U>[]
          : null extends T[K] // was readonly - preserve that
            ? readonly DeeperRequired<U>[] | null
            : readonly DeeperRequired<U>[]
        : // Do not deep process No-Deep values
          IfNoDeepValue<ExcludeUndefined<T[K]>> extends true
          ? ExcludeUndefined<T[K]>
          : // Deep process objects (Exclude, not NonNullable - preserves a `| null` member)
            DeeperRequired<ExcludeUndefined<T[K]>>;
};

export type DeeperRequiredTuple<T> = T extends readonly [
  infer Head,
  ...infer Rest,
]
  ? [
      IfNoDeepValue<NonNullable<Head>> extends true
        ? ExcludeUndefined<Head>
        : DeeperRequired<NonNullable<Head>>,
      ...DeeperRequiredTuple<Rest>,
    ]
  : [];

/**
 * RequiredKeys
 * @desc Returns required keys of an object
 */
export type RequiredKeys<T> = keyof PickRequired<T>;

/**
 * Pick all required properties in T
 */
export type PickRequired<T> = {
  [
    K in keyof T as Or<
      // Omit never keys
      IfNever<ExcludeUndefined<T[K]>>,
      // Omit optional
      IfEquals<{ [Q in K]: T[K] }, { [Q in K]?: T[K] }>
    > extends true
      ? never
      : K
  ]: T[K];
};

/**
 * Pick all required properties in T
 */
export type OmitRequired<T> = {
  [
    K in keyof T as Or<
      // Omit never keys
      IfNever<ExcludeUndefined<T[K]>>,
      // Omit optional
      IfEquals<{ [Q in K]: T[K] }, { [Q in K]?: T[K] }, false, true>
    > extends true
      ? never
      : K
  ]: T[K];
};

/**
 * Pick all required properties in T deeply
 */
export type DeepPickRequired<T> = {
  [
    K in keyof T as Or<
      // Omit never keys
      IfNever<ExcludeUndefined<T[K]>>,
      // Omit optional
      IfEquals<{ [Q in K]: T[K] }, { [Q in K]?: T[K] }>
    > extends true
      ? never
      : K
  ]: IfNoDeepValue<ExcludeUndefined<T[K]>> extends true // Do not deep process No-Deep values
    ? T[K]
    : // Deep process objects (Exclude, not NonNullable - preserves a `| null` member)
      DeepPickRequired<ExcludeUndefined<T[K]>>;
};

/**
 * Omit all required properties in T deeply
 */
export type DeepOmitRequired<T> = {
  [
    K in keyof T as Or<
      // Omit never keys
      IfNever<ExcludeUndefined<T[K]>>,
      // Omit required
      IfEquals<{ [Q in K]: T[K] }, { [Q in K]-?: T[K] }>
    > extends true
      ? never
      : K
  ]?: IfNoDeepValue<ExcludeUndefined<T[K]>> extends true // Do not deep process No-Deep values
    ? T[K]
    : // Deep process objects (Exclude, not NonNullable - preserves a `| null` member)
      DeepOmitRequired<ExcludeUndefined<T[K]>>;
};

/**
 * Pick all required properties in T deeply including arrays
 */
export type DeeperPickRequired<T> = {
  [
    K in keyof T as Or<
      // Omit never keys
      IfNever<ExcludeUndefined<T[K]>>,
      // Omit required
      IfEquals<{ [Q in K]: T[K] }, { [Q in K]?: T[K] }>
    > extends true
      ? never
      : K
  ]: IfNever<NonNullable<T[K]>> extends true // A property typed only null
    ? T[K]
    : IfTuple<NonNullable<T[K]>> extends true // Deep process tuples positionally
      ? DeeperPickRequiredTuple<NonNullable<T[K]>>
      : NonNullable<T[K]> extends readonly (infer U)[] // Deep process arrays
        ? NonNullable<T[K]> extends any[]
          ? // was mutable - DeeperPickRequired doesn't touch mutability
            null extends T[K]
            ? DeeperPickRequired<U>[] | null
            : DeeperPickRequired<U>[]
          : null extends T[K] // was readonly - preserve that
            ? readonly DeeperPickRequired<U>[] | null
            : readonly DeeperPickRequired<U>[]
        : // Do not deep process No-Deep values
          IfNoDeepValue<ExcludeUndefined<T[K]>> extends true
          ? T[K]
          : // Deep process objects (Exclude, not NonNullable - preserves a `| null` member)
            DeeperPickRequired<ExcludeUndefined<T[K]>>;
};

export type DeeperPickRequiredTuple<T> = T extends readonly [
  infer Head,
  ...infer Rest,
]
  ? [
      IfNoDeepValue<NonNullable<Head>> extends true
        ? Head
        : DeeperPickRequired<NonNullable<Head>>,
      ...DeeperPickRequiredTuple<Rest>,
    ]
  : [];

/**
 * Omit all required properties in T deeply including arrays
 */
export type DeeperOmitRequired<T> = {
  [
    K in keyof T as Or<
      // Omit never keys
      IfNever<ExcludeUndefined<T[K]>>,
      // Omit required
      IfEquals<{ [Q in K]: T[K] }, { [Q in K]-?: T[K] }>
    > extends true
      ? never
      : K
  ]: IfNever<NonNullable<T[K]>> extends true // A property typed only null
    ? T[K]
    : IfTuple<NonNullable<T[K]>> extends true // Deep process tuples positionally
      ? DeeperOmitRequiredTuple<NonNullable<T[K]>>
      : NonNullable<T[K]> extends readonly (infer U)[] // Deep process arrays
        ? NonNullable<T[K]> extends any[]
          ? // was mutable - DeeperOmitRequired doesn't touch mutability
            null extends T[K]
            ? DeeperOmitRequired<U>[] | null
            : DeeperOmitRequired<U>[]
          : null extends T[K] // was readonly - preserve that
            ? readonly DeeperOmitRequired<U>[] | null
            : readonly DeeperOmitRequired<U>[]
        : // Do not deep process No-Deep values
          IfNoDeepValue<ExcludeUndefined<T[K]>> extends true
          ? T[K]
          : // Deep process objects (Exclude, not NonNullable - preserves a `| null` member)
            DeeperOmitRequired<ExcludeUndefined<T[K]>>;
};

export type DeeperOmitRequiredTuple<T> = T extends readonly [
  infer Head,
  ...infer Rest,
]
  ? [
      IfNoDeepValue<NonNullable<Head>> extends true
        ? Head
        : DeeperOmitRequired<NonNullable<Head>>,
      ...DeeperOmitRequiredTuple<Rest>,
    ]
  : [];
