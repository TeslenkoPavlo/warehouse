'use strict';

function marry(man, woman) {
    woman.husband = man;
    man.wife = woman;

    return {
        father: man,
        mother: woman
    };
}

let family = marry(
    {
        name: 'Ivan'
    },
    {
        name: 'Anna'
    }
);

/*
* об'єкти стануть не досяжними тому що рут посилання null
*
* це називається недосяжний острів навіть якщо немає одного
* вхідного кореневого посилання то всі властивості і внутрішні об'єкти
* становляться недосяжними
* */
let family = null;
