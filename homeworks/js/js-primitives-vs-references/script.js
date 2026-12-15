'use strict';

// number
// boolean
// string

// примітиви копіюють значення
let a = 100;
let b = a;
b = b + 10;
// console.log(a);

// змінні копіюють посилання на об'єкт, (референціальний тип)
let user = {name: 'vasya'};
let user2 = user;
// {name: 'vasya'}
// console.log(user2);
user2.age = 31;
// {name: 'vasya', age: 31}
console.log(user2);

// {name: 'vasya', age: 31}
console.log(user);
