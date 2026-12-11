'use strict';

/*let arr = ['I', 'go', 'home'];

delete arr[1];

console.log( arr[1] );

// тепер arr = ["I",  , "home"];
console.log( arr.length ); // 3*/

/*let arr = ['I', 'study', 'JavaScript'];

// з індексу 1 видалимо перший елемент
arr.splice(1, 1);

console.log(arr); // ["I", "JavaScript"]*/

/*let arr = ['I', 'study', 'JavaScript', 'right', 'now'];

// видалимо 3 перших елемента і замінимо їх іншими
arr.splice(0, 3, 'Let`s', 'dance');

console.log( arr );*/

/*let arr = [
    'I',
    'study',
    'JavaScript',
    'right',
    'now'
];

// видалимо 2 перших елементів
let removed = arr.splice(0, 2);

// масив видалених елементів
console.log( removed );*/

/*let arr = [
    'I',
    'study',
    'JavaScript'
];

// починаючи з індекса 2
// видаляємо 0 елементів
// ваставити "complex" та "language"
arr.splice(2, 0,
    'complex', 'language');

// "I", "study", "complex", "language", "JavaScript"
console.log( arr );*/

/*let arr = [1, 2, 5];

// починаючи з індексу -1 (перед останнім елементом)
// видалимо 0 елементів,
// вставимо значення 3 та 4
arr.splice(-1, 0, 3, 4);

console.log( arr );*/

/*let arr = [
    't',
    'e',
    's',
    't'
];

console.log( arr.slice(1, 3) ); // e, s

console.log( arr.slice(-2) ); // s, t*/

// для створення саме копії масиву:
/*let arr = ['array'];

let copy_arr = arr.slice();

copy_arr.push('1');

console.log(arr);
console.log(copy_arr);*/

/*let arr = [1, 2];

// створимо масив з: arr і [3,4]
console.log( arr.concat([3, 4]) ); // 1, 2, 3, 4

// створимо масив з: arr, [3,4] і [5,6]
// 1, 2, 3, 4, 5, 6
console.log( arr.concat([3, 4], [5, 6]) );

// створимо масив з: arr і [3,4], також
// добавимо значення 5 і 6
// 1,2,3,4,5,6
console.log( arr.concat([3, 4], 5, 6) );*/

/*let arr = [1, 2];

let arrayLike = {
    0: 'something',
    length: 1
};

console.log( arr.concat(arrayLike) ); // 1,2,[object Object]*/

/*
* якщо об'єкт має властивість Symbol.isConcatSpreadable
* то він обробляється concat як масив замість об'єкта
* додаються числові властивості
* для коректності роботи потрібно числові властивості
* length
* */
/*let arr = [1, 2];

let arrayLike = {
    0: 'something',
    1: 'else',
    [Symbol.isConcatSpreadable]: true,
    length: 2
};

// 1,2,something,else
console.log( arr.concat(arrayLike) );*/

/*
* метод .forEach дозволяє запускати функцію
* для кожного елемента масиву
* */
// для кожного елементу масиву запускається alert()

// ['Bilbo', 'Gandalf', 'Nazgul'].forEach(alert);

/*['Bilbo', 'Gandalf', 'Nazgul'].forEach( (item, index, array) => {
    console.log(`${item} має позицію ${index} в масиві ${array}`);
    }

)*/
/*
let arr = [1, 0, false];

console.log( arr.indexOf(0) ); // 1
console.log( arr.indexOf(false) ); // 2
console.log( arr.indexOf(null) ); // -1

console.log( arr.includes(1) ); // true*/


/*let fruits = ['Apple', 'Orange', 'Apple'];

console.log( fruits.indexOf('Apple') ); // 0 (перший Apple)
console.log( fruits.lastIndexOf('Apple') ); // 2 (останній Apple)*/
/*
const arr = [NaN];

// -1 (повинен бути 0, але === перевірка на рівність не працює з NaN)
console.log( arr.indexOf(NaN) );

console.log( arr.includes(NaN) ); // true*/

/*let users = [
    {id: 1, name: 'John'},
    {id: 2, name: 'Pete'},
    {id: 3, name: 'Mary'}
];

let user = users.find(item => item.id == 1);

console.log(user.name); // John*/

/*let users = [
    {id: 1, name: 'John'},
    {id: 2, name: 'Pete'},
    {id: 3, name: 'Mary'},
    {id: 4, name: 'John'}
];

// Знайдемо індекс першого John
console.log( users.findIndex(user => user.name == 'John') ); // 0

// Знайдемо індекс останнього John
console.log( users.findLastIndex(user => user.name == 'John') ); // 3*/

/*
let users = [
    {id: 1, name: 'John'},
    {id: 2, name: 'Pete'},
    {id: 3, name: 'Mary'},
];

let someUsers = users.filter(item => item.id < 3);

console.log (someUsers.length); // 2
*/

// перетворюємо кожен елемент на його довжину
/*let lengths = ['some', 'times', 'new'].map(item => item.length);

console.log(lengths);*/

/*let arr = [1, 2, 15];

arr.sort();

// такий порядок тому що значення масиву сортуються як рядки
// для порівняння рядків використовуються лексографічний порядок
console.log( arr ); // 1 , 15, 2*/

/*
* щоб використовувати наш власний порядок сортування треба
* надати аргумент функцію для arr.sort()
* */

/*
function compareNumeric(a, b) {
    if (a > b) return 1; // якщо перше значення більше за друге
    if (a == b) return 0; // якщо значення рівні
    if (a < b) return -1; // якщо перше значення меньше за друге
}

let arr = [15, 1, 2];

arr.sort(compareNumeric);

console.log(arr); // 1,2,15
*/

/*[1, -2, 15, 2, 0, 8].sort(function(a, b) {
    console.log( a + ' <> ' + b );
    return a - b;
});*/

/*
let arr = [ 1, 15, 2 ];

arr.sort(function(a, b) { return a - b; });

arr.sort( (a, b) => a - b );
console.log(arr); // 1, 2, 15*/

/*let countries = ['Österreich', 'Andorra', 'Vietnam'];

// Andorra, Vietnam, Österreich (не правильно)
console.log( countries.sort( (a, b) => a > b ? 1 : -1) );

// Andorra,Österreich,Vietnam (правильно!)
console.log( countries.sort( (a, b) => a.localeCompare(b) ) );*/

/*
* метод reverse змінює порядок елементів на зворотній в масиві
* */
/*
let arr = [1, 2, 3, 4, 5];
arr.reverse();

// 5,4,3,2,1
console.log( arr );
*/

/*let names = 'Вася, Петя, Маша';

// розділити рядок на елемента масива
let arr = names.split(', ');

for (let name of arr) {
    // A message to Вася. і тд
    console.log(`A message to ${name}.`);
}*/

// другий аргумент це ліміт масиву
/*let arr = 'Вася, Петя, Маша, Іван'.split(', ', 2);
console.log( arr ); // Вася, Петя*/

/*let str = 'test';

// розбиває рядок на масив букв
console.log( str.split('') ); // t,e,s,t*/

// arr.join(glue) об'єднує елементи масива в рядок

/*
let arr = ['Вася', 'Петя', 'Маша'];

// об'єднує масив в рядок з розділювачем ;
let str = arr.join('; ');

console.log( str ); // Вася; Петя; Маша
*/

/*let arr = [1, 2, 3, 4, 5];

let result = arr.reduce( (sum, current) => sum + current, 0);

console.log( result ); // 15*/

/*let arr = [1, 2, 3, 4, 5];

let result = arr.reduce((sum, current) => sum + current);

console.log( result ); // 15*/

/*let arr = [];

//  Error: Reduce of empty array with no initial value
// якби існувало початкове значення, reduce повернув би його для порожнього масиву.
arr.reduce((sum, current) => sum + current);*/

// метод arr.reduceRight працює аналогічно, але справа наліво

/*console.log(typeof {}); // object
console.log(typeof []); // також обʼєкт*/

// метод перевіряє чи масив value
/*console.log( Array.isArray([]) ); // true
console.log( Array.isArray({}) ); // false*/

let army = {
    minAge: 18,
    maxAge: 27,
    canJoin(user) {
        return user.age >= this.minAge && user.age < this.maxAge;
    }
};

let users = [
    {age: 16},
    {age: 20},
    {age: 23},
    {age: 30}
];

let solders = users.filter(army.canJoin, army);
