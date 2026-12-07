'use strict';


/*
* в даному випадку буде використовуватися
* саме метод symbol.toPrimitive
* інші методу будуть ігноруватися
* */
let hero = {
    name: 'Artyr',
    level: 10,

    [Symbol.toPrimitive] (hint) {
        return hint === 'string' ? this.name : this.level;
    },
    toString() {
        return 'Hero';
    },
    valueOf() {
        return 999;
    }
};

let strangeItem = {
    toString() {
        return {};
    },
    valueOf() {
        return 42;
    }
};

// alert(hero); // Artyr

// alert(hero + 5); // 15

/*
* помилки не буде ту стрінг нічого
* не поверне, тому що головна мета
* це повернути якийсь примітив
* але не об'єкт тому далі valueOf()
* поверне 42
* */
// alert(strangeItem);

/*
* поверне об'єкт примітив 42 і + 8
* 50
* */
alert(strangeItem + 8); // 50

/*
* я думаю неможливо
* тому що операція над об'єктами
* завжди повертає примітиви
* */
