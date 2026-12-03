function hasError(...codes){        //spread as an arguement
    return codes.some(n => n>=400);
}

let statusCode = [200,400,404,501];
console.log(hasError(...statusCode));

let statusCode1 = [100,200,201,300];
console.log(hasError(statusCode1));