export function ensureNotUndefined(value: undefined): never;
export function ensureNotUndefined<TValue>(value: TValue | undefined): TValue;
export function ensureNotUndefined<TValue>(value: TValue | undefined): TValue {
  invariant(value !== undefined, 'Value is undefined.');
  return value;
}

export function ensureNotNull(value: null): never;
export function ensureNotNull<TValue>(value: TValue | null): TValue;
export function ensureNotNull<TValue>(value: TValue | null): TValue {
  invariant(value !== null, 'Value is null.');
  return value;
}

export function ensureNotNullish(value: null | undefined): never;
export function ensureNotNullish<TValue>(value: TValue | null | undefined): TValue;
export function ensureNotNullish<TValue>(value: TValue | null | undefined): TValue {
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
