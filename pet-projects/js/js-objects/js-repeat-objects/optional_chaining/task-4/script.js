'use strict';

let user1 = { name: 'Olena' };
let user2 = null;

delete user1?.name;
delete user2?.name;
/*console.log(user1); // Object
console.log(user2); // null*/

// Uncaught SyntaxError: Invalid left-hand side in assignment
// user2?.name = 'Ivan';
/*
* опціональний ланцюжок потрібен для
* тільки читання та видалення з оператором delete
* для запису його не можна використовувати
* */
