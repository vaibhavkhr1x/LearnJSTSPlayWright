let a = 10; //global variable
//any variable declared in class does not need let/const/var
//any function declared in class does not need function prefix
class APITEST{
   static testCount = 0;
   static passedCount = 0;
   
    constructor(name,passed){
        this.name=name;
        APITEST.testCount++;
        if(passed){
            APITEST.passedCount++;
        }
        console.log(a);
    }
      
    non_static_function_example(){
        console.log("HI! "+this.name);
    }

    static static_function_example(){
        console.log(this.testCount+" tests tried and "+this.passedCount+" passed");
    }

}

let obj1 = new APITEST("login", true);
let obj2 = new APITEST("searching", false);
let obj3 = new APITEST("logout", true);
APITEST.static_function_example();  //static function belongs to the class.
obj1.non_static_function_example(); //non static function belongs to object.