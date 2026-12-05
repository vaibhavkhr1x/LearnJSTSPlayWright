//var greeting;
console.log(greeting); // o/p is undefined
var greeting = "Hello";
console.log(greeting);

/* line 1 doesn't give error because bts browser's js engine creates a
dummy variable greeting upon finding an undeclared variable with
undefined value. 
This process is called Hoisting and variables are hoisted in nature.

Hoising in JS is moving variables and functions decleration
to the top of their containing scope.

with var, hoisting of variable is done with undefined value
with let and const, no value is provided which causes it to
return referenceError.

*/

