'use strict';

let tag1 = Symbol('moduleTag');
let tag2 = Symbol('moduleTag');

/*
* нерівні, тому що опис та ім'я назва символу позначають те саме, рядок
* переданий у Symbol(), тож tag1 та tag2 назва однакова
* moduleTag
* символи є гарантовано унікальними
* кожен виклик Symbol() створює різні значення
* навіть якщо їхній опис збігається
* */
// console.log(tag1 == tag2); // false

alert(tag1.toString()); // Symbol(moduleTag)
alert(tag2.description); // moduleTag
