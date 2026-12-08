let str = "this is a test";
console.log(str.length);
console.log(str.charAt(2));
console.log(str[2]);
console.log(str.at(2));
console.log(str.charCodeAt(2));
console.log(str.codePointAt(2)); //never used
console.log(str.at(-2)); //only at() supports negative number
//charAt() doesn't.
//charAt() is generally advisable to be used.