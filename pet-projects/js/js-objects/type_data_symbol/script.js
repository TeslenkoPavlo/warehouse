'use strict';

// символ унікальний ідентифікатор
//  створюємо символ id з описом іменем id
// опис це просто мітка яка ні на що не впливає
// let id = Symbol("id");

/*let id1 = Symbol('id');
let id2 = Symbol('id');

alert( id1 == id2 ); // false*/

// символи це примітивні унікальні значення з додатковим описом

/*let id = Symbol('id');

// символ автоматично не конвертується в рядок
// Cannot convert a Symbol value to a string
alert(id);*/

// якщо хочемо конвертувати символ в рядок треба зробити це
// явно toString()

/*let id = Symbol('id');

// Symbol(id)
alert(id.toString());*/

// або можна викликати тільки опис символу

/*let id = Symbol('id');

// id
alert(id.description);*/


/*let user = {
    name: 'John'
};

let id = Symbol('id');

user[id] = 1;

// можемо використовувати символ як ключ щоб отримати доступ до даних
alert( user[id] );*/

// для використання символу в літералі об'єкта треба огорнути в []

/*
let id = Symbol('id');
 let user = {
     name: 'Taras',
     [id]: 123
 };
*/

// символи ігноруються циклом for in

/*let id = Symbol('id');
let user = {
    name: 'Taras',
    age: 30,
    [id]: 123
};

// name age тому що ці значення не є символами
for (let key in user) alert(key);*/

// але працює прямий доступ за допомогою символу
// alert( 'Direct access: ' + user[id] ); // 123

// Object.assign копіює властивості

/*let id = Symbol('id');
let user = {
    [id]: 123
};

let clone = Object.assign({}, user);

alert( clone[id] ); // 123*/

// глобальний реєстр символів
// щоб створити глобальний символ треба використати Symbol.for(key)
// пошук в глобального реєстру символу ключа та якщо його немає то створить його

// шукаємо в глобальному реєстрі, якщо такого немає символу то він буде створений
/*let id = Symbol.for('id');

// шукаємо знову, але наче в іншій частині коду
let idAgain = Symbol.for('id');

// як бачимо це 1 і той самий символ
alert( id === idAgain ); // true*/

/*// можна отримати символ за іменем
let sym = Symbol.for('name');
let sym2 = Symbol.for('id');


// Symbol.keyFor()
// отримаємо ім'я за символом
alert( Symbol.keyFor(sym) ); // name
alert( Symbol.keyFor(sym2) ); // id*/

/*let globalSymbol = Symbol.for('name');
let localSymbol = Symbol('name');

// name is global symbol
alert( Symbol.keyFor(globalSymbol) );

// undefined, not global symbol
alert( Symbol.keyFor(localSymbol) );

// name
alert( localSymbol.description );*/
