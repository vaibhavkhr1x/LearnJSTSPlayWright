let arr = [10,9,8,7,"hello","ohho"]
for(i=0;i<arr.length;i++){
    console.log(arr[i]);
}

console.log("-----------------------------------------");

for(n of arr){  // for operator
    console.log(n);
}

console.log("-----------------------------------------");

arr.forEach((n,i) => { //forEach function used for printing values with index
    console.log(`${i} : ${n}`);
})