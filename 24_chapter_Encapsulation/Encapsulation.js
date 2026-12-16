/*Encapsulation - Keeping data inside the object, hide internals and expose only safe methods.
Hiding the internal data and exposing the controlled behaviour.
Data and methods are together.
Protected, safe and controlled access.
Data variables should be private in nature.
it says that by using a method, variables are allowed to be accessed outside.
Binding of the data variables with a function is called encapsulation.*/

class Person{
    #child1;
    #child2;

    constructor(father,child1,child2){
        this.parent = father;
        this.#child1 = child1;
        this.#child2 = child2;

    }

    getchild1(){
        return this.#child1;
    }

    getchild2(){
        console.log(this.#child2);
    }

    set(changedName){
        this.parent=changedName;
    }

}

const obj1 = new Person("abc","efg","xyz");
//obj1 is an outsider who can not access child variables directly (obj1.child1)
//obj1 can only access variables via set functions (obj1.getchild1())
console.log(obj1.parent);
console.log(obj1.child1); // giving undefined because direct access to variables is denied.
console.log(obj1.getchild1());//can be accessed only via a function declared inside the class.
obj1.set("ABC");
console.log(obj1.parent);
console.log(obj1.child2);
console.log(obj1.getchild2());
