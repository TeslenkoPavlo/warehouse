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
    this.getDiscountPrice = function(discountPercent) {
        if (discountPercent < 0 || discountPercent > 100) {
            return 'Write a value between 0 and 100';
        }

        let discountPrice = this.price - ((this.price * discountPercent) / 100);
        return discountPrice;
    }
    // return this
}

let phone = new Product('smartphone', 15000);

console.log(phone.getDiscountPrice(10));

/*let user = {
    name: 'smartphone',
    price: 15000,
    isAvaible: true
};*/

// console.log(phone);
