'use strict';

function User(name) {
    if (!new.target) {
        return new User(name);
    }

    this.name = name;
}

let u1 = User('Alex');
let u2 = User('Olena');

console.log(u1.name); // Alex
console.log(u2.name); // Olena
