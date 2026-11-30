
// Question One
let arr1 = [1,2,3];
let arr2 = [4,4,6];

let allArr = [...arr1, ...arr2 ];

console.log(allArr);

// Question Two


function multiply(...numbers) {
    return numbers.reduce((total, num) => total * num  ,1)
}

console.log(multiply(4, 3, 2));




