class TestRunner{
    static testCount = 0;
    static testPassed = 0;

    constructor(name, passed){
        this.name = name;
        TestRunner.testCount++;
        if(passed){
            TestRunner.testPassed++;
        }
    }

}

const obj1 = new TestRunner("login", true);
const obj2 = new TestRunner("Dashboard", false);
obj1.name
console.log(TestRunner.testCount);
console.log(TestRunner.testPassed);