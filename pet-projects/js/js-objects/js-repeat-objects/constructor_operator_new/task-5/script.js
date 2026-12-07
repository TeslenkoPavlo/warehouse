'use strict';

function Accumulator(startingValue) {
    this.value = startingValue;

    this.read = function(number) {
        this.value += number;
        return this.value;
    };

    this.clear = function() {
        this.value = 0;
        return this.value;
    };
}

let accumulator = new Accumulator(10);
console.log(accumulator.read(5)); // 15
console.log(accumulator.read(20)); // 35
console.log(accumulator.value); // 35
console.log(accumulator.clear());
console.log(accumulator.value);

