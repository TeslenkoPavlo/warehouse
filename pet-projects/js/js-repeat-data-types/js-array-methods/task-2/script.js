'use strict';

/*
* arr.forEach( function(item, index, array) {} ) - перебір елементів
* дозволяє запустити функцію для кожного елемента масиву
* у функцію передаються 3 елементи: сам елемент (item), його індекс (index)
* та посилання на масив (array)
* важливо пам'ятати результат цієї функції (навіть з return)
* відкидається та ігнорується
* */

/*
* простий пошук: indexOf, lastIndexOf, includes
* ці методи шукають конкретні значення item
* починаючи з позиції from (якщо from не вказати
* пошук іде з початку)
*
* arr.indexOf(item, from) -> шукає зліва направо та повертає
* індекс знайденого елемента або -1, якщо нічого не знайдено
*
* arr.lastIndexOf(item, from) -> робить те саме, але шукає справа
* наліво (від кінця до початку)
*
* arr.includes(item, from) -> повертає просто true або false
* його краще використовувати, коли потрібно лише
* перевірити наявність елемента без потреби знайти його індекс
* */

/*
* indexOf використовує суворе порівняння === (тому
* він точно відрізняє false від 0), але через це
* не може знайти NaN (повертає -1). А от includes
* правильно обробляє NaN і повертає true
* */

/*
* arr.find(fn) -> шукає перший елемент, для якого функція-келбек fn
* поверне true. на ньому пошук зупиняється, і метод повертає сам
* знайдений елемент
*
* arr.findIndex(fn) -> працює так само, але повертає індекс
* знайденого елемента, або -1, якщо нічого не знайдено
*
* arr.findLastIndex(fn) -> аналог findIndex, але шукає справа
* наліво
* */

/*
* пошук багатьох елементів: filter якщо елементів
* які підходять під умову, може бути декілька
* використовуй arr.filter(fn) -> він перевіряє кожен елемент
* і повертає новий масив з усіх елементів,
* для яких функція повернула true
* (якщо збігів немає - повертається порожній масив [])
* */

/*---------------------------------------------------------------------------------*/

/*let statuses = ["new", "paid", NaN, "shipped", "paid", "delivered"];

let products = [
    { id: 101, name: "Ноутбук", price: 32000, inStock: true },
    { id: 102, name: "Мишка", price: 850, inStock: false },
    { id: 103, name: "Клавіатура", price: 2400, inStock: true },
    { id: 104, name: "Монітор", price: 11500, inStock: true },
    { id: 105, name: "Кабель", price: 300, inStock: false }
];*/

/*products.forEach((item, index, array) => {
    console.log(`Item #${index + 1}: ${item.name} - ${item.price} грн`);
});*/

/*console.log( statuses.indexOf('paid') ); // 1
console.log( statuses.lastIndexOf('paid') ); // 4*/

/*
console.log( statuses.indexOf(NaN) ); // -1
console.log( statuses.includes(NaN) ); // true
*/

/*
* indexOf використовує строгу перевірку тому NaN
* не знаходе але includes працює коректно
* */

/*const status = products.find( item => item.inStock === false );

// {id: 102, name: 'Мишка', price: 850, inStock: false}
console.log( status );

const lastStatus = products.findLastIndex( product => product.price < 3000 );

console.log( lastStatus ); // 4*/

/*let availableBudgetProducts = products.filter(
    product => product.inStock === true && product.price <= 12000);

console.log( availableBudgetProducts );*/
