async function apiRequest(){
   try{ let apiResponse = await Promise.reject({status : 201, body : "All OK!"});
    console.log(apiResponse);
}
catch(error){
    console.log(error.body);
}
finally{
    console.log("Keep on Going");
}
}
apiRequest();