'use strict';

/*let user = {
    id: 1,
    name: 'vasya',
    status: true,
    skills: [],
};

for (let key in user) {
    console.log(key, user[key]);
}*/

let users = [
    {name: 'masha', age: 23, status: true},
    {name: 'dasha', age: 53, status: false},
    {name: 'annya', age: 9, status: true},
    {name: 'stas', age: 33, status: false},
    {name: 'ilona', age: 27, status: true},
    {name: 'artem', age: 12, status: false},
    {name: 'nikita', age: 25, status: true},
];

for (let user of users) {
    console.log('');
    for (let key in user) {
        console.log(key, user[key]);
    }
}
