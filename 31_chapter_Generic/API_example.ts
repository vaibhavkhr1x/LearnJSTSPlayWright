//Generics are widely used in API testing. When we send a request, we are
//not sure of the datatype of the return.

class TestDataStorage<T>{
    private items: T[] = [];

    add(item:T):void{
        this.items.push(item);
    }

    getFirst():T{
        return this.items[0]!;
    }

    getAll():T[]{
        return this.items;
    }

    count():number{
        return this.items.length;
    }
}
//this class is a template which can handle all datatypes returned in the
//response.

let statusCodeStore = new TestDataStorage<number>();
let testNameStore = new TestDataStorage<string>();

statusCodeStore.add(200);
statusCodeStore.add(400);
statusCodeStore.add(500);

testNameStore.add("Login Test");
testNameStore.add("Logout Test");

console.log(statusCodeStore);
console.log(testNameStore);

console.log(statusCodeStore.count());
console.log(statusCodeStore.getAll());
console.log(statusCodeStore.getFirst());

//class functions are working with both number and string variables