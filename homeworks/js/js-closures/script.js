'use strict';

/*function asd() {
    let x = 10;

    function inner() {
        return ++x;
    }

    return inner;
}

// витягуємо функцію
// замикання функції
// ƒ inner() {
//         return ++x;
//     }
console.log( asd() );

// викликання функції внутрішньої
console.log( asd()() ); // 11

let foo = asd();
console.log( foo() ); // 11
console.log( foo() ); // 12
console.log( foo() ); // 13
console.log( foo() ); // 14*/

/*let user = {
    name: 'fdds',
    age: 23
};

user.age = -100500;*/

/*// замикання (псевдо інкапсуляція)
function userBuilder(name, age) {
    let user = {name, age};
    return {
        getName() {
            // this нее можна тому що будемо звертатися
            // до об'єкта return {}
            return user.name;
        },
        getAge() {
            return user.age;
        },
        setAge(age) {
            if (age > 0) {
                user.age = age;
            }
        }
    }
}

let builder = userBuilder('vasya', 31);

// {getName: ƒ, getAge: ƒ}
// console.log(builder);

// script.js:55 Uncaught ReferenceError: user is not defined
//     at script.js:55:13
// // (anonymous) @ script.js:55
// console.log(user);

console.log( builder.getName() ); // vasya
console.log( builder.getAge() ); // 31
builder.setAge(100);
console.log( builder.getAge() ); // 100*/
