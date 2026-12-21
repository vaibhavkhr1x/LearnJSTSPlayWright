interface TestConfiguration{
    browser:string,
    headless:boolean,
    baseUrl:string,
    timeout?:number,
    retries?:number
}

const localConfiguration:TestConfiguration = {
    browser:"chrome",
    headless:true,
    baseUrl:"http://localhost:3000"
}

const cicdConfiguration:TestConfiguration = { //running on jenkins
    browser:"Firefox",
    headless:false,
    baseUrl:"https://www.staging.app.com",
    timeout:10000,
    retries:3
}

console.log(cicdConfiguration.baseUrl);
console.log(localConfiguration.baseUrl);