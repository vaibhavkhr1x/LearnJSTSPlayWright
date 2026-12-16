class Testcase{

constructor(name_given, status_given, priority_given){
    this.name = name_given;
    this.status = status_given;
    this.priority = priority_given;
}

printing(){
    console.log(this.name+" -> "+this.status+" -> "+this.priority);
}
}

const man1 = new Testcase("President", "Highest", "Top");
const man2 = new Testcase("PM", "2nd highest", "2nd top");
man1.printing();
man2.printing();

//whenever an object is created, the constructor will be called.
//parameters of the object will be transfered to the constructor.
//this keyword points to the object reference of the object.