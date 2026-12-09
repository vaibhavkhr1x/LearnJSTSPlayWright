let apiCall = new Promise (function(resolve,reject){
setTimeout(() => {
    resolve("call 1")
}, 100);
});

let apiCall2 = new Promise (function(resolve,reject){
setTimeout(() => {
    resolve("call 2")
}, 500);
});

Promise.race([apiCall,apiCall2]).then(function(winner){
    console.log(winner);
})