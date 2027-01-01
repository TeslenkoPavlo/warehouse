'use strict';

/*let john = { name: 'Ivan' };

// об'єкт можна отримати, john -> це посилання на нього

// перезаписуємо його
john = null;

// об'єкт буде видалено з пам'яті*/

/*let john = { name: 'Ivan' };

let array = [ john ];

john = null;

// об'єкт на який раніше посилався зміна john зберігається всередині масиву
// тому він не буде видалений збирачем сміття
// ми можемо отримати його як array[0]
console.log( array[0] );*/

/*
let john = { name: 'Ivan' };

let map = new Map();
map.set(john, '...');

john = null;

// john зберігається всередині map
// отримаємо його використовуючи map.keys()
// for (const item of map.keys()) {
//     console.log(item);
// }
*/

/*let weakMap = new WeakMap();

let obj = {};

weakMap.set(obj, ';ok');

// помилка тому що ключ повинен бути об'єктом
weakMap.set('test', 'oy');*/

/*let john = { name: 'Ivan' };

let weakMap = new WeakMap();
weakMap.set(john, '...');

john = null;

// john видалено з пам'яті*/

/*
* weakMap потрібен поки існує об'єкт в чужому коді або в бібліотеці
* */

/*let john = {name: 'name'};
let weakMap = new WeakMap();
// якщо об'єкт зникне то секретні документи автоматично будуть знищені
weakMap.set(john, 'secret documents');*/

/*
// visitsCount.js
let visitsCountMap = new Map();
// мапа: користувач => кількість відвідувань

// збільшити кількість відвідувань
function countUser(user) {
    let count = visitsCountMap.get(user) || 0;
    visitsCountMap.set(user, count + 1);
}

// main.js
let john = { name: 'Ivan' };

countUser(john);

john = null;

// john залишається в пам'яті оскільки це мар
*/

/*let visitsCountMap = new WeakMap();
// weakmap: користувач => кількість відвідувань

// збільшити кількість відвідувань
function countUser(user) {
    let count = visitsCountMap.get(user) || 0;
    visitsCountMap.set(user, count + 1);
}

// тепер користувач буде видалятися */

/*
* можемо використовувати мар для кешування результату виклику функції
* щоб повторні виклики на тому ж об'єкті могли повторно
* використовувати його
* */

/*// cache.js
let cache = new Map();

// обчислити та запам'ятати результат
function process(obj) {
    if (!cache.has(obj)) {
        let result = /!*розрахунки результату для*!/ obj;

        cache.set(obj, result);
        return result;
    }

    return cache.get(obj);
}

// тепер ми використаємо process в іншому файлі

// main.js
let obj = {/!*скажімо у нас є об'єкт*!/};

let result1 = process(obj); // розраховано

// ... пізніше з іншого місця в коді...
// запам'ятований результат взятий з кешу
let result2 = process(obj);

// ...пізніше коли об'єкт вже не потрібен
obj = null;

// об'єкт досі в кеші і займає пам'ять
console.log(cache.size); // 1*/

/*let cache = new WeakMap();

function process(obj) {
    if (!cache.has(obj)) {
        let result = /!*розрахувати результати для*!/ obj;

        cache.set(obj, result);
        return result;
    }

    return cache.get(obj);
}

// main.js
let obj = {/!*якийсь об'єкт*!/};

let result1 = process(obj);
let result2 = process(obj);

// ... пізніше коли об'єкт коли він більше не потрібен
obj = null;*/

/*
* не можна отримати cache.size тому що це weakmap
* але це 0 або незабаром буде 0
* коли obj видалиться збирачем сміттям
* кешовані дані будуть вилучені також
* */

/*
* WeakSet поводиться аналогічно:
* це аналог Set, але ми можемо додати лише об'єкти
* до WeakSet (не примітиви)
* об'єкт існує в наборі, коли він доступний з де-небудь ще.
* так само як Set він підтримує add, has, delete, але не підтримує size
* keys() та ітерацію
* */

/*
* будучи слабким, він також служить зберігання додаткових даних.
* але не для довільних даних. а для фактів так чи ні
* */

/*let visitedSet = new WeakSet();

let john = { name: 'Ivan' };
let pete = { name: 'pete' };
let mary = { name: 'mary' };

visitedSet.add(john); // Ivan
visitedSet.add(pete); // pete
visitedSet.add(john); // Ivan

// visitedSet має зараз 2-ох користувачів

// чи відвідував іван
console.log( visitedSet.has(john) ); // true

// чи відвідувала марія
console.log( visitedSet.has(mary) ); // false

john = null;
// visitedSet буде очищено автоматично*/

/*let messages = [
    {text: "Привіт", from: "Іван"},
    {text: "Як справи?", from: "Іван"},
    {text: "До зустрічі", from: "Аліса"}
];

let readMessages = new WeakSet();

// були прочитані два повідомлення
readMessages.add(messages[0]);
readMessages.add(messages[1]);
// readMessage має два елементи

// ... давайте знову прочитаємо перше повідомлення
readMessages.add(messages[0]);
// readMessages все ще має два унікальних елементи

// чи було messages[0] прочитано?
console.log('Прочитано повідомлення 0: ' + readMessages.has(messages[0])); // true

messages.shift();
// зараз readMessages має 1 елемент (з технічної точки зору пам'ять може бути очищена пізніше)*/

/*let messages = [
    {text: "Привіт", from: "Іван"},
    {text: "Як справи?", from: "Іван"},
    {text: "До зустрічі", from: "Аліса"}
];

let readMap = new WeakMap();

readMap.set( messages[0], new Date(2017, 1, 1) );

console.log(readMap);*/
