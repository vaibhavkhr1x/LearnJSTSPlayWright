class BasePage{
    protected baseURL:string; //protected so that any class in other folder cannot
                              //use it.

     constructor(url:string){
        this.baseURL=url;
     }

     protected navigate(path:string):void{
        console.log("Navigate to: "+this.baseURL+path);
     }
}

class LoginPage extends BasePage{
    constructor(){
        super("https://www.staging.api.com");
    }
    //public and protected variables and function can be accessed here
    //not private.
    login(user:string):void{
        this.navigate("/login");
        console.log("Typing "+user+" into #username");
        console.log("clicking #login-btn");
    }
}

let userLogin = new LoginPage();
userLogin.login("Vaibhav");