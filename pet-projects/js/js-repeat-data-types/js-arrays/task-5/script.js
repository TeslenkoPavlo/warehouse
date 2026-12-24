'use strict';

/*
* метод toString() у масивів
* масиви мають власну реалізацію
* методу toString
* який повертає список елементів
* розділених комою
* наприклад,
* */
let arr = [1, 2, 3];
console.log( String(arr) ); // 1,2,3 (рядок)

/*
* у масивів немає ні Symbol.toPrimitive
* ні робочого valueOf - лише toString
*
*
* */
