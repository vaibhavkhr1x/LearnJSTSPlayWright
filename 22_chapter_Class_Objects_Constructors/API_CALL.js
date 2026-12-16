class APICALL{

    constructor(baseURL){
        this.url = baseURL; //this.url attribute belongs to the object and points to the
                            //object reference.
    }
    add(path){                  //need of this function is that base url can be
        return this.url+path;   //different but the path variable can be same(static).
    }

}
const address = new APICALL("https://www.vwo.com");
const address2 = new APICALL("https://www.yahoo.com");
console.log(address.add("/login"));
console.log(address2.add("/login"));