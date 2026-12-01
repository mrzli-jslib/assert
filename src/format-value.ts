// Identical copies of this file, with its tests, are in the libraries assert
// and numeric. Change all copies together.

const MAX_LENGTH = 50;
const ELLIPSIS = '…';
const OBJECT_PLACEHOLDER = '[object]';
const FUNCTION_PLACEHOLDER = '[function]';
const HIGH_SURROGATE_START = 0xd800;
const HIGH_SURROGATE_END = 0xdbff;

/**
 * Formats a value for an error message. Strings are quoted, objects are shown
 * as JSON, a function is shown as `[function]`, and any other value is shown
 * with `String`. An object that cannot be formatted, such as a circular one, is
 * shown as `[object]`. A result longer than 50 characters is truncated, never
 * inside a surrogate pair, and ends with an ellipsis.
 */
export function formatValue(value: unknown): string {
  return truncate(formatUntruncated(value));
}

function formatUntruncated(value: unknown): string {
  if (typeof value === 'string') {
    return JSON.stringify(value);
  }

  // `typeof null` is 'object', and `String(null)` is the right output for it.
  if (typeof value === 'object' && value !== null) {
    return stringifyObject(value);
  }

  // `String` on a function shows its source, which is long and rarely useful.
  if (typeof value === 'function') {
    return FUNCTION_PLACEHOLDER;
  }

  return String(value);
}

function stringifyObject(value: object): string {
  try {
    // `JSON.stringify` returns `undefined` for some values despite its type.
    return JSON.stringify(value) ?? OBJECT_PLACEHOLDER;
  } catch {
    return OBJECT_PLACEHOLDER;
  }
}

function truncate(text: string): string {
  if (text.length <= MAX_LENGTH) {
    return text;
  }

  // Lengths count UTF-16 code units, so a cut after a high surrogate would split a pair.
  const lastUnit = text.charCodeAt(MAX_LENGTH - 1);
  const isCutInPair = lastUnit >= HIGH_SURROGATE_START && lastUnit <= HIGH_SURROGATE_END;
  const end = isCutInPair ? MAX_LENGTH - 1 : MAX_LENGTH;
  return `${text.slice(0, end)}${ELLIPSIS}`;
}
