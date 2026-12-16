class BasePage{

    constructor(pagename){
        this.pagename = pagename;
    }


    open(){
    console.log("Opening the page ");
}

close(){
    console.log("Closing the page ");
}

}

class LoginPage extends BasePage{


}

const obj = new LoginPage();
obj.open();
obj.close();