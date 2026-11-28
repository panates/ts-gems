// noinspection JSUnusedGlobalSymbols

import type { DeeperMutable, DeepMutable, Mutable } from './mutable.js';
import type { DeeperPartial, DeepPartial } from './partial.js';
import type { DeeperReadonly, DeepReadonly } from './readonly.js';
import type { DeeperRequired, DeepRequired } from './required.js';

export type * from './combine.js';
export type * from './dto.js';
export type * from './helpers.js';
export type * from './logical.js';
export type * from './mutable.js';
export type * from './non-nullable.js';
export type * from './nullish.js';
export type * from './omit.js';
export type * from './omit-never.js';
export type * from './omit-undefined.js';
export type * from './opaque.js';
export type * from './partial.js';
export type * from './pick.js';
export type * from './readonly.js';
export type * from './required.js';
export type * from './type-check.js';
export type * from './types.js';

export function asMutable<T>(x: T): Mutable<T> {
  return x as unknown as Mutable<T>;
}

export function asDeepMutable<T>(x: T): DeepMutable<T> {
  return x as unknown as DeepMutable<T>;
}

export function asDeeperMutable<T>(x: T): DeeperMutable<T> {
  return x as unknown as DeeperMutable<T>;
}

export function asReadonly<T>(x: T): Readonly<T> {
  return x as unknown as Readonly<T>;
}

export function asDeepReadonly<T>(x: T): DeepReadonly<T> {
  return x as unknown as DeepReadonly<T>;
}

export function asDeeperReadonly<T>(x: T): DeeperReadonly<T> {
  return x as unknown as DeeperReadonly<T>;
}

export function asPartial<T>(x: T): Partial<T> {
  return x as unknown as Partial<T>;
}

export function asDeepPartial<T>(x: T): DeepPartial<T> {
  return x as unknown as DeepPartial<T>;
}

export function asDeeperPartial<T>(x: T): DeeperPartial<T> {
  return x as unknown as DeeperPartial<T>;
}

export function asRequired<T>(x: T): Required<T> {
  return x as unknown as Required<T>;
}

export function asDeepRequired<T>(x: T): DeepRequired<T> {
  return x as unknown as DeepRequired<T>;
}

export function asDeeperRequired<T>(x: T): DeeperRequired<T> {
  return x as unknown as DeeperRequired<T>;
}
