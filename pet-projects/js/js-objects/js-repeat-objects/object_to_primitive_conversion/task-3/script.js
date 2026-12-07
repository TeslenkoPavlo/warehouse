'use strict';

let account = {
    owner: 'Olena',
    balance: 1200,

    toString() {
        return this.owner;
    },

    valueOf() {
        return this.balance;
    }
};

/*
* якщо в valueOf повернути об'єкт this
* перший алерт буде як є бо спрацює ту стрінг
* другий NaN тому що ту стрінг поверене олена
* а це не число
* третій раз відбудеться перетворення числа в рядок
* і контеканація рядків Order Olena300
* */
/*
* якщо залишити тільки toString то
* в першому разі буде повернен
* властивість овнер
* другий NaN
* третій конктеканація рядків
* */
alert(account); // Order Olena
alert(+account); // 1200
alert(account + 300); // 1500
