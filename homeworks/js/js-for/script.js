'use strict';

/*let users = [
    {name: 'masha', age: 23, status: true},
    {name: 'dasha', age: 53, status: false},
    {name: 'annya', age: 9, status: true},
    {name: 'stas', age: 33, status: false},
    {name: 'ilona', age: 27, status: true},
    {name: 'artem', age: 12, status: false},
    {name: 'nikita', age: 25, status: true},
    {name: 'nikita', age: 25, status: true},
    {name: 'nikita', age: 25, status: true},
    {name: 'nikita', age: 25, status: true},
];*/

// console.log(users.length);
/*debugger;
for (let i = 2; i < users.length - 1; i++) {
    console.log(users[i]);
}*/


// itar + enter or tab
/*for (let i = 0; i < users.length; i++) {
    const user = users[i];
}*/

/*for (let i = 0; i < users.length; i++) {
    let user = users[i];
    document.write(`<h3>${user.name} -
                                        ${user.age} -
                                        ${user.status}
                                </h3>`);
}*/

let products = [
    { id: 1, name: "Бездротові навушники", price: 3499 },
    { id: 2, name: "Механічна клавіатура", price: 4200 },
    { id: 3, name: "Рюкзак міський", price: 1850 },
    { id: 4, name: "Розумний годинник", price: 5100 },
    { id: 5, name: "Термокружка 450мл", price: 650 }
];

for (let i = 0; i < products.length; i++) {
    const product = products[i];
    document.write(`<div class="target">
                                    <h2>${product.name} - ${product.price} UAH</h2>
                                    <p style="font-size: 24px;">${product.id}</p>
                                    <img src="" alt="">
                                </div>`);
}
