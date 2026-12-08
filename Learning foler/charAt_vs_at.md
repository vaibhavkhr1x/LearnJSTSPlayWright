# Difference Between `charAt()` and `at()`

Both methods return characters from a JavaScript string, but `at()` supports negative indexes.

## `charAt(index)`

`charAt()` returns the character at a **non-negative index**.

```javascript
const text = "Hello";

console.log(text.charAt(0)); // "H"
console.log(text.charAt(4)); // "o"
console.log(text.charAt(-1)); // ""
```

For the last character, use:

```javascript
console.log(text.charAt(text.length - 1)); // "o"
```

## `at(index)`

`at()` supports both positive and negative indexes. Negative indexes count backward from the end of the string.

```javascript
const text = "Hello";

console.log(text.at(0)); // "H"
console.log(text.at(-1)); // "o"
console.log(text.at(-2)); // "l"
```

## Quick Comparison

| Method | Supports negative indexes | Example |
|---|---|---|
| `charAt(index)` | No | `text.charAt(0)` |
| `at(index)` | Yes | `text.at(-1)` |

`at()` is more flexible, but `charAt()` is older and may have better compatibility.

## Emoji Note

Both methods can return split UTF-16 surrogate characters for emojis. To work with complete Unicode characters:

```javascript
const text = "Hello 😀";

console.log(Array.from(text).at(-1)); // "😀"
```
