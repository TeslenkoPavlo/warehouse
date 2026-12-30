'use strict';

/*function foo() {
    console.log('hi');
    // функція буде самовизиватися приблизно 11500 разів тому що
    // вона ніколи не доходе до кінця } а потім викине помилку
    // foo();
}

foo();*/

/*function iterator(arr, i) {
    console.log(arr[i]); // 11
    i++; // 1
    // 1 < 3
    if (i < arr.length) {
        // виконуємо вивід
        // і так по колу
        iterator(arr, i);
    }
}

iterator([11, 22, 33], 0);*/

/*
let arr = [11, 22, 33, [44, 55]]; // [11, 22, 33, 44, 55]
let anotherArr = [];

for (let item of arr) {
    if (Array.isArray(item)) {
        for (let subItem of item) {
            anotherArr.push(subItem);
        }
    } else {
        anotherArr.push(item);
    }
}
console.log(anotherArr);
*/

/*
let arr = [11, 22, 33, [44, 55], [66, 77, [111, 222]]]; // [11, 22, 33, 44, 55]
let innerArray = [];

function flatter(array) {
    for (const item of array) {
        if (Array.isArray(item)) {
            flatter(item);
        } else {
            innerArray.push(item);
        }
    }
}
flatter(arr);

console.log(innerArray); // [11, 22, 33, 44, 55, 66, 77, 111, 222]
*/
