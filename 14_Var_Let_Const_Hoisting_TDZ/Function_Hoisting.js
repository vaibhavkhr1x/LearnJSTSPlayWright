function getUserStatus(){
    console.log(status_code); //hoisting occured, var status_code craeted
    var status_code = 200;
    console.log(status_code);
}
getUserStatus();

//Functions are hoisted in nature.
//calling them before declaring is totally allowed.
//But Function as Expression hoisting is not allowed. It follows TDZ rules.
//Arrow Function with let/const also follows TDZ rules.
//only with var it is hoisted.