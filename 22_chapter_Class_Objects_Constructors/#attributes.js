class Credentials{
    #apiKey;  //attribute decleration (private variable). value is not initialised.

    constructor(user,key){ //parameterised constructor
        this.user = user;  //public variable
        this.#apiKey = key; //whatever value we will giveto key in the constructor,
    }                      //it will be stored in #apiKey. value is initialised
                          //in line number 6 with the help of this keyword.
    getAuthor(){
        console.log("Bearer name is "+user+" and key is "+key);
    }
}

const newUser = new Credentials("admin","secret_key_123");
console.log(newUser.user);
// console.log(newUser.#apiKey); - this is giving error as #apiKey is a protected key