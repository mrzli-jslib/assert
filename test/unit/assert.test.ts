// Each test that checks whether a call throws wraps it in a local `call`, even when it captures nothing.
// oxlint-disable unicorn/consistent-function-scoping

import { describe, expect, it } from 'vitest';

import {
  ensureNever,
  ensureNotNull,
  ensureNotNullish,
  ensureNotUndefined,
  invariant,
} from '../../src/assert';

interface DefinedValueExample {
  readonly description: string;
  readonly input: unknown;
  readonly expected: unknown;
}

const DEFINED_VALUE_EXAMPLES: readonly DefinedValueExample[] = [
  { description: 'returns a string', input: 'some value', expected: 'some value' },
  { description: 'returns zero', input: 0, expected: 0 },
  { description: 'returns an empty string', input: '', expected: '' },
  { description: 'returns false', input: false, expected: false },
  { description: 'returns NaN', input: Number.NaN, expected: Number.NaN },
];

interface InvalidNameExample {
  readonly description: string;
  readonly name: unknown;
  readonly expected: string;
}

// Callers may pass untyped data, so these tests pass names the type forbids.
const INVALID_NAME_EXAMPLES: readonly InvalidNameExample[] = [
  {
    description: 'throws an error if the name is undefined',
    name: undefined,
    expected: `'name' must be a non-empty string, got undefined`,
  },
  {
    description: 'throws an error if the name is a number',
    name: 5,
    expected: `'name' must be a non-empty string, got 5`,
  },
  {
    description: 'throws an error if the name is an empty string',
    name: '',
    expected: `'name' must be a non-empty string, got ""`,
  },
];

describe('assert', () => {
  describe('ensureNotUndefined()', () => {
    describe('valid', () => {
      const EXAMPLES: readonly DefinedValueExample[] = [
        ...DEFINED_VALUE_EXAMPLES,
        // The function lets null through, so the test passes it on purpose.
        // oxlint-disable-next-line unicorn/no-null
        { description: 'returns null', input: null, expected: null },
      ];

      for (const { description, input, expected } of EXAMPLES) {
        it(description, () => {
          const actual = ensureNotUndefined(input, 'some name');
          expect(actual).toBe(expected);
        });
      }
    });

    describe('throws', () => {
      it('throws an error if the value is undefined', () => {
        const call = () => {
          ensureNotUndefined(undefined, 'deck row front');
        };
        const message = `'deck row front' must not be undefined, got undefined`;
        expect(call).toThrow(new Error(message));
      });

      for (const { description, name, expected } of INVALID_NAME_EXAMPLES) {
        it(description, () => {
          const call = () => {
            // oxlint-disable-next-line typescript/no-unsafe-type-assertion
            ensureNotUndefined('some value', name as string);
          };
          expect(call).toThrow(new Error(expected));
        });
      }
    });
  });

  describe('ensureNotNull()', () => {
    describe('valid', () => {
      const EXAMPLES: readonly DefinedValueExample[] = [
        ...DEFINED_VALUE_EXAMPLES,
        { description: 'returns undefined', input: undefined, expected: undefined },
      ];

      for (const { description, input, expected } of EXAMPLES) {
        it(description, () => {
          const actual = ensureNotNull(input, 'some name');
          expect(actual).toBe(expected);
        });
      }
    });

    describe('throws', () => {
      it('throws an error if the value is null', () => {
        const call = () => {
          // The test passes null on purpose: the function under test rejects it.
          // oxlint-disable-next-line unicorn/no-null
          ensureNotNull(null, 'deck row front');
        };
        const message = `'deck row front' must not be null, got null`;
        expect(call).toThrow(new Error(message));
      });

      for (const { description, name, expected } of INVALID_NAME_EXAMPLES) {
        it(description, () => {
          const call = () => {
            // oxlint-disable-next-line typescript/no-unsafe-type-assertion
            ensureNotNull('some value', name as string);
          };
          expect(call).toThrow(new Error(expected));
        });
      }
    });
  });

  describe('ensureNotNullish()', () => {
    describe('valid', () => {
      for (const { description, input, expected } of DEFINED_VALUE_EXAMPLES) {
        it(description, () => {
          const actual = ensureNotNullish(input, 'some name');
          expect(actual).toBe(expected);
        });
      }
    });

    describe('throws', () => {
      interface InvalidExample {
        readonly description: string;
        readonly input: null | undefined;
        readonly expected: string;
      }

      const INVALID_EXAMPLES: readonly InvalidExample[] = [
        {
          description: 'throws an error if the value is null',
          // The test passes null on purpose: the function under test rejects it.
          // oxlint-disable-next-line unicorn/no-null
          input: null,
          expected: `'deck row front' must not be null or undefined, got null`,
        },
        {
          description: 'throws an error if the value is undefined',
          input: undefined,
          expected: `'deck row front' must not be null or undefined, got undefined`,
        },
      ];

      for (const { description, input, expected } of INVALID_EXAMPLES) {
        it(description, () => {
          const call = () => {
            ensureNotNullish(input, 'deck row front');
          };
          expect(call).toThrow(new Error(expected));
        });
      }

      for (const { description, name, expected } of INVALID_NAME_EXAMPLES) {
        it(description, () => {
          const call = () => {
            // oxlint-disable-next-line typescript/no-unsafe-type-assertion
            ensureNotNullish('some value', name as string);
          };
          expect(call).toThrow(new Error(expected));
        });
      }
    });
  });

  describe('ensureNever()', () => {
    interface InvalidExample {
      readonly description: string;
      readonly input: unknown;
      readonly expected: string;
    }

    const INVALID_EXAMPLES: readonly InvalidExample[] = [
      {
        description: 'throws an error showing a quoted string value',
        input: 'multiply',
        expected: 'Unexpected value: "multiply"',
      },
      {
        description: 'throws an error showing an object value',
        input: { kind: 'multiply' },
        expected: 'Unexpected value: {"kind":"multiply"}',
      },
      {
        description: 'throws an error showing an object with a null prototype',
        input: Object.create(null),
        expected: 'Unexpected value: {}',
      },
      {
        description: 'throws an error showing a cut long value',
        input: 'a'.repeat(100),
        expected: `Unexpected value: "${'a'.repeat(49)}…`,
      },
    ];

    // Untyped data can reach an exhaustive check, so these tests pass values the type forbids.
    for (const { description, input, expected } of INVALID_EXAMPLES) {
      it(description, () => {
        const call = () => {
          // oxlint-disable-next-line typescript/no-unsafe-type-assertion
          ensureNever(input as never);
        };
        expect(call).toThrow(new Error(expected));
      });
    }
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
        expect(call).toThrow(new Error('message'));
      });

      it('throws an error if the message is a number', () => {
        const call = () => {
          // Callers may pass untyped data, so this test passes a message the type forbids.
          // oxlint-disable-next-line typescript/no-unsafe-type-assertion
          invariant(true, 5 as unknown as string);
        };
        expect(call).toThrow(new Error(`'message' must be a string, got 5`));
      });

      it('throws an error if the message is undefined', () => {
        const call = () => {
          // oxlint-disable-next-line typescript/no-unsafe-type-assertion
          invariant(false, undefined as unknown as string);
        };
        expect(call).toThrow(new Error(`'message' must be a string, got undefined`));
      });
    });
  });
});
