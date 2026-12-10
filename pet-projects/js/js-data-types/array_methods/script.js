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

