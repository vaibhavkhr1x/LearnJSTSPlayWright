async function testAPI(){
    try{
        let result = await Promise.reject("503 All services down");
        console.log(result);
        }
    catch(error){
        console.log("Error :", error);
    }
    finally{
        console.log("Atleast we tried");
    }
}

testAPI();

//Function promise.reject needs to be resolved first so that its value can be used
//for further evaluation. so, it will have 'await' ahead of it and the function
//carrying it will have async ahead of it.
