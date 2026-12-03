let arr = [1,21,10,2,-5];
let sorted_arr = arr.sort((a,b) => a-b);
//if the o/p of a-b is +ve, it means a is greater than b
// if 0, it means a and b are equal
// if -ve, it means b is greater than a
console.log(sorted_arr);

//--------------------------------------------------

//Reverse Order

let arr1 = [1,21,10,2,-5];
let sorted_arr1 = arr.sort((a,b) => b-a);
console.log(sorted_arr1);

//----------------------------------------------

// Incase of Strings

let arra = ["One", "Two", "three", "Four"];
console.log(arra.sort());
// o/p is [ 'Four', 'One', 'Two', 'three' ]
// three should have come first but T has lower ASCII value than t

console.log(arra.sort((a,b) => a.localeCompare(b)));
// now the o/p is [ 'Four', 'One', 'three', 'Two' ]
// case comparison is ignored with this