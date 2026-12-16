class Animal{
    constructor(name){
        this.name=name;
    }

    eat(){
        console.log(this.name+" is eating");
    }    

    sleep(){
        console.log(this.name+" is sleeping");
    }

    superExample(){
        console.log("This is an example of Super Function");
    }


}

class Dog extends Animal{
    
    constructor(name,breed){
        super(name);
        this.breed=breed;
    }

    bark(){
        console.log(this.name+" is barking");
    }

    variety(){
        console.log(this.name+" is "+this.breed);
    }

    childFunction(){
        super.superExample();
    }
}

let specimen = new Dog("Rex", "Rottwieler");
specimen.eat();
specimen.sleep();
specimen.bark();
specimen.variety();
console.log(specimen.name);
console.log(specimen.breed);
specimen.childFunction();