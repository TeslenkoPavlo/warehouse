'use strict';

let order = {
    id: 'ORD-77',
    price: 250
};

order[Symbol.toPrimitive] = function(hint) {
    if (hint === 'string') {
        return 'Order ' + this.id;
    }

    return this.price;
};

alert(order); // Order ORD-77
alert(+order); // 250
alert(order + 50); // 300

/*
* метод Symbol.toPrimitive повинен повертнути
* обов'язково примітив а не об'єкт
* в іншому випадку код спричинить помилку
* */
