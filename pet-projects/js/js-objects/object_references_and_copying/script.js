'use strict';

/*let message = 'Hello!';
let phrase = message; // зберігання значення

let user = {
    name: 'Ivan'
};*/

/*let user = { name: 'Ivan' };

let admin = user; // копіювання посилання*/

/*let user = { name: 'Ivan' };

let admin = user;

// змінено за посиланням зі змінної 'admin'
admin.name = 'Petro';

// 'Petro' зміни видно з посилання зі змінної 'user'
alert(user.name);*/

/*let a = {};
let b = a; // копіювання посилання

alert( a == b ); // true, обидва посилання посилаються
                        // на один і той же об'єкт
alert( a === b);*/

/*let a = {};
let b = {}; // два незалежних об'єкта

alert( a == b); // false*/

// конст посилання на об'єкт можна змінювати
/*const user = {
    name: 'Ivan'
};

user.name = 'Petro';

alert( user.name ); // Petro*/

/*let user = {
    name: 'Mukola',
    age: 30
};

// новий порожній об'єкт
let clone = {};

//  скопіюємо в нього всі властивості
// з user
for (let key in user) {
    clone[key] = user[key];
}

// тепер клон є повністю незалежним
// з тим самим вмістом
clone.name = 'Petro'; // змінив дані в ньому

// значення Микола все ще в оригінальному об'єкті
alert( user.name ); // Mukola*/

/*let user = {
    name: 'Mukola'
};

let permissions1 = { canView: true };
let permissions2 = { canEdit: true };

// копіюємо дозволи в користувача
Object.assign(user, permissions1, permissions2);

alert( user.name ); // Mukola
alert( user.canView ); // true
alert( user.canEdit ); // true*/

/*let user = { name: 'Mukola' };

Object.assign(user, { name: 'Petro' });

alert( user.name ); // now user = { name: 'Petro' }*/

/*let user = {
    name: 'Mukola',
    age: 30
};

let clone =
    Object.assign({}, user);

alert( clone.name ); // Mukola
alert( clone.age ); // 30*/

// в властивостях об'єкта може бути посилання на інші
// об'єкти
// let user = {
//     name: 'Mukola',
//     sizes: {
//         height: 100,
//         width: 50
//     }
// };
//
// alert( user.sizes.height ); // 100


// при клонуванні об'єкту в котром є посилання на об'єкт
// клонований об'єкт буде містити те ж саме посилання
// на внутрішній об'єкт що і минулий об'єкт
/*let user = {
    name: 'Mukola',
    sizes: {
        height: 100,
        width: 50
    }
};

let clone =
    Object.assign({}, user);

alert( user.sizes === clone.sizes ); // true той же об'єкт

// user та clone поділяють sizes
user.sizes.width = 60; // змінюємо значення в користувачеві
alert(clone.sizes.width); // змінюється в клоні*/
/*
let user = {
    name: 'Mukola',
    sizes: {
        height: 182,
        width: 50
    }
};

let clone =
    structuredClone(user);

alert( user.sizes === clone.sizes ); // false різні об'єкти

// user та clone тепер ніяк не пов'язані між собою
user.sizes.width = 60;
alert(clone.sizes.width);
*/

/*let user = {};

// давайте створимо циклічне посилання:
// user.me посилається на user
user.me = user;

let clone = structuredClone(user);
alert(clone.me === clone); // true*/
