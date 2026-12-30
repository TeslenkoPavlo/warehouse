'use strict';

const exchange = (sumUAH, currencyValues, exchangeCurrency) => {
    for (const item of currencyValues) {
        if (item.currency === exchangeCurrency) {
            return +(sumUAH / item.value).toFixed(2);
        }
    }
    return -Infinity;
};

console.log( exchange(
    10000,
    [ {currency: 'USD', value: 40}, {currency: 'EUR', value: 42} ],
    'USD')
);

console.log( exchange(
    10000,
    [ {currency: 'USD', value: 40}, {currency: 'EUR', value: 42} ],
    'EUR')
);

console.log( exchange(
    10000,
    [ {currency: 'USD', value: 40}, {currency: 'EUR', value: 42} ],
    'unknown')
);
