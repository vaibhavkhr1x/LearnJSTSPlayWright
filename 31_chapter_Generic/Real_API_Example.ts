function wrapResponse<T>(statusCode:number,data:T):{statusCode:number,data:T}{
        return {statusCode:statusCode,data:data}
}

let userResp = wrapResponse(200,"LoginTest");
let flagResp = wrapResponse(400,true);

console.log(userResp);
console.log(flagResp);

//same function worked with number, string and boolean