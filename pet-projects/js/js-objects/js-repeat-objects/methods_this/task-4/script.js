'use strict';

let counter = {
    count: 0,
    increase() {
        this.count += 1;
    },
    decrease() {
        this.count -= 1;
    },
    show() {
        console.log(this.count);
    }
};

counter.increase().increase().decrease().show().increase().show();
