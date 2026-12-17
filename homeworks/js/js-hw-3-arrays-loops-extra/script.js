'use strict';

/*const arrNum = [1, 2, 3, 4, 5];
const arrString = ['1', '2', '3', '4', '5'];
const arrAll = [1, 2, '3', '4', true];
console.table(arrNum);
console.table(arrString);
console.table(arrAll);*/

/*let arr = [];
arr[0] = 'value';
arr[1] = 'another_value';
console.log(arr);*/

// let arr = [2, 17, 13, 6, 22, 31, 45, 66, 100, -18];

/*let i = 0;
while (i < arr.length) {
    console.log(arr[i]);
    i++;
}*/

/*for (let i = 0; i < arr.length; i++) {
    console.log(arr[i]);
}*/

/*let i = 0;
while (i < arr.length) {
    if (i % 2 !== 0) {
        console.log(i, arr[i]);
    }
    i++;
}*/

/*for (let i = 0; i < arr.length; i++) {
    if (i % 2 !== 0) {
        console.log(i, arr[i]);
    }
}*/

/*let i = 0;
while (i < arr.length) {
    if (arr[i] % 2 === 0) {
        console.log(i, arr[i]);
    }
    i++;
}*/

/*for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
        console.log(i, arr[i]);
    }
}*/

/*for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 3 === 0) {
        arr[i] = 'okten';
    }
}
console.log(arr);*/

/*for (let i = arr.length - 1; i >= 0; i--) {
    console.log(i, arr[i]);
}*/

/*let i = arr.length - 1;
while (i >= 0) {
    console.log(i, arr[i]);
    i--;
}*/

/*for (let i = arr.length - 1; i >= 0; i--) {
    console.log(i, arr[i]);
}*/

/*let i = arr.length - 1;
while (i >= 0) {
    if (i % 2 !== 0) {
        console.log(i, arr[i]);
    }
    i--;
}*/

/*for (let i = arr.length - 1; i >= 0; i--) {
    if (i % 2 !== 0) {
        console.log(i, arr[i]);
    }
}*/

/*let i = arr.length - 1;
while (i >= 0) {
    if (arr[i] % 2 === 0) {
        console.log(i, arr[i]);
    }
    i--;
}*/

/*for (let i = arr.length - 1; i >= 0; i--) {
    if (arr[i] % 2 === 0) {
        console.log(i, arr[i]);
    }
}*/

/*let i = arr.length - 1;
while (i >= 0) {
    if (arr[i] % 3 === 0) {
        arr[i] = 'okten';
    }
    i--;
}
console.log(arr);*/

/*for (let i = arr.length - 1; i >= 0; i--) {
    if (arr[i] % 3 === 0) {
        arr[i] = 'okten';
        console.log(i, arr[i]);
    }
}*/

/*let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

for (let i = 0; i < arr.length; i++) {
    console.log(i, arr[i]);
}*/

/*const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

for (let num of arr) {
    console.log(num);
}*/

/*const arr = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'];

for (let str of arr) {
    console.log(str);
}*/

/*const arr = [1, 2, 3, '4', '5', '6', null, undefined, NaN, true];

for (const item of arr) {
    console.log(item);
}*/

/*const arr = [1, 2, 3, '4', '5', '6', true, false, 9, '10'];

for (const item of arr) {
    if (typeof item === 'boolean') {
        console.log(item);
    }
}

console.log('');
for (let i = 0; i < arr.length; i++) {
    if (typeof arr[i] === 'number') {
        console.log(arr[i]);
    }
}

console.log('');
let i = 0;
while (i < arr.length) {
    if (typeof arr[i] === 'string') {
        console.log(arr[i]);
    }
    i++;
}*/

/*const arr = [];

arr[0] = 1;
arr[1] = 2;
arr[2] = 3;
arr[3] = '4';
arr[4] = '5';
arr[5] = '6';
arr[6] = null;
arr[7] = undefined;
arr[8] = true;
arr[9] = false;

for (const item of arr) {
    console.log(item);
}*/

/*for (let i = 0; i < 10; i++) {
    console.log(i);
    document.write(`<h1>${i}</h1>`);
}*/

/*for (let i = 0; i < 100; i++) {
    console.log(i);
    document.write(`<h1>${i}</h1>`);
}*/

// щоб вийшло рівно 100 ітерацій то треба збілишити верхню межу вдвічі
// тому що крок збільшили в два раза значить значень буде в два раза меньше
/*for (let i = 0; i < 200; i += 2) {
    console.log(i);
    document.write(`<h1>${i}</h1>`);
}*/

/*for (let i = 0; i < 100; i++) {
    if (i % 2 === 0) {
        console.log(i);
        document.write(`<h1>${i}</h1>`);
    }
}*/

/*for (let i = 0; i < 100; i++) {
    if (i % 2 !== 0) {
        console.log(i);
        document.write(`<h1>${i}</h1>`);
    }
}*/

/*const books = [
    {
        title: "Дюна",
        pages: 704,
        authors: [
            "Френк Герберт"
        ],
        genres: ["Наукова фантастика", "Пригоди"]
    },
    {
        title: "Добрі передвісники",
        pages: 416,
        authors: [ "Террі Пратчетт", "Ніл Ґейман"],
        genres: ["Фентезі", "Гумор"]
    },
    {
        title: "Талісман",
        pages: 784,
        authors: [ "Стівен Кінг", "Пітер Страуб"],
        genres: ["Фентезі", "Жахи", "Пригоди"]
    },
    {
        title: "1984",
        pages: 328,
        authors: [ "Джордж Орвелл"],
        genres: ["Антиутопія", "Політична фантастика"]
    },
    {
        title: "Дванадцять стільців",
        pages: 384,
        authors: ["Ілля Ільф", "Євген Петров"],
        genres: ["Сатира", "Пригоди", "Класика"]
    }
];*/

/*let bigBook = books[0];
for (let i = 1; i < books.length; i++) {
    if (books[i].pages > bigBook.pages) {
        bigBook = books[i];
    }
}
console.log(bigBook);*/

/*const Book = books.reduce((max, book) => (book.pages > max.pages ? book : max));
console.log(Book.title, Book.pages); // Талісман 784*/

/*let maxGenres = 0;
let topBooks = [];

for (let i = 0; i < books.length; i++) {
    const count = books[i].genres.length;

    if (count > maxGenres) {
        maxGenres = count;
        topBooks = [books[i]];
    } else if (count === maxGenres) {
        topBooks.push(books[i]);
    }
}
console.log(topBooks);*/

/*let bigTitle = books[0];

for (let i = 1; i < books.length; i++) {
    if (books[i].title.length > bigTitle.title.length) {
        bigTitle = books[i];
    }
}
console.log(bigTitle);*/

/*let longestBooks = books.length > 0 ? [books[0]] : [];

for (let i = 1; i < books.length; i++) {
    const currentLength = books[i].title.length;
    const maxLength = longestBooks[0].title.length;

    if (currentLength > maxLength) {
        longestBooks = [books[i]];
    } else if (currentLength === maxLength) {
        longestBooks.push(books[i]);
    }
}
console.log(longestBooks);*/

/*let allTwoAuthors = [];

for (let i = 0; i < books.length; i++) {
    if (books[i].authors.length === 2) {
        allTwoAuthors.push(books[i]);
    }
}
console.log(allTwoAuthors);*/

/*let allOneAuthors = [];

for (let i = 0; i < books.length; i++) {
    if (books[i].authors.length === 1) {
        allOneAuthors.push(books[i]);
    }
}
console.log(allOneAuthors);*/

/*let arr = [];

for (let i = 0; i < 100; i++) {
    if (i % 2 === 0) {
        arr.push(i);
    }
}
console.log(arr, arr.length);*/

/*let arr = [];

for (let i = 2; i <= 100; i += 2) {
    arr.push(i);
}
console.log(arr, arr.length);*/

/*let arr = [];

for (let i = 0; i < 100; i++) {
    if (i % 2 !== 0) {
        arr.push(i);
    }
}
console.log(arr, arr.length);*/

/*let arr = [];

for (let i = 1; i <= 100; i += 2) {
    arr.push(i);
}
console.log(arr, arr.length);*/

/*let arr = [];

for (let i = 0; i < 20; i++) {
    arr.push( Math.floor(Math.random() * 100) );
}
console.log(arr);*/

/*let arr = [];

for (let i = 0; i < 20; i++) {
    arr.push( Math.floor(Math.random() * 725) + 8 );
}
console.log(arr);*/

// let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20];

/*for (let i = 2; i < arr.length; i += 3) {
    console.log(arr[i]);
}*/

/*for (let i = 2; i < arr.length; i += 3) {
    if (arr[i] % 2 === 0) {
        console.log(arr[i]);
    }
}*/

/*let new_arr = [];

for (let i = 2; i < arr.length; i += 3) {
    if (arr[i] % 2 === 0) {
        console.log(arr[i]);
        new_arr.push(arr[i]);
    }
}
console.log(new_arr);*/

/*let arr = [1, 2, 3, 5, 7, 9, 56, 8, 67];

for (let i = 0; i < arr.length - 1; i++) {
    if (arr[i + 1] % 2 === 0) {
        console.log(arr[i]);
    }
}*/

/*let arr = [100, 250, 50, 168, 120, 345, 188];

let sum = 0;
for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
}
console.log( +(sum / arr.length).toFixed(2) );*/

/*
let x = Math.floor( (Math.random() * 10) + 1 );
let y = Math.floor( (Math.random() * 10) + 1 );
let z = Math.floor( (Math.random() * 10) + 1 );
let a = Math.floor( (Math.random() * 10) + 1 );
let b = Math.floor( (Math.random() * 10) + 1 );

let arr = [x, y, z, a, b];

console.log(arr);

let new_arr = [];

for (let i = 0; i < arr.length; i++) {
    arr[i] *= 5;
    new_arr.push(arr[i]);
}

console.log(new_arr);
*/

/*const arr = [];

for (let i =  0; i < 5; i++) {
    arr.push( Math.floor(Math.random() * 10 ) + 1 );
}
console.log(arr);

const newArr = [];

for (let i = 0; i < arr.length; i++) {
    newArr.push(arr[i] * 5);
}
console.log(newArr);*/

/*const arr = [1, 2, 3, 4, 5, '6', '7', '8', true, null];
const new_arr = [];

for (let i = 0; i < arr.length; i++) {
    if (typeof arr[i] === 'number') {
        new_arr.push(arr[i]);
    }
}

console.log(new_arr);*/

/*const arr = [1, 2, 3, 4, 5, '6', '7', '8', true, null];
const newArr = [];

for (const item of arr) {
    if (Number.isFinite(item)) {
        newArr.push(item);
    }
}
console.log(newArr);

// ще коротший варіант
console.log( arr.filter(Number.isFinite) );*/

/*let usersWithId = [
    {id: 1, name: 'vasya', age: 31, status: false},
    {id: 2, name: 'petya', age: 30, status: true},
    {id: 3, name: 'kolya', age: 29, status: true},
    {id: 4, name: 'olya', age: 28, status: false}
];

let citiesWithId = [
    {user_id: 3, country: 'USA', city: 'Portland'},
    {user_id: 1, country: 'Ukraine', city: 'Ternopil'},
    {user_id: 2, country: 'Poland', city: 'Krakow'},
    {user_id: 4, country: 'USA', city: 'Miami'}
];

let users = [];*/

/*for (let i = 0; i < usersWithId.length; i++) {
    for (let j = 0; j < citiesWithId.length; j++) {
        if (usersWithId[i].id === citiesWithId[j].user_id) {
            usersWithId[i].address = citiesWithId[j];
            users.push(usersWithId[i]);
            break;
        }
    }
}
console.log(users);*/

/*for (let i = 0; i < usersWithId.length; i++) {
    for (let j = 0; j < citiesWithId.length; j++) {
        if (usersWithId[i].id === citiesWithId[j].user_id) {
            users.push({
                id: usersWithId[i].id,
                name: usersWithId[i].name,
                age: usersWithId[i].age,
                status: usersWithId[i].status,
                address: {
                    user_id: citiesWithId[j].user_id,
                    country: citiesWithId[j].country,
                    city: citiesWithId[j].city
                }
            });
            break;
        }
    }
}
console.log(users);*/

/*let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
        console.log(arr[i]);
    }
}*/

/*const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const newArr = [];

for (let i = 0; i < arr.length; i++) {
    newArr.push(arr[i]);
}

console.log(newArr);*/

/*let arr = ['a', 'b', 'c'];

let str = '';
for (let i = 0; i < arr.length; i++) {
    str += arr[i];
}
console.log(str);*/

/*let arr = ['a', 'b', 'c'];

let str = '';
let i = 0;
while (i < arr.length) {
    str += arr[i];
    i++;
}
console.log(str);*/

/*let arr = ['a', 'b', 'c'];

let str = '';
for (const item of arr) {
    str += item;
}
console.log(str);*/
