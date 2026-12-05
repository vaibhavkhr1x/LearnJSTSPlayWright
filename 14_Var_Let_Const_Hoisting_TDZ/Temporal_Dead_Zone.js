/* In JavaScript, the Temporal Dead Zone (TDZ) is the period
 between entering a scope and reaching the line where a 
 let or const variable is declared and initialized.

 {
 console.log(a);

 let a = 10;
 }

 let and const are hoisted without initialization;
accessing them before declaration throws a ReferenceError.

var has no TDZ because it is hoisted and automatically
initialized to undefined, returning undefined instead of throwing
an error if accessed early. */