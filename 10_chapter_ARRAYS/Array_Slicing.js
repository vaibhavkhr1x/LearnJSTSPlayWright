let numbers = [1,2,3,4,5,6,7,8,9,10];
console.log(numbers.slice(3));
// it sliced from the third index to the end
console.log(numbers.slice(1,4));
// always delivers i-1st element at the end 
console.log(numbers.slice(-3));
// slices the last three elements
console.log(numbers.slice(0));
// gives whole array

console.log(numbers.slice(-7,-3));
//direction of sorting is always left to right