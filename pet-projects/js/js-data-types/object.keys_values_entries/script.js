'use strict';

/*
* для простих об'єктів доступні наступні методи:
* Object.keys(obj) -> повертає масив ключів
* Object.values(obj) -> повертає масив значень
* Object.entries(obj) -> повертає масив пар [ключ, значення]
* */

/*let user = {
    name: 'Ivan',
    age: 30
};

console.log(Object.keys(user)); // ['name', 'age']
console.log(Object.values(user)); // ['Ivan', 30]
console.log(Object.entries(user)); // [ ["name","Іван"], ["age",30] ]

for (const value of Object.values(user)) {
    console.log(value); // Іван, тоді 30
}*/

/*
* ці методи ігнорують ключі
* */

/*let prices = {
    banana: 1,
    orange: 2,
    meat: 4,
};

let doublePrices = Object.fromEntries(
    // перетворити ціни на масив, потім застосувати map, щоб
    // перетворити на пари ключ/значення
    // а потім fromEntries повертає об'єкт
    Object.entries(prices).map(entry => [entry[0], entry[1] * 2])
);

console.log( doublePrices.meat ); // 8
console.log( doublePrices ); // {banana: 2, orange: 4, meat: 8}*/

/*function sumSalaries(salaries) {
    let sum = 0;

    for (const salary of Object.values(salaries)) {
        sum += salary;
    }

    return sum;
}

let salaries = {
    "Іван": 100,
    "Петро": 300,
    "Марія": 250
};

console.log( sumSalaries(salaries) ); // 650*/

/*function count(obj) {
    return Object.keys(obj).length;
}

let user = {
    name: 'Іван',
    age: 30
};

console.log( count(user) ); // 2*/
