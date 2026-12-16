//Core Logic - if i>=j then we'll have a star.

for(i=0;i<5;i++){
    let pattern = "";
    for(j=0;j<5;j++){
        if(i>=j){
            pattern += "*";
        }
        else{
            pattern += "";
        }
        
    }
    console.log(pattern);
}
