function infiniteLoop():never{
while(true){

}
}
//this will never return anything as it is an infinite loop.
//so ireturn type is never.

//if we are giving an exception any error
function throwError(msg:string):never{
    throw new Error(msg);
}