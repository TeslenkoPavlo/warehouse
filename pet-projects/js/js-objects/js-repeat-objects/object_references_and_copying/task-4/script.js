'use strict';

let user = {
    name: 'Taras',
    sizes: {
        height: 182,
        width: 50
    }
};

let clone = Object.assign({}, user);
clone.sizes.width = 60;

/*
* тому що ми поверхнево тільки примітивні данні
* скопіювали а об'єкт всередині об'єкта залишився
* таким ж самим тобто зараз клон і юзер
* посилаються на одне і той же самий об'єкт sizes
* */
console.log(user.sizes.width); // 60

/*
* поверхневе копіювання тому що тільки примітивні данні
* по суті копіюємо shallow cloning
* */

/*
* для глубокого клонування structuredClone
* */
