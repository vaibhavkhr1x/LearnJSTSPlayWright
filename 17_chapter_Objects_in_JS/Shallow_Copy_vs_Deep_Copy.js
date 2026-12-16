let kid1 = {name : "baby1", toy : "car",}
let kid2 = kid1 ;
kid2.toy = "doll";
console.log(kid1); // { name: 'baby1', toy: 'doll' }
// this change occured due to call by reference

//----------------------------------------------------------------------

let child1 = {name : "son", toy : {color : "red"},}
let child2 = {...child1}; //creating a shallow copy by spread
console.log(child2); //output : { name: 'son', toy: { color: 'red' } }
child2.name = "daughter";
child2.toy.color = "yellow";
console.log(child1); //output : { name: 'son', toy: { color: 'yellow' } }
                    // since color were kept inside paranthesis{}
                    // this is ashared nested object in shallow copy


//-------------------------------------------------------------------------

let a = {name : "Beretta", type : {caliber : "9mm"}}
let b = structuredClone(a);
console.log(b); //{ name: 'Beretta', type: { caliber: '9mm' } }
b.name = "H&K";
b.type.caliber = "0.22";
console.log(b); //{ name: 'H&K', type: { caliber: '0.22' } }
console.log(a); //{ name: 'Beretta', type: { caliber: '9mm' } }
//changes in b, even in the nested object, didnt impact a.
//this is the example of deep copy

