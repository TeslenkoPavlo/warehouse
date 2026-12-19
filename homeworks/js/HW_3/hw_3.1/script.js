'use strict';

// Мій масив користувачів, оскільки
// в завданні не було ніякого наданого конкретного масиву
let users = [
    {
        id: 1,
        name: 'Kolya',
        username: 'superkolya',
        email: 'super_kolya@gmail.com',
        phone: '+380669939025',
        address: {
            city: 'Poltava',
            street: 'Shevchenko 12',
            suite: 'Apt. 104',
            zipcode: '36000'
        }
    },
    {
        id: 2,
        name: 'Olena',
        username: 'olena_k',
        email: 'olena.klumenko@gmail.com',
        phone: '+380621233567',
        address: {
            city: 'Kyiv',
            street: 'Chapaeva 21',
            suite: 'Apt. 16',
            zipcode: '01001'
        }
    },
    {
        id: 3,
        name: 'Andriy',
        username: 'andriy_puper',
        email: 'andriy.puper@gmail.com',
        phone: '+380529836543',
        address: {
            city: 'Lviv',
            street: 'School 10',
            suite: 'Apt. 24',
            zipcode: '79000'
        }
    },
    {
        id: 4,
        name: 'Iryna',
        username: 'ira_bondar',
        email: 'iryna.bondar@gmail.com',
        phone: '+380932245578',
        address: {
            city: 'Kharkiv',
            street: 'Sumska 45',
            suite: 'Apt. 9',
            zipcode: '61002'
        }
    },
    {
        id: 5,
        name: 'Maksym',
        username: 'max_cool',
        email: 'maksym.cool@gmail.com',
        phone: '+380973446789',
        address: {
            city: 'Odesa',
            street: 'Geroiv ato 14',
            suite: 'Apt. 3',
            zipcode: '65026'
        }
    },
    {
        id: 6,
        name: 'Nataliia',
        username: 'natali_wonderful',
        email: 'nataliia.wonderful@gmail.com',
        phone: '+380682567890',
        address: {
            city: 'Dnipro',
            street: 'Furmonova 60',
            suite: 'Apt. 105',
            zipcode: '49000'
        }
    },
    {
        id: 7,
        name: 'Dmytro',
        username: 'dima_awesome',
        email: 'dmytro.awesome@gmail.com',
        phone: '+380955278301',
        address: {
            city: 'Zaporizhzhia',
            street: 'levada 35',
            suite: 'Apt. 36',
            zipcode: '69000'
        }
    },
    {
        id: 8,
        name: 'Viktoriia',
        username: 'vika_terrifying',
        email: 'viktoriia.terrifying@gmail.com',
        phone: '+380736749017',
        address: {
            city: 'Vinnytsia',
            street: 'Podol 48',
            suite: 'Apt. 203',
            zipcode: '21050'
        }
    },
    {
        id: 9,
        name: 'Serhiy',
        username: 'serg_amazing',
        email: 'serhiy.amazing@gmail.com',
        phone: '+380967820153',
        address: {
            city: 'Chernivtsi',
            street: 'Polovki 18',
            suite: 'Apt. 56',
            zipcode: '58000'
        }
    },
    {
        id: 10,
        name: 'Anna',
        username: 'anna_superwoman',
        email: 'anna.superwoman@gmail.com',
        phone: '+380938901534',
        address: {
            city: 'Ivano-Frankivsk',
            street: 'Brailki 25',
            suite: 'Apt. 72',
            zipcode: '76018'
        }
    }
];

document.write(`<div class="users-box">`);
    document.write(`<table>`);
        document.write('<caption>Information about users</caption>');
        document.write(`<thead>
                                        <tr>
                                            <th scope="col">ID</th>
                                            <th scope="col">NAME</th>
                                            <th scope="col">USERNAME</th>
                                            <th scope="col">EMAIL</th>
                                            <th scope="col">PHONE</th>
                                            <th scope="col">CITY</th>
                                            <th scope="col">STREET</th>
                                            <th scope="col">SUITE</th>
                                            <th scope="col">ZIPCODE</th>
                                        </tr>
                                  </thead>`);
        document.write(`<tbody>`);
            for (let i = 0; i < users.length; i++) {
                document.write(`
                                        <tr>
                                            <th scope="row">${users[i].id}</th>
                                            <td>${users[i].name}</td>
                                            <td>${users[i].username}</td>
                                            <td>${users[i].email}</td>
                                            <td>${users[i].phone}</td>
                                            <td>${users[i].address.city}</td>
                                            <td>${users[i].address.street}</td>
                                            <td>${users[i].address.suite}</td>
                                            <td>${users[i].address.zipcode}</td>
                                        </tr>
                                     `);
            }
        document.write(`</tbody>`);
        document.write(`<tfoot>
                                      <tr>
                                            <th scope="row" colspan="9">Powered by Pavlo Teslenko</th>
                                      </tr>
                                   </tfoot>`);
    document.write(`</table>`);
document.write(`</div>`);
