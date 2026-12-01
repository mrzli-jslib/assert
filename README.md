# Assert

Assertion utility functions: `invariant`, guards against `null` and `undefined`, and a compile-time exhaustiveness check.

## Usage

```ts
import { ensureNotNullish } from '@mrzli-jslib/assert';

const value: string | null | undefined = 'some value';
console.log(ensureNotNullish(value, 'value'));
// some value
```

## API

### `ensureNever`

Checks at compile time that the value provided to the function is of type `never`, and throws an error showing the value if it is reached at runtime. The message is `Unexpected value: ` followed by the value: a string in double quotes, an object as JSON, a function as `[function]`, and anything else as plain text. An object that cannot be turned into JSON, such as a circular one, appears as `[object]`. A result longer than 50 characters is cut and ends with `…`.

Use it to make sure, at compile time, that all cases for a type are handled. The runtime error catches values outside the type, such as untyped data from outside the program.

If you have the following:

```ts
type Operation = 'add' | 'subtract';

function compute(operation: Operation, left: number, right: number): number {
  switch (operation) {
    case 'add': {
      return left + right;
    }
    case 'subtract': {
      return left - right;
    }
    default: {
      return ensureNever(operation);
    }
  }
}
```

And then you decide to change `Operation`:

```ts
type Operation = 'add' | 'subtract' | 'multiply' | 'divide';
```

The `compute` function then fails to compile until you add cases handling the `'multiply'` and `'divide'` options, which ensures exhaustive handling at compile time.

With the new cases added, it compiles again:

```ts
type Operation = 'add' | 'subtract' | 'multiply' | 'divide';

function compute(operation: Operation, left: number, right: number): number {
  switch (operation) {
    case 'add': {
      return left + right;
    }
    case 'subtract': {
      return left - right;
    }
    case 'multiply': {
      return left * right;
    }
    case 'divide': {
      return left / right;
    }
    default: {
      return ensureNever(operation);
    }
  }
}
```

### `ensureNotNull`

`ensureNotNull(value, name)` throws an error if the given value is `null`, otherwise returns the given value, with its type narrowed to exclude `null`. It keeps `undefined`, and it also narrows a value of a generic type.

The `name` is a required, short description of the value, such as `'deck row front'`. The error message is `'<name>' must not be null, got null`. A `name` that is not a non-empty string also throws an error, with the message `'name' must be a non-empty string, got <value>`.

```ts
const maybeName: string | null = 'some value';
const name = ensureNotNull(maybeName, 'user name');
// name is equal to 'some value', and has type string
```

```ts
const maybeName: string | null = null;
const name = ensureNotNull(maybeName, 'user name'); // this line throws
```

### `ensureNotNullish`

`ensureNotNullish(value, name)` throws an error if the given value is `null` or `undefined`, otherwise returns the given value, with its type narrowed to exclude `null` and `undefined`. It also narrows a value of a generic type.

The `name` is a required, short description of the value, such as `'deck row front'`. The error message is `'<name>' must not be null or undefined, got <value>`, where `<value>` is `null` or `undefined`. A `name` that is not a non-empty string also throws an error, with the message `'name' must be a non-empty string, got <value>`.

```ts
const maybeName: string | null | undefined = 'some value';
const name = ensureNotNullish(maybeName, 'user name');
// name is equal to 'some value', and has type string
```

```ts
const maybeName: string | null | undefined = null;
const name = ensureNotNullish(maybeName, 'user name'); // this line throws
```

```ts
const maybeName: string | null | undefined = undefined;
const name = ensureNotNullish(maybeName, 'user name'); // this line throws
```

### `ensureNotUndefined`

`ensureNotUndefined(value, name)` throws an error if the given value is `undefined`, otherwise returns the given value, with its type narrowed to exclude `undefined`. It keeps `null`, and it also narrows a value of a generic type.

The `name` is a required, short description of the value, such as `'deck row front'`. The error message is `'<name>' must not be undefined, got undefined`. A `name` that is not a non-empty string also throws an error, with the message `'name' must be a non-empty string, got <value>`.

```ts
const maybeName: string | undefined = 'some value';
const name = ensureNotUndefined(maybeName, 'user name');
// name is equal to 'some value', and has type string
```

```ts
const maybeName: string | undefined = undefined;
const name = ensureNotUndefined(maybeName, 'user name'); // this line throws
```

### `invariant`

Throws an error with the given message if the given condition is `false`. A `message` that is not a string also throws an error, with the message `'message' must be a string, got <value>`.

The condition is a `boolean`, so each call states its check as a comparison, such as `name !== undefined`. After the call, TypeScript narrows the types of the values in the condition.

```ts
const maybeName: string | undefined = 'some value';
invariant(maybeName !== undefined, 'name must be defined');
// from here on, maybeName has type string
```

```ts
const maybeName: string | undefined = undefined;
invariant(maybeName !== undefined, 'name must be defined'); // this line throws
```

## License

MIT. See [LICENSE](LICENSE).
