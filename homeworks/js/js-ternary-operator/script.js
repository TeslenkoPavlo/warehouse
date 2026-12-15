'use strict';

let obj = {
    id: 1,
    name: 'vasya',
    age: 16
};

/*let access;
// let condition = obj.age > 18;
if (obj.age > 18) {
    access = true;
} else {
    access = false;
}

console.log(access);*/

// якщо більше 18 властивість об'єкта,
// то yes, в іншому випадку no
/*
* використовувати тернарний оператор
* бажано для присвоєння якогось значення
* на основі булевої перевірки
* */
let access = (obj.age > 18) ? 'Yes' : 'No';
console.log(access);
