let original = [1,2,3,4,5,6];
let copy = original; // direct assigning
/*console.log(copy);
copy.push(100);
console.log(copy);
console.log(original);*/ //changes in copy made changes in the original too

// when slice or spread is used, a new array is created and
// original remains the same

let copy1 = [...original]; //spread
console.log(copy1);
copy1.push(90);
console.log(copy1);
console.log(original);

let copy2 = original.slice();
console.log(copy2);
copy2.push(100);
console.log(copy2);
console.log(original);
