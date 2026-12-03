/* function validateStatusCode(status){  //function with args & return
    if(status>=200 && status<=300){
        return "Statsus is fine";
    }else{
        return "Not fine";
    }
}
console.log(validateStatusCode(500)); */

/* let validStatusCode = function (statusCode) {if //function as an
    (statusCode>=200 && statusCode<=300)             expression
    return "Fine";
    return "Not Fine";}
    console.log(validStatusCode(301)); */


 let validateStatusCode = (statusCode) => {if      //Arrow function
    (statusCode>=200 && statusCode<=300)
    return "Fine";
    return "Not Fine";}
    console.log(validStatusCode(301));