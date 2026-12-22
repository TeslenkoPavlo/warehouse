'use strict';

/*
* parseInt parseFloat -> не суворе зчитування чисел із рядка
* звичайне перетворення через унарний + або Number()
* є суворим
* якщо рядок містить сторонні символи наприклад +'100px'
* результат буде NaN
* виняток пробіли на початку та в кінці бо вони ігноруються
*
* */

/*
* parseInt parseFloat вони читають число з початку рядка
* допоки можуть, а коли натрапляють на нечисловий символ
* зупиняються і повертають те що встигли зчитали
*
* parseInt(str) -> повертає ціле число parseInt('100px') -> 100
* parseInt('12.3') -> 12
* */
// console.log( parseInt('100px') ); // 100
// console.log( parseInt('12.3') ); // 12

/*
* parseFloat(str) -> повертає число з плаваючою крапкою
* parseFloat('12.5em') -> 12.5
* */
// console.log( parseFloat('12.5em') ); // 12.5

/*
* parseFloat('12.3.4') -> 12.3
* друга крапка зупиняє зчитування
* */
// console.log( parseFloat('12.3.4') ); // 12.3

/*
* якщо не вдалося прочитати жодної цифри на початку
* обидві функції повертають NaN
* */
/*console.log( parseInt('a123') ); // NaN
console.log( parseFloat('a123') ); // NaN*/

/*
* parseInt(str, radix) -> parseInt приймає необов'язковий другий аргумент
* radix (основа система числення від 2 до 36)
*
* це дозволяє перетворювати рядки із шістнадцяткових, двійкових
* та інших систем у звичайні числа
* parseInt('0xff', 16) -> 255
* */
/*console.log( parseInt('0xff', 16) ); // 255
// працює навіть без префікса 0x
console.log( parseInt('ff', 16) ); // 255

console.log( parseInt('2n9c', 36) ); // 123456*/

/*
* Math.random() -> повертає число від 0 до 1 (не включно)
*
* щоб отримати випадкове доброве число в діапазоні
* від min до max можна масштабувати результат так
* min + Math.random() * (max - min)
* */

/*
* повертають найбільше або найменше число
* з довільною кількістю переданих аргументів
* */
/*console.log(Math.max(3, 5, -10, 0, 1) ); // 5
console.log(Math.min(1, 2) ); // 1*/

/*
* зводить число n до степені power
* */
// console.log(Math.pow(2, 10));


/*----------------------------------------------*/

/*console.log( +'24px' ); // NaN
console.log( parseInt('24px') ); // 24
console.log( parseFloat('15.75rem') ); // 15.75
console.log( parseFloat('15.7.5') ); // 15.7
console.log( parseInt('px24') ); // NaN*/

/*
console.log( parseInt('1010', 2) ); // 10
console.log( parseInt('ff', 16) ); // 255
*/

/*console.log( Math.max(12, -5, 0, 48, 7) ); // 48
console.log( Math.min(12, -5, 0, 48, 7) ); // -5
console.log( Math.pow(3, 4) ); // 81*/

/*function randomRange(min, max) {
    return Math.floor(min + Math.random() * (max - min));
}

console.log( randomRange(10, 20) );
console.log( randomRange(10, 20) );
console.log( randomRange(10, 20) );*/
