'use strict';

/*
* параметр thisArg у методів масивів
* майже всі методи масиву
* які приймають функцію (find, filter, map тощо)
* крім методу sort
* підтримують необов'язковий останній аргумент
* thisArg. Значення thisArg стає контекстом this
* для переданої функції
*
* навіщо це потрібно
* якщо передавати метод об'єкта як колбек
* наприклад users.filter(army.canJoin)
* він викликається як звичайна окрема функція
* де this дорівнює undefined, що призведе
* до помилки
* щоб метод бачив властивості свого об'єкта
* через this,
* можна передати сам об'єкт другим аргументом:
* users.filter(army.canJoin, army)
* (альтернатива яку часто використовують на практиці - стрілкова функція
* user => army.canJoin(user)
* )
* */

/*
* перевірка умов: arr.some(fn) arr.every(fn)
* обидва методи викликають функцію fn для кожного елемента масиву
* arr.some(fn) -> повертає true, якщо хоча б один елемент
* задовольняє умову (працює подібно до ||: зупиниться на першому true)
*
* arr.every(fn) -> повертає true лише якщо усі елементи задовольняють
* умову (працює подібно до &&: зупиняється на першому false)
*
* за допомогою every зручно навіть порівнювати два масиви на рівність
* перевірити, чи однакова довжина, і чи кожен елемент першого
* дорівнює елементу другого за тим самим індексом
* */

/*
* arr.fill(value, start, end) -> заповнює масив повторними значеннями
* value, починаючи з індексу start до end
*
* arr.copyWithin(target, start, end) -> копіює елементи цього ж масиву
* починаючи з start до end і вставляє їх у позицію target
* поверх існуючих значень
* */

/*
* arr.flat(depth) -> створює новий плоский масив,
* із багатовимірного масиву, розкриваючи вкладені масиви,
* на глибину depth
*
* arr.flatMap(fn) -> спочатку застосовує fn до кожного елемента (як map)
* а потім розгладжує результат на один рівень вкладеності
* */

/*------------------------------------------------------------------------------*/

let accessPolicy = {
    minLevel: 3,
    maxLevel: 8,
    hasAccess(user) {
        return user.level >= this.minLevel && user.level <= this.maxLevel;
    }
};

let staff = [
    { name: "Ігор", level: 2 },
    { name: "Олена", level: 5 },
    { name: "Максим", level: 8 },
    { name: "Софія", level: 10 }
];

/*
let nestedTags = [ ["js", "web"], ["arrays"], [ "methods", ["advanced"] ] ];
let sentences = ["JavaScript крутий", "Масиви зручні"];

/!*
* якщо прибрати другий аргумент об'єкт то буде undefined.hasAccess
*
* *!/
// console.log( staff.filter( accessPolicy.hasAccess, accessPolicy ) );

/!*const level_1 = staff.some(user => user.level >= 10);

console.log(level_1);

const level_2 = staff.every(user => user.level > 1);

console.log(level_2);*!/

/!*function arraysEqual(arr1, arr2) {
    if (arr1.length !== arr2.length) {
        return false;
    }

    return arr1.every( (value, index) => value === arr2[index] );
}

console.log( arraysEqual([1, 1], [1, 1]) );*!/

/!*let slots = [1, 2, 3, 4, 5];

console.log( slots.fill(7, 1, 4) );*!/

/!*let letters = ["a", "b", "c", "d", "e"];

console.log( letters.copyWithin(0, 3) );*!/


// console.log( nestedTags.flat(2) );

let newSentence = sentences.flatMap(item => item.split(' '));

console.log(newSentence);
*/
