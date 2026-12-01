export function ensureNotUndefined<TValue>(value: TValue): TValue & ({} | null) {
  invariant(value !== undefined, 'Value is undefined.');
  return value;
}

export function ensureNotNull<TValue>(value: TValue): TValue & ({} | undefined) {
  invariant(value !== null, 'Value is null.');
  return value;
}

export function ensureNotNullish<TValue>(value: TValue): NonNullable<TValue> {
  invariant(value !== undefined && value !== null, 'Value is undefined or null.');
  return value;
}

export function ensureNever(value: never): never {
  throw new Error(`Unexpected value: ${String(value)}`);
}

export function invariant(condition: boolean, message: string): asserts condition {
  if (!condition) {
    throw new Error(message);
  }
}
