/* Клуб Дюма — структура издания: пролог, шестнадцать глав, послесловие */
(function (w) {
  'use strict';
  var KD = w.KD;
  KD.book.title = 'Клуб Дюма';
  KD.book.author = 'Артуро Перес-Реверте';
  KD.book.sections = [
    { href: 'index.html', title: 'Книга' },
    { href: 'personazhi.html', title: 'Персонажи' },
    { href: 'o-knige.html', title: 'О романе' },
    { href: 'avtor.html', title: 'Об авторе' },
    { href: 'zakladki.html', title: 'Закладки' }
  ];
  KD.book.pages = [
    { id: 'prolog', href: 'prolog.html', num: 'Пролог', title: 'Пролог', es: 'Prólogo' },
    { id: 'glava-01', href: 'glava-01.html', num: 'I', title: '«Анжуйское вино»', es: 'El vino de Anjou' },
    { id: 'glava-02', href: 'glava-02.html', num: 'II', title: '«Рука покойника»', es: 'La mano del muerto' },
    { id: 'glava-03', href: 'glava-03.html', num: 'III', title: '«Люди в сутанах и люди со шпагами»', es: 'Gente de toga y gente de espada' },
    { id: 'glava-04', href: 'glava-04.html', num: 'IV', title: '«Человек со шрамом»', es: 'El hombre de la cicatriz' },
    { id: 'glava-05', href: 'glava-05.html', num: 'V', title: 'Remember', es: 'Remember' },
    { id: 'glava-06', href: 'glava-06.html', num: 'VI', title: '«Об апокрифах и инфильтратах»', es: 'Sobre apócrifos e infiltrados' },
    { id: 'glava-07', href: 'glava-07.html', num: 'VII', title: '«Номер Один и номер Два»', es: 'El número Uno y el número Dos' },
    { id: 'glava-08', href: 'glava-08.html', num: 'VIII', title: 'Postuma necat', es: 'Postuma necat' },
    { id: 'glava-09', href: 'glava-09.html', num: 'IX', title: '«Букинист с улицы Бонапарта»', es: 'El librero de la Rue Bonaparte' },
    { id: 'glava-10', href: 'glava-10.html', num: 'X', title: '«Номер Три»', es: 'El número Tres' },
    { id: 'glava-11', href: 'glava-11.html', num: 'XI', title: '«Набережные Сены»', es: 'Los muelles del Sena' },
    { id: 'glava-12', href: 'glava-12.html', num: 'XII', title: '«Бекингэм и миледи»', es: 'Buckingham y Milady' },
    { id: 'glava-13', href: 'glava-13.html', num: 'XIII', title: '«Интрига завязывается»', es: 'Se complica la trama' },
    { id: 'glava-14', href: 'glava-14.html', num: 'XIV', title: '«Подвалы Менга»', es: 'Los sótanos de Meung' },
    { id: 'glava-15', href: 'glava-15.html', num: 'XV', title: '«Корсо и Ришелье»', es: 'Corso y Richelieu' },
    { id: 'glava-16', href: 'glava-16.html', num: 'XVI', title: '«Возвращение к готическому роману»', es: 'Un recurso de novela gótica' },
    { id: 'epilogo', href: 'epilogo.html', num: 'Послесловие', title: 'Судьба романа', es: 'Epílogo' }
  ];
})(window);
