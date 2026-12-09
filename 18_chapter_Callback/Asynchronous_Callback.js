console.log("Test 1 Started");

setTimeout(function(){
    console.log("Test 2 started");
}, 2000);

console.log("Test 3 started");

//setTimeout synatx -
// setTimeout(Timeout Handler Function, Timer in miliseconds)
//Timeout Handler Function is the callback function.
// It is asynchronous in nature because of the timeout.
// Not a continuity in the execution of the code.