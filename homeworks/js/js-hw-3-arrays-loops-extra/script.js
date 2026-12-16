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

const books = [
    {
        title: "Дюна",
        pages: 704,
        authors: [
            { firstName: "Френк", lastName: "Герберт" }
        ],
        genres: ["Наукова фантастика", "Пригоди"]
    },
    {
        title: "Добрі передвісники",
        pages: 416,
        authors: [
            { firstName: "Террі", lastName: "Пратчетт" },
            { firstName: "Ніл", lastName: "Ґейман" }
        ],
        genres: ["Фентезі", "Гумор"]
    },
    {
        title: "Талісман",
        pages: 784,
        authors: [
            { firstName: "Стівен", lastName: "Кінг" },
            { firstName: "Пітер", lastName: "Страуб" }
        ],
        genres: ["Фентезі", "Жахи", "Пригоди"]
    },
    {
        title: "1984",
        pages: 328,
        authors: [
            { firstName: "Джордж", lastName: "Орвелл" }
        ],
        genres: ["Антиутопія", "Політична фантастика"]
    },
    {
        title: "Дванадцять стільців",
        pages: 384,
        authors: [
            { firstName: "Ілля", lastName: "Ільф" },
            { firstName: "Євген", lastName: "Петров" }
        ],
        genres: ["Сатира", "Пригоди", "Класика"]
    }
];

/*let bigBook = books[0];
for (let i = 1; i < books.length; i++) {
    if (books[i].pages > bigBook.pages) {
        bigBook = books[i];
    }
}
console.log(bigBook);*/

const Book = books.reduce((max, book) => (book.pages > max.pages ? book : max));
console.log(Book.title, Book.pages); // Талісман 784
