'use strict';

// функція конструктор технічно звичайна функція
// однак є загальні домовленості
// ім'я функції конструктора повинно починатися
// з великої літери
// функції конструктора повинні виконуватися лише з
// оператором new

/*function User(name) {
    this.name = name;
    this.isAdmin = false;
}

let user = new User('Jeck');

alert( user.name ); // Jeck
alert( user.isAdmin ); // False*/

/*function User(name) {
    // this = {}; (неявно)

    // додаємо властивості до this
    this.name = name;
    this.isAdmin = false;

    // return this; (неявно)
}*/

// let user = new User('Jeck');

/*let user = {
    name: 'Jeck',
    isAdmin: false
};*/

// функція конструктор

// не можна використати повторно оскільки він
// лише створюється і викликається
/*let user = new function() {
    this.name = 'John';
    this.isAdmin = false;

    // difficult code
};*/

// new.target
/*
* завдяки цій властивості перевіряємо чи була
* ця функція
* викликана через оператор new
* */
/*function User() {
    alert(new.target);
}

// виклик без new
User(); // undefined

new User(); // тіло функції*/

/*function User(name) {
    // якщо було викликано функцію без оператора new
    if (!new.target) {
        // додати оператор new замість користувача
        return new User(name);
    }

    this.name = name;
}

// перенаправляє виклик до new User
let john = User('John');

// John
alert(john.name);*/

/*function BigUser() {
    this.name = 'John';

    // return перезаписує this повертаючи об'єкт
    return { name: 'Godzila' };
}

// Godzila
alert( new BigUser().name );*/

/*function SmallUser() {
    this.name = 'John';

    // return повертає this
    return;
}

alert( new SmallUser().name ); // John*/

// при створенні конструктора з використанням оператора
// new можна опустити дужки після new якщо не було
// задано параметрів
// це не гарна практика, але синтаксис дозволяє

// немає дужок
/*let user = new User;
// те саме, що
let user = new User();*/

/*function User(name) {
    this.name = name;

    this.sayHi = function() {
        alert( 'My name is ' + this.name );
    };
}

let john = new User('John');

john.sayHi(); // My name is John*/

/*let obj = {};

function A() ={ return obj; }
function B() = { return obj; }

alert( new A() == new B() ); // true*/

/*function Calculator() {
    if (!new.target) {
        return new Calculator();
    }

    this.read = function() {
        this.a = +prompt('a: ', '');
        this.b = +prompt('b ', '');
    };

    this.sum = function() {
        return this.a + this.b;
    };

    this.mul = function() {
        return this.a * this.b;
    };
}

let calculator = new Calculator();
calculator.read();

alert( 'Sum=' + calculator.sum() );
alert( 'Mul=' + calculator.mul() );*/

/*
function Accumulator(startingValue) {
    this.value = startingValue;
    this.read = function() {
        this.value += +prompt('value:', 0);
    };
}

let accumulator =
    new Accumulator(1);

accumulator.read();
accumulator.read();

alert( accumulator.value );
*/
