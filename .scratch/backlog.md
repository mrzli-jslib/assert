# Backlog

Potential work, found by comparing the code with `docs/conventions/shared/`.

1. `ensureNever` has no test, although every export needs one (testing: what a test covers). It throws nothing at runtime, so a type test in `test/assert.test-d.ts` fits.
2. The `ensureNotUndefined`, `ensureNotNull` and `ensureNotNullish` overloads (the `never` returns and the narrowed `T`) have no type tests.
3. The exports have no JSDoc with a description and example (code style: comments).
4. `src/assert.ts` puts `invariant`, which the other functions call, first. Code style orders functions top-down by use, entry point first.
5. Tests repeat one `it` per case instead of a table of typed `input` and `expected` cases (testing: how tests are written). Decide whether tests this small need a table.
6. `invariant` takes `condition: boolean`, so a truthy non-boolean value needs a cast, although the README says it throws when the condition is not truthy. Decide which is intended.
7. The error messages are fixed (`'Value is undefined.'`), and callers cannot pass their own. Decide whether the `ensureNot*` functions should take an optional message.
8. Tests do not cover the edge cases a caller can reach: `ensureNotUndefined(null)` and `ensureNotNull(undefined)` return their input, and falsy values (`0`, `''`, `false`) pass through the `ensureNot*` functions (testing: what a test covers).
9. `ensureNever` returns its argument at runtime, so untyped data reaching a `default` branch passes silently, and the README describes only the compile-time check. Decide whether it should throw.
