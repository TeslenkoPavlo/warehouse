'use strict';

/*
* під час перебору об'єкта (for in) ми можемо не лише читати його властивості
* а й змінювати
* для перевірки типу значення використовують typeof
*
* змінна в js не може називатися зарезервованим словом (for let return) а
* імена властивостей об'єкта може
* */

function multiplyNumeric(obj) {
    for (let key in obj) {
        if (typeof obj[key] === 'number') {
            obj[key] *= 2;
        }
    }
}

let menu = {
    width: 200,
    height: 300,
    title: 'My menu',
    for: 10
};

multiplyNumeric(menu);

// ті ключі у котрих значення цілочисельне стали в два рази більшими
// можна використовувати ключ for тому джс це дозволяє для об'єктів
console.log(menu);
