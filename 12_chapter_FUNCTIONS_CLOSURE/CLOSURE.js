function browser(){
    let name = "edge";  //name is declared in external function

    function browserSetting(){
        console.log(name);  //name is being accessed in inner function
    }

    return browserSetting;

}

let a = browser();
a();

//The concept of closure allows inner function to access the
//variables of external function, even after outer function has returned.
//local variables of a function are not accessible outside.
//closure allows this.