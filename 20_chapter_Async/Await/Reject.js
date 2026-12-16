async function flakyTesT(){
    try{
        let data = await Promise.reject("Not good");
        //reject sends the value "Not good" to be stored in error
        console.log(data);
    }   

    catch(error){
        console.log(error);
    }
}

flakyTesT();