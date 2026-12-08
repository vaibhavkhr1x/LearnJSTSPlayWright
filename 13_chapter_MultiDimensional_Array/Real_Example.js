let matrix = [  ["login","pass",200],
                ["search","fail",400],
                ["logout","pass",300]
             ];

console.log(matrix);

for(i=0;i<=(matrix.length-1);i++){
    let out = "";
    for(j=0;j<=(matrix[0].length-1);j++){
        out += matrix[i][j]+" ";
    }
    console.log(out);
}