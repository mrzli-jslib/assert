import { formatValue } from './format-value';

/**
 * Returns the value with its type narrowed to exclude `undefined`, and throws
 * an `Error` if the value is `undefined`. `null` passes through. The name is a
 * short description of the value, used in the error message, which reads
 * `'<name>' must not be undefined, got undefined`. Throws an `Error` if the
 * name is not a string.
 *
 * @example
 * const row = ensureNotUndefined(rows.get(id), 'deck row');
 * // row has type Row
 */
export function ensureNotUndefined<TValue>(value: TValue, name: string): TValue & ({} | null) {
  checkName(name);
  if (value === undefined) {
    throw new Error(`'${name}' must not be undefined, got ${formatValue(value)}`);
  }
  return value;
}

/**
 * Returns the value with its type narrowed to exclude `null`, and throws an
 * `Error` if the value is `null`. `undefined` passes through. The name is a
 * short description of the value, used in the error message, which reads
 * `'<name>' must not be null, got null`. Throws an `Error` if the name is not
 * a string.
 *
 * @example
 * const match = ensureNotNull(/(\d+)/.exec(text), 'number match');
 * // match has type RegExpExecArray
 */
export function ensureNotNull<TValue>(value: TValue, name: string): TValue & ({} | undefined) {
  checkName(name);
  if (value === null) {
    throw new Error(`'${name}' must not be null, got ${formatValue(value)}`);
  }
  return value;
}

/**
 * Returns the value with its type narrowed to exclude `null` and `undefined`,
 * and throws an `Error` if the value is either. The name is a short
 * description of the value, used in the error message, which reads
 * `'<name>' must not be null or undefined, got <value>`. Throws an `Error` if
 * the name is not a string.
 *
 * @example
 * const userName = ensureNotNullish(user.name, 'user name');
 * // userName has type string, when user.name has type string | null | undefined
 */
export function ensureNotNullish<TValue>(value: TValue, name: string): NonNullable<TValue> {
  checkName(name);
  if (value === undefined || value === null) {
    throw new Error(`'${name}' must not be null or undefined, got ${formatValue(value)}`);
  }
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

// A name that is not a string is a programming error, so it fails here instead of ending up in a message.
function checkName(name: string): void {
  if (typeof name !== 'string') {
    throw new Error(`'name' must be a string, got ${formatValue(name)}`);
  }
}
