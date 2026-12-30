'use strict';

/*let user = {
    name: 'vasya',
    greeting: function(msg) {
        return `${msg} my name is ${user.name}`;
    }
};

console.log( user.greeting('hi') );*/

/*let asd = {
    name: 'vasya',
    greeting: function(msg) {
        return `${msg} my name is ${user.name}`;
    }
};

// * помилка тому що
// * якщо змінити назву об'єкта
// * посилання user.name
// * буде давати помилку
// *
console.log( asd.greeting('hi') );*/

/*let asd = {
    name: 'vasya',
    age: 31,
    greeting: function(msg) {
        // object {name: 'vasya', greeting: ƒ}
        // console.log(this);

        // this це об'єкт з яким працюємо
        return `${msg} my name is ${this.name}`;
    },
    // при використанні this в стрілочній функції
    // контекст ключового слова this
    // який раніше вказував на об'єкт, зникає
    // this посилається на глобальний об'єкт window
    // а у цього об'єкта немає властивості age
    vitanny: (msg) => `${msg} my age is ${this.age}`
};

console.log( asd.greeting('hi') );
console.log( asd.vitanny('hi') ); // undefined*/
