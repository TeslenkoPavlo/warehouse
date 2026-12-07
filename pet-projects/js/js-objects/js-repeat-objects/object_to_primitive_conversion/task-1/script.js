'use strict';

let wallet = {
    currency: 'UAH',
    amount: 500
};

let anotherWallet = {
    currency: 'UAH',
    amount: 300
};

let cache = {};

console.log(cache[wallet] = 1); // string
console.log(wallet + 100); // default
console.log(wallet > anotherWallet); // number
console.log(Number(wallet)); // number
console.log(wallet == 500); // default

/*
* всі об'єкти є істиними 
* */

alert(wallet); // [object Object]
