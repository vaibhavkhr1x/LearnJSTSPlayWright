//Enum will only be used for keeping our configuration file

enum Environment{
    Dev = "https://www.dev.api.com",
    Staging = "https://www.staging.api.com",
    QA = "https://www.qa.api.com",
    Prod = "https://www.api.com"
}

console.log(Environment.QA);
console.log(Environment.Prod);