enum HTTPmethod{
    Geto = "Get",
    Posto = "Post",
    Puto = "Put",
    Deleto = "Delete"
}

function sendRequest(method:HTTPmethod,endpoint:string){
    console.log(method+endpoint+" -> 200 OK");
}

sendRequest(HTTPmethod.Geto,"/api/users");
sendRequest(HTTPmethod.Posto,"api/users");
sendRequest(HTTPmethod.Deleto,"/api/users/1");