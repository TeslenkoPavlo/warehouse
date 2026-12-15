'use strict';

// багатовимірний масив це масив з масивами
let arr = [
//   0  1  2   -> indexes
    [2, 4, 5], // index 0
    [], // index 1
    [] // index 2
];

console.log(arr);
//                                         index    0 1 2
let innerArray = arr[0]; // 2 4 5
console.log(innerArray[1]); // 4

console.log(arr[0][1]); // 4
