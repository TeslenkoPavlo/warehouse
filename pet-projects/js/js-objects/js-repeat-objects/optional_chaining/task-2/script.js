'use strict';

/*
* Uncaught TypeError: cart?.applyDiscount is not a function
    at
 конструкція cart?. перевіряє на існування лише змінну
 * cart. оскільки порожній об'єкт {} існує (він не є null
 * чи undefined) обчислення триває далі
 * cart?.applyDiscount повертає undefined
 * а спроба викликати undefined як функцію призводить
 * до помилки типу
* */
let cart = {};
let itemsCount = 0;

function getDiscount(count) {
    itemsCount = count + 1;
    return 10;
}

let result = cart?.applyDiscount(getDiscount(itemsCount));
/*
* result undefined, тому що ланцюжковий оператор
* повернув undefined, тому що значення cart
* null
* */
console.log(result); // undefined

/*
* звідси виходимо що якщо ліва частина undefined,
* то опціональний ланцюжок припиняється обчислення
* і права частина не обраховується
* */
console.log(itemsCount); // 0
