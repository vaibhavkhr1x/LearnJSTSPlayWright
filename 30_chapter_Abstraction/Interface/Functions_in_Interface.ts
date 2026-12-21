interface Calculator {
    add(a:number,b:number):number,
    subtract(a:number,b:number):number
}

const calC : Calculator = {
    add: (a,b) => a+b,
    subtract: (a,b) => a-b
}

//any object(calC) who follows the inetrface(Calculator) has to
// give the full definition of the function.

console.log(calC.add(5,10));
console.log(calC.subtract(10,5));