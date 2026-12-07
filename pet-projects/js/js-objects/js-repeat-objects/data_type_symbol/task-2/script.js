'use strict';

/*let secretId = Symbol('id');

/!*
* якщо створити властивість без [], то це буде сприйматися
* як звичайна ключ властивість а з дужкам це значить
* що ключ це змінна
* *!/
let account = {
    owner: 'Olena',
    [secretId]: 777
};

let externalId = Symbol('id');

account[externalId] = 'external-99';

console.log(account[secretId]); // 777
console.log(account[externalId]); // 'external-999'*/

/*let account = {
    owner: 'Olena',
    id: 777
};

account.id = 'external-99';

console.log(account.id); // external-99 (777 is lost)*/
