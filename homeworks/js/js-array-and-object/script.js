'use strict';

let users = [
    {skills: ['html', 'mysql', 'mongo'], id: 1, name: 'vasya', age: 31, status: true},
    {skills: ['html', 'js'], id: 2, name: 'petya', age: 33, status: false},
    {skills: ['html', 'js'], id: 3, name: 'anna', age: 28, status: true},
    {skills: ['html', 'mysql', 'mongo'], id: 4, name: 'olya', age: 29, status: false},
];

// [{…}, {…}, {…}, {…}]
// console.log(users);

// перший об'єкт в масиві та властивість об'єкта age
// console.log(users[0]['age']);

// console.log(users[0].age); // 31

// console.log(users[0].skills[2]); // mongo
console.log(users[0]['skills'][2]); // mongo
