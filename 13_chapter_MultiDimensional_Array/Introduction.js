// a multi dimensional array is an array of arrays, 
// like a table with rows and columns(grid).

let matrix = [
                [1,2,3],
                [4,5,6],
                [7,8,9]
];
console.log(matrix[0][0]);
console.log(matrix[2][2]);
console.log(matrix.length); //this will give the count of rows
console.log(matrix[0].length);// this will give the count of columns

for(i=0;i<=(matrix.length-1);i++){
    let printing = "";
    for(j=0;j<=(matrix[0].length-1);j++){
        printing += (matrix[i][j])+" ";
    }
    console.log(printing);
}

matrix[2][2] = 0;
console.log(matrix); //output - [ [ 1, 2, 3 ], [ 4, 5, 6 ], [ 7, 8, 0 ] ]
// it is also mutable like 1D array.