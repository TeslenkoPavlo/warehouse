'use strict';

/*
* посимвольній перебір через for..of
* щоб пройтися по кожному символу рядка
* по черзі (від першого до останнього)
* зручно використовувати цикл for..of
* */
/*
for (let char of 'Hello') {
    console.log(char); // по черзі виведе кожен символ
}
*/

/*
* у js рядки незмінні
* неможливо замінити один символ усередині вже існуючого
* рядка
* */
/*let str = 'oy';
str[0] = 'b'; // так не можна робити
console.log(str);*/

/*
* щоб отримати змінений текст, потрібно
* створити новий рядок
* на основі старого
* та записати його в ту саму змінну
* */
/*
let str = 'Ой';
str = 'о' + str[1];

console.log(str);
*/

/*
* зміна регістру: toLowerCase() та toUpperCase()
* ці методи повертають новий рядок, де всі
* літери переведено у нижній або верхній регістр
* */
/*// INTERFACE
console.log('Interface'.toUpperCase());

// interface
console.log('Interface'.toLowerCase());

let str = 'hello';

console.log( str[0].toUpperCase() ); // H*/

let pet = 'Cat';

// Uncaught TypeError: Cannot assign to read only
// property '0' of string 'Cat' at
// pet[0] = 'k';

pet = 'c' + pet[1] + pet[2];

console.log(pet);

console.log( 'JavaScript'.toUpperCase() );
console.log( 'FRONTEND'.toLowerCase() );

let word = 'пРиВІТ';

console.log( word[0].toUpperCase() );
console.log( word[1].toLowerCase() );


let title = 'code';

let loudTitle = '';
for (let char of title) {
    loudTitle += char.toUpperCase();
}
console.log(loudTitle);
