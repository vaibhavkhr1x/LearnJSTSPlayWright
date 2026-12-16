class Car{

    constructor(assignedName){
        this.name = assignedName; //this points to the created object reference.
                                 //like this(hyundai).name, this(MG).name
    }

}

const Hyundai = new Car("i10"); //i10 refers to assignedName inside the constructor.
const MG = new Car("Hector");
console.log(Hyundai.name);
console.log(MG.name);

