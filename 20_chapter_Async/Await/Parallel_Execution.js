function apiCall(name){
    return new Promise(function(resolve){
        setTimeout(function(){
            resolve (name, "All Good 200")
        },1000);
    })
}

async function sequence(){
//console.log(Promise.all([apiCall("AuthCHeck"),apiCall("HubCheck"),apiCall("PortCheck")]));
let [r1,r2,r3] = await Promise.all([apiCall("AuthCHeck"),apiCall("HubCheck"),apiCall("PortCheck")]);
// execcution will happen parallely but await keyword makes sure it waits
// for all 3 to be executed so that the values to r1,r2 and r3 are stored
// sequentially.
console.log(r1,r2,r3);
}
sequence();