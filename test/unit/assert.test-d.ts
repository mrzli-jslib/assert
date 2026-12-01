import { describe, expectTypeOf, it } from 'vitest';

import {
  ensureNever,
  ensureNotNull,
  ensureNotNullish,
  ensureNotUndefined,
  invariant,
} from '../../src/assert';

// Each helper's return type checks that the call narrows a generic value.
function ensureItemNotUndefined<TItem>(item: TItem): TItem & ({} | null) {
  return ensureNotUndefined(item, 'item');
}

function ensureItemNotNull<TItem>(item: TItem): TItem & ({} | undefined) {
  return ensureNotNull(item, 'item');
}

function ensureItemNotNullish<TItem>(item: TItem): NonNullable<TItem> {
  return ensureNotNullish(item, 'item');
}

// The return type is inferred, so the test sees what the call narrows.
function narrowWithInvariant(value: string | undefined) {
  invariant(value !== undefined, 'value must be defined');
  return value;
}

describe('assert', () => {
  describe('ensureNotUndefined()', () => {
    it('removes undefined and keeps null', () => {
      expectTypeOf(ensureNotUndefined<string | null | undefined>).returns.toEqualTypeOf<
        string | null
      >();
    });

    it('returns never for undefined', () => {
      expectTypeOf(ensureNotUndefined<undefined>).returns.toBeNever();
    });

    it('keeps any', () => {
      expectTypeOf(ensureNotUndefined<any>).returns.toBeAny();
    });

    it('narrows a generic value', () => {
      expectTypeOf(ensureItemNotUndefined<string | undefined>).returns.toEqualTypeOf<string>();
    });

    it('requires a string name', () => {
      expectTypeOf(ensureNotUndefined<string>).parameters.toEqualTypeOf<[string, string]>();
    });
  });

  describe('ensureNotNull()', () => {
    it('removes null and keeps undefined', () => {
      expectTypeOf(ensureNotNull<string | null | undefined>).returns.toEqualTypeOf<
        string | undefined
      >();
    });

    it('returns never for null', () => {
      expectTypeOf(ensureNotNull<null>).returns.toBeNever();
    });

    it('keeps any', () => {
      expectTypeOf(ensureNotNull<any>).returns.toBeAny();
    });

    it('narrows a generic value', () => {
      expectTypeOf(ensureItemNotNull<string | null>).returns.toEqualTypeOf<string>();
    });

    it('requires a string name', () => {
      expectTypeOf(ensureNotNull<string>).parameters.toEqualTypeOf<[string, string]>();
    });
  });

  describe('ensureNotNullish()', () => {
    it('removes null and undefined', () => {
      expectTypeOf(ensureNotNullish<string | null | undefined>).returns.toEqualTypeOf<string>();
    });

    it('returns never for null or undefined', () => {
      expectTypeOf(ensureNotNullish<null>).returns.toBeNever();
      expectTypeOf(ensureNotNullish<undefined>).returns.toBeNever();
      expectTypeOf(ensureNotNullish<null | undefined>).returns.toBeNever();
    });

    it('keeps any', () => {
      expectTypeOf(ensureNotNullish<any>).returns.toBeAny();
    });

    it('narrows a generic value', () => {
      expectTypeOf(ensureItemNotNullish<string | null | undefined>).returns.toEqualTypeOf<string>();
    });

    it('requires a string name', () => {
      expectTypeOf(ensureNotNullish<string>).parameters.toEqualTypeOf<[string, string]>();
    });
  });

  describe('ensureNever()', () => {
    it('takes never and returns never', () => {
      expectTypeOf(ensureNever).toEqualTypeOf<(value: never) => never>();
    });

    it('rejects a value that is not never', () => {
      // @ts-expect-error A value left unhandled by an exhaustive check does not compile.
      expectTypeOf(ensureNever).toBeCallableWith('add');
    });
  });

  describe('invariant()', () => {
    it('narrows the values in its condition', () => {
      expectTypeOf(narrowWithInvariant).returns.toEqualTypeOf<string>();
    });
  });
});
