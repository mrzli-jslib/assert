// Each test that checks whether a call throws wraps it in a local `call`, even when it captures nothing.
// oxlint-disable unicorn/consistent-function-scoping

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
  { description: 'returns a string', input: 'some value', expected: 'some value' },
  { description: 'returns zero', input: 0, expected: 0 },
  { description: 'returns an empty string', input: '', expected: '' },
  { description: 'returns false', input: false, expected: false },
  { description: 'returns NaN', input: Number.NaN, expected: Number.NaN },
];

describe('assert', () => {
  describe('ensureNotUndefined()', () => {
    describe('valid', () => {
      const cases: readonly PassThroughCase[] = [
        ...DEFINED_VALUE_CASES,
        // The function lets null through, so the test passes it on purpose.
        // oxlint-disable-next-line unicorn/no-null
        { description: 'returns null', input: null, expected: null },
      ];

      for (const { description, input, expected } of cases) {
        it(description, () => {
          const actual = ensureNotUndefined(input);
          expect(actual).toBe(expected);
        });
      }
    });

    describe('throws', () => {
      it('throws an error if the value is undefined', () => {
        const call = () => {
          ensureNotUndefined(undefined);
        };
        expect(call).toThrow(Error);
        expect(call).toThrow('Value is undefined.');
      });
    });
  });

  describe('ensureNotNull()', () => {
    describe('valid', () => {
      const cases: readonly PassThroughCase[] = [
        ...DEFINED_VALUE_CASES,
        { description: 'returns undefined', input: undefined, expected: undefined },
      ];

      for (const { description, input, expected } of cases) {
        it(description, () => {
          const actual = ensureNotNull(input);
          expect(actual).toBe(expected);
        });
      }
    });

    describe('throws', () => {
      it('throws an error if the value is null', () => {
        const call = () => {
          // The test passes null on purpose: the function under test rejects it.
          // oxlint-disable-next-line unicorn/no-null
          ensureNotNull(null);
        };
        expect(call).toThrow(Error);
        expect(call).toThrow('Value is null.');
      });
    });
  });

  describe('ensureNotNullish()', () => {
    describe('valid', () => {
      for (const { description, input, expected } of DEFINED_VALUE_CASES) {
        it(description, () => {
          const actual = ensureNotNullish(input);
          expect(actual).toBe(expected);
        });
      }
    });

    describe('throws', () => {
      it('throws an error if the value is null', () => {
        const call = () => {
          // The test passes null on purpose: the function under test rejects it.
          // oxlint-disable-next-line unicorn/no-null
          ensureNotNullish(null);
        };
        expect(call).toThrow(Error);
        expect(call).toThrow('Value is undefined or null.');
      });

      it('throws an error if the value is undefined', () => {
        const call = () => {
          ensureNotNullish(undefined);
        };
        expect(call).toThrow(Error);
        expect(call).toThrow('Value is undefined or null.');
      });
    });
  });

  describe('ensureNever()', () => {
    // Untyped data can reach an exhaustive check, so these tests pass values the type forbids.
    it('throws an error showing a quoted string value', () => {
      // oxlint-disable-next-line typescript/no-unsafe-type-assertion
      const unexpectedValue = 'multiply' as never;
      const call = () => {
        ensureNever(unexpectedValue);
      };
      expect(call).toThrow(Error);
      expect(call).toThrow('Unexpected value: "multiply"');
    });

    it('shows an object value', () => {
      // oxlint-disable-next-line typescript/no-unsafe-type-assertion
      const unexpectedValue = { kind: 'multiply' } as never;
      const call = () => {
        ensureNever(unexpectedValue);
      };
      expect(call).toThrow('Unexpected value: {"kind":"multiply"}');
    });

    it('throws the documented error for an object with a null prototype', () => {
      // oxlint-disable-next-line typescript/no-unsafe-type-assertion
      const unexpectedValue = Object.create(null) as never;
      const call = () => {
        ensureNever(unexpectedValue);
      };
      expect(call).toThrow(Error);
      expect(call).toThrow('Unexpected value: {}');
    });

    it('cuts a long value', () => {
      // oxlint-disable-next-line typescript/no-unsafe-type-assertion
      const unexpectedValue = 'a'.repeat(100) as never;
      const call = () => {
        ensureNever(unexpectedValue);
      };
      expect(call).toThrow(`Unexpected value: "${'a'.repeat(49)}…`);
    });
  });

  describe('invariant()', () => {
    describe('valid', () => {
      it('does not throw an error if the condition is true', () => {
        const call = () => {
          invariant(true, 'message');
        };
        expect(call).not.toThrow();
      });
    });

    describe('throws', () => {
      it('throws an error if the condition is false', () => {
        const call = () => {
          invariant(false, 'message');
        };
        expect(call).toThrow(Error);
        expect(call).toThrow('message');
      });
    });
  });
});
