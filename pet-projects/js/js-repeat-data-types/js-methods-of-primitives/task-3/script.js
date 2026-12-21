'use strict';

/*// явне створення обгортки
let flag = new Boolean(false);

// object
console.log(typeof flag);

// умова спрацює, тому що об'єкти завжди true
if (flag) {
    console.log('Condition is right!');
}*/

// неправильний спосіб перетворення на object
/*let num = new Number('500');
console.log(typeof num, num);*/

// правильний спосіб
/*let num = Number('500');
console.log(typeof num, num);*/

// залишили з історичних причин можливість створення явних обгорток

