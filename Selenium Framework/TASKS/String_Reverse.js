let str = "Hello World!";
let reversed = "";
for (i = (str.length); i >= 0; i--){
    reversed += str.charAt(i);
}
console.log(reversed);