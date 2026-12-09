function orderPlacing(item,callback){   //syntax for callback
    console.log("order placed:" + item);
    console.log("being prepared");
    callback();
}

orderPlacing("Burger", function(){
    console.log("order is ready");
});

