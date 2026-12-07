'use strict';

let product = {};

product.title = 'Notebook';
product.price = 25000;

product['in stock'] = true;

let dynamicKey = 'category';

product[dynamicKey] = 'electronics';

delete product.price;

/*
* {
    "title": "Notebook",
    "in stock": true,
    "category": "electronics"
}
* */
console.log(product);
