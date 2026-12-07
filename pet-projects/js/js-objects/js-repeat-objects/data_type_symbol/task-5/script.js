'use strict';

let sumKey = Symbol('key');

let demo = {
    1: 'Number key',
    [sumKey]: 'String key'
};

/*
* збігаються тому що всі ключи в об'єкті неявно
* стають рядками, окрім символа
* */
console.log(demo[1] === demo['1']); // true

console.log(Object.getOwnPropertySymbols(demo));

/*
* системні символи для використання налаштування різних аспектів
* об'єктів, правила для об'єктів.
* */
