interface Point{
    x: number;
    y: number;
}

const cordinate: Point = {
    x: 10,
    y: 15
}

cordinate.x = 15;
//const cordinate means object reference to object cordinate is constant,
//not it's values.
console.log(cordinate);

interface Point1{
    readonly a:number;
    readonly b:number;
}

const cordinate1: Point1 = {
    a:25,
    b:30
}

//cordinate1.a = 10;
//error - Cannot assign to 'a' because it is a read-only property.

//very useful in case of locators cause we dont want our locators to be changed.