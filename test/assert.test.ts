import { describe, expect, it } from 'vitest';

import {
  ensureNever,
  ensureNotNull,
  ensureNotNullish,
  ensureNotUndefined,
  invariant,
} from '../src/assert';

interface PassThroughCase {
  readonly description: string;
  readonly input: unknown;
  readonly expected: unknown;
}

const DEFINED_VALUE_CASES: readonly PassThroughCase[] = [
  { description: 'a string', input: 'some value', expected: 'some value' },
  { description: 'zero', input: 0, expected: 0 },
  { description: 'an empty string', input: '', expected: '' },
  { description: 'false', input: false, expected: false },
  { description: 'NaN', input: Number.NaN, expected: Number.NaN },
];

describe('assert', () => {
  describe('ensureNotUndefined()', () => {
    const cases: readonly PassThroughCase[] = [
      ...DEFINED_VALUE_CASES,
      // The function lets null through, so the test passes it on purpose.
      // oxlint-disable-next-line unicorn/no-null
      { description: 'null', input: null, expected: null },
    ];

    for (const { description, input, expected } of cases) {
      it(`returns ${description}`, () => {
        expect(ensureNotUndefined(input)).toBe(expected);
      });
    }

    it('throws an error if the value is undefined', () => {
      expect(() => ensureNotUndefined(undefined)).toThrow(Error);
      expect(() => ensureNotUndefined(undefined)).toThrow('Value is undefined.');
    });
  });

  describe('ensureNotNull()', () => {
    const cases: readonly PassThroughCase[] = [
      ...DEFINED_VALUE_CASES,
      { description: 'undefined', input: undefined, expected: undefined },
    ];

    for (const { description, input, expected } of cases) {
      it(`returns ${description}`, () => {
        expect(ensureNotNull(input)).toBe(expected);
      });
    }

    it('throws an error if the value is null', () => {
      // The test passes null on purpose: the function under test rejects it.
      // oxlint-disable-next-line unicorn/no-null
      expect(() => ensureNotNull(null)).toThrow(Error);
      // oxlint-disable-next-line unicorn/no-null
      expect(() => ensureNotNull(null)).toThrow('Value is null.');
    });
  });

  describe('ensureNotNullish()', () => {
    for (const { description, input, expected } of DEFINED_VALUE_CASES) {
      it(`returns ${description}`, () => {
        expect(ensureNotNullish(input)).toBe(expected);
      });
    }

    it('throws an error if the value is null', () => {
      // The test passes null on purpose: the function under test rejects it.
      // oxlint-disable-next-line unicorn/no-null
      expect(() => ensureNotNullish(null)).toThrow(Error);
      // oxlint-disable-next-line unicorn/no-null
      expect(() => ensureNotNullish(null)).toThrow('Value is undefined or null.');
    });

    it('throws an error if the value is undefined', () => {
      expect(() => ensureNotNullish(undefined)).toThrow(Error);
      expect(() => ensureNotNullish(undefined)).toThrow('Value is undefined or null.');
    });
  });

  describe('ensureNever()', () => {
    it('throws an error naming a value that reaches it at runtime', () => {
      // Untyped data can reach an exhaustive check, so the test passes a value the type forbids.
      // oxlint-disable-next-line typescript/no-unsafe-type-assertion
      expect(() => ensureNever('multiply' as never)).toThrow(Error);
      // oxlint-disable-next-line typescript/no-unsafe-type-assertion
      expect(() => ensureNever('multiply' as never)).toThrow('Unexpected value: multiply');
    });
  });

  describe('invariant()', () => {
    it('does not throw an error if the condition is true', () => {
      expect(() => invariant(true, 'message')).not.toThrow();
    });

    it('throws an error if the condition is false', () => {
      expect(() => invariant(false, 'message')).toThrow(Error);
      expect(() => invariant(false, 'message')).toThrow('message');
    });
  });
});
