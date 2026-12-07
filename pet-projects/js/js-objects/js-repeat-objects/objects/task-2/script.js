'use strict';

// Property Value Shorthand
// {brand: brand} => {brand}

// operator in
// точно визначає чи існує властивість в об'єкті

/*function createCar(brand, model, price) {
    if (!price) {
        return {
            brand,
            model,
            price: 0
        };
    }

    return {
        brand,
        model,
        price
    };
}

let myCar = createCar('Toyota', 'Corolla');

console.log('model' in myCar); // true
console.log('color' in myCar); // false*/

let testObj = { status: undefined };

/*
* значення властивості дорівнює undefined
* */
console.log(testObj.status === undefined); // true
/*
* властивість статус існує в об'єкті тому true
* */
console.log('status' in testObj); // true

/*
* в чому різниця між оператор ===undefined та in?
*
* testObj.color === undefined // true
* тому що немає такої властивості
*
* якщо властивість існує але значення явно встановлено undefined
* то
* testObj.status === undefined теж поверне true
* тобто звичайне порівняння з true не може відрізнити від
* того чи немає взагалі такої властивості чи вона є, але
* визначена як undefined
*
* оператор 'status' in testObj точно звертається до структури об'єкта
* і поверне true якщо властивість об'єкта існує
* тоді як
* 'color' in testObj поверне false тому що такої властивості не існує
*
* */
