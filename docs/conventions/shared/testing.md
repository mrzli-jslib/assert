Copied from the mrzli-jslib meta repository by `.meta/bin/dev sync-conventions`. Edit it there, not in this library.

# Testing

## Where tests go

- Vitest runs the tests, through the library's `test` script.
- Tests are in `test/`, one file per source file, named after it, in the
  same folders as in `src/`: `src/parse-float.ts` is tested in
  `test/parse-float.test.ts`, and `src/object/set-fields.ts` in
  `test/object/set-fields.test.ts`.
- Code that exists only as types, such as type helpers, gets type tests with
  Vitest's `expectTypeOf` in a `.test-d.ts` file at the same place, such as
  `test/object/set-fields.test-d.ts`. Every library runs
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

- Group a module's tests with `describe` by the module, then by the function
  under test, and name each case `it('<what it does>')` in plain words.
- Cases that share their setup, action and check form a table: a readonly
  list of typed cases with `input` and `expected` fields, and a `description`
  where the input does not explain itself. Run the cases in a loop. Different
  scenarios are separate tests.
- A test passes in what the code would read from outside, such as a fixed
  value in place of a random one.
- A test's helpers sit in its file. Helpers that several test files share go
  in a file of their own in `test/`.
