let n= 5;
for(i=1;i<=n;i++){
    let stars = "";
    for(j=1;j<=(n-i);j++){
        stars += " ";
    }
    for(j=1;j<=(2*i-1);j++){
        stars += "*";
    }
    console.log(stars);
}
