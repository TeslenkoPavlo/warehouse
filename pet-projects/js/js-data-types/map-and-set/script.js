'use strict';

/*
* Map це колекція ключ значення, як в об'єкта, але основна відмінність в тому, що
* мар дозволяє мати ключі будь-якого типу
* */
/*
* методи та властивості:
* new Map() -> створює колекцію
* map.set(key, value) -> зберігає значення value за ключем key
* map.get(key) -> повертає значення за ключем, поверне undefined
* якщо key немає в колекції
* map.has(key) -> повертає true якщо key існую в колекції інакше false
* map.delete(key) -> видаляє елемент (пару ключ значення) за ключем
* map.clear() -> видаляє всі елементи колекції
* map.size -> повертає поточну кількість елементів.
* */

/*let map = new Map();

map.set('1', 'str1'); // рядок як ключ
map.set(1, 'num1'); // число як ключ
map.set(true, 'bool1'); // булеве значення як ключ

console.log( map.get(1) ); // num1
console.log( map.get('1') ); // str1

console.log( map.size ); // 3*/

/*
* map[key] не є правильним методом використання Map
*
* хоча map[key] також працює, але такий спосіб присвоєння map[key] = 2,
* використовує колекцію як звичайний JavaScript об'єкт, тобто накладає
* відповідні обмеження (тільки типи рядки та символи як ключі та інше)
*
* таким чином ми повинні використовувати map методами:
* set, get і т.д.
* */

/*let ivan = { name: 'Ivan' };

// зберігаємо кількість відвідувань для кожного користувача
let visitsCountMap = new Map();

// об'єкт іван це ключ для значення в колекції Мар
visitsCountMap.set(ivan, 123);

console.log( visitsCountMap.get(ivan) ); // 123*/

/*let ivan = { name: 'Ivan' };
let bohdan = { name: 'Bohdan' };

let visitsCountObj = {};

visitsCountObj[bohdan] = 234;

// використовуємо об'єкт іван як ключ, об'єкт богдан буде перезаписаний
visitsCountObj[ivan] = 123;

// ось так було записано
console.log( visitsCountObj["[object Object]"] ); // 123*/

/*
* visitsCountObj -> це об'єкт, він конвертує всі ключі типу Object,
* (такі як ivan i bohdan) до рядка "[object Object]"
* */

/*
* об'єкт Map використовує алгоритм SameValueZero.
* Це майже так ж порівняння, що і ===, але з тією різницею, що
* NaN вважається рівним NaN. таким чином,
* NaN може бути використаний як ключ
*
* */

/*let map = new Map();

map.set(NaN, Infinity);

console.log( map.get(NaN) );*/

/*
* кожен виклик map.set повертає об'єкт map, таким чином, ми можемо об'єднати
* виклики в ланцюжок,
*
* */
/*let map = new Map();

map.set('1', 'str1').set(1, 'num1').set(true, 'bool1');

console.log( map.get('1') );
console.log( map.get(1) );
console.log( map.get(true) );*/

/*
* map.keys() -> повертає об'єкт-ітератор для ключів,
* map.values() -> повертає об'єкт ітератор для значень,
* map.entries() -> повертає об'єкт-ітератор зі значення виду
* ключ-значення цей варіант типово використовується з циклом for..of
* */

/*let recipeMap = new Map([
    ['cucumber', 500],
    ['tomato', 350],
    ['onion', 50]
]);

// .keys() -> тільки ключі
// for (let vegetables of recipeMap.keys()) {
//     console.log(vegetables);
// }

// .values() -> тільки значення
// for (let amount of recipeMap.values()) {
//     console.log(amount);
// }

// перебір елементів у форматі [ключ, значення]
// for (let entry of recipeMap) {
//     console.log( entry );
// }

// аналогічно минулому
// for (let entry of recipeMap.entries()) {
//     console.log(entry);
// }*/

/*
* на відміну від звичайних об'єктів Object,
* в Map перебір відбувається в тому порядку,
* в якому відбувалось додавання елементів
* */

// виконуємо функцію для кожної пари ключ значення
/*recipeMap.forEach( (value, key, map) => {
    console.log(`${key}: ${value}`);
});*/

// масив пар ключ-значення
/*let map = new Map([
    ['1',  'str1'],
    [1,    'num1'],
    [true, 'bool1']
]);

console.log( map.get('1') ); // str1*/

/*
let obj = {
    name: 'Ivan',
    age: 30
};

// перетворює об'єкт на map
// повертає масив ключ-значення: [ ["name", "Іван"], ["age", 30] ]
let map = new Map(Object.entries(obj));

console.log( map.get('name') ); // Ivan
*/

/*
* трансформує масив пар ключ значень в об'єкт.
* */
/*let prices = Object.fromEntries([
    ['banana', 1],
    ['orange', 2],
    ['apple', 4]
]);

console.log(prices);

console.log(prices.orange); // 2*/

/*let map = new Map();
map.set('banana', 1);
map.set('orange', 2);
map.set('apple', 4);

// робимо простий об'єкт
let obj = Object.fromEntries(map.entries());

console.log(obj.orange); // 2*/

/*
* new Set([iterable]) -> створює Set, якщо аргументом
* виступає об'єкт-ітератор, тоді значення копіюється в Set
* set.add(value) -> додає нове значення до Set, повертає Set
* set.delete(value) -> видаляє значення з Set, повертає true,
* якщо value наявне в множині значень, на момент виклику методі інакше false
* set.has(value) -> повертає true, якщо value присутнє в множинні Set, інакше false
* set.clear() -> видаляє всі значення множини Set.
* set.size -> повертає кількість елементів в множині.
* */

/*let set = new Set();

let ivan = { name: 'Ivan' };
let petro = { name: 'Petro' };
let maria = { name: 'maria' };

// підраховуємо гостей деякі приходять декілька разів
set.add(ivan);
set.add(petro);
set.add(maria);
set.add(ivan);
set.add(maria);

// set зберігає тільки 3 унікальні значення
console.log( set.size ); // 3

for (const user of set) {
    console.log(user.name); // "Іван" (тоді "Петро" і "Марія")
}*/

/*let set = new Set(['orange', 'apple', 'banana']);

// for (const value of set) console.log(value);

/!*set.forEach((value, valueAgain) => {
    console.log(value);
});*!/

// повертає об'єкт ітератор для значень
console.log( set.keys() );

// аналогічно до set.keys() для сумісності Map
console.log( set.values() );

// повертає об'єкт-ітератор для пар виду [значення, значення]
// присутній для сумісності з Map
console.log( set.entries() );*/

/*function unique(arr) {
    return Array.from(new Set(arr));
}

let values = ["Hare", "Krishna", "Hare", "Krishna",
    "Krishna", "Krishna", "Hare", "Hare", ":-O"];

console.log( unique(values) );*/

/*function aclean(arr) {
    let map = new Map();

    for (let word of arr) {
        let sorted = word.toLowerCase().split(' ').sort().join(' ');
        map.set(sorted, word);
    }

    return Array.from(map.values());
}

let arr = ["nap", "teachers", "cheaters", "PAN", "ear", "era", "hectares"];

console.log( aclean(arr) );*/

/*let map = new Map();

map.set("name", "John");

let keys = Array.from(map.keys());

// Помилка: keys.push -- це не функція
keys.push("more");

console.log(keys);*/
