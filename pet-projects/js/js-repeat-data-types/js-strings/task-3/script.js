'use strict';

/*
* у js є декілька способів знайти підрядок в рядку
* */
/*
* str.indexOf(substr, pos)
*
* цей метод шукає підрядок substr
* у рядку str починаючи з позиції pos
* і повертає індекс (позицію)
* де знайдено збіг
* або -1 якщо збігів немає
*
* */
// пошук чутливий до регістру
// console.log( 'Віджет'.indexOf('віджет') ); // -1
/*
* другий параметр pos необов'язковий
* він дозволяє почати пошук не з початку
* а з певної позиції (наприклад, щоб знайти
* наступний збіг після першого)
* */
/*
* важливий нюанс з if не можна писати
* просто if ( str.indexOf('Віджет') )
* тому що якщо підрядок
* стоїть на самому початку рядка,
* indexOf поверне 0, а if
* сприймає 0 як false
* тому завжди результат треба
* порівнювати із -1
* */
/*let str = 'віджет';
if (str.indexOf('віджет') !== 1) {
    console.log(str);
}*/

/*
* lastIndexOf()
*
* щоб знайти всі входження підрядка,
* indexOf запускають у циклі, щоразу
* передаючи позицію після попереднього
* збігу (pos + 1)
*
* метод str.lastIndexOf(substr, position) ->
* працює аналогічно до indexOf, але
* шукає від кінця рядка до початку
* тобто збіги знаходитимуться у зворотньому
* порядку
* */

/*
* includes, startsWidth, endsWidth
*
* str.includes(substr, pos) ->
* повертає true або false залежно від того, чи є
* substr у рядку.
* його зручно використовувати коли позиція
* не потрібна а важливо лише знати
* сам факт наявності підрядка
* Необов'язковий параметр pos
* задає позицію, з якої починається пошук
*
* */

/*
* str.startsWith(substr) ->
* перевіряє, чи починається рядок із
* заданого підрядка
*
* */
/*
* str.endsWith(substr) ->
* перевіряє чи закінчується рядок
* заданим підрядком
* */

/*let phrase = "JavaScript — це круто, JavaScript — це сила";

// console.log( phrase.indexOf('JavaScript') ); // 0
// console.log( phrase.indexOf('JavaScript', 1) ); // 23
//
// if ( phrase.indexOf('JavaScript') !== -1 ) {
//     console.log(phrase.indexOf('JavaScript'));
// }

/!*
* тому що метод чутливий до регістра
* *!/
console.log( phrase.indexOf('javascript') ); // -1*/

/*let phrase = "JavaScript — це круто, JavaScript — це сила";

console.log( phrase.lastIndexOf('це') ); // 36*/

/*let text = 'раз, два, раз, три, раз';
let count = 0;
let pos = 0;

while ((pos = text.indexOf('раз', pos)) !== -1) {
    count++;
    console.log(pos);
    pos += 'раз'.length;
}

console.log(count); // 3*/

/*let fileName = "report_2026_final.pdf";

console.log(fileName.startsWith('report')); // true
console.log(fileName.endsWith('.pdf')); // true
console.log(fileName.includes('2026')); // true
// з 5 символу немає всього слова report
console.log(fileName.includes('report', 5)); // false*/


