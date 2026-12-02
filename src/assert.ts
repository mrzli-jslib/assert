import { formatValue } from '@mrzli-jslib/inspect';

/**
 * Checks that a value is not `undefined`, and narrows its type to exclude
 * `undefined`. `null` passes through.
 *
 * @template TValue The type of the value.
 * @param value The value to check.
 * @param name A short description of the value, such as `'deck row front'`,
 * used in the error message.
 * @returns The value, with its type narrowed to exclude `undefined`.
 * @throws {Error} `'name' must be a non-empty string, got <value>` if `name`
 * is not a non-empty string. `<value>` is the received `name`, formatted as in
 * the other messages.
 * @throws {Error} `'<name>' must not be undefined, got undefined` if `value`
 * is `undefined`.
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
 * Checks that a value is not `null`, and narrows its type to exclude `null`.
 * `undefined` passes through.
 *
 * @template TValue The type of the value.
 * @param value The value to check.
 * @param name A short description of the value, such as `'deck row front'`,
 * used in the error message.
 * @returns The value, with its type narrowed to exclude `null`.
 * @throws {Error} `'name' must be a non-empty string, got <value>` if `name`
 * is not a non-empty string. `<value>` is the received `name`, formatted as in
 * the other messages.
 * @throws {Error} `'<name>' must not be null, got null` if `value` is `null`.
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
 * Checks that a value is neither `null` nor `undefined`, and narrows its type
 * to exclude both.
 *
 * @template TValue The type of the value.
 * @param value The value to check.
 * @param name A short description of the value, such as `'deck row front'`,
 * used in the error message.
 * @returns The value, with its type narrowed to exclude `null` and
 * `undefined`.
 * @throws {Error} `'name' must be a non-empty string, got <value>` if `name`
 * is not a non-empty string. `<value>` is the received `name`, formatted as in
 * the other messages.
 * @throws {Error} `'<name>' must not be null or undefined, got <value>` if
 * `value` is `null` or `undefined`.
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
 * unhandled fails to compile.
 *
 * @param value The value that reached the branch. Its type is `never`, so a
 * case left unhandled makes the call fail to compile.
 * @returns Never returns.
 * @throws {Error} `Unexpected value: <value>` if a value reaches the call at
 * runtime, such as untyped data. A string appears quoted, a result longer than
 * 50 characters is cut and ends with `…`, a function appears as `[function]`,
 * and an object that cannot be turned into JSON, such as a circular one,
 * appears as `[object]`.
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
 * Checks a condition, and narrows the types of the values in it. After the
 * call, TypeScript treats the condition as `true`.
 *
 * @param condition The condition that must hold.
 * @param message The message of the error to throw.
 * @throws {Error} `'message' must be a string, got <value>` if `message` is
 * not a string.
 * @throws {Error} With `message` as its message, if `condition` is `false`.
 *
 * @example
 * invariant(name !== undefined, 'name must be defined');
 * // from here on, name has type string
 */
export function invariant(condition: boolean, message: string): asserts condition {
  if (typeof message !== 'string') {
    throw new Error(`'message' must be a string, got ${formatValue(message)}`);
  }
  if (!condition) {
    throw new Error(message);
  }
}

// A name that is not a non-empty string is a programming error. It fails here, not in a message.
function checkName(name: string): void {
  if (typeof name !== 'string' || name === '') {
    throw new Error(`'name' must be a non-empty string, got ${formatValue(name)}`);
  }
}
