interface TestHook{
        (testName:string):void //an anonymous function that returns void
}

let beforeEachHook:TestHook = (testName:string):void => {
    console.log("[BEFORE] setting up : "+testName);
}

let afterEachHook:TestHook = (testName:string):void => {
    console.log("[AFTER] Tearing down : "+testName);
}

beforeEachHook("Login test");
afterEachHook("Logout test");