# Default vs. Named Exports in JavaScript

`default` and `named` describe how a value is exported from a JavaScript module. They do not change how the function itself behaves.

## Default export

A module can have one default export. For example, `test_utilities.js` can export `logger` like this:

```js
export default function logger(code) {
  return "this is a log of " + code;
}
```

Import a default export without braces. You can choose its local name:

```js
import logger from "./another folder/test_utilities.js";
import log from "./another folder/test_utilities.js";
```

Both imports refer to the same default export. The second import simply calls it `log` in that file.

## Named exports

A module can have multiple named exports. Import them with braces and use the exported name:

```js
export function abc(value) {
  return value.toUpperCase();
}

export function xyz(value) {
  return value.toLowerCase();
}
```

```js
import { abc, xyz } from "./another folder/test_utilities.js";
```

You can give a named export a different local name with `as`:

```js
import { abc as uppercase } from "./another folder/test_utilities.js";
```

## Using both

A module can have one default export and any number of named exports. Import them like this:

```js
import logger, { abc, xyz } from "./another folder/test_utilities.js";
```

The default import comes first and has no braces; named imports go inside braces.

## Export the function, not a call to it

This exports the function itself:

```js
export default logger;
```

This calls the function immediately and exports its returned value instead:

```js
export default logger();
```

Use the first form when you want other files to import and call the function.
