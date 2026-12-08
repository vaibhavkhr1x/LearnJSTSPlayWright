let cnumber = "+91-9876543210";
//let regex = /^\+91-?[0-9]{10}$/;
let regex = /(\+91)?-?[6-9]\d{9}/;

console.log(regex.test(cnumber));
console.log(cnumber.replace(regex, "Phone number"));
console.log(regex);