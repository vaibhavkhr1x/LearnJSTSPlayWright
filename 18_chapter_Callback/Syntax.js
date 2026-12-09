function orderPlacing(item,callback){   //syntax for callback
    console.log("order placed:" + item);
    console.log("being prepared");
    callback();
}

function callback(){
    console.log("Your order is ready");
}

orderPlacing("Burger", callback);


