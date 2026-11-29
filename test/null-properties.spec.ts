import type {
  DeeperMutable,
  DeeperNullish,
  DeeperOmitNever,
  DeeperOmitReadonly,
  DeeperOmitRequired,
  DeeperPartial,
  DeeperPickReadonly,
  DeeperReadonly,
  DeeperRequired,
  DeepMutable,
  DeepOmitNever,
  DeepOmitReadonly,
  DeepPartial,
  DeepReadonly,
  DeepRequired,
  ExcludeUndefined,
  Mutable,
  OmitNever,
  OmitOptional,
  OmitReadonly,
  OmitUndefined,
  PickMutable,
  PickRequired,
} from '../src/index.js';
import { exact } from './_support/asserts.js';

/*
 * These specs also run with strictNullChecks off (test/tsconfig-nostrict.json).
 * There `null` extends `undefined`, and `Exclude<T, undefined>` used to drop every
 * property typed `null`.
 */
describe('Properties typed null', () => {
  type I1 = { a: null; b: number };

  it('ExcludeUndefined', () => {
    exact<ExcludeUndefined<null>, null>(true);
    exact<ExcludeUndefined<undefined>, never>(true);
    exact<ExcludeUndefined<string | undefined>, string>(true);
  });

  it('keeps a property typed null', () => {
    exact<Mutable<I1>, I1>(true);
    exact<DeepMutable<I1>, I1>(true);
    exact<DeepReadonly<I1>, { readonly a: null; readonly b: number }>(true);
    exact<DeepPartial<I1>, { a?: null; b?: number }>(true);
    exact<DeepRequired<I1>, I1>(true);
    exact<OmitNever<I1>, I1>(true);
    exact<DeepOmitNever<I1>, I1>(true);
    exact<OmitReadonly<I1>, I1>(true);
    exact<DeepOmitReadonly<I1>, I1>(true);
    exact<OmitOptional<I1>, I1>(true);
    exact<OmitUndefined<I1>, I1>(true);
    exact<PickMutable<I1>, I1>(true);
    exact<PickRequired<I1>, I1>(true);
  });

  it('keeps a property typed null as it is in Deeper types', () => {
    // NonNullable<null> is never, and never matched the array branch, which turned
    // the property into Deeper*<unknown>[] | null - also with strictNullChecks on.
    exact<DeeperMutable<I1>, I1>(true);
    exact<DeeperPartial<I1>, { a?: null; b?: number }>(true);
    exact<DeeperReadonly<I1>, { readonly a: null; readonly b: number }>(true);
    exact<DeeperRequired<I1>, I1>(true);
    exact<DeeperOmitNever<I1>, I1>(true);
    exact<DeeperOmitReadonly<I1>, I1>(true);
    exact<DeeperNullish<I1>, { a?: null; b?: number | null }>(true);
    exact<DeeperPickReadonly<{ readonly a: null }>, { readonly a: null }>(true);
    exact<DeeperOmitRequired<{ a?: null }>, { a?: null }>(true);
  });
});
