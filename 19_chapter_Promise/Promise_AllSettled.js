let Test1 = Promise.resolve("Passes");
let Test2 = Promise.reject("Fails");
let Test3 = Promise.resolve("Passes");

Promise.allSettled([Test1,Test2,Test3]).then(function(result){
    result.forEach(function(r,i){
        console.log(`Test ${i+1} has ${r.status} : ${r.value}`);
    });
})