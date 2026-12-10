/* ==========================================================================
   «Донья Перфекта» — общий каркас страниц (шапка, оглавление-дровер,
   панель чтения, подвал). Чистый JS, без библиотек.
   На страницах с уже готовым каркасом не используется.
   ========================================================================== */
(function () {
  'use strict';
  if (document.getElementById('drawerNav')) return;

  var pageLabel = (document.body.getAttribute('data-title') || 'Донья Перфекта');

  var HEAD =
  '<div class="progress-track" aria-hidden="true"><div class="progress-bar" id="progressBar"></div></div>' +
  '<header class="topbar"><div class="topbar__inner">' +
    '<button class="icon-btn" id="drawerOpen" aria-label="Открыть оглавление" aria-controls="drawer" aria-expanded="false">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>' +
    '</button>' +
    '<a class="brand" href="index.html" aria-label="Донья Перфекта — на главную">' +
      '<span class="brand__mark"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19V5l8 9 8-9v14"/></svg></span>' +
      '<span class="brand__text"><span class="brand__title">Донья Перфекта</span><span class="brand__sub">Б. Перес Гальдос · 1876</span></span>' +
    '</a>' +
    '<div class="topbar__center">' + pageLabel + '</div>' +
    '<div class="topbar__actions">' +
      '<span class="read-pct" id="readPct">0%</span>' +
      '<button class="icon-btn" id="bookmarkBtn" aria-label="Добавить в закладки" aria-pressed="false"><svg class="ic-bookmark" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg></button>' +
      '<button class="icon-btn" id="settingsOpen" aria-label="Настройки чтения" aria-controls="settingsPanel" aria-expanded="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg></button>' +
    '</div>' +
  '</div></header>';

  function dLink(key, href, num, title, small, search) {
    return '<a class="d-link" data-key="' + key + '" data-search="' + search + '" href="' + href + '">' +
      '<span class="d-link__n">' + num + '</span>' +
      '<span class="d-link__t">' + title + '<small>' + small + '</small></span>' +
      '<span class="d-link__check"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg></span></a>';
  }
  function dPlain(href, title, search) {
    return '<a class="d-link d-link--plain" data-search="' + search + '" href="' + href + '"><span class="d-link__t">' + title + '</span><span></span></a>';
  }

  var NAV =
    '<p class="d-part">Часть I · Приезд · гл. I–IV</p>' +
    dLink('ep1','villaorrenda.html','01','Вильяорренда','Главы I–II · полустанок и дорога в Орбахосу','вильяорренда villaorrenda полустанок ликург кабальюко главы 1 2 i ii дорога орбахоса') +
    dLink('ep2','pepe-rey.html','02','Пепе Рей','Главы III–IV · семья, уговор и приезд','пепе рей pepe rey предыстория приезд кузен росарио перфекта главы 3 4 iii iv') +
    '<p class="d-part">Часть II · Разлад и война · гл. V–XV</p>' +
    dLink('ep3','budet-li-razlad.html','03','Быть ли разладу?','Главы V–VI · первый спор и собор','быть ли разладу разлад завтрак собор иносенсио главы 5 6 v vi') +
    dLink('ep4','razlad-rastet.html','04','Разлад растёт','Главы VII–VIII · тяжбы и объяснение в саду','разлад растёт тяжбы водами аламильос любовь саду главы 7 8 vii viii') +
    dLink('ep5','k-razdoru.html','05','От разлада — к раздору','Главы IX–XI · слухи об атеизме','к раздору discordia холодная война упрёк дева мария главы 9 10 11 ix x xi') +
    dLink('ep6','zdes-byla-troya.html','06','«Здесь была Троя»','Главы XII–XIII · камень с террасы и казус белли','здесь была троя troya сёстры терраса камень казус белли главы 12 13 xii xiii') +
    dLink('ep7','obyavlennaya-vojna.html','07','Объявленная война','Главы XIV–XV · записка «Я умираю»','объявленная война guerra записка росарио запугивание кабальюко главы 14 15 xiv xv') +
    '<p class="d-part">Часть III · Ночь, тайна и заговор · гл. XVI–XXIII</p>' +
    dLink('ep8','noch-v-kapelle.html','08','Ночь в капелле','Главы XVI–XVII · клятва над могилой','ночь капелла клятва крест могила отца росарио главы 16 17 xvi xvii') +
    dLink('ep9','vojsko-i-spor.html','09','Войско и великий спор','Главы XVIII–XIX · Пинсон и открытый разрыв','войско спор пинсон полковник великий спор разрыв главы 18 19 xviii xix') +
    dLink('ep10','zagovor.html','10','Заговор','Главы XX–XXIII · ночное собрание и тайна','заговор ночное собрание кабальюко либрада письма тайна главы 20 21 22 23 xx xxi xxii xxiii') +
    '<p class="d-part">Часть IV · Развязка · гл. XXIV–XXXIII</p>' +
    dLink('ep11','ispoved.html','11','Исповедь и мытьё рук','Главы XXIV–XXVII · Мария Ремедиос','исповедь мария ремедос инносиенсио мытьё рук пилат жакето главы 24 25 26 27 xxiv xxv xxvi xxvii') +
    dLink('ep12','pisma-i-oblava.html','12','Письма и облава','Главы XXVIII–XXX · западня в саду','письма облава el ojeo ночь сад адельфы выстрелы главы 28 29 30 xxviii xxix xxx') +
    dLink('ep13','final.html','13','Финал: письма Каэтано','Главы XXXI–XXXIII · апрель, декабрь, одна фраза','финал донья перфекта письма каэтано мундо гранде сан баудилио эпилог главы 31 32 33 xxxi xxxii xxxiii') +
    '<p class="d-part">Справочное</p>' +
    dPlain('geroi.html','Герои и места','герои персонажи места словарь имена') +
    dPlain('o-knige.html','О романе','о романе история создания темы анализ переводы экранизации') +
    dPlain('posleslovie.html','Послесловие издания','послесловие судьба текста наследие гальдос') +
    '<p class="d-empty" id="dEmpty">Ни одного эпизода не найдено. Попробуйте иначе: «война», «письма», «Троя»…</p>';

  var DRAWER =
  '<div class="drawer-overlay" id="drawerOverlay" hidden></div>' +
  '<aside class="drawer" id="drawer" role="dialog" aria-modal="true" aria-label="Оглавление издания" hidden>' +
    '<div class="drawer__head">' +
      '<a class="drawer__brand" href="index.html"><span class="drawer__cover">ДП</span>' +
      '<span><span class="drawer__brand-t">Донья Перфекта</span><br><span class="drawer__brand-s">13 эпизодов · 33 главы</span></span></a>' +
      '<button class="icon-btn" id="drawerClose" aria-label="Закрыть оглавление"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg></button>' +
    '</div>' +
    '<div class="drawer__progress"><div class="book-progress"><i id="bookProgressBar"></i></div>' +
      '<div class="drawer__progress-t"><span id="bookProgressText">Пройдено 0 из 13 эпизодов</span><span id="bookProgressPct">0%</span></div></div>' +
    '<div class="drawer__search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>' +
      '<input id="drawerSearch" type="search" placeholder="Найти эпизод или главу…" aria-label="Фильтр по эпизодам"></div>' +
    '<div class="drawer__bookmarks" id="bookmarkList" hidden><div class="drawer__bookmarks-label">★ Закладки</div><div class="bm-chips" id="bmChips"></div></div>' +
    '<nav class="drawer__nav" id="drawerNav" aria-label="Эпизоды романа">' + NAV + '</nav>' +
    '<div class="drawer__foot">Темы, кегль и закладки сохраняются автоматически и доступны при следующем чтении.</div>' +
  '</aside>';

  var SETTINGS =
  '<div class="settings" id="settingsPanel" role="dialog" aria-label="Настройки чтения" hidden>' +
    '<div class="settings__title">Настройки чтения<button class="icon-btn" id="settingsClose" aria-label="Закрыть настройки" style="width:34px;height:34px"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg></button></div>' +
    '<div class="set-group"><div class="set-label">Тема оформления</div><div class="theme-row">' +
      '<button class="theme-swatch" data-theme-set="paper"><span class="swatch-dot swatch-dot--paper"></span>Бумага</button>' +
      '<button class="theme-swatch" data-theme-set="sepia"><span class="swatch-dot swatch-dot--sepia"></span>Сепия</button>' +
      '<button class="theme-swatch" data-theme-set="night"><span class="swatch-dot swatch-dot--night"></span>Ночь</button>' +
    '</div></div>' +
    '<div class="set-group"><div class="set-label">Размер шрифта</div><div class="range-row">' +
      '<span style="font-size:.78rem">A</span><input type="range" id="fontRange" min="16" max="22" step="1" value="19" aria-label="Размер шрифта">' +
      '<span style="font-size:1.15rem">A</span><span id="fontRangeVal">19</span></div></div>' +
    '<div class="set-group"><div class="set-label">Шрифт чтения</div><div class="seg">' +
      '<button data-font-set="serif">Засечки</button><button data-font-set="sans">Гротеск</button></div></div>' +
    '<div class="set-group"><div class="set-label">Межстрочный интервал</div><div class="seg">' +
      '<button data-leading-set="tight">Компакт</button><button data-leading-set="cozy">Свободно</button></div></div>' +
    '<button class="settings__reset" id="settingsReset">Сбросить настройки</button>' +
  '</div>';

  var SKYLINE =
  '<div class="footer-skyline" aria-hidden="true"><svg viewBox="0 0 1440 220" preserveAspectRatio="xMidYMax slice">' +
    '<g fill="currentColor">' +
      '<path d="M0 178 Q180 150 360 172 T720 168 T1080 172 T1440 166 V220 H0 Z" opacity=".55"/>' +
      '<rect x="40" y="160" width="90" height="42"/><polygon points="30,162 85,132 140,162"/>' +
      '<rect x="150" y="150" width="70" height="52"/><polygon points="142,152 185,126 228,152"/>' +
      '<polygon points="250,202 262,120 274,202"/>' +
      '<rect x="292" y="96" width="58" height="106"/><rect x="300" y="84" width="42" height="16"/><polygon points="296,86 321,44 346,86"/><rect x="318.5" y="30" width="5" height="18"/><rect x="312" y="35" width="18" height="4"/>' +
      '<rect x="470" y="120" width="500" height="82"/><polygon points="455,122 720,74 985,122"/>' +
      '<rect x="520" y="78" width="64" height="124"/><rect x="528" y="64" width="48" height="18"/><polygon points="524,66 552,22 580,66"/><rect x="550" y="10" width="4" height="16"/>' +
      '<rect x="856" y="78" width="64" height="124"/><rect x="864" y="64" width="48" height="18"/><polygon points="860,66 888,22 916,66"/><rect x="886" y="10" width="4" height="16"/>' +
      '<path d="M660 118 a60 52 0 0 1 120 0 Z"/><rect x="714" y="52" width="12" height="20"/><circle cx="720" cy="48" r="7"/>' +
      '<rect x="1010" y="152" width="80" height="50"/><polygon points="1002,154 1050,126 1098,154"/>' +
      '<polygon points="1120,202 1134,108 1148,202"/>' +
      '<rect x="1180" y="120" width="54" height="82"/><polygon points="1174,122 1207,84 1240,122"/><rect x="1204" y="70" width="5" height="16"/>' +
      '<rect x="1280" y="158" width="110" height="44"/><polygon points="1272,160 1335,132 1398,160"/>' +
    '</g>' +
    '<g fill="var(--footer-bg)" opacity=".85"><circle cx="720" cy="140" r="16"/><rect x="544" y="96" width="16" height="26" rx="8"/><rect x="880" y="96" width="16" height="26" rx="8"/><rect x="313" y="112" width="16" height="24" rx="8"/><rect x="1200" y="138" width="14" height="22" rx="7"/></g>' +
    '<rect y="199" width="1440" height="21" fill="currentColor"/>' +
  '</svg></div>';

  var FOOT =
  '<button class="to-top" id="toTop" aria-label="Вернуться наверх"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg></button>' +
  '<footer class="site-footer">' + SKYLINE +
    '<div class="site-footer__inner">' +
      '<div class="footer-brand"><a class="brand" href="index.html"><span class="brand__mark"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19V5l8 9 8-9v14"/></svg></span>' +
      '<span class="brand__text"><span class="brand__title">Донья Перфекта</span><span class="brand__sub">Бенито Перес Гальдос · 1876</span></span></a>' +
      '<p class="footer-about">Издание-путеводитель по главному «роману-тезису» испанского реализма: тринадцать эпизодов по тридцати трём главам, герои и места, история текста и наследие.</p></div>' +
      '<nav class="footer-col" aria-label="Чтение"><h4>Чтение</h4>' +
        '<a href="villaorrenda.html">Эпизод I · Вильяорренда</a>' +
        '<a href="index.html#soderzhanie">Все 13 эпизодов</a>' +
        '<a href="pisma-i-oblava.html">Кульминация · облава</a>' +
        '<a href="final.html">Финал романа</a></nav>' +
      '<nav class="footer-col" aria-label="Разделы издания"><h4>Издание</h4>' +
        '<a href="geroi.html">Герои и места</a><a href="o-knige.html">О романе</a><a href="posleslovie.html">Послесловие</a><a href="index.html">На главную</a></nav>' +
      '<div class="footer-col"><h4>О страницах</h4><p class="footer-note">Разделы издания содержат оригинальный редакционный пересказ по главам и ключевые сцены, а не текст русского перевода. Испанские цитаты приведены по первому книжному изданию 1876 года; русские передачи и комментарии составлены специально для этого чтения.</p></div>' +
    '</div>' +
    '<div class="footer-bottom"><div class="footer-bottom__inner">' +
      '<span>Бенито Перес Гальдос «Донья Перфекта» · Мадрид, 1876</span>' +
      '<span>Закладки, темы и прогресс хранятся на вашем устройстве</span>' +
    '</div></div>' +
  '</footer>';

  document.body.insertAdjacentHTML('afterbegin', HEAD + DRAWER + SETTINGS);
  document.body.insertAdjacentHTML('beforeend', FOOT);
})();
