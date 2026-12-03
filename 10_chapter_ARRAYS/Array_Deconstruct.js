let [first, second, third] = [10,20,30];
console.log(first);
console.log(second);
console.log(third);

let [a,b,...rest] = [10,20,30,40,50]
console.log(a);
console.log(b);
console.log(rest);

let [,,thirdOnly] = [10,20,30];
console.log(third);