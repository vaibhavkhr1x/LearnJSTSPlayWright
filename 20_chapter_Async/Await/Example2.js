function apiCall(name){
    return new Promise(function(resolve){
        setTimeout(function(){
            resolve (console.log(name, "All Good 200"))
        },1000);
    })
}

apiCall("login"); // the sequence of execution of the these 3 functions isn't promised
apiCall("dashboaard"); // functions isn't promised.
apiCall("logout");

async function sequence() { //to keep it sequential, we using a async function
    await apiCall("logout"); //where all functions are declared await.
    await apiCall("login");
    await apiCall("dashboaard");
    
}

sequence();