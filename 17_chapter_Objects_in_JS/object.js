let a = {
            name : "Vaibhav" // key : "value"
        }
console.log(a.name);
console.log(a["name"]);
console.log(a["Name"]); //keys are case sensitive

let b = a; //copying the reference. 
          //now a and b both are pointing to the same reference.
b.name = "Ankit";
console.log(a.name);

let c = {...a}; //spread function creates a real(shallow) copy.
                //now a and c are not pointing to the same reference.
    
let d = structuredClone(a); 
//this gives a deep copy of a.
