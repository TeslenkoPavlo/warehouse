'use strict';

function SpecialUser(name) {
    this.name = name;
    return {
        name: "VIP" + name,
        isSpecial: true
    };
}

function StandardUser(name) {
    this.name = name;
    return 'Usual user';
}


/*
* якщо конструктор повертає об'єкт то ігнорується this
* якщо конструктор повертає порожній return або примітив
* то поврнеться this
* */
let vip = new SpecialUser('Anna');
let std = new StandardUser('Ivan');
console.log(vip);
console.log(std);
