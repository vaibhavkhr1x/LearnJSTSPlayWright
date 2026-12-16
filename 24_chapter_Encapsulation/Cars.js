class Cars{

    #engine;
constructor(Manufacturer, engineType){
    this.name = Manufacturer;
    this.#engine = engineType;
}


setEngineDetails(changedEngineType){
    this.#engine=changedEngineType;

}

getEngineDetails(){
    return this.#engine;
}


}

const car1 = new Cars("Porshce", "v8");
console.log(car1.engineType);
console.log(car1.name);
console.log(car1.getEngineDetails());
car1.setEngineDetails("v16");
console.log(car1.getEngineDetails());
