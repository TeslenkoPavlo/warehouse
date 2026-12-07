'use strict';

/*
* оператор new робить на зразок
* */
function Product(name, price) {
    // this = {};

    // додає властивості до this
    this.name = name;
    this.price = price;
    this.isAvalible = true;

    // return this
}

let phone = new Product('smartphone', 15000);

let user = {
    name: 'smartphone',
    price: 15000,
    isAvaible: true
};

// console.log(phone);
