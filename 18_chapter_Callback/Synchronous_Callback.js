let testResults = ["Pass","Fail","Pass","Skipped"];

testResults.forEach(function(status, index){
    console.log("Result : " + index +" "+ status);
}

)
//It is synchronous becuase it takes 1 element at once and process
//it and moves to second.

/* testResults.forEach(function(status,index){
    console.log("Result : " + index + status); 
    Here, .forEach is a function and inside it is the callback function.
    NO arguement, just a callback function
    
    */