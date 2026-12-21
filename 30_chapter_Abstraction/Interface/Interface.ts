//interface provides the shape of the object, what it must have and
//what it cannot have.
//interface is a contract to the shape of an object.


interface User{ //creation of a structure
    name: string,
    age: number,
    email: string
}

let user1: User = {
    name: "John",
    age: 30,
    email: "abc@xyz.com"
}

let user2: User = {
    name: "joe",
    age: 21,
    email: "bcdj@ndf.com"
}
console.log(user2);