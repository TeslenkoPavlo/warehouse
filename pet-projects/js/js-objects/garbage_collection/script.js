'use strict';

/*
let user = {
    name: 'Ivan',
    age: 30
};
*/

/*user.sayHi = function() {
    alert('Hello');
};

user.sayHi(); // Hello*/

/*// спочатку створимо функцію
function sayHi() {
    alert('Hello');
}

// потім додаємо її як метод
user.sayHi = sayHi;

user.sayHi(); // Hello*/

// аналогічний минулому запис
/*
user = {
    sayHi: function() {
        alert('Hello!');
    }
};
*/

// скорочена форма
/*user = {
    sayHi() {
        alert('Hello');
    }
};*/

/*let user = {
    name: 'Ivan',
    age: 30,

    sayHi() {
        // this це поточний об'єкт
        alert(this.name);
    }
};

user.sayHi(); // Ivan*/

// також можна отримати доступ до об'єкта посилаючись на нього через зовнішню змінну

// цей спосіб ненадійний тому що при копіюванні об'єкту метод буде посилатися на
// user
let user = {
    name: 'Ivan',
    age: 30,

    sayHi() {
        alert(user.name); // використовуємо змінну user замість this
    }
};
