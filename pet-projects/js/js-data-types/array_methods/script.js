'use strict';

/*let arr = ['I', 'go', 'home'];

delete arr[1];

console.log( arr[1] );

// тепер arr = ["I",  , "home"];
console.log( arr.length ); // 3*/

/*let arr = ['I', 'study', 'JavaScript'];

// з індексу 1 видалимо перший елемент
arr.splice(1, 1);

console.log(arr); // ["I", "JavaScript"]*/

/*let arr = ['I', 'study', 'JavaScript', 'right', 'now'];

// видалимо 3 перших елемента і замінимо їх іншими
arr.splice(0, 3, 'Let`s', 'dance');

console.log( arr );*/

/*let arr = [
    'I',
    'study',
    'JavaScript',
    'right',
    'now'
];

// видалимо 2 перших елементів
let removed = arr.splice(0, 2);

// масив видалених елементів
console.log( removed );*/

/*let arr = [
    'I',
    'study',
    'JavaScript'
];

// починаючи з індекса 2
// видаляємо 0 елементів
// ваставити "complex" та "language"
arr.splice(2, 0,
    'complex', 'language');

// "I", "study", "complex", "language", "JavaScript"
console.log( arr );*/

/*let arr = [1, 2, 5];

// починаючи з індексу -1 (перед останнім елементом)
// видалимо 0 елементів,
// вставимо значення 3 та 4
arr.splice(-1, 0, 3, 4);

console.log( arr );*/

/*let arr = [
    't',
    'e',
    's',
    't'
];

console.log( arr.slice(1, 3) ); // e, s

console.log( arr.slice(-2) ); // s, t*/

// для створення саме копії масиву:
/*let arr = ['array'];

let copy_arr = arr.slice();

copy_arr.push('1');

console.log(arr);
console.log(copy_arr);*/

/*let arr = [1, 2];

// створимо масив з: arr і [3,4]
console.log( arr.concat([3, 4]) ); // 1, 2, 3, 4

// створимо масив з: arr, [3,4] і [5,6]
// 1, 2, 3, 4, 5, 6
console.log( arr.concat([3, 4], [5, 6]) );

// створимо масив з: arr і [3,4], також
// добавимо значення 5 і 6
// 1,2,3,4,5,6
console.log( arr.concat([3, 4], 5, 6) );*/

/*let arr = [1, 2];

let arrayLike = {
    0: 'something',
    length: 1
};

console.log( arr.concat(arrayLike) ); // 1,2,[object Object]*/

/*
* якщо об'єкт має властивість Symbol.isConcatSpreadable
* то він обробляється concat як масив замість об'єкта
* додаються числові властивості
* для коректності роботи потрібно числові властивості
* length
* */
/*let arr = [1, 2];

let arrayLike = {
    0: 'something',
    1: 'else',
    [Symbol.isConcatSpreadable]: true,
    length: 2
};

// 1,2,something,else
console.log( arr.concat(arrayLike) );*/

/*
* метод .forEach дозволяє запускати функцію
* для кожного елемента масиву
* */
// для кожного елементу масиву запускається alert()

// ['Bilbo', 'Gandalf', 'Nazgul'].forEach(alert);

/*['Bilbo', 'Gandalf', 'Nazgul'].forEach( (item, index, array) => {
    console.log(`${item} має позицію ${index} в масиві ${array}`);
    }

)*/
/*
let arr = [1, 0, false];

console.log( arr.indexOf(0) ); // 1
console.log( arr.indexOf(false) ); // 2
console.log( arr.indexOf(null) ); // -1

console.log( arr.includes(1) ); // true*/


/*let fruits = ['Apple', 'Orange', 'Apple'];

console.log( fruits.indexOf('Apple') ); // 0 (перший Apple)
console.log( fruits.lastIndexOf('Apple') ); // 2 (останній Apple)*/
/*
const arr = [NaN];

// -1 (повинен бути 0, але === перевірка на рівність не працює з NaN)
console.log( arr.indexOf(NaN) );

console.log( arr.includes(NaN) ); // true*/

/*let users = [
    {id: 1, name: 'John'},
    {id: 2, name: 'Pete'},
    {id: 3, name: 'Mary'}
];

let user = users.find(item => item.id == 1);

console.log(user.name); // John*/

/*let users = [
    {id: 1, name: 'John'},
    {id: 2, name: 'Pete'},
    {id: 3, name: 'Mary'},
    {id: 4, name: 'John'}
];

// Знайдемо індекс першого John
console.log( users.findIndex(user => user.name == 'John') ); // 0

// Знайдемо індекс останнього John
console.log( users.findLastIndex(user => user.name == 'John') ); // 3*/

/*
let users = [
    {id: 1, name: 'John'},
    {id: 2, name: 'Pete'},
    {id: 3, name: 'Mary'},
];

let someUsers = users.filter(item => item.id < 3);

console.log (someUsers.length); // 2
*/

// перетворюємо кожен елемент на його довжину
/*let lengths = ['some', 'times', 'new'].map(item => item.length);

console.log(lengths);*/

/*let arr = [1, 2, 15];

arr.sort();

// такий порядок тому що значення масиву сортуються як рядки
// для порівняння рядків використовуються лексографічний порядок
console.log( arr ); // 1 , 15, 2*/

/*
* щоб використовувати наш власний порядок сортування треба
* надати аргумент функцію для arr.sort()
* */

/*
function compareNumeric(a, b) {
    if (a > b) return 1; // якщо перше значення більше за друге
    if (a == b) return 0; // якщо значення рівні
    if (a < b) return -1; // якщо перше значення меньше за друге
}

let arr = [15, 1, 2];

arr.sort(compareNumeric);

console.log(arr); // 1,2,15
*/

/*[1, -2, 15, 2, 0, 8].sort(function(a, b) {
    console.log( a + ' <> ' + b );
    return a - b;
});*/

/*
let arr = [ 1, 15, 2 ];

arr.sort(function(a, b) { return a - b; });

arr.sort( (a, b) => a - b );
console.log(arr); // 1, 2, 15*/

/*let countries = ['Österreich', 'Andorra', 'Vietnam'];

// Andorra, Vietnam, Österreich (не правильно)
console.log( countries.sort( (a, b) => a > b ? 1 : -1) );

// Andorra,Österreich,Vietnam (правильно!)
console.log( countries.sort( (a, b) => a.localeCompare(b) ) );*/

/*
* метод reverse змінює порядок елементів на зворотній в масиві
* */
/*
let arr = [1, 2, 3, 4, 5];
arr.reverse();

// 5,4,3,2,1
console.log( arr );
*/

/*let names = 'Вася, Петя, Маша';

// розділити рядок на елемента масива
let arr = names.split(', ');

for (let name of arr) {
    // A message to Вася. і тд
    console.log(`A message to ${name}.`);
}*/

// другий аргумент це ліміт масиву
/*let arr = 'Вася, Петя, Маша, Іван'.split(', ', 2);
console.log( arr ); // Вася, Петя*/

/*let str = 'test';

// розбиває рядок на масив букв
console.log( str.split('') ); // t,e,s,t*/

// arr.join(glue) об'єднує елементи масива в рядок

/*
let arr = ['Вася', 'Петя', 'Маша'];

// об'єднує масив в рядок з розділювачем ;
let str = arr.join('; ');

console.log( str ); // Вася; Петя; Маша
*/

/*let arr = [1, 2, 3, 4, 5];

let result = arr.reduce( (sum, current) => sum + current, 0);

console.log( result ); // 15*/

/*let arr = [1, 2, 3, 4, 5];

let result = arr.reduce((sum, current) => sum + current);

console.log( result ); // 15*/

/*let arr = [];

//  Error: Reduce of empty array with no initial value
// якби існувало початкове значення, reduce повернув би його для порожнього масиву.
arr.reduce((sum, current) => sum + current);*/

// метод arr.reduceRight працює аналогічно, але справа наліво

/*console.log(typeof {}); // object
console.log(typeof []); // також обʼєкт*/

// метод перевіряє чи масив value
/*console.log( Array.isArray([]) ); // true
console.log( Array.isArray({}) ); // false*/

/*let army = {
    minAge: 18,
    maxAge: 27,
    canJoin(user) {
        return user.age >= this.minAge && user.age < this.maxAge;
    }
};

let users = [
    {age: 16},
    {age: 20},
    {age: 23},
    {age: 30}
];

// знайти користувачів, для яких army.canJoin повертає true
let solders = users.filter(army.canJoin, army);

alert(soldiers.length); // 2
alert(soldiers[0].age); // 20
alert(soldiers[1].age); // 23*/

// ознайомлення з задачами

/*function camelize(str) {
    return str
        .split('-') // розбиваємо 'my-long-word'
                      // на масив елементів ['my', 'long', 'word']
        .map(
            // робимо першу літеру велику для всіх елементів
            // масиву, крім першого
            // конвертуємо ['my', 'long', 'word'] в
            // ['my', 'Long', 'Word']
            (word, index) => index == 0 ? word : word[0].toUpperCase() + word.slice(1)
        )
        .join(' '); // зʼєднуємо ['my', 'Long', 'Word'] в 'myLongWord'
}

camelize("background-color") == 'backgroundColor';
camelize("list-style-image") == 'listStyleImage';
camelize("-webkit-transition") == 'WebkitTransition';*/

/*function filterRange(arr, a, b) {
    return arr.filter( item => (a <= item && item <= b) );
}

let arr = [5, 3, 8, 1];

let filtered = filterRange(arr, 1, 4);

console.log( filtered ); // 3,1 відфільтровані значення

console.log( arr ); // 5,3,8,1 (не змінюється)*/

/*function filterRangeInPlace(arr, a, b) {

    for (let i = 0; i < arr.length; i++) {
        let val = arr[i];

        if (val < a || val > b) {
            arr.splice(i, 1);
            i--;
        }
    }
}

let arr = [5, 3, 8, 1];

// видаляє всі числа крім тих, що в діапазоні від 1 до 4
filterRangeInPlace(arr, 1, 4);

console.log( arr ); // [3, 1]*/

/*let arr = [5, 2, 1, -10, 8];

arr.sort((a, b) => b - a);

console.log( arr );*/

/*function copySorted(arr) {
    return arr.slice().sort();
}

let arr = ['HTML', 'JavaScript', 'CSS'];

let sorted = copySorted(arr);

console.log( sorted ); // CSS, HTML, JavaScript
console.log( arr ); // HTML, JavaScript, CSS (без змін)*/

/*function Calculator() {

    this.methods = {
        '-': (a, b) => a - b,
        '+': (a, b) => a + b,
    };

    this.calculate= function(str) {

        let split = str.split(' '),
            a = +split[0],
            op = split[1],
            b = +split[2];

        if ( !this.methods[op] || isNaN(a) || isNaN(b) ) {
            return NaN;
        }

        return this.methods[op](a, b);
    };

    this.addMethod = function(name, func) {
        this.methods[name] = func;
    };
}

let powerCalc = new Calculator;
powerCalc.addMethod("*", (a, b) => a * b);
powerCalc.addMethod("/", (a, b) => a / b);
powerCalc.addMethod("**", (a, b) => a ** b);

let result = powerCalc.calculate("2 ** 3");
alert( result ); // 8*/

/*let ivan = { name: 'Ivan', age: 25 };
let petro = { name: 'Petro', age: 30 };
let mariya = { name: 'Mariya', age: 28 };

let users = [ ivan, petro, mariya ];

let names = users.map(item => item.name);

alert( names ); // Іван, Петро, Марія*/

/*let ivan = {
    name: 'Ivan',
    surname: 'Ivanenko',
    id: 1
};*/

/*let petro = { name: "Петро", surname: "Петренко", id: 2 };
let mariya = { name: "Марія", surname: "Мрійко", id: 3 };

let users = [ivan, petro, mariya];

let usersMapped = users.map(user => ({
    fullName: `${user.name} ${user.surname}`,
    id: user.id
}));

console.log( usersMapped[0].id ); // 1
console.log( usersMapped[0].fullName ); // Ivan Ivanenko*/

/*function sortByAge(arr) {
    arr.sort((a, b) => a.age - b.age);
}

let ivan = { name: 'Ivan', age: 25 };
let petro = { name: 'Petro', age: 30 };
let mariya = { name: 'Mariya', age: 28 };

let arr = [ petro, ivan, mariya ];

sortByAge(arr);

console.log(arr[0].name); // Ivan
console.log(arr[1].name); // Mariya
console.log(arr[2].name); // Petro*/

/*function shuffle(array) {
   console.log(array.sort( () => Math.random() - 0.5 ));
}*/

// алгоритм “Тасування Фішера-Єйтса”
/*
function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

let arr = [1, 2, 3];

shuffle(arr);
shuffle(arr);
shuffle(arr);
*/

/*function getAverageAge(users) {
    return users.reduce( (prev, user) => prev + user.age, 0 ) / users.length;
}

let john = { name: 'John', age: 25 };
let pete = { name: 'Pete', age: 30 };
let mary = { name: 'Mary', age: 29 };

let arr = [ john, pete,  mary ];

console.log( getAverageAge(arr) ); // (25 + 30 + 29) / 3 = 28*/
/*
function unique(arr) {
    let result = [];

    for (let str of arr) {
        if ( !result.includes(str) ) {
            result.push(str);
        }
    }

    return result;
}

let strings = ["Привіт", "Світ", "Привіт", "Світ",
    "Привіт", "Привіт", "Світ", "Світ", ":-O"
];

alert( unique(strings) ); // Привіт, Світ, :-O*/

/*function groupById(array) {
    return array.reduce( (obj, value) => {
        obj[value.id] = value;
        return obj;
    }, {});
}

let users = [
    {id: 'Ivan', name: 'Ivan Ivanenko', age: 20},
    {id: 'Ganna', name: 'Ganna Ivanenko', age: 24},
    {id: 'Petro', name: 'Petro Petrenko', age: 31},
];

let userById = groupById(users);

console.log( userById );*/


/*------------------------------------------------------------------------*/

// task 1

/*function camelize(str) {
    let arr = str.split('-');

    return arr.reduce( (sum, current, index) => {
        if (index === 0) {
            return current;
        }
        return sum + current[0].toUpperCase() + current.slice(1);
    }, '');
}

console.log( camelize('my-short-string') );*/

/*function camelize(str) {
    return str.split('-') // розбиваємо 'my-long-word' на масив елементів ['my', 'long', 'word']
        .map(
            (word, index) => index === 0 ? word : word[0].toUpperCase() + word.slice(1)
        ).join('');
}

console.log( camelize('my-short-string') );*/

// task 2

/*function filterRange(arr, a, b) {
    return arr.filter( item => (a <= item && item <= b));
}

let arr = [5, 3, 8, 1];

let filtered = filterRange(arr, 1, 4);

console.log( filtered ); // 3,1 (відфільтровані значення)

console.log( arr ); // 5,3,8,1 (не змінюється)*/

// task 3

/*function filterRangeInPlace(arr, a, b) {

    for (let i = 0; i < arr.length; i++) {
        let val = arr[i];

        if (val < a || val > b) {
            arr.splice(i, 1);
            i--;
        }
    }
}

let arr = [5, 3, 8, 1];

filterRangeInPlace(arr, 1, 4);

console.log( arr );*/

/*let arr = [5, 2, 1, -10, 8];

arr.sort( (a, b) => b - a );

console.log(arr);*/

/*function copySorted(arr) {
    let arr_2 = [];

    for (const item of arr) {
        arr_2.push(item);
    }

    return arr_2.sort( (a, b) => a.localeCompare(b) );
}*/

/*function copySorted(arr) {
    return arr.slice().sort();
}

let arr = ["HTML", "JavaScript", "CSS"];

let sorted = copySorted(arr);

console.log( sorted );
console.log( arr );*/

/*let ivan = { name: "Іван", age: 25 };
let petro = { name: "Петро", age: 30 };
let mariya = { name: "Марія", age: 28 };

let users = [ ivan, petro, mariya ];

/!*let names = [];
for (let user of users) {
    names.push( user.name );
}*!/

let names = users.map(item => item.name);

console.log(names);*/

/*let ivan = { name: "Іван", surname: "Іванко", id: 1 };
let petro = { name: "Петро", surname: "Петренко", id: 2 };
let mariya = { name: "Марія", surname: "Мрійко", id: 3 };

let users = [ ivan, petro, mariya ];

let usersMapped = users.map(user => ({
    fullName: `${user.name} ${user.surname}`,
    id: user.id
}));

// for (let user of users) {
// //     usersMapped.push({
// //         fullName: `${user.name} ${user.surname}`,
// //         id: user.id
// //     });
// // }

console.log(usersMapped[0].id);
console.log(usersMapped[0].fullName);*/

/*function sortByAge(arr) {
    return arr.sort( (a, b) => a.age - b.age );
}

let ivan = { name: "Іван", age: 25 };
let petro = { name: "Петро", age: 30 };
let mariya = { name: "Марія", age: 28 };

let arr = [ petro, ivan, mariya ];

console.log(sortByAge(arr));

console.log( arr[0].name );
console.log( arr[1].name );
console.log( arr[2].name );*/

/*function shuffle(array) {
    return array.sort( () => Math.random() - 0.5 );
}

let arr = [1, 2, 3];

console.log( shuffle(arr) );
console.log( shuffle(arr) );
console.log( shuffle(arr) );*/

/*function getAverageAge(users) {
    let sum = 0;
    for (let user of users) {
        sum += user.age;
    }
    return sum / users.length;
}*/

/*function getAverageAge(users) {
    return users.reduce( (prev, user) => prev + user.age, 0) / users.length;
}*/

/*let john = { name: "John", age: 25 };
let pete = { name: "Pete", age: 30 };
let mary = { name: "Mary", age: 29 };

let arr = [ john, pete, mary ];

console.log( getAverageAge(arr) ); // (25 + 30 + 29) / 3 = 28*/

/*function unique(arr) {
    let strings = [];

    for (let string of arr) {
        if(!strings.includes(string)) {
            strings.push(string);
        }
    }

    return strings;
}

let strings = ["Привіт", "Світ", "Привіт", "Світ",
    "Привіт", "Привіт", "Світ", "Світ", ":-O"
];

console.log( unique(strings) ); // Привіт, Світ, :-O*/

/*function groupById(arr) {
    return arr.reduce( (obj, value) => {
        obj[value.id] = value;
        return obj;
    }, {});
}

let users = [
    {id: 'іван', name: "Іван Іванко", age: 20},
    {id: 'ганна', name: "Ганна Іванко", age: 24},
    {id: 'петро', name: "Петро Петренко", age: 31},
];

let usersById = groupById(users);

console.log(usersById);*/
