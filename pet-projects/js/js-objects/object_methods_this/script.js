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

// стрілкова функція немає свого методу this тому
// таке значення береться із зовнішньої нормальної функції
/*let user = {
    firstName: 'Ilya',
    sayHi() {
        let arrow = () => alert(this.firstName);
        arrow();
    }
};

user.sayHi(); // Ilya*/

/*function makeUser() {
    return {
        name: 'Ivan',
        ref: this
    };
}

let user = makeUser();

console.log( user.ref.name ); // error*/

/*function makeUser() {
    return this; // цього разу немає літерала об'єкта
}

alert( makeUser().name ); // Uncaught
// TypeError: Cannot read properties of undefined*/


//  Зараз це працює,
//  оскільки user.ref() – це метод. І значення this встановлюється
//  для об’єкта перед крапкою.
/*function makeUser() {
    return {
        name: 'Ivan',
        ref() {
            return this;
        }
    };
}

let user = makeUser();

alert( user.ref().name ); // Ivan*/

/*let calculator = {
    a: 0,
    b: 0,
    read() {
        this.a = +prompt('Number', '');
        this.b = +prompt('Number', '');
    },
    sum() {
        return this.a + this.b;
    },
    mul() {
        return this.a * this.b;
    }
};

calculator.read();
alert( calculator.sum() );
alert( calculator.mul() );*/

/*let calculator = {
    sum() {
        return this.a + this.b;
    },

    mul() {
        return this.a * this.b;
    },

    read() {
        this.a = +prompt('a?', 0);
        this.b = +prompt('b?', 0);
    }
};

calculator.read();
alert( calculator.sum() );
alert( calculator.mul() );*/

/*
let ladder = {
    step: 0,
    up() {
        this.step++;
        return this;
    },
    down() {
        this.step--;
        return this;
    },
    showStep: function() {
        alert( this.step );
        return this;
    }
};
*/

/*ladder.up();
ladder.up();
ladder.down();
ladder.showStep(); // 1
ladder.down();
ladder.showStep(); // 0*/

// ladder.up().up().down().showStep().down().showStep(); // shows 1 then 0
