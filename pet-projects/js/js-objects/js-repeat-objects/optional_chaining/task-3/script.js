'use strict';

let prop = 'role';

let adminProfile = {
    role: 'admin',
    notify() {
        console.log('Message for admin');
    }
};

let guestProfile = {}; // методу notify немає

let deletedProfile = null;

console.log( adminProfile?.[prop] ); // admin
console.log( deletedProfile?.[prop] ); // undefined

/*adminProfile.notify?.() // Message for admin

guestProfile.notify?.();*/

/*
* при виклику методу у guestProfile перед notify
* ми ставимо крапку, тому що чисто в теорії цей
* об'єкт повинен існувати вже і пишемо опціональний
* ланцюжок, тому що цей метод не обов'язковий для
* об'єкта
* */
