'use strict';


// task 1
/*function areaRectangle(a, b) {
    return a * b;
}

console.log( areaRectangle(2, 5) );*/

/*function square(aNum, bNum) {
    const result = aNum * bNum;
    console.log(result);
    return result;
}

square(4, 5);*/


// task 2
/*function areaCircle(r) {
    return 3.14 * r ** 2;
}

console.log( areaCircle(2) );*/

/*function roundSquare(radius) {
    // let result = 3.14 * radius * radius;
    // let result = Math.PI * radius * radius;
    // return result;
    return Math.PI * radius * radius;
}

roundSquare();*/


// task 3
/*function areaCylinder(height, radius) {
    return +( 2 * Math.PI * radius * (radius + height) ).toFixed(2);
}

console.log( areaCylinder(6, 12) );*/

/*function squareCylinder(radius, height) {
    return 2 * Math.PI * radius * height;
}

console.log( squareCylinder(10, 40) );*/


// task 4
/*function getArray(array) {
    for (const item of array) {
        console.log(item);
    }
}

let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

getArray(arr);*/

/*function foobar(array) {
    for (let i = 0; i < array.length; i++) {
        const arrayElement = array[i];
        console.log(arrayElement);
    }
}

let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

foobar(arr);*/


// task 5
/*function paragraph(text) {
    document.write(`<p>${text}</p>`);
}

paragraph('something');*/

/*function foobar(text) {
    // let p = `<p>fdghfrtdhfrf</p>`;
    // document.write(`<p>fdghfrtdhfrf</p>`);
    document.write(`<p>${text}</p>`);
}
foobar(); // undefined
foobar('something');*/


// task 6
/*
function list(text) {
    document.write(`
                                 <ul>
                                        <li>${text}</li>
                                        <li>${text}</li>
                                        <li>${text}</li>
                                </ul>
                            `);
}

list('something');
*/

/*function foobar(text) {
    document.write(`
<!--                                    <ul>-->
<!--                                            <li>asd</li>-->
<!--                                            <li>asd</li>-->
<!--                                            <li>asd</li>-->
<!--                                    </ul>-->
                                          <ul>
                                                <li>${text}</li>
                                                <li>${text}</li>
                                                <li>${text}</li>
                                          </ul>
                             `);
}

foobar('hello something');*/


// task 7
/*function list(text, count) {
    document.write(`<ul>`);
        for (let i = 0; i < count; i++) {
            document.write(`<li>${text}</li>`);
        }
    document.write(`</ul>`);
}

list('something', 5);*/

/*function foobar(text, counter) {
    document.write(`<ul>`);

    for (let i = 0; i < counter; i++) {
        document.write(`<li>${text}</li>`);
    }

    document.write(`</ul>`);
}

foobar('something', 5);*/


// task 8
/*function primitiveArray(array) {
    for (const item of array) {
        if (typeof item === 'object') {
            return 'error';
        }
    }

    document.write(`<ul>`);
        for (const item of array) {
            document.write(`<li>${item}</li>`);
        }
    document.write(`</ul>`);
}

let arr = [1, 2, 3, 'str', true];

primitiveArray(arr);*/

/*function foobar(arrayOfPrimitives) {
    document.write(`<ul>`);

    for (let i = 0; i < arrayOfPrimitives.length; i++) {
        const arrayOfPrimitive = arrayOfPrimitives[i];
        document.write(`<li>${arrayOfPrimitive}</li>`);
    }

    document.write(`</ul>`);
}

foobar([1, 2, 3, 45, 6, 7, true, 'df']);*/


// task 9
/*function objectArray(array) {
    for (let i = 0; i < array.length; i++) {
        const arrayElement = array[i];

        document.write(`<ul>
                                    <li>${arrayElement.id}</li>
                                    <li>${arrayElement.name}</li>
                                    <li>${arrayElement.age}</li>
                                </ul>`);
    }
}

let arr = [
    {id: 1, name: 'fdf', age: 4},
    {id: 2, name: 'dff', age: 54},
    {id: 3, name: 'jyhg', age: 34},
];

objectArray(arr);*/

/*function foobar(users) {
    for (const user of users) {
        document.write(`<div>${user.id}
                                            ${user.name}
                                            ${user.age}</div>`);
    }
}

foobar([
    {id: 1, name: 'fef', age: 24}
]);*/


// task 10
/*function getTheSmallestNumber(number) {
    let theSmallestNumber = number[0];

    for (let i = 1; i < number.length; i++) {
        if (number[i] < theSmallestNumber) {
            theSmallestNumber = number[i];
        }
    }

    return theSmallestNumber;
}

let arr = [1, 2, 3, 4, 6, -1, 0];

console.log( getTheSmallestNumber(arr) );*/

/*function arrayMinValue(numbers) {
    // let min = 0;
    // for (const number of numbers) {
    //     if (number < min) {
    //         min = number;
    //     }
    // }

    let min = numbers[0];
    for (let i = 1; i < numbers.length; i++) {
        if (numbers[i] < min) {
            min = numbers[i];
        }
    }

    return min;
}

console.log( arrayMinValue([99, 11, 22, 33, -123, 44, 55, 66]) );*/


// task 11
/*function sum(arr) {
    let sum = 0;
    for (const num of arr) {
        sum += num;
    }
    return sum;
}

console.log( sum([1, 2, 10]) );*/

/*function sum(arr) {
    let basket = 0;
    for (const item of arr) {
        basket = basket + item;
    }
    return basket;
}

console.log( sum([1, 2, 10]) );*/


// task 12
/*function swap(arr, index1, index2) {
    [arr[index1], arr[index2]] = [arr[index2], arr[index1]];
    return arr;
}

console.log( swap([11,22,33,44],0,1) );*/

/*function swap(arr, i1, i2) {
    if (i1 < arr.length && i2 < arr.length) {
            let temp = arr[i1];
            arr[i1] = arr[i2];
            arr[i2] = temp;

            return arr;
    }

    return -Infinity;
}

console.log( swap([11,22,33,44],2,3) );*/
