'use strict';

let token = Symbol('token');

let profile = {
    name: 'Ivan',
    role: 'student',
    [token]: 'abc-123'
};

/*
* символи не перебираються в циклі
* */
/*for (let key in profile) {
    console.log(key); // name, role
}

console.log(Object.keys(profile)); // (2) ['name', 'role']*/

/*
* можна через прямий доступ звернутися
* */
// console.log(profile[token]);

/*
* збережеться тому що це логічно коли ми копіюємо
* властивості то ми хочемо все скопіювати
* */
// let profileClone = Object.assign({}, profile);
// console.log(profileClone[token]);

// console.log(Reflect.ownKeys(profile));
