'use strict';

/*// функція генератор
function *foo() {
    yield 100;
    yield 200;
    yield 300;
}

// в підвішеному стані
let fooGenerator = foo();
console.log(fooGenerator); // foo {<suspended>}

// value значення 10 а done чи останній це елемент
console.log(fooGenerator.next()); // {value: 100, done: false}
// ....
// ....
// ....
console.log(fooGenerator.next()); // {value: 200, done: false}
// ...
// ...
console.log(fooGenerator.next()); // {value: 300, done: false}
//...
console.log(fooGenerator.next()); // {value: undefined, done: true}*/

/*
function *cardsHolder() {
    const cards = [
        {value: 6, suite: 'diamond'},
        {value: 7, suite: 'spade'},
        {value: 8, suite: 'diamond'},
        {value: 9, suite: 'spade'},
    ];
    for (const card of cards) {
        yield card;
    }
}

let cardsHolderGenerator = cardsHolder();
let card1 = cardsHolderGenerator.next();
console.log( card1.value );
// ....
// ....
// ....
// ....
// ....
let card2 = cardsHolderGenerator.next();
console.log( card2.value );
// ...
// ...
// ...
// ...
// ...
const card3Data = cardsHolderGenerator.next().value;
console.log(card3Data);*/
