let text = "#2A2A2A";
//let regex = /#?[\da-fA-F]{2}/g; 
let regex = /#?[0-9a-fA-F]{2}/g;  //both line 2 and 3 works same
console.log(text.match(regex));
console.log(regex.test()); //returns boolean with confirmation of presence or not
console.log(text.search(regex)); //returns index
console.log(text.replace(regex, "#0A0A0A"));