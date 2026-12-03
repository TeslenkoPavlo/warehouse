'use strict';

let user = {
    name: 'Anna',
    // sayHi: function() {
    //     console.log('Hello!');
    // }
};

// Створюємо циклічне посилання
/*
* Uncaught ReferenceError: clone is not defined
* */
user.me = user;

/*
* script.js:13 Uncaught DataCloneError: Failed to execute 'structuredClone' on 'Window': function() {
        console.log('Hello!');
    } could not be cloned.
    at script.js:13:9
(anonymous) @ script.js:13
* */
let clone = structuredClone(user);
console.log(clone);

/*
* доводиться використовувати сторонні бібліотеки
* для клонування тому що вбудованих можливостей
* не вистачає
* тобто страктеред клон не може скопіювати
* циклічне посилання чи то метод
* */
