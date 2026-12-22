'use strict';

// let billion = 1000000000;

/*
* js ігнорує _
* синтаксичний цукор покращення
* читабельності коду
* */
// let billion = 1_000_000_000;

// 1 млрд це 1 та 9 нулів
/*let billion = 1e9;

// 7.3 мільярда
alert( 7.3e9 );*/

/*
* іншими словами е помножує число на 1
* із заданим числом нулів
* */

// e3 означає *1000
// 1e3 === 1 * 1000;

// e6 * означає *1000000
// 1.23e6 === 1.23 * 1000000

// 1 мікросекунда
// let mcs = 0.000001;

// 6 нулів зліва від 1
// let mcs = 1e-6;

// -3 ділиться на 1 із 3 нулями
/*1e-3 === 1 / 1000; // 0.001;

// -6 ділиться на 1 з 6 нулями
1.23e-6 === 1.23 / 1000000;

// -2 ділиться на 1 з 2 нулями
1234e-2 === 1234 / 100;*/

/*
* шістнадцяткові числа
* використовуються в джс для представлення кольорів
* */

/*alert( 0xff ); // 255
alert( 0xFF ); // 255 (теж саме, регістр немає значення)*/

/*
* двійкові та вісімкові системи числення рідко
* використовуються в джс,
* але можна використати за допомогою префіксів
* 0b 0o
* */
// двійкова форма 255
/*let a = 0b11111111;

// вісімкова форма 255
let b = 0o377;

// true тому що це однакове число
// з обох сторін
alert( a == b );*/

// num.toString(base)
/*
* повертає num у вигляді рядка,
* в якому вказане в це ж число,
* але в системі числення із заданим
* base
* */

/*let num = 255;

// ff
alert( num.toString(16) );

// 11111111
alert( num.toString(2) );*/

// base може бути від 2 до 36
// за замовчуванням це 10

/*
* округлення
*
* округлює вниз
* math.floor -
* 3.1 стає 3, -1.1 стає -2
*
* math.ceil
* округляє вверх: 3.1 стає 4, -1.1 стає -1
*
* math.round
* округляє до найближчого цілого числа
*  3.1 стає 3
* 3.6 стає 4
* 3.5 стає 4
*
* math.trunc (не підтримуються в Internet Explorer)
* видаляє все після крапки без округлення
* 3.1 стає 3
* -1.1 стає -1
* */

/*
* ми маємо 1.2345 треба отримати 1.23
* */
// let num = 1.23456;
// 1.23456 -> 123.456 -> 123 -> 1.23
// alert( Math.round(num * 100) / 100);

/*
* toFixed(n) округляє число до n цифр
* після точки та повертає рядкове представлення
* результату
* */
/*let num = 12.34;
alert( num.toFixed(1) ); // '12.3'*/

/*
* це округлює до найближчого числа подібно до Math.round
* */
/*let num = 12.36;
alert( num.toFixed(1) ); // '12.4'*/

/*
* toFixed повертає рядок
* і в кінці можуть додаватися нулі якщо десяткова частина
* коротша ніж потрібно
* */
/*let num = 12.34;
// додані нулі, щоб зробити рівно 5 цифр
alert( num.toFixed(5) ); // '12.34000'*/

/*
* числа в джс представленні в 64 бітному форматі
* якщо число виходить за рамки 64 біт
* то повертає Infinity
* */
// alert( 1e500 ); // Infinity

// alert( 0.1 + 0.2 == 0.3 ); // false

// alert( 0.1 + 0.2 ); // 0.30000000000000004

// alert( 0.1.toFixed(20) ); // 0.10000000000000000555

/*let sum = 0.1 + 0.2;
alert( +sum.toFixed(2) ); // '0.30'*/

// alert( (0.1 * 10 + 0.2 * 10) / 100 ); // 0.3
// alert( (0.28 * 100 + 0.14 * 100) / 100); // 0.4200000000000001

// Привіт! Я число, що збільшується само по собі
// alert( 9999999999999999 ); // покаже 10000000000000000

// isNaN(value) перевіряє чи значення true
/*alert( isNaN(NaN) ); // true
alert( isNaN('str') ); // true*/

/*
* значення NaN унікальне воно не дорівнює нічому
* навіть самому собі
* */
// alert(NaN === NaN); // false

/*
* isFinite(value) перетворює аргумент в число
* і повертає true якщо це звичайне число
* або false якщо NaN/Infinity/-Infinity
* */
/*alert( isFinite('15') ); // true
alert( isFinite('str') ); // false, is NaN
alert( isFinite(Infinity) ); // false, is Infinity*/

/*let num = +prompt('Enter a number', '');

// true, якщо ви не видите Infinity, -Infinity, NaN
alert( isFinite(num) );*/

/*
* повертає тру якщо тип належить до намбер
* і має значення NaN
* у будь-якому іншому випадку повертає false
* */
/*alert( Number.isNaN(NaN) ); // true
alert( Number.isNaN('strt' / 3) ); // true*/

// false тому що це рядок а не число
// alert( Number.isNaN('str') );

/*
* true оскільки функція перетворю рядок на число
* та повертає NaN
* */
// alert( isNaN('tsr') );

/*
* функція повертає true якщо аргумент належить
* до типу числа і не є NaN/Infinity/-Infinity
* в інших випадках повертає хибу
* */
/*
alert( Number.isFinite(123) ); // true
alert( Number.isFinite(Infinity) ); // false
alert( Number.isFinite(2 / 0) ); // false
*/

// false тому що це рядок а не число
/*alert( Number.isFinite('123') );

// true тому що функція перетворює рядок на число
alert( isFinite('123') );*/

/*
* аналог ===
* */
/*alert( Object.is(NaN, NaN) ); // true
alert( Object.is(0, -0) ); // false*/

/*
* parseInt parseFloat повертають число без символів
* */

/*alert( parseInt('100px') ); // 100
alert( parseFloat('12.5em') ); // 12.5*/

// 12 тільки частина цілого числа
/*alert( parseInt('12.3') );

// 12.3 друга крапка зупиняє зчитування
alert( parseFloat('12.3.4') );*/

/*
* якщо не вдалося розпарсити то повертає NaN
* перший символ зупиняє процес
* */
// alert( parseInt('a123') ); // NaN

/*
* parseInt може вказати основу системи числення
* */
/*alert( parseInt('0xff', 16) ); // 255
alert( parseInt('ff', 16) ); // 255*/

// alert( parseInt('2n9c', 36) ); // 123456

// Math.random() повертає випадкове число від 0 до 1, але не 1
// alert( Math.random() );

/*
* Math.max(a, b, c...) / Math.min(a, b, c...)
* повертає найбільше найменьше число
* з довільною кількістю аргументів
* */
// alert( Math.max(3, 5, -10, 0, 1) ); // 5

// alert( Math.min(1, 2) ); // 1

/*
* Math.pow(n, power)
* повертає n зведене у ступінь power
* */
// alert( Math.pow(2, 3) ); // 8

/*let num_1 = +prompt('1', '');
let num_2 = +prompt('2', '');
let sum = num_1 + num_2;

alert( +sum.toFixed(2) );*/

/*let a = +prompt("Перше число?", "");
let b = +prompt("Друге число?", "");

alert( a + b );*/


// alert( 1.35.toFixed(1) ); // 1.4

// alert( 6.35.toFixed(1) ); // 6.3

// 6.34999999999999964473
// alert( 6.35.toFixed(20) );

// 1.35000000000000008882
// alert( 1.35.toFixed(20) );

/*
* щоб виправити помилку з округленням
* треба наблизити його до цілого числа
* округлення
* */
// 63.50000000000000000000
// alert( (6.35 * 10).toFixed(20) );
// alert( Math.round(6.35 * 10) / 10 ); // 6.35 -> 63.5 -> 64(округлене) -> 6.4

/*function readNumber() {
    let num = prompt('number', '');

    if (num == '' || num == null) {
        return null;
    }

    while ( !isFinite(num) ) {
        num = prompt('number', '');
    }

    return +num;
}*/

/*function readNumber() {
    let num;

    do {
        num = prompt('Write number:', 0);
    } while ( !isFinite(num) );

    if (num === '' || num === null) return null;

    return +num;
}

readNumber();

alert(`Read: ${readNumber()}`);*/

// let i = 0;
// while (i != 10) {
//     i += 0.2;
// }

// 0.20000000000000001110
// console.log( 0.2.toFixed(20) );

/*let i = 0;
while (i < 11) {
    i += 0.2;
    if (i > 9.8 && i < 10.2) alert( i );
}*/

/*
* значення не буде дорівнювати 10 тому що
* дроби не точні із самого початку
* */

/*function random(min, max) {
    return min + Math.random() * (max - min);
}

alert( random(1, 5) );*/

/*
function randomInteger(min, max) {
    // тепер rand від (min-0.5) до (max+0.5)
    let rand = min - 0.5 + Math.random() * (max - min + 1);
    return Math.round(rand);
}

alert( randomInteger(1, 3) );*/





















/*------------------------------------------------*/

/*function sumNumbers(num1, num2) {
    if ( !Number.isFinite(num1) || !Number.isFinite(num2) ) {
        return 'введіть число';
    }

    return num1 + num2;
}

console.log( sumNumbers(1, '2') );
console.log( sumNumbers('1', '2') );
console.log( sumNumbers(1, 2) );
console.log( sumNumbers('fdf', 2) );
console.log( sumNumbers('fdf', 'fdf') );
console.log( sumNumbers(1, 'fdf') );*/

/*function numNumbers() {
    let num1 = +prompt('number 1: ');
    let num2 = +prompt('number 2: ');

    return num1 + num2;
}

console.log(numNumbers());*/

// console.log( 6.35.toFixed(1) == 6.3 ); // true
/*
alert( 1.35.toFixed(1) ); // 1.4

alert( 6.35.toFixed(1) ); // 6.3*/
/*
* в пам'яті числа зберігаються в двійковий код
* і останній біт округлюється
* */
// 6.349999999999999644728632119950
/*console.log( 6.35.toFixed(30) );

console.log( Math.round(6.35 * 10) / 10 ); // 6.4*/

/*function readNumber() {
    let num;

    while (isNaN(num)) {
        num = prompt('number: ');

        if (num === '' || num === null) {
            return null;
        }
    }

    return +num;
}*/

/*function readNumber() {
    let num;

    do {
        num = prompt('number: ');

        if (num === null || num.trim() === '') {
            return null;
        }
    } while (!isFinite(num));

    return +num;
}

console.log( readNumber() );*/

/*let i = 0;
while( i != 10) {
    i += 0.2;
}*/

/*
* цикл буде нескінченим тому що дріб 0.2
* трохи більший і тому сума 0.2 не буде
* дорівнювати 10 ніколи
* */
// 0.200000000000000011102230246252
// console.log( 0.2.toFixed(30) );

/*
* рішення
* */

/*let i = 0;
while (i !== 100) {
    i += 2;
}
console.log( i / 10);*/

/*let i = 0;
while (Math.floor( (i * 10) / 10 ) !== 10) {
    i += 0.2;
}
console.log(i);*/

/*let i = 0;
while (i < 11) {
    i += 0.2;
    if (i > 9.8 && i < 10.2) alert(i);
}*/

/*
* якщо помножити випадкове число від 0...1 на max-min, то інтервал можливих
* значень збільшується від 0..1 до 0..max-min
*
* тепер якщо ми додамо min, можливий інтервал стає від min до max
*
* */
/*function random(min, max) {
    return min + Math.random() * (max - min);
}

console.log( random(1, 5) );*/

/*function randomInteger(min, max) {
    return Math.floor(min + Math.random() * (max + 1 - min) );
}

console.log( randomInteger(1, 5) );*/
