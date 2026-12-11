'use strict';

/*let john = {
    name: 'John',
    sayHi: function() {
        alert('Hello, friend!');
    }
};

john.sayHi(); // Hello, friend!*/

/*let str = 'Hello';

alert( str.toUpperCase() ); // HELLO*/

/*let n = 1.23456;
alert( n.toFixed(2) ); // 1.23*/

/*alert( typeof 0 ); // 'number'

alert( typeof new Number(0) ); // object*/

/*let zero = new Number(0);
/!*
* всі об'єкти true
* *!/
if (zero) { // zero true because is object
    alert( "zero is true" );
}*/

// let num = Number('123');

/*
* null undefined не мають об'єктів обгорток
* не мають ніяких методів
* вони є найбільш примітивні
* */

//  TypeError: Cannot read properties of null
// alert(null.test);



/*
*
* буде undefined без суворого режиму або
* в суворому помилка
*
* коли ми намагаємося отримати доступ до
* строки то створюється тимчасовий об'єкт обгортка
* в суворому режимі спроба запису викличе помилку
*
* в іншому випадку (без суворого режиму),
* операція здійсниться і об'єкт отримає
* властивість тест вле після цього об'єкт
* обгортка зникне, отже, якщо код виконується
* не в суворому режимі на останньому рядку
* строка не матиме властивість тест
*
* */
/*let str = 'Hello';

str.test = 5;

alert(str.test);*/

