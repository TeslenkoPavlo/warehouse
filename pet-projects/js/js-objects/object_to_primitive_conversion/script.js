'use strict';

/*let obj = {};

// перетворення в рядок при виводі об'єкта
alert(obj);*/
/*
let obj = {};

// перетворення об'єкта на число
// явне перетворення
let num = Number(obj);

// математичні операції (крім бінарного додавання)
let n = +obj; // унарне додавання
let delta = date1 - date2;

// порівняння меньше/більше
let greater = user1 > user2;*/
/*

// бінарний плюс використовує підказку "default"
let total = obj1 + obj2;

// порівняння obj == число використовує підказку "default"
if (user == 1) { ... };*/

/*let user = {
    name: "Іван",
    money: 1000,

    [Symbol.toPrimitive](hint) {
        alert(`hint: ${hint}`);
        return hint == "string" ? `{name: "${this.name}"}` : this.money;
    }
};

// демонстрація перетворення:
alert(user); // hint: string -> {name: "Іван"}
alert(+user); // hint: number -> 1000
alert(user + 500); // hint: default -> 1500*/

/*let user = {name: "Іван"};

alert(user); // [object Object]
alert(user.valueOf() === user); // true*/

// let user = {
//     name: 'Ivan',
//     money: 1000,
//
//     // для hint="string"
//     toString() {
//         return `{name: "${this.name}"}`;
//     },
//
//     // для hint="number" чи "default"
//     valueOf() {
//         return this.money;
//     }
// };
//
// alert(user); // toString -> {name: "Ivan"}
// alert(+user); // valueOf -> 1000
// alert(user + 500); // valueOf -> 1500

/*let user = {
    name: "Іван",

    toString() {
        return this.name;
    }
};

alert(user); // toString -> Іван
alert(user + 500); // toString -> Іван500*/

/*
let obj = {
    // toString обробляє всі перетворення за відсутності інших методів
    toString() {
        return "2";
    }
};

alert(obj * 2); // 4, об’єкт перетворено на примітив "2", потім цей рядок в процесі множення перетворено на число*/

