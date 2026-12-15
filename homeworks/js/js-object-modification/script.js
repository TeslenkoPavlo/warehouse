'use strict';

let user = {
    id: 1,
    name: 'vasya',
};

user.age = 31;
user['status'] = false;

// {id: 1, name: 'vasya', age: 31, status: false}
console.log(user);

delete user.id;

// {name: 'vasya', age: 31, status: false}
console.log(user);
