'use strict';

// Part A
/*let customer = {};
let discountCode =
    customer.promo &&
    customer.promo.code &&
    customer.promo.code.value;

let discountCode = customer.promo?.code?.value;*/

// Part B
/*let declaredUser;
console.log(declaredUser?.name); // undefined*/

/*
* script.js:19 Uncaught
* ReferenceError:
* undeclaredUser is not defined
    at
* */
// console.log(undeclaredUser?.name);

/*
* тому що в першому випадку ми намагаємося
* прочитати властивість ім'я з існуючої змінної
* і тому undefined тому що ім'я немає
* в другому випадку змінна не оголошена
* опціональний ланцюжок не працює
* з не оголошеними змінами
* */
