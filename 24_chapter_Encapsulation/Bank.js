class SBI{
    #balance;
    constructor(accountNumber, amountDeposited)
    {
        this.acnumber = accountNumber;
        this.#balance = amountDeposited;
    }

    getBalance(){
        return this.#balance;
    }
    getAccountNumber()
    {
        return this.acnumber;
    }

    setAccess(isCashier,balance){
        if(isCashier){
            this.#balance += balance;
        }
        else{
            console.log("Not allowed");
        }
    }

    

}

const deposit = new SBI ("2002******", 1000);
console.log(deposit.getBalance());
console.log(deposit.getAccountNumber());
console.log(deposit.acnumber);
console.log(deposit.balance);
deposit.setAccess(false, 100000);
console.log(deposit.getBalance());
deposit.setAccess(true, 10000);
console.log(deposit.getBalance());