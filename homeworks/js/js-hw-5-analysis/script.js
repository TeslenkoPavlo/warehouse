'use strict';

// task 1
/*let fun = (a, b) => a * b;

console.log(fun(4, 6));*/


// task 2
/*let fun = (r) => Math.PI * r ** 2;

console.log(fun(2));*/


// task 3
/*let fun = (h, r) => 2 * Math.PI * r * (r + h);

console.log(fun(4, 2));*/


// task 4
/*let fun = (array) => {
    for(const item of array) {
        console.log(item);
    }
};

let arr = [1, 2, 3, 4];

fun(arr);*/


// task 5
/*let fun = (text) => {
    document.write(`<p>${text}</p>`);
};

fun('something');*/


// task 6
/*let fun = (text) => {
    document.write(`
    <ul>
        <li>${text}</li>
        <li>${text}</li>
        <li>${text}</li>
    </ul>
    `);
};

fun('something');*/


// task 7
/*let fun = (text, count) => {
    document.write(`<ul>`);
        for (let i = 0; i < count; i++) {
            document.write(`<li>${text}</li>`);
        }
    document.write(`</ul>`);
};

fun('something', 6);*/


// task 8
/*let fun = (array) => {
    document.write(`<ul>`);
        for (const item of array) {
            document.write(`<li>${item}</li>`);
        }
    document.write(`</ul>`);
};

let arr = [1, 2, 4, 5, 7, 'str', true];

fun(arr);*/


// task 9
/*
let fun = (array) => {
    for (const item of array) {
        document.write(`
            <ul>
                <li>${item.id}</li>
                <li>${item.name}</li>
                <li>${item.age}</li>
            </ul>
        `);
    }
};

let arr = [
    {id: 1, name: 'fdf', age: 43},
    {id: 2, name: 'df', age: 434},
    {id: 3, name: 'fddfdf', age: 3},
];

fun(arr);
*/


// task 10
/*let fun = (array) => {
    let num = array[0];
    for (const item of array) {
        if (item < num) {
            num = item;
        }
    }
    return num;
};

let arr = [1, 2, 4, 6, 8, -1];

console.log(fun(arr));*/


// task 11
/*let sum = (arr) => {
    let sum = 0;
    for (const item of arr) {
        sum += item;
    }
    return sum;
};

console.log( sum([1,2,10]) );*/


// task 12
/*
// let swap = (arr, index1, index2) => {
//     [ arr[index1], arr[index2] ] = [ arr[index2], arr[index1] ];
//     return arr;
// };

// let swap = (arr, index1, index2) => {
//     let temp = arr[index1];
//     arr[index1] = arr[index2];
//     arr[index2] = temp;
//     return arr;
// };

console.log( swap([11,22,33,44],0,1) );*/


// task 13
/*
const exchange = (sumUAH, currencyValues, exchangeCurrency) => {
    for (const item of currencyValues) {
        if (item.currency === exchangeCurrency) {
            return +(sumUAH / item.value).toFixed(2);
        }
    }
    return -Infinity;
};

console.log( exchange(
    10000,
    [ {currency: 'USD', value: 40}, {currency: 'EUR', value: 42} ],
    'USD')
);

console.log( exchange(
    10000,
    [ {currency: 'USD', value: 40}, {currency: 'EUR', value: 42} ],
    'EUR')
);

console.log( exchange(
    10000,
    [ {currency: 'USD', value: 40}, {currency: 'EUR', value: 42} ],
    'unknown')
);
*/
