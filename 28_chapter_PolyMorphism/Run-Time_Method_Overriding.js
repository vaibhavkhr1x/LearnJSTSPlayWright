class BasePage{
    setup(){
        console.log("This is the parent class function");
    }
}
class AuthPage extends BasePage{
    setup(){
        console.log("this is the child class function");
    }
}

new BasePage().setup();
new AuthPage().setup();

//same named functions in different classes, different variables, different behaviours.