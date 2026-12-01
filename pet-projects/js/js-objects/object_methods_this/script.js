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
/*
let user = {
    name: 'Ivan',
    age: 30,

    sayHi() {
        alert(user.name); // використовуємо змінну user замість this
    }
};*/

/*let user = {
    name: 'Ivan',
    age: 30,

    sayHi() {
        console.log( user.name ); // призводить до помилки
    }
};

let admin = user;
user = null;

admin.sayHi(); // Uncaught TypeError: Cannot read properties of null
// щоб працював код треба використати метод this */

/*let user = { name: 'Ivan' };
let admin = { name: 'Адмін' };

function sayHi() {
    alert( this.name );
}

// використовуємо одну і ту ж функцію в двох об'єктах
user.f = sayHi;
admin.f = sayHi;

// виклик функцій, приведені нижче, мають різні this
// this всередині функцій є посиланням на об'єкт перед крапкою
user.f(); // Ivan (this == user)
admin.f(); // Адмін (this == admin)

// неважливо те як звернутися до методу об'єкта -- через крапку чи квадратні дужки
admin['f'](); // Адмін*/

