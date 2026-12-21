'use strict';

// task 1
/*let empty = null;
let notSet = undefined;
let text = 'JS';*/

// працює для примітива тимчасово створюється об'єкт обгортка і
// потім виконується метод і видаляється обгортка
// console.log(text.toLowerCase());

// Uncaught TypeError: Cannot read properties of null (reading 'toString') at
// null.toString() -> не працює тому що у null немає об'єкта обгортки та методів
// console.log(empty.toString());

// script.js:9 Uncaught TypeError: Cannot read properties of undefined (reading 'value')
//     at script.js:9:20
// (anonymous) @ script.js:9
// аналогічно undefined.value -> немає об'єкта обгортки та методів
// console.log(notSet.value);

// task 2
/*
* null undefined не мають відповідних об'єктів обгорток і не мають жодних методів
* */

// task 3
// помилки не можна викликати методи
console.log(null.test);
console.log(undefined.test);
