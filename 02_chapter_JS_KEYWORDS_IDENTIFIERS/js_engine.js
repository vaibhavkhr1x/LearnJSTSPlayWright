let a=10;
console.log(a);

for (a=0; a<1000; a++){
    console.log(a);
    badCodeFn();
}
function badCodeFn(){
    console.log("Hello, World!");
}