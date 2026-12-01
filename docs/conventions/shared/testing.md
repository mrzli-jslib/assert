Copied from the mrzli-jslib meta repository by `.meta/bin/dev sync-conventions`. Edit it there, not in this library.

# Testing

## Where tests go

- Vitest runs the tests, through the library's `test` script.
- Tests are in `test/`, in one folder per kind of test. Today there is one
  kind, unit tests, in `test/unit/`. Later kinds get sibling folders, such as
  `test/bench/` for benchmarks and `test/integration/`. A library gets a
  Vitest project for a kind only when it has a second kind that must run
  separately, not before.
- Unit tests are one file per source file, named after it, in the same
  folders as in `src/`, under `test/unit/`: `src/parse-float.ts` is tested in
  `test/unit/parse-float.test.ts`, and `src/object/<name>.ts` in
  `test/unit/object/<name>.test.ts`.
- Code that exists only as types, such as type helpers, gets type tests with
  Vitest's `expectTypeOf` in a `.test-d.ts` file at the same place, such as
  `test/unit/object/set-fields.test-d.ts`. Every library runs
  Vitest in its typecheck mode, enabled in `vitest.config.ts`, so `test`
  checks them along with the other tests.
- Code in `src/` gains no code, parameter, optional input or export that
  exists only for tests. Make it testable by passing in what it uses, such as
  a random number source.

## What a test covers

- Every exported function and type gets tests, and so does meaningful logic
  behind them.
- Tests check what a caller sees, through the library's exports or the
  module's exports, not how the code works. They do not restate the
  implementation. Expected results come from the requirements or known
  examples.
- A bug fix comes with a test that fails without the fix.
- Cover the edge cases a caller can reach: empty input, bounds, invalid input
  and the errors it throws.

## How tests are written

- Name the outer `describe` after the source file under test, without
  `.ts`, such as `describe('parse-float')` for `src/parse-float.ts`. This
  also holds in a type test. Nest one `describe('functionName()')` per
  function under test. Name each case `it('<what it does>')` in plain words.
- For a type under test, such as a type helper, nest `describe('TypeName')`,
  without parentheses, in place of `describe('functionName()')`, and name the
  resulting type before checking it: `type Actual = SetFields<...>;` and then
  `expectTypeOf<Actual>()...`. A `.test-d.ts` file that tests functions keeps
  `describe('fn()')`.
- Cases that share their setup, action and check, and differ only in inputs,
  conditions or expected results, form a table: a readonly list of typed
  cases with `input` and `expected` fields. Run the table in a loop, with one
  `it` per case. A table's case type is `Example` and its list is
  `EXAMPLES`, declared in the test file. A table of throwing cases is
  `InvalidExample` and `INVALID_EXAMPLES`. A table shared by several
  `describe` blocks takes a prefix that says what it holds, such as
  `DefinedValueExample` and `DEFINED_VALUE_EXAMPLES`.
- Name each table case with an explicit `description` field in plain words,
  and use it as the `it` title. Do not build names with `JSON.stringify`,
  which breaks on `Infinity`, `-0` and `NaN`.
- Write tests for different scenarios as individually named tests, without
  asking. Never force materially different scenarios into a table.
- When a function has both outcomes, group its tests in `describe('valid')`
  and `describe('throws')`.
- Write the action as `const actual = fn(...)` and then check `actual`. For
  an error, write `const call = () => { fn(...); };` and then compare the
  exact message with `expect(call).toThrow(new Error(message))`.
- A test passes in what the code would read from outside, such as a fixed
  value in place of a random one.
- A test's helpers sit in its file. Helpers that several test files share go
  in a file of their own in the kind's folder, such as `test/unit/`.

```ts
import { parseFloatOrThrow } from '../../src/parse-float';

describe('parse-float', () => {
  describe('parseFloatOrThrow()', () => {
    describe('valid', () => {
      interface Example {
        readonly description: string;
        readonly input: string;
        readonly expected: number;
      }
      const EXAMPLES: readonly Example[] = [
        { description: 'a decimal', input: '1.5', expected: 1.5 },
        { description: 'a negative integer', input: '-5', expected: -5 },
      ];
      for (const { description, input, expected } of EXAMPLES) {
        it(description, () => {
          const actual = parseFloatOrThrow(input);
          expect(actual).toBe(expected);
        });
      }
    });
    describe('throws', () => {
      it('rejects text', () => {
        const call = () => {
          parseFloatOrThrow('abc');
        };
        const message = `'input' must be a decimal number, got "abc"`;
        expect(call).toThrow(new Error(message));
      });
    });
  });
});
```
