function statuss(code){
    if(code>=200 && code<300){
        return "Success";
    }
    else if(code>=300 && code<400){
        return "Client error";
    }
    else if(code>=400 && code<500){
        return "Server error";
    }
    else{
        return "Unknown";
    }
}
console.log(statuss(250));
console.log(statuss(350));
console.log(statuss(450));
console.log(statuss(550));