interface BasePage{
    url:string,
    title:string
}

interface LoginPage extends BasePage{ //interface can also use inheritance
    userNameSelector : string,
    passwordSelector : string,
    loginButtonSelector : string
}

interface FreeTrialPage extends BasePage{
    userNameSelector : string
    submitButtonSelector : string
}
 const loginpage : LoginPage = {
    url : "/login",
    title : "Login",
    userNameSelector : "#username",
    passwordSelector : "#password",
    loginButtonSelector : "#login-button"
 }

 const freetrial : FreeTrialPage = {
    url : "/freetrial",
    title : "Free",
    userNameSelector : "#username",
    submitButtonSelector : "#submit-button"
 }

console.log(loginpage);
console.log(freetrial);
console.log(loginpage.url);
console.log(freetrial.title);