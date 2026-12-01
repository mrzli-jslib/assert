import { formatValue } from './format-value';

/**
 * Returns the value with its type narrowed to exclude `undefined`, and throws
 * an `Error` if the value is `undefined`. `null` passes through.
 *
 * @example
 * const name = ensureNotUndefined(names.get(id));
 * // name has type string
 */
export function ensureNotUndefined<TValue>(value: TValue): TValue & ({} | null) {
  invariant(value !== undefined, 'Value is undefined.');
  return value;
}

/**
 * Returns the value with its type narrowed to exclude `null`, and throws an
 * `Error` if the value is `null`. `undefined` passes through.
 *
 * @example
 * const match = ensureNotNull(/(\d+)/.exec(text));
 * // match has type RegExpExecArray
 */
export function ensureNotNull<TValue>(value: TValue): TValue & ({} | undefined) {
  invariant(value !== null, 'Value is null.');
  return value;
}

/**
 * Returns the value with its type narrowed to exclude `null` and `undefined`,
 * and throws an `Error` if the value is either.
 *
 * @example
 * const name = ensureNotNullish(user.name);
 * // name has type string, when user.name has type string | null | undefined
 */
export function ensureNotNullish<TValue>(value: TValue): NonNullable<TValue> {
  invariant(value !== undefined && value !== null, 'Value is undefined or null.');
  return value;
}

/**
 * Marks a branch that the type system proves unreachable, such as the
 * `default` of a switch that handles every case of a union. A new case left
 * unhandled fails to compile. A value that reaches the call at runtime, such
 * as untyped data, throws an `Error` that shows it, quoted if it is a string
 * and cut to 50 characters if it is longer. A function appears as
 * `[function]`, and an object that cannot be turned into JSON, such as a
 * circular one, as `[object]`.
 *
 * @example
 * switch (operation) {
 *   case 'add': {
 *     return left + right;
 *   }
 *   default: {
 *     return ensureNever(operation);
 *   }
 * }
 */
export function ensureNever(value: never): never {
  throw new Error(`Unexpected value: ${formatValue(value)}`);
}

/**
 * Throws an `Error` with the given message if the condition is `false`. After
 * the call, TypeScript narrows the types of the values in the condition.
 *
 * @example
 * invariant(name !== undefined, 'name must be defined');
 * // from here on, name has type string
 */
export function invariant(condition: boolean, message: string): asserts condition {
  if (!condition) {
    throw new Error(message);
  }
}
