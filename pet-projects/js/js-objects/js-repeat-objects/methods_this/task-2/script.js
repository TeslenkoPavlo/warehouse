'use strict';

let car1 = {
    brand: 'Toyota',
};

let car2 = {
    brand: 'Tesla'
};

function showBrand() {
    console.log('Car ' + this.brand);
}

car1.show = showBrand;
car2.show = showBrand;

/*
* в першому випадку this бере бренд із першої машини
* а в другому випадку з другої машини
* */
// car1.show();
// car2.show();

/*
* TypeError: Cannot read properties
* of undefined (reading 'brand')
*
* у суворому режимі коли функція викликається
* автономно без об'єкта перед крапкою
* просто getBrand() значення this стає
* undefined
* тому інтерпретатор намагається виконати
* undefined.brand, що й призводить до
* виникнення винятку TypeError
* */
let getBrand = car1.show;
getBrand();

