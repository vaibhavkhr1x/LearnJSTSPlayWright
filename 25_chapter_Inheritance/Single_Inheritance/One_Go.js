class TestCase{
    execute(){
        console.log("Testing");
    }
}
class APItest extends TestCase{
    execute(){
        console.log("This is API testing");
    }

}
class UnitTest extends TestCase{
    execute(){
        console.log("This is Unit testing");
    }

}
class E2Etest extends TestCase{
    execute(){
        console.log("This is E2E testing");
    }

}

let tests = [new APItest(), new UnitTest(), new E2Etest()];
//tests[0] = new APItest(), tests[1] = new UnitTest(), tests[2] = new E2Etest()

tests.forEach(function(test){
    test.execute(); 
});
//forEach goes through the array in order. 
// Each time, it passes the current object to the callback, where it’s named test.

let obj = new TestCase();
obj.execute();