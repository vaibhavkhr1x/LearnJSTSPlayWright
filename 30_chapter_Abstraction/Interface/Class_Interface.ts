interface Executable{
    name:string,
    run():void,
    getStatus():string
}

class TestCase implements Executable{
    name:string
    constructor(name:string){
        this.name= name;
    }
    run():void{
        console.log("Run "+this.name);
    }
    getStatus(): string {
        return "Hi "+this.name;
    }
}

console.log(new TestCase("Vaibhav").getStatus());
new TestCase("Vaibhav").run();