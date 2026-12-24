'use strict';

/*
* Масив це вид об'єкта,
* створений для зберігання впорядкованих даних
*
* масив створюють за допомогою квадратних дужок
*
* в масиві можуть зберігатися будь-які примітиви
* об'єкт або функції
* */
/*let fruits = [
    'Apple',
    'Orange',
    'Plump',
    {name: 'name'},
    function () {
        console.log('hello');
    }
    ];

console.log( fruits[3].name ); // name
 fruits[4]() */

/*
* кожен елемент масиву має свій порядковий номер - індекс
* і рахунок завжди починається з 0
*
* щоб отримати елемент його індекс вказують у квадратних дужках
* */

/*let fruits = ['Apple', 'Orange', 'Plump'];

console.log( fruits[0] );
console.log( fruits[1] );

fruits[0] = 'Pear';

console.log( fruits[0] );*/

/*
* щоб додати елемент треба вказати наступний вільний індекс
* */
/*fruits[3] = 'Lemon';

console.log( fruits[3] );

console.log( fruits );*/

/*
* є властивість length яка передає довжину масиву
* точніше останній елемент + 1
* */
/*
* щоб отримати останній елемент масиву треба так:
* */
// console.log( fruits[fruits.length - 1] ); // Lemon
// console.log( fruits.at(-1) ); // Lemon


/*----------------------------------------------------------------------*/

/*let playlist = ['song_1', 'song_2', 'song_3'];

// console.log( playlist[0] ); // song_1
// console.log( playlist.length ); // 3

playlist[1] = 'new_song';
playlist[3] = 'song_4';*/

// for (const song of playlist) {
//     console.log(song);
// }

// console.log( playlist[playlist.length - 1] );
// console.log( playlist.at(-1) );

/*
* undefined тому що буквально немає такого індекса в масиві
* */
// console.log( playlist[-1] ); // undefined

/*let trackInfo = [
    'song_1',
    {artist: 'name of artist'},
    true,
    function () {
        console.log('Трек відтворюється!');
    }
    ];

console.log( trackInfo[1].artist ); // name of artist
trackInfo[3](); // Трек відтворюється!*/
