'use strict';

// конструктор об'єктів
// let user = new Object();

// синтаксис літералу об'єкта
// let user = {};

/*let user = { // object
    name: 'Ivan', // за ключем name зберігається значення Іван
    age: 30 // за ключем age зберігається значення 30
};*/

// alert( user.name );
// alert( user.age );

// user.isAdmin = true;
// delete user.age;
//
// alert( user.age );
// alert( user.isAdmin );

// об'єкт може мати властивість із двійним іменем
// let user = {
//     name: 'Ivan',
//     age: 30,
//     "likes birds": true
// };

// це називається кінцевою або висячою комою
// полегшення додавання, видалення, переміщення властивостей
// let user = {
// //     name: 'Ivan',
// //     age: 30,
// // }
/*

// створення літералу об'єкта
let user = {};

// присвоєння значення властивості
user['likes birds'] = true;

// отримання значення властивості
alert(user['likes birds']); // true

// видалення властивості
delete user['likes birds'];

let key = 'love birds';

user[key] = true;
*/

/*let user = {
    name: 'Ivan',
    age: 30
};

let key =
    prompt(
        'What do you want to know about the user?',
        'name');*/

// доступ до властивості через змінну
// alert( user[key] ); // Іван (якщо вести 'name')

// alert( user.key ); // undefined

/*let fruit =
    prompt('What kind of fruits should to buy?', 'apple');

let bag = {
    [fruit]: 5,
};

alert( bag.apple );*/

/*let fruit =
    prompt('What fruits to buy?', 'apple');
let bag = {};

// назву властивості взято зі змінної fruit
bag[fruit] = 5;

alert( bag.banana );*/

// let fruit = 'apple';
// let bag = {
//     [fruit + 'Computers']: 5
// };
//
// alert( bag.appleComputers );

/*function makeUser(name, age) {
    return {
        // name: name,
        // age: age,
        name,
        age,
    };
}

let user =
    makeUser('Ivan', 30);
alert( user.name ); // Ivan*/

// property value shorthand
/*let user = {
    name, // теж саме що і name:name
    age: 30
};*/

// правильні назви властивостей
/*let obj = {
    for: 1,
    let: 2,
    return: 3
};

alert( obj.for + obj.let + obj.return ); // 6*/

/*let obj = {
    0: 'text' // те ж саме що '0': 'text'
};

// обидва алерти мають доступ до однієї властивості
// ( число 0 перетворюється на рядок '0' )
alert( obj['0'] );
alert( obj[0] );*/

/*let obj = {};
obj.__proto__ = 5;
alert( obj.__proto__ ); // [object Object] - значення є об'єктом*/

/*let user = {};

alert( user.noSuchProperty === undefined ); // true означає такої властивості немає*/

/*let user = { name: 'Ivan', age: 30 };

// пишемо назву властивості в лапках оскільки без лапок це буде змінна
alert('age' in user); // true user.age існує
alert('blabla' in user); // false user.blabla не існує*/

/*let user = { age: 30 };

let key = 'age';
alert( key in user ); // true властивість key існує*/

/*let obj = {
    test: undefined
};

alert( obj.test ); // undefined

alert( 'test' in obj ); // true властивість існує*/

/*for (key in object) {
    // тіло циклу виконується для кожної властивості об'єкта
}*/

/*let user = {
    name: 'Ivan',
    age: 30,
    isAdmin: true
};

for (let key in user) {
    // ключі
    alert( key ); // name age isAdmin
    // значення ключів
    alert( user[key] ); // Ivan 30 true
}*/

/*let codes = {
    '49': 'Germany',
    '41': 'Switzerland',
    '44': 'Great Britain',
    // ...
    '1': 'the USA'
};

for (let code in codes) {
    alert(code); // 1 41 44 49
}*/

/*let user = {
    name: 'Ivan',
    surname: 'Smith'
};
user.age = 25; // add the another property

// не цілочислені властивості виводяться в порядку створення
for (let prop in user) {
    alert( prop ); // name surname age
}*/

/*let codes = {
    '+49': 'Germany',
    '+41': 'Switzerland',
    '+44': 'Great Britain',
    // other ones
    '+1': 'the USA'
};

for (let code in codes) {
    alert( +code ); // 49 41 44 1
}*/

/*let user = {};
user.name = 'Ivan';
user.surname = 'Smith';
user.name = 'Petro';
delete user.name;

for (let prop in user) {
    alert(prop);
    alert( user[prop] );
}*/

/*function isEmpty(obj) {
    for (let key in obj) {
        return false;
    }
    return true;
}

let schedule = {};

alert( isEmpty(schedule) );

schedule['8:30'] = 'Get up';

alert( isEmpty(schedule) );*/

/*let salaries = {
    John: 100,
    Ann: 160,
    Pate: 130
};

let sum = 0;
for (let salary in salaries) {
    sum += salaries[salary];
}

alert(sum); // 390*/

function multiplyNumeric(obj) {
        for (let key in obj) {
            if (typeof obj[key] == 'number') {
                obj[key] *= 2;
            }
        }
}

let menu = {
    width: 200,
    height: 300,
    title: 'My menu'
};

