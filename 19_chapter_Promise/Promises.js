// A Promise is like a receipt for a result that will arrive later.
let apiCall = new Promise(function(resolve, reject){
    resolve({status : 200, body : "User Data"});
});
 
apiCall.then(function(response){
    console.log(response);
 });




 let apiCall1= new Promise(function(resolve,reject){
    resolve({status:200,body:"User datatata"});
 });
 apiCall1.then(function(response1){
    console.log(response1);
 });

 //only resolve comes in then function
 //reject comes in catch function

 let apicall2 = new Promise(function(resolve,reject){
    reject("Assertion Failed");
 });

 apicall2.then(function(response){
    console.log(response);
 }).catch(function(error){
    console.log(error);
 });