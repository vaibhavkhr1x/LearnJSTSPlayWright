let line1 = "listen";
let line2 = "Hello";
let anagram1 = line1.split("").sort().join();
let anagram2 = line2.split("").sort().join();
if(anagram1===anagram2){
    console.log("YES");
}
else{
    console.log("NO");
}