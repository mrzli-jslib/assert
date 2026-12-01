const MAX_LENGTH = 50;
const ELLIPSIS = '…';
const OBJECT_PLACEHOLDER = '[object]';

/**
 * Formats a value for an error message. Strings are quoted, objects are shown
 * as JSON, and any other value is shown with `String`. A value that cannot be
 * formatted, such as a circular object, is shown as a placeholder. A result
 * longer than 50 characters is truncated and ends with an ellipsis.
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
    return OBJECT_PLACEHOLDER;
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
  return text.length <= MAX_LENGTH ? text : `${text.slice(0, MAX_LENGTH)}${ELLIPSIS}`;
}
