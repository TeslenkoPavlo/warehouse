'use strict';

/*
* до типу число належать
* NaN Infinity, -Infinity
* */
/*
* isNaN(value) -> спочатку перетворює свій аргумент на число
* і перевіряє потім чи не вийшло NaN
* */
/*console.log( isNaN(NaN) ); // true
// тому що рядок це не число
console.log( isNaN('str') ); // true*/
/*
* значення NaN не дорівнює нічому навіть самому собі
* */
// console.log(NaN === NaN); // false



/*
* isFinite(value) -> перетворює аргумент на число
* і повертає true якщо це звичайне число
* або false
* якщо це NaN, Infinity, -Infinity
* */

/*// рядок перетворився на число
console.log( isFinite('15') ); // true

console.log( isFinite('str') ); // false NaN
console.log( isFinite(Infinity) ); // false

// тому що порожній рядок чи з пробілами це нуль
console.log( isFinite('') ); // true*/

/*
* Number.isNaN(value) та Number.isFinite(value)
* перевіряють чи належить значення до типу намбер
*
* Number.isFinite(value) -> true тоді коли value має тип number
* і не є NaN/Infinity/-Infinity
* */
/*// false тому що рядок не тип число
console.log( Number.isFinite('123') ); // false

// тут автоматично перетворює рядок на число
console.log( isFinite('2') ); // true*/

/*
* Number.isNaN(value) -> перевіряє чи аргумент є типом число і чи значення NaN
* */
/*// строка це не NaN
console.log( Number.isNaN('str') ); // false

// true тому що строка перетворюється на число і стає NaN
console.log( isNaN('str') ); // true*/

/*
* Object.is(a, b) -> a === b
*
* цей метод порівнює значення як суворе порівняння
* але надійніше
*
* */
/*console.log( Object.is(NaN, NaN) ); // true
console.log( NaN === NaN ); // false

console.log( Object.is(0, -0) ); // false
console.log(0 === -0); // true*/





/*console.log( isNaN('hello') ); // true
console.log( Number.isNaN('hello') ); // false*/

/*console.log( isFinite('42') ); // true
console.log( Number.isFinite('42') ); // false*/

/*console.log( isFinite('   ') ); // true
console.log( Number.isFinite('   ') ); // false*/

/*console.log(NaN === NaN); // false
console.log( Object.is(NaN, NaN) ); // true*/

/*console.log( 0 === -0 ); // true
console.log( Object.is(0, -0) ); // false*/

/*
* NaN не дорівнює нічому навіть самому собі
* */

/*
* isFinite(val) -> перетворює значення на число і перевіряє чи воно не NaN, Infinity, -Infinity
* Number.isFinite(val) -> перевіряє чи значення тип намбер і чи воно не NaN, Infinity, -Infinity
* */

/*function isValidScore(value) {
    return Number.isFinite(value);
}

console.log( isValidScore(85) ); // true
console.log( isValidScore('85') ); // false
console.log( isValidScore(NaN) ); // false
console.log( isValidScore(Infinity) ); // false
console.log( isValidScore('') ); // false
console.log( isValidScore(0) ); // true*/

/*console.log( Object.is(NaN, NaN) ); // true
console.log( NaN === NaN ); // false

console.log( 0 === -0 ); // true
console.log( Object.is(0, -0) ); // false*/
/*
* для -0 виділено 1 біт під знак
* */
