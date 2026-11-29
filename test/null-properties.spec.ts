import type {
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
});
