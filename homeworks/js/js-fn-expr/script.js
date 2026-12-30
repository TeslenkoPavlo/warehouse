'use strict';

/*
* не можна викликати функцію до
* function expression
* тому що це все-таки змінна
* і ми не можемо використати
* змінну до її оголошення
* */
/*greeting();
let greeting = function() {
    console.log('hi');
};*/

/*
* function declaration
* можна визивати функції до їх оголошення
* */
/*fun();
function fun() {
    console.log('hi');
}*/

// hosting тобто декларовані
// функції їдуть вверх скрипта

/*
* const легше важить
* тому що в неї нема механізмів перевизначення
* відмінно від let
* */
