function orderPlacing(item,callback){   //syntax for callback
    console.log("order placed:" + item);
    console.log("being prepared");
    callback();
}

orderPlacing("Burger", () => {
    console.log("Your order is done");
})