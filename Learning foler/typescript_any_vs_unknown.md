# `any` vs. `unknown` in TypeScript

Both `any` and `unknown` can hold a value of any type. The difference is whether TypeScript makes you check the value before using it.

- `any` turns off type checking for that value.
- `unknown` keeps type checking on and requires you to narrow the type first.

## `any`: opt out of type checking

```ts
let value: any = "hello";

value.toFixed(); // TypeScript allows this, but it throws at runtime.
value = 42;
value.someProperty.someMethod(); // Also allowed without checking.
```

With `any`, TypeScript accepts property access, function calls, and assignments without checking whether they are valid. This can hide mistakes and let `any` spread through other values.

## `unknown`: check before use

```ts
let value: unknown = "hello";

if (typeof value === "string") {
  console.log(value.toUpperCase()); // Safe: value is a string in this block.
}
```

TypeScript does not let you use an `unknown` value as a specific type until you check it or narrow it. This makes `unknown` useful for values whose type is not known yet, such as parsed JSON or external input.

```ts
function printValue(value: unknown): void {
  if (typeof value === "string") {
    console.log(value.toUpperCase());
  } else if (typeof value === "number") {
    console.log(value.toFixed(2));
  } else {
    console.log("Value has another type");
  }
}
```

## Narrowing objects and arrays

Use built-in checks such as `Array.isArray` and `instanceof` before accessing type-specific members:

```ts
function describe(value: unknown): string {
  if (Array.isArray(value)) {
    return `Array with ${value.length} items`;
  }

  if (value instanceof Date) {
    return value.toISOString();
  }

  if (typeof value === "object" && value !== null) {
    return "An object";
  }

  return String(value);
}
```

The `value !== null` check matters because JavaScript reports `typeof null` as `"object"`.

## Main differences

| Behavior | `any` | `unknown` |
|---|---|---|
| Can hold any value | Yes | Yes |
| Can be used as any type without a check | Yes | No |
| Requires a check before type-specific use | No | Yes |
| Can hide type errors | Yes | Much less likely |
| Usually preferred for unvalidated input | No | Yes |

Both types can receive values of any type, and either can be assigned to itself. An `unknown` value cannot be assigned to a more specific type without a check or explicit assertion. An `any` value can be assigned freely, which is why it can bypass the type system.

## When to use each

Prefer `unknown` when a value's type is not known yet:

```ts
function handleInput(input: unknown): void {
  if (typeof input === "string") {
    console.log(input.trim());
  }
}
```

Use `any` only when you intentionally need to opt out of checking, such as while migrating legacy code or working around a library with missing types. Keep it narrowly scoped, and avoid using it as a shortcut for fixing type errors.

> TypeScript checks types at compile time. Neither `any` nor `unknown` validates data at runtime; checks such as `typeof`, `Array.isArray`, and custom validation functions do that.
