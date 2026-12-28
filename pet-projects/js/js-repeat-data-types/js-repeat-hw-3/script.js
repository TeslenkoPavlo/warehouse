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

let books = [
    {
        title: 'book_1__',
        pageCount: 100,
        authors: [{author: 'author_1'}],
        genres: [{genre: 'genre_1'}]
    },
    {
        title: 'book_2__',
        pageCount: 200,
        authors: [{author: 'author_2'}],
        genres: [{genre: 'genre_2'}]
    },
    {
        title: 'book_3',
        pageCount: 300,
        authors: [{author: 'author_3'}],
        genres: [{genre: 'genre_3'}]
    }
];

// let largestBook = books[0];
// for (let i = 1; i < books.length; i++) {
//     if (books[i].pageCount > largestBook.pageCount) {
//         largestBook = books[i];
//     }
// }
//
// console.log(largestBook);

let longestTitle = books[0];
let booksTitles = [];

for (let i = 1; i < books.length; i++) {
    if (books[i].title.length > longestTitle.title.length) {
        longestTitle = books[i];
        booksTitles = [books[i]];
    } else if (books[i].title.length === longestTitle.title.length) {
        booksTitles.push(books[i]);
    }
}

console.log(booksTitles);
