let statuses = ["Pass", "finally", "skip"];
console.log(statuses.at(-1));

//Arrays are mutable and their values can be changed.

statuses[1] = "unknown"; // this changed the value at 1st index of the array
console.log(statuses);

//Once array is created, their length cannot change.

let arr = new Array(3);
arr[0]= true;
arr[1]= false;
arr[2]= null;
console.log(arr);