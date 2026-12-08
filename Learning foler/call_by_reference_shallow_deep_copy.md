# Objects, Shallow Copies, and Deep Copies in JavaScript

Imagine an object is a **toy box**, and variables are **labels pointing to that box**.

## “Call by Reference” with Objects

People often say JavaScript passes objects “by reference.” More precisely, JavaScript passes a **copy of the box’s address** to the function. Both labels still point to the same box, so changing something inside it is visible outside the function.

```js
const toyBox = { toy: "car" };

function changeToy(box) {
  box.toy = "train"; // changes the shared box
}

changeToy(toyBox);
console.log(toyBox.toy); // "train"
```

JavaScript does not pass the variable itself by reference. Giving the function a completely new object does not replace the original:

```js
function replaceBox(box) {
  box = { toy: "doll" }; // only changes the function's local variable
}
```

## Shallow Copy with Spread (`...`)

Spread makes a **new outer object**, but nested objects inside it are still shared.

```js
const original = { name: "Mia", toy: { color: "red" } };
const copy = { ...original };

copy.name = "Leo";
console.log(original.name); // "Mia" — separate outer values

copy.toy.color = "blue";
console.log(original.toy.color); // "blue" — shared nested object
```

## Deep Copy with `structuredClone()`

`structuredClone()` makes a new object and copies its nested data too.

```js
const original = { name: "Mia", toy: { color: "red" } };
const copy = structuredClone(original);

copy.toy.color = "blue";

console.log(original.toy.color); // "red"
console.log(copy.toy.color);     // "blue"
```

`structuredClone()` works with many common data types, but not everything. For example, functions cannot be cloned this way.

## Quick Recap

- **Shared object:** Two labels point to the same box.
- **Spread (`{ ...original }`):** Makes a new outer box, but nested objects may still be shared.
- **`structuredClone(original)`:** Makes a new outer object and copies its nested data too.
