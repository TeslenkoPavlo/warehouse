'use strict';

/*let arr = new Array();
let arr = [];*/

/*let fruits = ['Apple', 'Orange', 'Plump'];

console.log( fruits[0] ); // Apple
console.log( fruits[1] ); // Orange
console.log( fruits[2] ); // Plump

fruits[2] = 'pear';

console.log( fruits[2] );

fruits[3] = 'lemon';

console.log( fruits[3] );

console.log( fruits.length );

console.log( fruits );*/

/*let array = [
    'Apple',
    { name: 'Name' },
    true,
    function () { alert('Hello') }
];

// відобразити властивість об'єкта в масиві
console.log( array[1].name );

// відобразити функцію в масиві
array[3]();*/

// Список елементів масиву,
// як і список елементів об’єкта може
// закінчуватись комою:

/*let arr = [
    'Apple',
    'Orange',
    'Plump'
];

// останній елемент масиву
console.log( arr[arr.length -1] ); // Plump

// альтернатива
console.log( arr.at(-1) );*/

/*let fruits = [
    'Apple',
    'Orange',
    'Plump'
];

console.log( fruits.pop() );
console.log( fruits );*/

/*let fruits = [
    'Apple',
    'Orange'
];

fruits.push('Plump');
console.log(fruits);*/

/*let fruits = [
    'Apple',
    'Orange',
    'Plump'
];

console.log( fruits.shift() );
console.log(fruits);*/

/*let fruits = [
    'Orange',
    'Pear'
];

fruits.unshift('Apple');
console.log(fruits);*/

/*let fruits = [
    'Apple'
];

fruits.push('Orange', 'Peach');
fruits.unshift('pineapple', 'Lemon');

console.log( fruits );*/

// let fruits = ['Banana'];

// дві змінні посилаються на масив (масив це також об'єкт)
/*
let arr = fruits;

console.log( arr === fruits ); // true

arr.push('Pear');

console.log(fruits);
*/

/*let fruits =[];

// створюємо властивість, індекс якої набагато перевищує довжину масиву
fruits[99999] = 5;

// створюємо властивість з довільним ім'ям
fruits.age = 25;

console.log(fruits);*/

/*let fruits = [
    'Apple',
    'Orange',
    'Plump'
];

fruits.shift(); // видалити один елемент з початку

fruits.pop();

console.log(fruits);*/

// let arr = ['Apple', 'Orange', 'Pear'];

/*for (let i = 0; i < arr.length; i++) {
    console.log(arr[i]);
}*/

/*for (let fruit of arr) {
    console.log(fruit);
}*/

/*for (let key in arr) {
    console.log(arr[key]);
}*/

/*let fruits = [];
fruits[123] = 'Apple';

console.log( fruits );*/

/*
let arr = [];
console.log(typeof arr);
*/

/*let arr = [1, 2, 3, 4, 5];

arr.length = 2; // скорочуємо до двох елементів
console.log(arr); // [1, 2]

arr.length = 5; // повертаємо попередню довжину
console.log( arr[3] ); // undefied минулі значення вже не відновити*/

// найпростіший спосіб очищення масиву
/*let arr = [1, 2, 3, 4, 5];
arr.length = 0;
console.log(arr);*/

// let arr = new Array('Apple', 'Pear', 'ect');

/*
* якщо аргумент new Array викликається з одним аргументом
* а саме числом він створить порожній масив з довжиною
* яка дорівнює цьому числу
* */
/*let arr = new Array(2);
console.log( arr[0] ); // undefined
console.log( arr.length ); // length 2*/

/*let matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];

console.log( matrix[1][1] ); // 5*/

// toString

/*let arr = [1, 2, 3];

console.log( arr ); // 1 2 3
console.log( String(arr) === '1,2,3' ); // true*/

// все строкі
/*console.log( [] + 1 ); // 1
console.log( [1] + 1 ); // 11
console.log( [1,2] + 1 ); // 1,21*/

/*console.log( [] == [] ); // false
console.log( [0] == [0] ); // false*/

/*console.log( 0 == [] ); // true
console.log( '0' == [] ); // false*/

/*
let arr = [
    'Apple',
    'Orange',
    'Pear'
];

for (let i = 0; i < arr.length; i++) {
    console.log(arr[i]);
}
*/

/*
let fruits = ['Apples', 'Pear', 'Orange'];

let shoppingCart = fruits;
shoppingCart.push('Banana');

// 4 тому що дві змінні посилаються на один масив
console.log( fruits.length );
*/

/*let styles = ['Jazz', 'Blue'];
console.log(styles.toString());
styles.push('Rock-in-Roll');
console.log(styles.toString());
styles[Math.floor((styles.length - 1) / 2)] = 'Classics';
console.log(styles.toString());
styles.shift();
console.log(styles.toString());
styles.unshift('Rap', 'Reggae');
console.log(styles.toString());*/

/*
let arr = ['a', 'b'];

arr.push(function () {
    alert( this );
});

arr[2](); // a,b,function(){...}
*/

/*function sumInput() {
    let arr = [];
    let itemArray;
    let sum = 0;

    do {
        itemArray = prompt('item: ', '');

        if (itemArray === null || itemArray.trim() === '' || isNaN(itemArray)) {
            for (let i = 0; i < arr.length; i++) {
                sum += arr[i];
            }

            return alert(sum);
        }

        arr.push(+itemArray);
    } while(true);
}*/

// sumInput();

/*function sumInput() {

    let numbers = [];

    while (true) {

        let value = prompt('Введіть число: ', 0);

        if (value === null || value === '' || !isFinite(value)) break;

        numbers.push(+value);
    }

    let sum = 0;
    for (let number of numbers) {
        sum += number;
    }

    return sum;
}

alert( sumInput() );*/

/*
function getMaxSubSum(arr) {
    let maxSum = 0;
    let partialSum = 0;

    for (let item of arr) { // for each item of arr
        partialSum += item; // add it to partialSum
        maxSum = Math.max(maxSum, partialSum); // remember the maximum
        if (partialSum < 0) partialSum = 0; // zero if negative
    }

    return maxSum;
}

alert( getMaxSubSum([-1, 2, 3, -9]) ); // 5
alert( getMaxSubSum([-1, 2, 3, -9, 11]) ); // 11
alert( getMaxSubSum([-2, -1, 1, 2]) ); // 3
alert( getMaxSubSum([100, -9, 2, -3, 5]) ); // 100
alert( getMaxSubSum([1, 2, 3]) ); // 6
alert( getMaxSubSum([-1, -2, -3]) ); // 0*/














/*let fruits = ['Apples', 'Pear', 'Orange'];

// масиви це об'єкти вони посилаються на один й той же самий об'єкт
let shoppingCart = fruits;

shoppingCart.push('Banana');

console.log( fruits.length ); // 4*/

/*let styles = ['Jazz', 'Blues'];

console.log(styles);

styles.push('Rock-n-Roll');

console.log(styles);

styles[Math.floor((styles.length - 1)  / 2)] = 'Classics';

console.log(styles);

 styles.shift(); // Jazz

console.log(styles);

styles.unshift('Rap', 'Reggae');

console.log(styles);*/

/*
let arr = ['a', 'b'];

arr.push(function () {
    console.log( this );
});

arr[2](); // // a,b,function(){...}*/

/*function sumInput() {
    let arr = [];

    do {
        let data = prompt('');

        if (data === null || data.trim() === '' || !isFinite(data)) {
            break;
        }

        arr.push(+data);
    } while (true);

    let sum = 0;
    for (const item of arr) {
        sum += item;
    }

    return sum;
}

console.log( sumInput() );*/

let arr = [1, -2, 3, 4, -9, 6];

