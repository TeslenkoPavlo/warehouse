'use strict';

function exchange(sumUAH, currencyValues, exchangeCurrency) {
    let sum = 0;

    for (let i = 0; i < currencyValues.length; i++) {
        if (currencyValues[i].currency === exchangeCurrency) {
            sum = sumUAH / currencyValues[i].value;

            // метод toFixed(N) округлює значення до N
            // унарний + змінює значення на число
            // оскільки метод повертає рядок
            return +sum.toFixed(2);
        }
    }

    return 'error';
}

console.log( exchange(
    10000,
    [ {currency: 'USD', value: 25}, {currency: 'EUR', value: 42} ],
    'USD')
);

console.log( exchange(
    10000,
    [ {currency: 'USD', value: 25}, {currency: 'EUR', value: 42} ],
    'EUR')
);

console.log( exchange(
    10000,
    [ {currency: 'USD', value: 25}, {currency: 'EUR', value: 42} ],
    'something_another')
);
