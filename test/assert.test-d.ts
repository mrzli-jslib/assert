import { describe, expectTypeOf, it } from 'vitest';

import { ensureNotNull, ensureNotNullish, ensureNotUndefined } from '../src/assert';

// Each helper's return type checks that the call narrows a generic value.
function ensureItemNotUndefined<TItem>(item: TItem): TItem & ({} | null) {
  return ensureNotUndefined(item);
}

function ensureItemNotNull<TItem>(item: TItem): TItem & ({} | undefined) {
  return ensureNotNull(item);
}

function ensureItemNotNullish<TItem>(item: TItem): NonNullable<TItem> {
  return ensureNotNullish(item);
}

describe('assert', () => {
  describe('ensureNotUndefined()', () => {
    it('narrows a generic value', () => {
      expectTypeOf(ensureItemNotUndefined<string | undefined>).returns.toEqualTypeOf<string>();
    });
  });

  describe('ensureNotNull()', () => {
    it('narrows a generic value', () => {
      expectTypeOf(ensureItemNotNull<string | null>).returns.toEqualTypeOf<string>();
    });
  });

  describe('ensureNotNullish()', () => {
    it('narrows a generic value', () => {
      expectTypeOf(ensureItemNotNullish<string | null | undefined>).returns.toEqualTypeOf<string>();
    });
  });
});
