'use strict';

let user1 = {
    id: 1,
    name: 'vasya',
    age: 31,
    skills: ['c++', 'python', 'java'],
    wife: {
        name: 'Annya',
        age: 28,
    },
};

/*// {id: 1, name: 'vasya', age: 31, skills: Array(3)}
console.log(user1);

// 1
console.log(user1.id);

// 31
console.log(user1['age']);*/

/*//  ['c++', 'python', 'java']
// console.log(user1.skills);

// java
console.log(user1.skills[2]);*/

// {name: 'Annya', age: 28}
// console.log(user1.wife);

// Annya
console.log(user1.wife.name);
