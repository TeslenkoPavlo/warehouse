'use strict';

/*let user = {};

// TypeError: Cannot read properties of undefined
alert(user.address.street);*/

// TypeError: Cannot read properties of null
// let html =
//     document.querySelector('.elem').innerHTML;


/*// опціональний ланцюжок повертає значення
// або якщо значення undefined/null то undefined
let user = {};

// undefined (немає помилки)
alert( user?.address?.street );*/

// undefined
// let html = document.querySelector('.elem')?.innerHTML;

/*let user = null;

// undefined
alert( user?.address );

// undefined
alert( user?.address.street );*/

// ReferenceError: user is not defined
// user?.address;


/*// якщо ліва частина не існує то справо не буде виконано ніяких операцій
let user = null;
let x = 0;

// немає user, отже до х++ обчислення не дійде
user?.sayHi(x++);

// 0, значення не буде збільшено
alert(x);*/

// доступ за круглими дужками
// опціональний ланцюжок працює також з функціями
/*let userAdmin = {
    admin()  {
        alert('I am an admin');
    }
};
 let userGuest = {};

 // I am admin оскільки така функція існує в об'єкті
 userAdmin.admin?.();

 // nothing нема чому викликатися
userGuest.admin?.();*/


/*// доступ за квадратними дужками
let key = 'firstName';

let user1 = {
    firstName: 'Ivan'
};

let user2 = null;

// Ivan
alert( user1?.[key] );

// undefined
alert( user2?.[key] );

// можна використовувати ?. з delete
// видалити user.name якщо користувач існує
delete user?.name;*/


/*
* ми можемо використовувати опціональний ланцюжок,
* для безпечного читання і видалення властивостей
* а не для запису
* */
/*let user = null;

// по суті те ж саме, що undefined = 'John
user?.name = 'Ivan'; // Error*/
