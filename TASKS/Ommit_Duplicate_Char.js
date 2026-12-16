
let str = "Hello World";
let result = "";
for (i = 0; i <= (str.length - 1); i++) { 
    char = str[i];
    if (result.includes(str[i])) {
        result += "";
    }
    else {
        result += char;
    }
}
console.log(result);
