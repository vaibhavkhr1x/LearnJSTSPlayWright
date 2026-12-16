let apiCall = new Promise(function(resolve,reject){
    resolve({status : 200});
});

apiCall.then(function(response){
    console.log(response);
}).catch(function(error){
    console.log(error);
}).finally(function(){
    console.log("It'll be executed anyhow");
});