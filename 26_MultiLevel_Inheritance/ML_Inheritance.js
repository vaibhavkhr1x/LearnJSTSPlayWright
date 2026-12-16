//class Child extends class Father extends class GrandFather

class BasePage{
    constructor(name){
        this.name = name;
    }

    open(){
        console.log("Opening : "+this.name);
    }

}

class AuthPage extends BasePage{
    login(user){
        console.log("Logged person is : "+user);
    }
}

class AdminPage extends AuthPage{
    constructor(){
        super("Admin Panel"); //AuthPage does not have a constructor so it will get from BasePage
    }
    manageUsers(){
        console.log("Admin managing users");
    }
}

let obj = new AdminPage();
obj.open();//function from Grandfather class
obj.login("Admin");//function from Father class
obj.manageUsers();//function from the child class