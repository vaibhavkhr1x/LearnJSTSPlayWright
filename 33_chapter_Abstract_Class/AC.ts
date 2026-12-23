/* An abstract class should have atleast one abstract method.
An abstract class can have complete and incomplete functons.

Any class which extends abstract class has to give full definition to the
incomplpete functions of the abstract class. and that class has to implement
all the abstract methods from the parent class */

abstract class BaseTest{
    protected testName:string;

    constructor(testname:string){
        this.testName=testname;
    }

    abstract setUp():void; //abstract class can have incomplete functions
    abstract execute():void;
    abstract teardown():void;

    loan():void{
        console.log("Loan has already been disbursed");
    }
}

class UItest extends BaseTest{
//Non-abstract class 'UItest' is missing implementations for the following members
// of 'BaseTest': 'setUp', 'execute', 'teardown', 'loan'.
//this error will keep coming until all abstract functions are defined here.

setUp(): void {
    console.log("Setting up browser");
}
execute():void{
    console.log("Executing");
}
teardown(): void {
    console.log("Tearing down");
}
loan():void{
    console.log("disbursing loan"); //overriding can be done
}
}