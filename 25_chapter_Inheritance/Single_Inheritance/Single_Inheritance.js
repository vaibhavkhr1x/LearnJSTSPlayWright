class Father{

    eat(){
        console.log("I can Eat");
    }

}

class Son extends Father{

    walk(){
        console.log("I can walk");
    }

}

let obj1 = new Father();
let obj2 = new Son();

obj2.walk();
obj2.eat(); //Son class accesing function from Father class
obj1.eat();
obj1.walk(); //Father class cannot access function from Son class
