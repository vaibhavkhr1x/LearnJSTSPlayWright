/*
console.log("A");
async function printer() {
    console.log("B");
    let c = await Promise.resolve("C")
    console.log(c);
}
printer();
console.log("D");
*/
//D gets printed before C because the await keeps it's execution on hold
//as it keeps waiting for the promise to resolve.
//but other lines execution keep on going.
//To keep it sequenced, keep all of it under one async function.

async function sequencer() {

    console.log("A");
    console.log("B");
    let c = await Promise.resolve("C");
    console.log(c);
    console.log("D");
    
}
sequencer(); 
