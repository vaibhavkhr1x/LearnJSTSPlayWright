let numbers = [2, 5 , 10, 15, 18, 20];
let results = numbers.map(i => (i%2==0) ? "even" : "odd");
//map function evaluates each element according to the condition
// and transforms the existing array into a new one of the same length
console.log(results);
//Can change item values and data types (e.g., objects to strings)



let results2 = numbers.filter(i => (i%2==0));
//filters out the desired elements and create a new array of them.
console.log(results2);
//Keeps the original items completely unchanged

