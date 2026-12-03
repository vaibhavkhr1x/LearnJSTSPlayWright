function greet(name){
    return `Hello ${name}`;
}

let greet1 = function (name1){ return `Hello ${name1}`;}

let greet2 = (name2) => `Hello ${name2}`; // Arrow Function

console.log(greet("Ankit"));
console.log(greet1("Vaibhav"));
console.log(greet2("Chintu"));

function doubleMe(a){
    return (a*2);
}
let doubleMee = (b) => (2*b);

console.log(doubleMe(2));
console.log(doubleMee(5));

//Multiple lines

let results = (score) => {if(score>70)
    return "pass";
    else
    return "fail" ;
}
console.log(results(80));