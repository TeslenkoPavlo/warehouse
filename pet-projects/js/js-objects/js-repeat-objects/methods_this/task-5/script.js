'use strict';

/*function makeUser() {
    return {
        name: 'Ivan',
        ref: this
    };
}*/

function makeUser() {
    return {
        name: 'Ivan',
        ref() {
            return this;
        }
    };
}

let user = makeUser();
/*
* помилка тому що this не використовують
* для створення об'єкта
* важливий лише момент виклику метода
* тому this поверне undefined
* тут її використовують як функція а треба використати
* як метод синтаксис через крапку
*
* тому, щоб код запрацював то треба використати синтаксис
* через крапку this.
*
* */
// console.log(user.ref.name);

console.log( user.ref().name );

/*
* Запис `ref: this` намагався обчислити `this` безпосередньо
* під час виконання функції `makeUser()`
* */
