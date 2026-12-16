let name : string = "John";
let age : number = 29;
let pi : number = 3.14;

let isActive : Boolean = true;
let nothing : null = null;
let notDefined : undefined = undefined;

let numbers : number[] = [1,2,3,4];
let names : Array<string> = ["John","James","Janice"];
let message : string = "Hello Typescript";

let anything : any = "Hello"; //(avoid when possible)
//with any, typescript is not concerned about the datatype.
//but it throws at runtime.

let value : unknown = "hello";
// TypeScript does not let you use an unknown value as a specific type until
//  you check it or narrow it. This makes unknown useful for values whose type
//  is not known yet, such as parsed JSON or external input.

function greet(message : string) : string{
    return "Hello";
}
//2nd string is the datatype of the return.

//Arrow function

let multiplication = (a : number, b : number): number => a*b;

const double = (number: number): number => {
  return number * 2;
}; 

//Object

let man: {name: string, age: number} = {
    name: "John",
    age: 31,
}

//void return

function massage(msg: string): void{
    console.log(massage); //because we are not returning anything.
}                         //so the return type will be void.