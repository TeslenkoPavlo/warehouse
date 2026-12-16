'use strict';

/*// task 1 - done
for (let i = 0; i < 10; i++) {
    document.write(`<div>something</div>`);
}*/

// task 2 - done
/*for (let i = 0; i < 10; i++) {
    document.write(`<div>something ${i}</div>`);
}*/

// task 3 - done
/*let i = 0;
while (i < 20) {
    document.write('<h1>' + 'something' + '</h1>');
    i++;
}*/

// task 4 - done
/*let i = 0;
while (i < 20) {
    document.write(`<h1>something ${i}</h1>`);
    i++;
}*/

// task 5 - done
/*let listOfItems = ['html', 'css', 'javascript', 'mysql', 'mongodb', 'react', 'angular', 'node.js'];*/

/*document.write(`<ul>`);
for (let i = 0; i < listOfItems.length; i++) {
    document.write(`
                                    <li>${listOfItems[i]}</li>
                             `);
}
document.write(`</ul>`);*/

/*document.write(`<ul>`);
for (let item of listOfItems) {
    document.write(`
            <li>${item}</li>
    `);
}
document.write(`</ul>`);*/

// task 6 - done
/*let products = [
    {
        title: 'milk',
        price: 22,
        image: 'https://picsum.photos/300/300?random=1'
    },
    {
        title: 'juice',
        price: 27,
        image: 'https://picsum.photos/300/300?random=2'
    },
    {
        title: 'tomato',
        price: 47,
        image: 'https://picsum.photos/300/300?random=3'
    },
    {
        title: 'tea',
        price: 15,
        image: 'https://picsum.photos/300/300?random=4'
    }
];*/

/*for (const product of products) {
    document.write(`
        <div class=”product-card”>
            <h3 class=”product-title”>${product.title} ${product.price}</h3>
            <img src='${product.image}' alt=”” class=”product-image”
            style="width: 300px; height: 300px;">
        </div>
    `);
}*/

/*for (const product of products) {
    const TITLE = product.title;
    const PRICE = product.price;
    const IMAGE = product.image;

    document.write(`
                    <div class='product-card'>
                           <h3 class='product-title'>${TITLE}. Price – ${PRICE}</h3>
                            <img src='${IMAGE}' alt='' class='product-image'
                                    style="width: 300px; height: 300px;">
                    </div>
    `);
}*/

// task 7 -
/*let users = [
    { name: 'vasya', age: 31, status: false },
    { name: 'petya', age: 30, status: true },
    { name: 'kolya', age: 29, status: true },
    { name: 'olya', age: 28, status: false },
    { name: 'max', age: 30, status: true },
    { name: 'anya', age: 31, status: false },
    { name: 'oleg', age: 28, status: false },
    { name: 'andrey', age: 29, status: true },
    { name: 'masha', age: 30, status: true },
    { name: 'olya', age: 31, status: false },
    { name: 'max', age: 31, status: true }
];*/

/*for (let i = 0; i < users.length; i++) {
    if (users[i].status) {
       console.log(users[i]);
    }
}
console.log('');
for (let i = 0; i < users.length; i++) {
    if (!users[i].status) {
        console.log(users[i]);
    }
}
console.log('');
for (let i = 0; i < users.length; i++) {
    if (users[i].age > 30) {
        console.log(users[i]);
    }
}*/

/*for (const user of users) {
    if(user.status) {
        console.log(user);
    }
}*/
// user.status.if -> побудує блок іф
/*for (const user of users) {
    if (!user.status) {
        console.log(user);
    }
}*/
/*for (const user of users) {
    if (user.age > 30) {
        console.log(user);
    }
}*/
