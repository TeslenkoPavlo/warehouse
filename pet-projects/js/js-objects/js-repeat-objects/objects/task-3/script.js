'use strict';

/*
* цикл for in використовується для перебору всіх ключів
* тобто властивостей об'єкта
* порядок перебору ключів залежить від типу даних
* цілочисельні ключи сортуються за зростанням
* всі інші за датою їх створення
* */

/*let salaries = {
    John: 100,
    Ann: 160,
    Pete: 130
};

function sumSalaries(obj) {
    if (!obj) return 0;

    let sum = 0;
    for (let key in obj) {
        sum += obj[key];
    }

    return sum;
}

console.log(sumSalaries(salaries)); // 390

let testObj = {};

console.log(sumSalaries(testObj)); // 0*/

// task 2

let codes = {
    '49': 'Germany',
    '41': 'Switzerland',
    '1': 'USA'
};

for (let key in codes) {
    console.log(key); // 1 41 49
    // 1 перший, тому що цілочисельні ключі виводяться в порядку зростання
}
