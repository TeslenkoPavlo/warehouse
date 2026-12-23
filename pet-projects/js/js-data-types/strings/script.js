'use strict';

/*let single = 'single-quoted';
let double = "double-quoted";

let backticks = `backticks`;*/

/*function sum(a, b) {
    return a + b;
}

// 1 + 2 = 3
alert(`1 + 2 = ${sum(1, 2)}.`);*/

/*let guestList = `Guests:
    * Ivan
    * Petro
    * Marya
`;

// список гостей в кілька рядків
alert(guestList);*/

/*
* можна створити багаторядковий рядок
* використовуючи символ розрива рядка
* в одинарний або подвійних лапках
* */
/*let guestList = "Guest:\n * Ivan\n * Petro\n * Marya\n ";

alert(guestList);*/

// два рядки з використанням
// символу нового рядку
// let str1 = 'Hello\nWorld';

/*
* два рядки з використанням звичайного
* нового рядка та зворотних лапок
* */
/*let str2 = `Hello
World`;

alert(str1 == str2); // true*/

/*
* усі спеціальні символи починаються
* з зворотнього слешу
*його називають
* символом екранування
* */

// Зворотній слеш: \\
// alert(`Зворотній слеш: \\`);

// alert('ім\'я моє - Морж!');

// або можна
// ім'я моє - Морж!
// alert( `Ім'я моє - Морж!` );

/*
* \n це спец символ котрий також враховується
* при властивості довжини
* */
// alert( `Моє\n`.length ); // 4

/*
* length - властивість
* str.length - числове значення
* */

/*let str = 'Привіт';

// перший символ
alert( str[0] ); // П
alert( str.charAt[0] ); // undefined

// останній символ
alert( str[str.length - 1] ); // т
alert( str.at(-1) ); // т*/

/*let str = 'Привіт';

alert( str[-2] ); // undefined
alert( str.at(-2) ); // і*/

/*
* перебираємо по символьно
* рядок
* */
/*for (let char of 'Привіт') {
    alert(char);
}*/

// в джс не можна змінювати рядки
/*
* Uncaught TypeError:
* Cannot assign to read only property '0' of string 'Ой'
* */
/*let str = 'Ой';

str[0] = 'k';
alert( str[0] );*/

/*let str = 'Ой';

str = 'o' + str[1];

console.log(str);*/

/*// INTERFACE
console.log( 'Interface'.toUpperCase() );

// interface
console.log('Interface'.toLowerCase());

alert( 'Interface'[0].toLowerCase() ); // i*/

// let str = 'Віджет з ідентифікатором';
/*
* повертає позицію збіга в рядку
* */
// 0 тому що віджет було знайдено на початку
/*alert( str.indexOf('Віджет') );

// -1 збігів не знайдено пошук чутливий до регістрів
alert( str.indexOf('віджет') );

alert( str.indexOf("ід") ); // 1, підрядок "ід" знайдено на позиції 1 (..іджет з ідентифікатором)

*/

/*let str = 'Віджет з ідентифікатором';

alert( str.indexOf('ід', 2) ); // 9*/

/*let str = 'Хитрий, як лисиця, сильний, як Як';

let target = 'як'; // давайте знайдемо це

let pos = 0;
while (true) {
    let foundPos = str.indexOf(target, pos);
    if (foundPos == -1) break;

    alert( `Знайдено тут: ${foundPos}` );
    pos = foundPos + 1; // продовжуємо з наступної позиції
}*/

// аналогічний алгоритм

/*let str = "Хитрий, як лисиця, сильний, як Як";
let target = "як";

let pos = -1;
while ( (pos = str.indexOf(target, pos +1) ) != -1)  {
    alert(pos);
}*/

// str.lastIndexOf(substr, position)
// пошук починається від кінця рядка до початку
// збіги перераховані в зворотньому напрямку

/*
* Існує незручність з indexOf в умові if. Ми не можемо помістити його в if таким чином:
* */
/*let str = "Віджет з ідентифікатором";

if ( str.indexOf("Віджет") ) {
    alert('Є співпадіння'); // не працює
}*/

/*
* в прикладі вище алерт не працює тому що
* індексоф повертає нуль, а нуль в умові це фолс
* тому іф не працює
* */
// правильна версія

/*let str = "віджет з ідентифікатором";

if ( str.indexOf("Віджет") ) {
    alert('Є співпадіння');
}*/

/*
* Сучасніший метод str.includes(substr, pos)
* повертає true/false в залежності від того чи є
* substr в рядку str.
* */

/*alert('Віджет з ідентифікатором'.includes('Віджет')); // true

alert('Привіт'.includes('Бувай')); // false*/

/*
* Необовʼязковий другий аргумент
* pos – це позиція з якої почнеться пошук:
* */

/*alert( 'Віджет'.includes('ід') ); // true

// false починаючи з символу 3 немає ід
alert( 'Віджет'.includes('ід', 3) ); // false*/

/*
* Відповідно, методи str.startsWith та str.endsWith
* перевіряють, чи починається і
* чи закінчується рядок певним підрядком.
* */

// true тому що рядок починається з Від
/*alert( 'Віджет'.startsWith('Від') );

// true тому що віджет закінчується на жет
alert('Віджет'.endsWith('жет'));*/

/*let str = 'hello';
console.log( str.slice(0, 4) ); // hell від 0 до 4 не включно
console.log( str.slice(0, 1) ); // від 0 до 1 не включно 's'*/

/*
* якщо другий елемент відсутній тоді
* slice поверне всі символи починаючи з вказаного
* */
/*let str = "sometimes";
console.log( str.slice(2) ); // metimes*/

/*let str = 'sometimes';

// починаємо з 4-го символа справа,
// і закінчуємо на 1-му символі справа
console.log( str.slice(-4, -1) ); // ime*/

// let str = 'stringify';

// для substring ці два приклади однакові
/*console.log( str.substring(2, 6) ); // 'ring'
console.log( str.substring(6, 2) ); // 'ring'*/

// а не для slice
/*console.log( str.slice(2, 6) ); // ring
console.log( str.slice(6, 2) ); // '' empty string*/

// Повертає частину рядка з позиції start,
// із заданою довжиною length.

/*let str = "stringify";

// починаючи з позиції 2 отримуємо 4 символа
console.log( str.substr(2, 4) ); // ring*/

// Перший аргумент може бути відʼємним,
// щоб рахувати з кінця:

/*let str = "stringify";
alert( str.substr(-4, 2) ); // 'gi',
// починаючи з позиції 4 з кінця отримуєму 2 символа*/

// символи в маленькому регістрі завжди
// більші за великий регістр
// console.log( 'a' > 'Z' ); // true

// літери в різному регістрі мають різні коди
/*alert( "z".codePointAt(0) ); // 122
alert( "Z".codePointAt(0) ); // 90
alert( "z".codePointAt(0) ); // 122
alert( "z".codePointAt(0).toString(16) ); // 7a (якщо нам треба значення в шістнадцятковій системі числення)*/

/*console.log( 'z'.codePointAt(0) ); // 122

console.log( String.fromCodePoint(122) );*/

/*alert( String.fromCodePoint(90) ); // Z
alert( String.fromCodePoint(0x5a) ); //
Z (ми також можемо використовувати
шістнадцяткове значення як аргумент)*/

/*let str = '';

for (let i = 65; i <= 220; i++) {
    str += String.fromCodePoint(i);
}
alert( str );*/
// alert виведе:
// ABCDEFGHIJKLMNOPQRSTUVWXYZ[\]^_`abcdefghijklmnopqrstuvwxyz{|}~
// ¡¢£¤¥¦§¨©ª«¬­®¯°±²³´µ¶·¸¹º»¼½¾¿ÀÁÂÃÄÅÆÇÈÉÊËÌÍÎÏÐÑÒÓÔÕÖ×ØÙÚÛÜ

// alert( 'Österreich'.localeCompare('Zealand') );

/*function ucFirst(str) {
    if (!str) return str;

    return str[0].toUpperCase() + str.slice(1);
}

console.log(ucFirst(''));*/

/*function checkSpam(str) {
    let lowerStr = str.toLowerCase();

    return lowerStr.includes('viagra') || lowerStr.includes('xxx');
}

console.log( checkSpam('buy ViAgRA now') ); // true
console.log( checkSpam('free xxxxx') ); // true
console.log( checkSpam('innocent rabbit') ); // false*/

/*function truncate(str, maxlength) {
    if (str.length > maxlength) {
        str[str.maxlength + 1] += '.';
    }

    return str;
}*/

/*function truncate(str, maxLength) {
    if (str.length > maxLength) {
        return str.slice(0, maxLength - 1) + '...';
    }

    return str;
}

console.log( truncate('hello', 2) );*/

/*function extractCurrencyValue(str) {
    return +str.slice(1);
}

console.log( extractCurrencyValue('$120') === 120 );*/

/*console.log( 'z'.codePointAt(0) ); // 122
console.log( String.fromCodePoint(90) ); // Z*/

/*
function ucFirst(str) {
    return str.slice(0, 1).toUpperCase() + str.slice(1);
}
*/

/*function ucFirst(str) {
    if (!str) return str;

    return str[0].toUpperCase() + str.slice(1);
}*/

// console.log(ucFirst("василь") == "Василь");

/*function checkSpam(str) {
    if ( str.toLowerCase().includes('viagra') ) {
        return true;
    }

    if ( str.toUpperCase().includes('XXX') ) {
        return true;
    }

    return false;
}*/

/*function checkSpam(str) {
    let lowerStr = str.toLowerCase();

    return lowerStr.includes('viagra') || lowerStr.includes('xxx');
}

console.log(checkSpam('buy ViAgRA now') === true);
console.log(checkSpam('free xxxxx') === true);
console.log(checkSpam("innocent rabbit") === false);*/

/*function truncate(str, maxlength) {
    if (str.length > maxlength) {
        return str.slice(0, maxlength - 1) + '...';
    } else {
        return str;
    }
}

console.log( truncate('word word', 3) );
console.log( truncate("Що я хотів би розповісти на цю тему:", 20) == "Що я хотів би розпо…")
console.log( truncate("Всім привіт!", 20) == "Всім привіт!" );*/

/*function extractCurrencyValue(str) {
    // return parseInt( str.slice(1) );
    return +str.slice(1);
}

console.log( extractCurrencyValue('$120') === 120 );*/
