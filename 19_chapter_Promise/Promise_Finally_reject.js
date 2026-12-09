let apiCall = new Promise(function(resolve,reject){
    reject("Assertion failed");
});

apiCall.then(function(response){
    console.log(response);
}).catch(function(error){
    console.log(error);
}).finally(function(){
    console.log("It'll be executed anyhow");
});