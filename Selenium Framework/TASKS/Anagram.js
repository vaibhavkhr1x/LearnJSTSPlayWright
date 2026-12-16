let line1 = "live";
let line2 = "evil";
let value1 = 0;
let value2 = 0;
for(i=0;i<=(line1.length-1);i++){
    value1 += line1.charCodeAt(i);
}
for(j=0;j<=(line2.length-1);j++){
    value2 += line2.charCodeAt(j);
}
if(value1===value2){
    console.log("YES");
}
else{
    console.log("NO");
}