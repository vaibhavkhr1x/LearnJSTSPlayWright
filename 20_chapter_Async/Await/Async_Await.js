function apiCall(){
    return new Promise(function(resolve){
        resolve ({status : 200});
    }
)};
//above is an asynchronous function, it can run immediately
//or can return later.

//whenever you have to wait for the promise to finish
//you have to put await in front of the function running the promise

async function runApiCall(){
    let response = await apiCall();
    console.log(response.status);
    
}

runApiCall();

//whenever await is used in a function,
//async has to be added to that function.

//apiCall returns a Promise. runApiCall is async,
//so it can await that Promise and use its resolved value.
//async isn’t required just because a function returns a Promise;
//it’s what enables await inside that function,
//and it also ensures the function itself returns a Promise.

//if a function returns a promise and you are calling it right now,
//we have to use await infront of it and the function who is calling
//it should have to use async infront of it.