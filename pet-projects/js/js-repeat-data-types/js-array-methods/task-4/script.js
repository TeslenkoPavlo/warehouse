'use strict';

/*
* arr.reduce(fn, [initial]) ->
* обчислення одного значення з усього масиву
* якщо forEach просто перебирає масив
* а map перетворює кожен елемент
* на новий елемент, то reduce reduceRight
* використовуються для обчислення
* одного підсумкового значення
* на основі всього масиву
* синтаксис:
*
* let value = arr.reduce(function (accumulator, item, index, array) {
*   // повертає нове значення accumulator
* }, initial);
* */

/*
* функція запускається по черзі
* для кожного елемента масиву і переносить свій результат
* у наступний виклик
* */

/*
* як працюють аргументи:
* accumulator збирач - результат попереднього виклику
* функції; на першому кроці він дорівнює initial, якщо
* початкове значення передано
* item - поточний елемент масиву
* index - індекс поточного елемента
* array - сам масив
* */

/*
* приклад наочно:
* для initial = 0
* крок 1: sum = 0, current = 1 -> повертає 1
* крок 2: sum = 1, current = 2 -> повертає 3
* крок 3: sum = 3, current = 3 -> повертає 6 (фінальний результат)
* */

/*
* чому важливо вказувати initial:
* початкове значення можна не передавати,
* але тоді на порожньому масиві [] виклик reduce без initial
* викине помилку. тому рекомендується зажди
* передавати початкове значення
* */

/*
* arr.reduceRight(fn, [initial]) працює
* абсолютно так само,
* як reduce але проходить по масиву справа наліво
* (від останнього елемента до першого)
* */

/*
* Array.isArray(value) - як відрізнити масив від об'єкта
* у джс масиви не мають окремого типу даних
* вони засновані на об'єктах
* через це оператор typeof повертає 'object' і для {}
* і для [] не розрізняючи їх.
* для надійної перевірки існує спеціальний
* метод Array.isArray(value) -> який повертає true
* якщо value є масивом і false в іншому випадку
* */

/*----------------------------------------------------------------------------------*/

/*let orders = [
    { id: "ord-1", category: "Техніка", amount: 1500, itemsCount: 1 },
    { id: "ord-2", category: "Книги", amount: 450, itemsCount: 3 },
    { id: "ord-3", category: "Техніка", amount: 3200, itemsCount: 2 },
    { id: "ord-4", category: "Одяг", amount: 850, itemsCount: 2 }
];

let words = ["JS", "вивчати", "цікаво"];

let sum = orders.reduce( (accumulator, item) => {
    return accumulator + item.amount;
}, 0);

console.log(sum);

let average = orders.reduce(
    (accumulator, item) => accumulator + item.amount / orders.length, 0
);

console.log(average);

let ordersById = orders.reduce(
    (accumulator, item) => {
        accumulator[item.id] = item;
        return accumulator;
    },
{});

console.log(ordersById);

let rightWords = words.reduceRight(
    (accumulator, item) => (accumulator + ' ' + item).trim(), ''
);

console.log(rightWords);

function checkDataType(data) {
    if (Array.isArray(data)) {
        return true;
    }

    return typeof data;
}

console.log( checkDataType(orders) );
console.log( checkDataType(ordersById) );*/
