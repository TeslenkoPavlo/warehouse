'use strict';

/*const arr = [1, 2, 3, 4, 6];
const arr_1 = ['1', '2', '3', '4', '5'];
const arr_2 = [
    1, 2, 3, 4, 5,
    '1', '2', '3', '4', '5',
    false, false, true, false, true
];
console.log(arr, arr_1, arr_2);*/

/*const arr = [];

arr[0] = 0;
arr[1] = 'str';

console.log(arr);*/

/*const arr = [2,17,13,6,22,31,45,66,100,-18];

// let i = 0;
// while(i < arr.length) {
//     console.log(arr[i]);
//     i++;
// }

// for (let i = 0; i < arr.length; i++) {
//     console.log(arr[i]);
// }

// let i = 0;
// while(i < arr.length) {
//     if (i % 2 !== 0) {
//         console.log(arr[i]);
//     }
//     i++;
// }

// for (let i = 0; i < arr.length; i++) {
//     if (i % 2 !== 0) {
//         console.log(arr[i]);
//     }
// }

// let i = 0;
// while(i < arr.length) {
//     if (arr[i] % 2 === 0) {
//         console.log(arr[i]);
//     }
//     i++;
// }

// for (let i = 0; i < arr.length; i++) {
//     if (arr[i] % 2 === 0) {
//         console.log(arr[i]);
//     }
// }

// for (let i = 0; i < arr.length; i++) {
//     if (arr[i] % 3 === 0) {
//         arr[i] = 'okten';
//     }
// }

// for (let i = arr.length - 1; i >= 0; i--) {
//     console.log(i, arr[i]);
// }

// let i = arr.length - 1;
// while(i >= 0) {
//     console.log(i, arr[i]);
//     i--;
// }

// for (let i = arr.length - 1; i >= 0; i--) {
//     console.log(arr[i]);
// }

// let i = arr.length - 1;
// while(i >= 0) {
//     if (i % 2 !== 0) {
//         console.log(arr[i]);
//     }
//     i--;
// }

// for (let i = arr.length - 1; i >= 0; i--) {
//     if (i % 2 !== 0) {
//         console.log(arr[i]);
//     }
// }

// let i = arr.length - 1;
// while(i >= 0) {
//     if (arr[i] % 2 === 0) {
//         console.log(arr[i]);
//     }
//     i--;
// }

// for (let i = arr.length - 1; i >= 0; i--) {
//     if (arr[i] % 2 === 0) {
//         console.log(arr[i]);
//     }
// }

// for (let i = arr.length - 1; i >= 0; i--) {
//     if (arr[i] % 3 === 0) {
//         arr[i] = 'okten';
//     }
// }*/

/*const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

for (let i = 0; i < arr.length; i++) {
    console.log(arr[i]);
}*/

/*const arr = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'];

for (const item of arr) {
    console.log(item);
}*/

/*const arr = [1, 2, 3, true, false, '6', '8', '8', null, undefined];

for (const item of arr) {
    console.log(item);
}*/

/*const arr = [1, 2, 3, '4', '5', '6', '7', true, false, '10'];

for (const item of arr) {
    if (typeof item === 'boolean') {
        console.log(item);
    }
}*/

/*const arr = [1, 2, 3, '4', '5', '6', '7', true, false, '10'];

for (const item of arr) {
    if (typeof item === 'number') {
        console.log(item);
    }
}*/

/*const arr = [1, 2, 3, '4', '5', '6', '7', true, false, '10'];

for (const item of arr) {
    if (typeof item === 'string') {
        console.log(item);
    }
}*/

/*const arr = [];

arr[0] = 0;
arr[1] = 1;
arr[2] = 2;
arr[3] = null;
arr[4] = '4';
arr[5] = 5;
arr[6] = 6;
arr[7] = 7;
arr[8] = 8;
arr[9] = 9;

for (const item of arr) {
    console.log(item);
}*/

/*for (let i = 0; i < 10; i++) {
    console.log(i + 1);
    document.write(`<h1>${i + 1}</h1>`);
}*/

/*for (let i = 0; i < 100; i++) {
    console.log(i + 1);
    document.write(`<h1>${i + 1}</h1>`);
}*/

/*for (let i = 0; i < 200; i += 2) {
    console.log(i + 1);
    document.write(`<h1>${i + 1}</h1>`);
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

// let books = [
//     {
//         title: 'book_1__',
//         pageCount: 100,
//         authors: [{author: 'author_1'}],
//         genres: [{genre: 'genre_1'}]
//     },
//     {
//         title: 'book_2__',
//         pageCount: 200,
//         authors: [{author: 'author_2'}],
//         genres: [{genre: 'genre_2'}, {genre: 'genre_1'}]
//     },
//     {
//         title: 'book_3',
//         pageCount: 300,
//         authors: [{author: 'author_3'}, {author: 'author_3'}],
//         genres: [{genre: 'genre_3'}, {genre: 'genre_2'}]
//     }
// ];

// let largestBook = books[0];
// for (let i = 1; i < books.length; i++) {
//     if (books[i].pageCount > largestBook.pageCount) {
//         largestBook = books[i];
//     }
// }
//
// console.log(largestBook);

// let moreGenres = 0;
// let arrGenres = [];
//
// for (let i = 0; i < books.length; i++) {
//     if (books[i].genres.length > moreGenres) {
//         moreGenres = books[i].genres.length;
//         arrGenres = [books[i]];
//     } else if (books[i].genres.length === moreGenres) {
//         arrGenres.push(books[i]);
//     }
// }
//
// console.log(arrGenres);

// let longestTitle = 0;
// let booksTitles = [];
//
// for (let i = 0; i < books.length; i++) {
//     if (books[i].title.length > longestTitle) {
//         longestTitle = books[i].title.length;
//         booksTitles = [books[i]];
//     } else if (books[i].title.length === longestTitle) {
//         booksTitles.push(books[i]);
//     }
// }
//
// console.log(booksTitles);

/*let authors = [];

for (let i = 0; i < books.length; i++) {
    // if (books[i].authors.length === 2) {
    //     authors.push(books[i]);
    // }
    if (books[i].authors.length === 1) {
        authors.push(books[i]);
    }
}

console.log(authors);*/

/*let arr = [];

for (let i = 0; i < 100; i++) {
    if (i % 2 === 0) {
        arr.push(i);
    }
}
console.log(arr);*/

/*let arr = [];

for (let i = 0; i < 100; i++) {
    if (i % 2 !== 0) {
        arr.push(i);
    }
}

console.log(arr);*/

/*let arr = [];

for (let i = 0; i < 20; i++) {
    arr.push( Math.floor( Math.random() * 10 ) );
}

console.log(arr);*/

/*let arr = [];

for (let i = 0; i < 20; i++) {
    arr.push( Math.floor (Math.random() * (732 - 8 + 1) ) + 8);
}

console.log(arr);*/

/*
let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

for (let i = 2; i < arr.length; i += 3) {
    if (arr[i] % 2 === 0) {
        console.log(arr[i]);
    }
}
*/

/*
let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let newArr = [];

for (let i = 2; i < arr.length; i += 3) {
    if (arr[i] % 2 === 0) {
        console.log(arr[i]);
        newArr.push(arr[i]);
    }
}
console.log(newArr);
*/

/*
let arr = [ 1, 2, 3, 5, 7, 9, 56, 8, 67 ];

for (let i = 0; i < arr.length - 1; i++) {
    if (arr[i + 1] % 2 === 0) {
        console.log(arr[i]);
    }
}
*/

/*let arr = [100,250,50,168,120,345,188];

let sum = 0;
for (const num of arr) {
    sum += num;
}

console.log( +( sum / arr.length ).toFixed(2) );*/

/*let arr = [];

for (let i = 0; i < 10; i++) {
    arr.push( Math.floor(Math.random() * 10) );
}

let newArr = [];
for (let item of arr) {
    newArr.push( item * 5 );
}

console.log(arr);
console.log(newArr);*/

/*let arr = ['1', '2', '3', 4, 5, true, false, undefined, null];

let numArr = [];
for (const item of arr) {
    if (Number.isFinite(item)) {
        numArr.push(item);
    }
}

console.log(numArr);*/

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

let newArr = [];
for (let i = 0; i < usersWithId.length; i++) {
    for (let j = 0; j < citiesWithId.length; j++) {
        if (usersWithId[i].id === citiesWithId[j].user_id) {
            newArr.push({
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
        }
    }
}

console.log(newArr);*/

/*
let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

for (const item of arr) {
    if (item % 2 === 0) {
        console.log(item);
    }
}
*/

/*let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let newArr = [];

for (const item of arr) {
    newArr.push(item);
}
console.log(newArr);*/

/*let arr = ['a', 'b', 'c'];

let str = '';
for (let i = 0; i < arr.length; i++) {
    str += arr[i];
}
console.log(str);*/

/*
let arr = ['a', 'b', 'c'];

let i = 0;
let str = '';
while (i < arr.length) {
    str += arr[i];
    i++;
}
console.log(str);
*/

/*let arr = ['a', 'b', 'c'];

let str = '';
for (const item of arr) {
    str += item;
}
console.log(str);*/
