class Bank{
    #bankBalance=101;

    constructor(amount){
        if(amount>0){
            this.#bankBalance += amount;
        }
    }

    getBalance(){
        return this.#bankBalance;
    }
}

const deposit = new Bank(5000);
console.log(deposit.amount);
console.log(deposit.getBalance());