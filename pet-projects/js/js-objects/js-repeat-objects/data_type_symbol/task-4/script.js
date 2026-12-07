'use strict';

let sessionA = Symbol.for('appSession');
let sessionB = Symbol.for('appSession');

/*
* це один і той же символ, тому що змінні посилаються
* на однаковий символ appSession
* */
// console.log(sessionA === sessionB); // true

let localSession = Symbol('appSession');

/*
* false тому що це логічно це локальний символ а то глобальний
* */
// console.log(sessionA === localSession); // false

console.log( Symbol.keyFor(sessionA) );

/*
* undefined тому що символ не глобальний
* */
console.log( Symbol.keyFor(localSession) ); // undefined

console.log( localSession.description );
