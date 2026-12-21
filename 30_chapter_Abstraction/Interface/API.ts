interface APIResoponse{
    statusCode : number,
    body? : string,
    headers? : object,
    responseTime : number
}

//incase of API testing, when we use GET, body and header can be optional (? is used)
//but with POST, body and header are mandatory

const responseDataGET : APIResoponse = {
    statusCode : 404,
    responseTime : 1000
}

const responseDataPOST : APIResoponse = {
    statusCode : 501,
    body : "{name:Vaibhav}",
    headers : {},
    responseTime : 500
}

console.log(responseDataGET);
console.log(responseDataPOST);
console.log(responseDataPOST.headers);