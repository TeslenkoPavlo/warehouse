'use strict';

/*
* ітеративні об'єкти є узагальненням масивів. Це концепція, яка нам дозволяє зробити
* об'єкт придатним для використання циклу for..of
* */

/*let range = {
    from: 1,
    to: 5
};

range[Symbol.iterator] = function() {

    return {
        current: this.from,
        last: this.to,

        next() {
            if (this.current <= this.last) {
                return { done: false, value: this.current++ };
            } else {
                return { done: true };
            }
        }
    };
};

for (let num of range) {
    console.log(num); // 1, потім 2, 3, 4, 5
}*/

/*let range = {
    from: 1,
    to: 5,

    [Symbol.iterator]() {
        this.current = this.from;
        return this;
    },

    next() {
        if (this.current <= this.to) {
            return { done: false, value: this.current++ };
        } else {
            return { done: true };
        }
    }
};

// for (let num of range) {
//     console.log(num); // 1, тоді 2, 3, 4, 5
// }*/

/*
* перебирає по символьно рядок
* */
/*for (let char of 'test') {
    console.log(char); // t, потім e, потім s, потім t
}*/

/*let str = '𝒳😂';
for (let char of str) {
    console.log(char); // 𝒳, і потім 😂
}*/

/*let str = 'Hello';

// робить те ж саме, як
// for (let char of str) alert(char)

let iterator = str[Symbol.iterator]();

while (true) {
    let result = iterator.next();
    if (result.done) break;
    console.log(result.value); // виводить символи один за одним
}*/

/*
* ітеративні - це об'єкти, які реалізують метод Symbol.itarator,
* як описано вище
*
* псевдомасиви - це об'єкти які мають індекси та length
* тому вони виглядають як масиви
* */

/*
* наприклад, рядки є ітеративними об'єктами
* (for...of працює на них) та псевдомасивами
* (у них є числові індекси та length)
* */

/*// псевдомасив, але не ітеративний об'єкт
let arrayLike = { // має індекси та length => псевдомасиви
    0: 'Hello',
    1: 'World',
    length: 2
};

// Помилка (немає Symbol.iterator)
for (let num of arrayLike) {
    console.log(num);
}*/

/*
* Array.from -> приймає ітерований об'єкт або псевдомасив
* і робить з нього справжній масив. Тоді ми можемо
* викликати на ньому методи масиву
* */
/*let arrayLike = {
    0: 'Hello',
    1: 'World',
    length: 2
};

let arr = Array.from(arrayLike);
console.log( arr.pop() ); // World*/

/*
* Array.from у рядку бере об'єкт, перевіряє його на ітерабельність або
* на те, що це псевдомасив, потім створює новий масив і копіює до
* нього всі елементи.
* */

/*let arr = Array.from(range);
console.log(arr); // (array toString conversion works)*/

// синтаксис для Array.from(obj[, mapFn, thisArg])
/*
* mapFn є необов'язковим (опціональним) аргументом-функції
* яка буде застосовуватись до кожного елемента перед його
* додавання до масиву, а thisArg -> також необов'язковий
* аргумент, який дозволяє встановити this для виклику mapFn.
* */

// підраховує квадрат кожного числа
/*let arr = Array.from(range, num => num * num);

console.log(arr); // [1, 4, 9, 16, 25]*/

/*let str = '𝒳😂';

// рядок на масив символів
let chars = Array.from(str);

console.log(chars[0]); //  𝒳
console.log(chars[1]); //  😂
console.log(chars.length); // 2
console.log(chars);*/

/*// аналогічно
// Array.from внутрішньо робить цей самий цикл
let str = '𝒳😂';

let chars = [];
for (const char of str) {
    chars.push(char);
}

console.log(chars); // ['𝒳', '😂']*/

/*function slice(string, start, end) {
    return Array.from(string).slice(start, end).join(' ');
}

let str = '𝒳😂𩷶';

console.log( slice(str, 1, 3) ); // 😂𩷶

console.log( str.slice(1, 3) ); // сміття (дві частини різних сурогатних пар)*/

