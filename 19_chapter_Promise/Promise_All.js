/*they’re four ways to handle a group of Promises:

Promise.all([...]) — waits for all to succeed. 
If one fails, the whole group rejects.

Promise.allSettled([...]) — waits for every task and 
tells you which succeeded or failed.

Promise.race([...]) — gives you the result of whichever finishes first,
 success or failure.

 Promise.any([...]) — gives you the first success; 
 it rejects only if all tasks fail.*/

 let checkAuth = Promise.resolve("Auth OK");
 let checkDB = Promise.reject("DB DOWN");
 let checkCache = Promise.resolve("Cache OK");

 Promise.all([checkAuth,checkDB,checkCache]).then(function(response){
    console.log(response)
 }).catch(function(error){
    console.log(error);
 }).finally(function(){
    console.log("Promise.all() waits for all to succeed. If one fails, the whole group rejects.")
 })

