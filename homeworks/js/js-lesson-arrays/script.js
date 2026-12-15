'use strict';

let arr;
// довжина масиву 5 елементів
// останній елемент це lastIndex = arr.length - 1
          // 0    1      2      3      4
arr = [433, 533, 676, -356, 0, true, 'string'];
console.log(arr);
console.log(arr[0]);
console.log(arr[1]);
console.log(arr[4]);
console.log(arr.length);

arr[0] = 'new value';
console.log(arr);
arr[7] = 'something';
console.log(arr); // 8 elements, the last index is 7

arr[arr.length] = 'value'; // last element
console.log(arr); // 9 elements and the last index is 8

arr[arr.length] = 123; // last element
console.log(arr); // 10 elements and the last index is 9


