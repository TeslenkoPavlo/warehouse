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

['Bilbo', 'Gandalf', 'Nazgul'].forEach( (item, index, array) => {
    console.log(`${item} має позицію ${index} в масиві ${array}`);
    }

)
