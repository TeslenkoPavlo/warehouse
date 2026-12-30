'use strict';

/*// синтаксична помилка при дикларуванні двічі змінної
// SyntaxError
let a = ' ';
let a = ' ';*/

/*// звертання до неіснуючої змінної (помилка посилання)
// ReferenceError
console.log(a);*/

/*
// TypeError
let user = {};
user.xxx();*/

/*
* скрипт зупиняє виконання при отриманні помилки
* */

/*// не виводяться значення
console.log(a);
console.log('start');
console.log('end');*/

/*// виводиться лише start
console.log('start');
console.log(a);
console.log('end');*/

/*// start
// script.js:40 ReferenceError: a is not defined
//     at script.js:38:17
//  end
console.log('start');

try {
    console.log(a);
} catch (e) {
    // console.log(e);
    console.error(e);
}

console.log('end');*/

/*// start
// script.js:52 ReferenceError: a is not defined
//     at script.js:49:17
// script.js:54 finally block
// script.js:57 end
console.log('start');

try {
    console.log(a);
} catch (e) {
    // console.log(e);
    console.error(e);
} finally {
    console.log('finally block');
}

console.log('end');*/

/*// start
// script.js:67 try block
// script.js:72 finally block
// script.js:75 end
console.log('start');

try {
    console.log('try block');
} catch (e) {
    // console.log(e);
    console.error(e);
} finally {
    console.log('finally block');
}

console.log('end');*/

/*// 100 / 0 -> Infinity
function calc(a, b) {
    // try {
    //
    // } catch {
    //
    // }

    if (b === 0) {
        throw new Error('b is 0');
    }
    return a / b;
}

// script.js:84 Uncaught Error: b is 0
//     at calc (script.js:84:15)
//     at script.js:89:1
// calc	@	script.js:84
// (anonymous)	@	script.js:89
calc(10, 0);*/

/*
// try може існувати із finally
try {

} finally {

}*/

