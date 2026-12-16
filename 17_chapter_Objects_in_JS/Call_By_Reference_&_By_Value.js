let a = 10;
let b = a;
console.log(a,b); 
b = 99;
console.log(a,b); //change in b didnt impact a because here b = a 
                 //is call by value. works with primitive datatypes.

//Object, Array, Function behave differently, they are called by reference.

let a1 = {name : "abc"}
let a2 = a1;
console.log(a1,a2);
a2.name = "xyz";
console.log(a1,a2);//this is call by reference, since a1 and b1 are both
                  // pointing to the same reference.