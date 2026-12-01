let numbers = [10,20,35,55];
let result = numbers.find(n => n>20);
// temp stores the found result temporarily
console.log(result);

console.log(numbers.findLast(n => n>20));




let index = numbers.findIndex(n => n>10);
// find index of n where n is greater than 10
console.log(index);

console.log(numbers.findLastIndex(n=> n>20));