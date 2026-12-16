let mdarr = [
                [25,50,75],
                [30,60,90],
                [35,70,100]
            ]

let sumOfRows = mdarr.map(row => row.reduce((a,b) => a+b));
console.log(sumOfRows);

//two functions used here, map() and reduce()

//let sumOfRows1 = mdarr.map(row => row.reduce((a,b) => a+b));
console.log(sumOfRows1);