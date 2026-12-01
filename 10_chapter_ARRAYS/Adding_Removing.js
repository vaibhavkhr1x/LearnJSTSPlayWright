let arr = [1,2,3];
console.log(arr.length);

arr.push("Hello"); //appends a new value at the end of the array 
//and returns a new length of the array
console.log(arr);

arr.pop(); // removes the last element of the array
console.log(arr);

arr.push("My Dawg");
console.log(arr);

arr.push(5,10);
console.log(arr);

arr.unshift("Hello"); //adds value at the beginning of the array
console.log(arr);
 
arr.shift(); //removes value from the beginning ot the array
console.log(arr);

arr.splice(2,2); // 1st number indicates the index and 2nd number indictaes
//the number of elemts to be removed.
console.log(arr);

arr.splice(2,0,99); //at 2nd index, delete 0 elements and place 99
//the original elemts gets pushed further to next index
console.log(arr);

arr.splice(3,1,98); //at 3rd index, delete 1 element and place 98
console.log(arr);

arr.splice(3,2,88,77); //at 3rd index, delete 2 elements and place 88 and 77
console.log(arr);