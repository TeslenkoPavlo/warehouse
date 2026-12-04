'use strict';

let counter = {
    count: 0,
    increase() {
        this.count += 1;
        return this;
    },
    decrease() {
        this.count -= 1;
        return this;
    },
    show() {
        console.log(this.count);
        return this;
    }
};

/*
*треба використати this, щоб повернути сам новий оновлений об'єкт, щоб
* далі можна було використовувати через крапку інші методи
*  */
/*
* функція без оператора return поверне undefined
* а наступна функція намагається викликатися але це неможливо
* типу так undefined.show() тому помилка
* */
counter.increase().increase().decrease().show().increase().show();
