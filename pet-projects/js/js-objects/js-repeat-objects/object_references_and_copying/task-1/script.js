'use strict';

/*
* в js примітивні значення копіюються за значенням
* а об'єкти зберігаються і копіюються за посиланням
* */

// message1 = hello
// message2 = world
let message1 = 'Hello';
let message2 = message1;
message2 = 'World';

const user = {
    name: 'Alex'
};

const admin = user;
admin.name = 'Marya';

/*
* тому що едмін і юзер це якби два посилання які
* посилаються на один об'єкт тому юзер марія.
* конст це просто значить що не можна
* переопріділяти змінні юзер і едмін
* */
console.log(user.name); // Marya
