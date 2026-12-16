class Employee{

    #salary=0;
    setSalary(amountDeposited){         //only setter can set the salary
        if(amountDeposited>=0){
            this.#salary = amountDeposited;
        }

    }

    getSalary(){                    //only getter can fetch the salary
        return this.#salary;
    }

}

const employee1 = new Employee();
employee1.setSalary(51000);
console.log(employee1.getSalary());
console.log(employee1.amountDeposited);
