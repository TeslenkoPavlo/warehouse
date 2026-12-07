'use strict';

let order1 = {
    id: 101,
    delivery: {
        courier: {
            phone: '+380501234567'
        }
    }
};

let order2 = {
    id: 102,
    delivery: null
};

// undefined
console.log(order2.delivery?.courier.phone);


/*
* якщо courier буде undefined, то далі
* вираз буде undefined.phone і це буде помилкою
* та якщо постійно використовувати
* опціональний ланцюжок, то деякі помилки
* будуть замовчуватися там де вони могли б виникнуть
* */
// +380501234567
console.log(order1.delivery?.courier.phone);

/*
* не можна ставити опціональний ланцюжок
* всюди, тому що деякі значення повинні завжди
* повертатися, а не бути під питанням
* */

