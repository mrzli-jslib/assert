// Identical copies of this file, with the source it tests, are in the
// libraries assert and numeric. Change all copies together.

import { describe, expect, it } from 'vitest';

import { formatValue } from '../src/format-value';

interface FormatCase {
  readonly description: string;
  readonly input: unknown;
  readonly expected: string;
}

describe('format-value', () => {
  describe('formatValue()', () => {
    const cases: readonly FormatCase[] = [
      { description: 'quotes a string', input: 'multiply', expected: '"multiply"' },
      { description: 'shows a number', input: 42, expected: '42' },
      { description: 'shows a bigint', input: 10n, expected: '10' },
      { description: 'shows a boolean', input: false, expected: 'false' },
      { description: 'shows undefined', input: undefined, expected: 'undefined' },
      // oxlint-disable-next-line unicorn/no-null
      { description: 'shows null', input: null, expected: 'null' },
      { description: 'shows a symbol', input: Symbol('tag'), expected: 'Symbol(tag)' },
      { description: 'shows an object as JSON', input: { id: 1 }, expected: '{"id":1}' },
      { description: 'shows an array as JSON', input: [1, 'b'], expected: '[1,"b"]' },
      { description: 'shows a function as a placeholder', input: () => 1, expected: '[function]' },
    ];

    for (const { description, input, expected } of cases) {
      it(description, () => {
        const actual = formatValue(input);
        expect(actual).toBe(expected);
      });
    }

    it('formats an object with a null prototype', () => {
      const value = Object.assign(Object.create(null), { id: 1 });
      const actual = formatValue(value);
      expect(actual).toBe('{"id":1}');
    });

    it('replaces an object that JSON cannot represent', () => {
      const circular: Record<string, unknown> = {};
      circular['self'] = circular;
      const actual = formatValue(circular);
      expect(actual).toBe('[object]');
    });

    it('replaces an object that JSON turns into nothing', () => {
      const actual = formatValue({ toJSON: () => undefined });
      expect(actual).toBe('[object]');
    });

    it('replaces an object with a BigInt value', () => {
      const actual = formatValue({ id: 1n });
      expect(actual).toBe('[object]');
    });

    it('keeps a value of exactly 50 characters', () => {
      const text = 'a'.repeat(48);
      const actual = formatValue(text);
      expect(actual).toBe(`"${text}"`);
    });

    it('truncates a long string', () => {
      const actual = formatValue('a'.repeat(100));
      expect(actual).toBe(`"${'a'.repeat(49)}…`);
    });

    it('does not split a surrogate pair when truncating', () => {
      // The emoji is two code units, and the cut would fall between them.
      const text = `${'a'.repeat(48)}😀${'b'.repeat(10)}`;
      const actual = formatValue(text);
      expect(actual).toBe(`"${'a'.repeat(48)}…`);
    });

    it('keeps a surrogate pair that ends before the cut', () => {
      const text = `${'a'.repeat(46)}😀${'b'.repeat(10)}`;
      const actual = formatValue(text);
      expect(actual).toBe(`"${'a'.repeat(46)}😀b…`);
    });

    it('truncates a long object', () => {
      const actual = formatValue({ text: 'a'.repeat(100) });
      expect(actual).toBe(`{"text":"${'a'.repeat(41)}…`);
      expect(actual).toHaveLength(51);
    });
  });
});
