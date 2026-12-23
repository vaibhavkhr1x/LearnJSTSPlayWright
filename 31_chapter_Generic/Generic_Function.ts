function getFirstResult<T>(result:T[]):T{
    return result[0]!; //! = element should not be null
}

let firstNumber = getFirstResult<number>([100,200,250,300]);
console.log(firstNumber);

let firstString = getFirstResult<string>(["abc","def","xyz"]);
console.log(firstString);

let firstBoolean = getFirstResult<boolean>([true,false,true]);
console.log(firstBoolean);