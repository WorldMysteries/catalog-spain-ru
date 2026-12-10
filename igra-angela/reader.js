/* ==========================================================================
   «Игра ангела» — Карлос Руис Сафон
   Автономный клиентский модуль чтения (чистый JS, без зависимостей)
   ========================================================================== */

(function () {
  "use strict";

  var STORAGE_PREFIX = "zafon_angel_v1_";
  var KEYS = {
    prefs: STORAGE_PREFIX + "prefs",
    read: STORAGE_PREFIX + "read",
    bookmarks: STORAGE_PREFIX + "bookmarks",
    passages: STORAGE_PREFIX + "passages",
    notes: STORAGE_PREFIX + "notes",
    scroll: STORAGE_PREFIX + "scroll",
    last: STORAGE_PREFIX + "last"
  };

  var DEFAULT_PREFS = {
    theme: "paper",
    font: "lora",
    size: 3,
    leading: "normal",
    width: "medium"
  };

  var READING_PAGES = [
    {
      id: "redaktsiya",
      href: "redaktsiya.html",
      group: "act1",
      groupLabel: "Первый акт · Город проклятых",
      num: "01",
      shortTitle: "1. «Голос индустрии» и «Большие надежды»",
      title: "Эпизод 1. «Голос индустрии» и «Большие надежды»",
      desc: "Детство Давида Мартина, запретный роман Диккенса из лавки Семпере, гибель отца у редакции и дебют с циклом «Тайны Барселоны».",
      range: "Акт I, гл. 1–6",
      time: "4 мин",
      keywords: "детство отец диккенс большие надежды семпере педро видаль басилио морагас газета голос индустрии тайны барселоны 1917"
    },
    {
      id: "ensueno",
      href: "ensueno.html",
      group: "act1",
      groupLabel: "Первый акт · Город проклятых",
      num: "02",
      shortTitle: "2. Письмо с печатью ангела и «Эль Энсуэньо»",
      title: "Эпизод 2. Письмо с печатью ангела и «Эль Энсуэньо»",
      desc: "Конверт с сургучным ангелом, ночной визит в закрытый дом «Эль Энсуэньо», ожившая героиня Хлоя и визитка Андреаса Корелли.",
      range: "Акт I, гл. 7–10",
      time: "4 мин",
      keywords: "хлоя эль энсуэньо грёза сургуч ангел письмо визитка корелли париж издательство света раваль"
    },
    {
      id: "bashnya",
      href: "bashnya.html",
      group: "act1",
      groupLabel: "Первый акт · Город проклятых",
      num: "03",
      shortTitle: "3. Дом с башней и «Город проклятых»",
      title: "Эпизод 3. Дом с башней и контракт на «Город проклятых»",
      desc: "Переезд на улицу Флассадерс, 30, кабальный договор с Барридо и Эскобильясом, псевдоним Игнатиус Б. Самсон и тайная работа с Кристиной.",
      range: "Акт I, гл. 11–16",
      time: "5 мин",
      keywords: "флассадерс 30 дом с башней борн барридо эскобильяс игнатиус самсон кристина саньер опера лисео роман видаля"
    },
    {
      id: "shagi-s-neba",
      href: "shagi-s-neba.html",
      group: "act1",
      groupLabel: "Первый акт · Город проклятых",
      num: "04",
      shortTitle: "4. Провал «Шагов с неба» и приговор врача",
      title: "Эпизод 4. Провал «Шагов с неба» и приговор врача",
      desc: "Разгромные рецензии на первый настоящий роман Давида, свадьба Видаля и Кристины, встреча в «Maison Dorée» и смертельный диагноз.",
      range: "Акт I, гл. 17–21",
      time: "4 мин",
      keywords: "шаги с неба провал тираж 500 барсело maison doree свадьба кристина видаль опухоль мозга врач диагноз"
    },
    {
      id: "kladbishche-knig",
      href: "kladbishche-knig.html",
      group: "act1",
      groupLabel: "Первый акт · Город проклятых",
      num: "05",
      shortTitle: "5. Кладбище забытых книг и сделка с Корелли",
      title: "Эпизод 5. Кладбище забытых книг и сделка с Корелли",
      desc: "Путешествие с Семпере в тайный лабиринт, находка книги Lux Aeterna за подписью «Д. М.» и фаустовский договор на сто тысяч франков.",
      range: "Акт I, гл. 22–25",
      time: "5 мин",
      keywords: "кладбище забытых книг арко дель театро исаак монфорт lux aeterna д.м. корелли 100000 франков договор религия"
    },
    {
      id: "pozhar",
      href: "pozhar.html",
      group: "act2",
      groupLabel: "Второй акт · Lux Aeterna",
      num: "06",
      shortTitle: "6. Исцеление и пожар в издательстве",
      title: "Эпизод 6. Чудесное исцеление и пожар в издательстве",
      desc: "Утро без головной боли, гибель Барридо и Эскобильяса в огне, внезапная свобода от контракта и первый разговор с инспектором Грандесом.",
      range: "Акт II, гл. 1–7",
      time: "4 мин",
      keywords: "исцеление пожар поджог барридо эскобильяс виктор грандес инспектор полиция банк франки"
    },
    {
      id: "isabella",
      href: "isabella.html",
      group: "act2",
      groupLabel: "Второй акт · Lux Aeterna",
      num: "07",
      shortTitle: "7. Исабелла: свет в доме на Флассадерс",
      title: "Эпизод 7. Исабелла: свет в доме на Флассадерс",
      desc: "Появление семнадцатилетней Исабеллы Хисперт — дерзкой ученицы и помощницы, возвращающей в мрачную башню живое человеческое тепло.",
      range: "Акт II, гл. 8–14",
      time: "4 мин",
      keywords: "исабелла хисперт ученица помощница дом с башней семпере рукопись новая вера религия"
    },
    {
      id: "lux-aeterna",
      href: "lux-aeterna.html",
      group: "act2",
      groupLabel: "Второй акт · Lux Aeterna",
      num: "08",
      shortTitle: "8. Чтение «Lux Aeterna» и призрак Д. М.",
      title: "Эпизод 8. Чтение «Lux Aeterna» и призрак Д. М.",
      desc: "Мрачная мифология чужого тома, первые страницы для Корелли о мессии-воине и открытие имени прежнего владельца дома — Диего Марласка.",
      range: "Акт II, гл. 15–21",
      time: "5 мин",
      keywords: "lux aeterna вечный свет диего марласка печатная машинка инициалы д.м. мессия воин корелли"
    },
    {
      id: "marlaska",
      href: "marlaska.html",
      group: "act2",
      groupLabel: "Второй акт · Lux Aeterna",
      num: "09",
      shortTitle: "9. Адвокат, вдова и утраченный сын",
      title: "Эпизод 9. Адвокат, вдова и утраченный сын",
      desc: "Контора Валеры на Диагональ, визит на шоссе Вальвидрера к вдове Марласки, гибель семилетнего Исмаэля, спиритизм и Ирене Сабино.",
      range: "Акт II, гл. 22–28",
      time: "5 мин",
      keywords: "себастьян валера диагональ 442 вальвидрера 13 вдова марласка исмаэль бассейн ирене сабино роурес хако спиритизм бернабе массот"
    },
    {
      id: "salvador",
      href: "salvador.html",
      group: "act2",
      groupLabel: "Второй акт · Lux Aeterna",
      num: "10",
      shortTitle: "10. Свидетельство Рикардо Сальвадора",
      title: "Эпизод 10. Свидетельство Рикардо Сальвадора",
      desc: "Встреча с бывшим полицейским, усомнившимся в самоубийстве Марласки, сгоревшее парижское издательство и первые трещины в реальности.",
      range: "Акт II, гл. 29–35",
      time: "4 мин",
      keywords: "рикардо сальвадор расследование утопление кладбище пуэбло нуэво побленоу париж корелли трещины"
    },
    {
      id: "somorrostro",
      href: "somorrostro.html",
      group: "act2",
      groupLabel: "Второй акт · Lux Aeterna",
      num: "11",
      shortTitle: "11. Ведьма из Соморростро и Кристина",
      title: "Эпизод 11. Ведьма из Соморростро и возвращение Кристины",
      desc: "Поход в прибрежные трущобы, тайна ритуала подмены души, разрыв Кристины с Видалем и её бегство после прочтения рукописи Давида.",
      range: "Акт II, гл. 36–41",
      time: "5 мин",
      keywords: "соморростро ведьма знахарка трущобы ритуал душа кристина возвращение билеты поезд рукопись бегство"
    },
    {
      id: "puigcerda",
      href: "puigcerda.html",
      group: "act3",
      groupLabel: "Третий акт · Игра ангела",
      num: "12",
      shortTitle: "12. Снег Пучсерды и ледяное озеро",
      title: "Эпизод 12. Снег Пучсерды и ледяное озеро",
      desc: "Лихорадочное завершение книги, поездка в горный санаторий в Пиренеях, просьба Кристины уничтожить рукопись и её гибель подо льдом.",
      range: "Акт III, гл. 1–7",
      time: "4 мин",
      keywords: "пучсерда пиренеи санаторий снег зима лёд озеро кристина гибель рукопись"
    },
    {
      id: "dvoynik",
      href: "dvoynik.html",
      group: "act3",
      groupLabel: "Третий акт · Игра ангела",
      num: "13",
      shortTitle: "13. Потайная комната и брошь ангела",
      title: "Эпизод 13. Фотография, потайная комната и брошь ангела",
      desc: "Смерть старого Семпере, признание умирающей Ирене Сабино, допрос Грандеса о броши на лацкане и разоблачение двойника.",
      range: "Акт III, гл. 8–14",
      time: "5 мин",
      keywords: "семпере смерть ирене сабино хако грандес допрос брошь ангела фотография потайная комната сальвадор марласка двойник"
    },
    {
      id: "montjuic",
      href: "montjuic.html",
      group: "act3",
      groupLabel: "Третий акт · Игра ангела",
      num: "14",
      shortTitle: "14. Прощание с Видалем и канатная дорога",
      title: "Эпизод 14. Прощание с Видалем и канатная дорога",
      desc: "Милосердная ложь о Париже и гибель Педро Видаля, опустевшая выставка 1929 года на Монжуике и пуля, застрявшая в «Шагах с неба».",
      range: "Акт III, гл. 15–20",
      time: "4 мин",
      keywords: "педро видаль вилла гелиус самоубийство монжуик всемирная выставка 1929 канатная дорога грандес пуля шаги с неба"
    },
    {
      id: "pepel",
      href: "pepel.html",
      group: "act3",
      groupLabel: "Третий акт · Игра ангела",
      num: "15",
      shortTitle: "15. Огонь на Флассадерс и полки книг",
      title: "Эпизод 15. Огонь на Флассадерс и полки забытых книг",
      desc: "Последняя схватка с Марлаской, пожар в Доме с башней, прощание с Исабеллой, тайник в Кладбище забытых книг и отплытие из порта.",
      range: "Акт III, гл. 21–25",
      time: "5 мин",
      keywords: "марласка пожар огонь флассадерс исабелла шаги с неба кладбище забытых книг полки порт бегство"
    },
    {
      id: "epilog",
      href: "epilog.html",
      group: "epilogue",
      groupLabel: "Эпилог и послесловие",
      num: "XVI",
      shortTitle: "Эпилог. 1945 год: берег без времени",
      title: "Эпилог. 1945 год: берег без времени",
      desc: "Пятнадцать лет спустя: тень войн XX века, письмо о судьбе Исабеллы и рождении Даниэля Семпере, последний визит Корелли и возвращённая Кристина.",
      range: "Эпилог · 1945",
      time: "4 мин",
      keywords: "1945 эпилог берег море бессмертие гражданская война вторая мировая исабелла даниэль семпере 1936 1940 корелли кристина девочка"
    },
    {
      id: "posleslovie",
      href: "posleslovie.html",
      group: "epilogue",
      groupLabel: "Эпилог и послесловие",
      num: "XVII",
      shortTitle: "Послесловие. Две разгадки романа",
      title: "Послесловие. Две разгадки и место в тетралогии",
      desc: "Мистическая и психологическая трактовки финала, приём ненадёжного рассказчика, переклички с Булгаковым и Диккенсом, связь с циклом Сафона.",
      range: "Послесловие",
      time: "5 мин",
      keywords: "интерпретация фауст люцифер ненадёжный рассказчик булгаков мастер и маргарита диккенс тень ветра узник неба лабиринт призраков"
    }
  ];

  var REF_PAGES = [
    {
      id: "personazhi",
      href: "personazhi.html",
      title: "Герои романа",
      type: "Справочный раздел",
      desc: "Указатель всех действующих лиц: Давид Мартин, Андреас Корелли, Кристина Саньер, Педро Видаль, Исабелла, семья Семпере, Диего Марласка, Ирене Сабино, инспектор Грандес.",
      keywords: "персонажи герои давид мартин корелли кристина саньер педро видаль исабелла хисперт семпере марласка ирене сабино сальвадор грандес валера барридо эскобильяс"
    },
    {
      id: "mesta",
      href: "mesta.html",
      title: "Места Барселоны и хронология",
      type: "Справочный раздел",
      desc: "Схематическая карта и топографический словарь: Дом с башней на Флассадерс, лавка Семпере, Кладбище забытых книг, Соморростро, Монжуик, Пучсерда и лента событий 1900–1945 годов.",
      keywords: "карта места барселона флассадерс санта ана арко дель театро борн раваль диагональ вальвидрера соморростро пуэбло нуэво монжуик пучсерда хронология"
    },
    {
      id: "o-knige",
      href: "o-knige.html",
      title: "О романе и издании",
      type: "Справочный раздел",
      desc: "О Карлосе Руисе Сафоне (1964–2020), истории публикации «Игры ангела» (2008), русском переводе Е. Антроповой, Барселоне 1920-х и тетралогии «Кладбище забытых книг».",
      keywords: "сафон автор биография 2008 планета антропова аст тетралогия примо де ривера контекст об издании"
    },
    {
      id: "zakladki",
      href: "zakladki.html",
      title: "Закладки и прогресс чтения",
      type: "Читательский раздел",
      desc: "Сохранённые главы, отмеченные абзацы, личные заметки к эпизодам и статистика прочитанного.",
      keywords: "закладки заметки прогресс прочитано сохранённые фрагменты"
    }
  ];

  var EXTRA_SEARCH_ITEMS = [
    { href: "personazhi.html#david", type: "Герой", title: "Давид Мартин (Игнатиус Б. Самсон)", desc: "Главный герой и рассказчик, автор «Тайн Барселоны», цикла «Город проклятых» и романа «Шаги с неба».", keywords: "давид мартин игнатиус самсон писатель журналист" },
    { href: "personazhi.html#corelli", type: "Герой", title: "Андреас Корелли", desc: "Загадочный парижский издатель (Éditions de la Lumière) с брошью ангела на лацкане, заказчик книги о новой вере.", keywords: "андреас корелли издатель париж ангел люцифер брошь" },
    { href: "personazhi.html#cristina", type: "Герой", title: "Кристина Саньер", desc: "Дочь шофёра Мануэля Саньера, секретарь и супруга Педро Видаля, единственная любовь Давида Мартина.", keywords: "кристина саньер мануэль возлюбленная пучсерда" },
    { href: "personazhi.html#vidal", type: "Герой", title: "Педро Видаль", desc: "Состоятельный журналист, совладелец газеты «Голос индустрии», покровитель и соперник Давида.", keywords: "педро видаль вилла гелиус покровитель журналист" },
    { href: "personazhi.html#isabella", type: "Герой", title: "Исабелла Хисперт", desc: "Семнадцатилетняя ученица и помощница Давида, будущая супруга Семпере-младшего и мать Даниэля Семпере.", keywords: "исабелла хисперт ученица помощница мать даниэля" },
    { href: "personazhi.html#sempere", type: "Герой", title: "Сеньор Семпере (старший) и его сын", desc: "Владельцы букинистической лавки «Семпере и сыновья» на улице Санта-Ана, проводники Давида в мир книг.", keywords: "семпере букинист лавка санта ана даниэль" },
    { href: "personazhi.html#marlasca", type: "Герой", title: "Диего Марласка (Д. М.)", desc: "Адвокат и прежний хозяин Дома с башней, автор Lux Aeterna, потерявший семилетнего сына Исмаэля.", keywords: "диего марласка д.м. адвокат исмаэль lux aeterna" },
    { href: "personazhi.html#irene", type: "Герой", title: "Ирене Сабино", desc: "Бывшая театральная актриса, возлюбленная Марласки и участница спиритических сеансов с Роуресом и Хако.", keywords: "ирене сабино актриса спиритизм роурес хако" },
    { href: "personazhi.html#salvador", type: "Герой", title: "Рикардо Сальвадор", desc: "Бывший полицейский, расследовавший гибель Марласки, чьё имя и личность были присвоены.", keywords: "рикардо сальвадор полицейский двойник" },
    { href: "personazhi.html#grandes", type: "Герой", title: "Инспектор Виктор Грандес", desc: "Следователь барселонской полиции, ведущий расследование поджога и серии смертей вокруг Давида.", keywords: "виктор грандес инспектор следователь полиция" },
    { href: "mesta.html#flassaders", type: "Место", title: "Дом с башней (ул. Флассадерс, 30)", desc: "Готический особняк близ бульвара Борн, бывшее жилище Диего Марласки и пристанище Давида.", keywords: "флассадерс 30 дом с башней борн" },
    { href: "mesta.html#cemetery", type: "Место", title: "Кладбище забытых книг (ул. Арко-дель-Театро)", desc: "Тайная библиотека-лабиринт в Равале под охраной Исаака Монфорта, где хранилась Lux Aeterna.", keywords: "кладбище забытых книг арко дель театро исаак" },
    { href: "mesta.html#puigcerda-loc", type: "Место", title: "Пучсерда (Пиренеи)", desc: "Горный городок с санаторием и замерзшим озером, место трагического финала линии Кристины.", keywords: "пучсерда пиренеи санаторий озеро" }
  ];

  /* ---------------- Хранилище (localStorage) ---------------- */

  function readJSON(key, fallback) {
    try {
      var raw = window.localStorage.getItem(key);
      if (!raw) return fallback;
      return JSON.parse(raw);
    } catch (e) {
      return fallback;
    }
  }

  function writeJSON(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      /* игнорируем при ограниченном доступе к хранилищу */
    }
  }

  function getPrefs() {
    var saved = readJSON(KEYS.prefs, {});
    return {
      theme: saved.theme || DEFAULT_PREFS.theme,
      font: saved.font || DEFAULT_PREFS.font,
      size: Math.min(5, Math.max(1, Number(saved.size) || DEFAULT_PREFS.size)),
      leading: saved.leading || DEFAULT_PREFS.leading,
      width: saved.width || DEFAULT_PREFS.width
    };
  }

  function applyPrefs(prefs) {
    var root = document.documentElement;
    root.setAttribute("data-theme", prefs.theme);
    root.setAttribute("data-font", prefs.font);
    root.setAttribute("data-size", String(prefs.size));
    root.setAttribute("data-leading", prefs.leading);
    root.setAttribute("data-width", prefs.width);
  }

  function savePrefs(prefs) {
    applyPrefs(prefs);
    writeJSON(KEYS.prefs, prefs);
    syncSettingsUI(prefs);
  }

  /* ---------------- Вспомогательные функции ---------------- */

  function getCurrentPageId() {
    return document.body.getAttribute("data-page") || "";
  }

  function findReadingPage(id) {
    for (var i = 0; i < READING_PAGES.length; i++) {
      if (READING_PAGES[i].id === id) return READING_PAGES[i];
    }
    return null;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatDate(iso) {
    try {
      var d = new Date(iso);
      return d.toLocaleDateString("ru-RU", {
        day: "numeric",
        month: "short",
        year: "numeric"
      });
    } catch (e) {
      return "";
    }
  }

  var toastEl = null;
  var toastTimer = null;

  function showToast(message) {
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.className = "toast";
      toastEl.setAttribute("role", "status");
      toastEl.setAttribute("aria-live", "polite");
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove("is-visible");
    }, 2400);
  }

  function countBookmarksTotal() {
    var bms = readJSON(KEYS.bookmarks, {});
    var ps = readJSON(KEYS.passages, []);
    var notes = readJSON(KEYS.notes, {});
    var noteCount = 0;
    Object.keys(notes).forEach(function (k) {
      if (notes[k] && notes[k].trim()) noteCount++;
    });
    return Object.keys(bms).length + ps.length + noteCount;
  }

  function updateHeaderBadge() {
    var count = countBookmarksTotal();
    var badges = document.querySelectorAll("[data-bookmarks-badge]");
    for (var i = 0; i < badges.length; i++) {
      badges[i].textContent = count > 0 ? String(count) : "";
      badges[i].setAttribute("data-count", String(count));
    }
  }

  /* ---------------- Динамические панели (Настройки, Оглавление, Поиск) ---------------- */

  var backdropEl = null;
  var drawerEl = null;
  var searchEl = null;
  var settingsEl = null;
  var fnPopoverEl = null;
  var activeFnBtn = null;

  function ensureOverlays() {
    backdropEl = document.createElement("div");
    backdropEl.className = "backdrop";
    backdropEl.hidden = true;
    backdropEl.addEventListener("click", closeAllOverlays);
    document.body.appendChild(backdropEl);

    /* 1. Панель настроек чтения (Aa) */
    settingsEl = document.createElement("section");
    settingsEl.className = "settings-popover";
    settingsEl.id = "reader-settings";
    settingsEl.setAttribute("role", "dialog");
    settingsEl.setAttribute("aria-label", "Настройки чтения");
    settingsEl.hidden = true;
    settingsEl.innerHTML =
      '<div class="setting-group">' +
        '<div class="setting-label"><span>Тема оформления</span></div>' +
        '<div class="theme-grid">' +
          '<button type="button" class="theme-btn" data-set-theme="paper"><span class="theme-swatch swatch-paper"></span>Бумага</button>' +
          '<button type="button" class="theme-btn" data-set-theme="sepia"><span class="theme-swatch swatch-sepia"></span>Сепия</button>' +
          '<button type="button" class="theme-btn" data-set-theme="night"><span class="theme-swatch swatch-night"></span>Ночь</button>' +
        '</div>' +
      '</div>' +
      '<div class="setting-group">' +
        '<div class="setting-label"><span>Размер шрифта</span><span data-size-label>Средний</span></div>' +
        '<div class="size-row">' +
          '<button type="button" class="size-step-btn" data-size-step="-1" aria-label="Уменьшить шрифт">A−</button>' +
          '<div class="size-dots" aria-hidden="true">' +
            '<span class="size-dot" data-dot="1"></span>' +
            '<span class="size-dot" data-dot="2"></span>' +
            '<span class="size-dot" data-dot="3"></span>' +
            '<span class="size-dot" data-dot="4"></span>' +
            '<span class="size-dot" data-dot="5"></span>' +
          '</div>' +
          '<button type="button" class="size-step-btn" data-size-step="1" aria-label="Увеличить шрифт">A+</button>' +
        '</div>' +
      '</div>' +
      '<div class="setting-group">' +
        '<div class="setting-label"><span>Гарнитура</span></div>' +
        '<div class="segmented">' +
          '<button type="button" class="seg-btn" data-set-font="lora">Антиква</button>' +
          '<button type="button" class="seg-btn" data-set-font="classic">Книжный</button>' +
          '<button type="button" class="seg-btn" data-set-font="sans">Гротеск</button>' +
        '</div>' +
      '</div>' +
      '<div class="setting-group">' +
        '<div class="setting-label"><span>Ширина полосы</span></div>' +
        '<div class="segmented">' +
          '<button type="button" class="seg-btn" data-set-width="narrow">Узкая</button>' +
          '<button type="button" class="seg-btn" data-set-width="medium">Обычная</button>' +
          '<button type="button" class="seg-btn" data-set-width="wide">Широкая</button>' +
        '</div>' +
      '</div>' +
      '<div class="setting-group">' +
        '<div class="setting-label"><span>Межстрочный интервал</span></div>' +
        '<div class="segmented">' +
          '<button type="button" class="seg-btn" data-set-leading="compact">Плотнее</button>' +
          '<button type="button" class="seg-btn" data-set-leading="normal">Обычный</button>' +
          '<button type="button" class="seg-btn" data-set-leading="relaxed">Свободный</button>' +
        '</div>' +
      '</div>' +
      '<div class="setting-group settings-keys">' +
        'Клавиши: <kbd>←</kbd> <kbd>→</kbd> главы · <kbd>T</kbd> оглавление · <kbd>/</kbd> поиск · <kbd>B</kbd> закладка' +
      '</div>';
    document.body.appendChild(settingsEl);

    settingsEl.addEventListener("click", function (ev) {
      var target = ev.target.closest("button");
      if (!target) return;
      var prefs = getPrefs();
      if (target.hasAttribute("data-set-theme")) {
        prefs.theme = target.getAttribute("data-set-theme");
        savePrefs(prefs);
      } else if (target.hasAttribute("data-set-font")) {
        prefs.font = target.getAttribute("data-set-font");
        savePrefs(prefs);
      } else if (target.hasAttribute("data-set-width")) {
        prefs.width = target.getAttribute("data-set-width");
        savePrefs(prefs);
      } else if (target.hasAttribute("data-set-leading")) {
        prefs.leading = target.getAttribute("data-set-leading");
        savePrefs(prefs);
      } else if (target.hasAttribute("data-size-step")) {
        var delta = Number(target.getAttribute("data-size-step"));
        prefs.size = Math.min(5, Math.max(1, prefs.size + delta));
        savePrefs(prefs);
      }
    });

    /* 2. Выдвижное оглавление */
    drawerEl = document.createElement("aside");
    drawerEl.className = "toc-drawer";
    drawerEl.id = "toc-drawer";
    drawerEl.setAttribute("role", "dialog");
    drawerEl.setAttribute("aria-modal", "true");
    drawerEl.setAttribute("aria-label", "Оглавление издания");
    drawerEl.hidden = true;
    drawerEl.innerHTML =
      '<div class="drawer-header">' +
        '<h2 class="drawer-title">Оглавление</h2>' +
        '<button type="button" class="icon-btn" data-close-overlays aria-label="Закрыть оглавление">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18M6 6l12 12"/></svg>' +
        '</button>' +
      '</div>' +
      '<div class="drawer-body" id="toc-drawer-body"></div>';
    document.body.appendChild(drawerEl);
    drawerEl.querySelector("[data-close-overlays]").addEventListener("click", closeAllOverlays);

    /* 3. Поиск по изданию */
    searchEl = document.createElement("section");
    searchEl.className = "search-modal";
    searchEl.id = "search-modal";
    searchEl.setAttribute("role", "dialog");
    searchEl.setAttribute("aria-modal", "true");
    searchEl.setAttribute("aria-label", "Поиск по изданию");
    searchEl.hidden = true;
    searchEl.innerHTML =
      '<div class="search-input-wrap">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>' +
        '<input type="search" id="global-search-input" placeholder="Искать эпизод, героя или место (например: Марласка, Пучсерда)…" autocomplete="off" />' +
        '<button type="button" class="icon-btn" data-close-overlays aria-label="Закрыть поиск">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18M6 6l12 12"/></svg>' +
        '</button>' +
      '</div>' +
      '<div class="search-results" id="global-search-results"></div>';
    document.body.appendChild(searchEl);
    searchEl.querySelector("[data-close-overlays]").addEventListener("click", closeAllOverlays);
    var searchInput = searchEl.querySelector("#global-search-input");
    searchInput.addEventListener("input", function () {
      renderSearchResults(searchInput.value);
    });
    searchInput.addEventListener("keydown", function (ev) {
      var firstLink = searchEl.querySelector(".search-result-link");
      if (ev.key === "ArrowDown" && firstLink) {
        ev.preventDefault();
        firstLink.focus();
      } else if (ev.key === "Enter" && firstLink) {
        ev.preventDefault();
        window.location.href = firstLink.getAttribute("href");
      }
    });

    syncSettingsUI(getPrefs());
  }

  function syncSettingsUI(prefs) {
    if (!settingsEl) return;
    var sizeNames = ["", "Мелкий", "Компактный", "Средний", "Крупный", "Очень крупный"];
    var label = settingsEl.querySelector("[data-size-label]");
    if (label) label.textContent = sizeNames[prefs.size] || "Средний";

    settingsEl.querySelectorAll("[data-set-theme]").forEach(function (btn) {
      var active = btn.getAttribute("data-set-theme") === prefs.theme;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    settingsEl.querySelectorAll("[data-set-font]").forEach(function (btn) {
      var active = btn.getAttribute("data-set-font") === prefs.font;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    settingsEl.querySelectorAll("[data-set-width]").forEach(function (btn) {
      var active = btn.getAttribute("data-set-width") === prefs.width;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    settingsEl.querySelectorAll("[data-set-leading]").forEach(function (btn) {
      var active = btn.getAttribute("data-set-leading") === prefs.leading;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    settingsEl.querySelectorAll("[data-dot]").forEach(function (dot) {
      dot.classList.toggle("is-active", Number(dot.getAttribute("data-dot")) === prefs.size);
    });
    var dec = settingsEl.querySelector('[data-size-step="-1"]');
    var inc = settingsEl.querySelector('[data-size-step="1"]');
    if (dec) dec.disabled = prefs.size <= 1;
    if (inc) inc.disabled = prefs.size >= 5;
  }

  function renderDrawer() {
    var body = document.getElementById("toc-drawer-body");
    if (!body) return;
    var readMap = readJSON(KEYS.read, {});
    var currentId = getCurrentPageId();
    var groups = {};
    var order = [];

    READING_PAGES.forEach(function (p) {
      if (!groups[p.group]) {
        groups[p.group] = { label: p.groupLabel, items: [] };
        order.push(p.group);
      }
      groups[p.group].items.push(p);
    });

    var html = '<ul class="drawer-list"><li><a class="drawer-link' +
      (currentId === "index" ? " is-current" : "") +
      '" href="index.html"><span>Титульная страница и оглавление</span></a></li></ul>';

    order.forEach(function (gid) {
      var g = groups[gid];
      html += '<div class="drawer-group-title">' + escapeHtml(g.label) + '</div><ul class="drawer-list">';
      g.items.forEach(function (p) {
        var isCurrent = p.id === currentId;
        var isRead = Boolean(readMap[p.id]);
        html += '<li><a class="drawer-link' + (isCurrent ? " is-current" : "") + '" href="' + p.href + '"' +
          (isCurrent ? ' aria-current="page"' : "") + '>' +
          '<span>' + escapeHtml(p.shortTitle) + '</span>' +
          (isRead ? '<span class="drawer-link-check" title="Прочитано">✓</span>' : "") +
          '</a></li>';
      });
      html += '</ul>';
    });

    html += '<div class="drawer-group-title">Справочный аппарат</div><ul class="drawer-list">';
    REF_PAGES.forEach(function (r) {
      var isCurrent = r.id === currentId;
      html += '<li><a class="drawer-link' + (isCurrent ? " is-current" : "") + '" href="' + r.href + '">' +
        '<span>' + escapeHtml(r.title) + '</span></a></li>';
    });
    html += '</ul>';

    body.innerHTML = html;
  }

  function highlightMatch(text, query) {
    if (!query) return escapeHtml(text);
    var safe = escapeHtml(text);
    var escapedQ = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    try {
      return safe.replace(new RegExp("(" + escapedQ + ")", "gi"), "<mark>$1</mark>");
    } catch (e) {
      return safe;
    }
  }

  function renderSearchResults(rawQuery) {
    var box = document.getElementById("global-search-results");
    if (!box) return;
    var q = rawQuery.trim().toLowerCase();

    if (!q) {
      box.innerHTML =
        '<div class="search-hint">Введите имя героя, место действия или слово из сюжета.<br/>Быстрый переход: <a href="kladbishche-knig.html">Кладбище забытых книг</a> · <a href="personazhi.html">Все герои</a> · <a href="mesta.html">Карта Барселоны</a></div>';
      return;
    }

    var all = [];
    READING_PAGES.forEach(function (p) {
      all.push({ href: p.href, type: p.groupLabel + " · " + p.range, title: p.title, desc: p.desc, keywords: p.keywords });
    });
    EXTRA_SEARCH_ITEMS.forEach(function (item) {
      all.push(item);
    });
    REF_PAGES.forEach(function (r) {
      all.push(r);
    });

    var terms = q.split(/\s+/).filter(Boolean);
    var matches = all.filter(function (item) {
      var hay = (item.title + " " + item.desc + " " + item.keywords + " " + item.type).toLowerCase();
      return terms.every(function (t) { return hay.indexOf(t) !== -1; });
    });

    if (matches.length === 0) {
      box.innerHTML = '<div class="search-hint">По запросу «' + escapeHtml(rawQuery.trim()) + '» ничего не найдено. Попробуйте более короткое слово.</div>';
      return;
    }

    var firstTerm = terms[0];
    box.innerHTML = matches.slice(0, 14).map(function (m) {
      return '<a class="search-result-link" href="' + m.href + '">' +
        '<div class="search-result-type">' + escapeHtml(m.type) + '</div>' +
        '<div class="search-result-title">' + highlightMatch(m.title, firstTerm) + '</div>' +
        '<div class="search-result-snippet">' + highlightMatch(m.desc, firstTerm) + '</div>' +
      '</a>';
    }).join("");
  }

  function closeAllOverlays() {
    if (settingsEl) settingsEl.hidden = true;
    if (drawerEl) drawerEl.hidden = true;
    if (searchEl) searchEl.hidden = true;
    if (backdropEl) backdropEl.hidden = true;
    document.querySelectorAll("[data-toggle-settings], [data-open-drawer], [data-open-search]").forEach(function (b) {
      b.setAttribute("aria-expanded", "false");
    });
    closeFootnotePopover();
  }

  function toggleSettings(btn) {
    var wasHidden = settingsEl.hidden;
    closeAllOverlays();
    if (wasHidden) {
      settingsEl.hidden = false;
      if (btn) btn.setAttribute("aria-expanded", "true");
    }
  }

  function openDrawer(btn) {
    closeAllOverlays();
    renderDrawer();
    backdropEl.hidden = false;
    drawerEl.hidden = false;
    if (btn) btn.setAttribute("aria-expanded", "true");
    var current = drawerEl.querySelector(".drawer-link.is-current");
    if (current) {
      current.scrollIntoView({ block: "center" });
    }
  }

  function openSearch(btn) {
    closeAllOverlays();
    backdropEl.hidden = false;
    searchEl.hidden = false;
    if (btn) btn.setAttribute("aria-expanded", "true");
    var input = document.getElementById("global-search-input");
    renderSearchResults(input ? input.value : "");
    if (input) {
      setTimeout(function () { input.focus(); input.select(); }, 20);
    }
  }

  /* ---------------- Сноски (Footnotes) ---------------- */

  function closeFootnotePopover() {
    if (fnPopoverEl) {
      fnPopoverEl.remove();
      fnPopoverEl = null;
    }
    if (activeFnBtn) {
      activeFnBtn.setAttribute("aria-expanded", "false");
      activeFnBtn = null;
    }
  }

  function initFootnotes() {
    var refs = document.querySelectorAll(".fn-ref[data-fn]");
    refs.forEach(function (btn) {
      btn.setAttribute("aria-expanded", "false");
      btn.addEventListener("click", function (ev) {
        ev.preventDefault();
        ev.stopPropagation();
        var id = btn.getAttribute("data-fn");
        if (activeFnBtn === btn) {
          closeFootnotePopover();
          return;
        }
        var target = document.getElementById(id);
        if (!target) return;
        closeFootnotePopover();
        activeFnBtn = btn;
        btn.setAttribute("aria-expanded", "true");

        var num = btn.textContent.trim();
        var pop = document.createElement("div");
        pop.className = "fn-popover";
        pop.setAttribute("role", "note");
        pop.innerHTML =
          '<div class="fn-popover-head">' +
            '<span>Примечание ' + escapeHtml(num) + '</span>' +
            '<button type="button" class="icon-btn" style="height:26px;min-width:26px;padding:0 6px;" aria-label="Закрыть примечание">✕</button>' +
          '</div>' +
          '<p>' + target.innerHTML + '</p>';
        pop.querySelector("button").addEventListener("click", closeFootnotePopover);
        document.body.appendChild(pop);
        fnPopoverEl = pop;
      });
    });
  }

  /* ---------------- Прогресс чтения, закладки и заметки главы ---------------- */

  function initReadingPage(pageInfo) {
    var pageId = pageInfo.id;

    /* Запомнить последнюю открытую главу */
    writeJSON(KEYS.last, {
      id: pageId,
      href: pageInfo.href,
      title: pageInfo.title,
      shortTitle: pageInfo.shortTitle,
      at: new Date().toISOString()
    });

    /* Кнопки закладки главы */
    var bmButtons = document.querySelectorAll("[data-bookmark-page]");
    function syncPageBookmarkUI() {
      var bms = readJSON(KEYS.bookmarks, {});
      var saved = Boolean(bms[pageId]);
      bmButtons.forEach(function (btn) {
        btn.classList.toggle("is-active", saved);
        btn.setAttribute("aria-pressed", String(saved));
        var label = btn.querySelector("[data-bm-label]");
        if (label) label.textContent = saved ? "В закладках" : "В закладки";
        var svg = btn.querySelector("svg");
        if (svg) svg.setAttribute("fill", saved ? "currentColor" : "none");
      });
      updateHeaderBadge();
    }

    function togglePageBookmark() {
      var bms = readJSON(KEYS.bookmarks, {});
      if (bms[pageId]) {
        delete bms[pageId];
        writeJSON(KEYS.bookmarks, bms);
        showToast("Глава удалена из закладок");
      } else {
        var docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        var pct = Math.min(100, Math.max(0, Math.round((window.scrollY / docH) * 100)));
        bms[pageId] = {
          id: pageId,
          href: pageInfo.href,
          title: pageInfo.title,
          range: pageInfo.range,
          pct: pct,
          at: new Date().toISOString()
        };
        writeJSON(KEYS.bookmarks, bms);
        showToast("Глава добавлена в закладки");
      }
      syncPageBookmarkUI();
    }

    bmButtons.forEach(function (btn) {
      btn.addEventListener("click", togglePageBookmark);
    });
    window.__toggleCurrentBookmark = togglePageBookmark;
    syncPageBookmarkUI();

    /* Отметка «Прочитано» */
    var doneBtn = document.querySelector("[data-mark-read]");
    function syncReadUI() {
      var readMap = readJSON(KEYS.read, {});
      var isRead = Boolean(readMap[pageId]);
      if (doneBtn) {
        doneBtn.classList.toggle("is-active", isRead);
        doneBtn.setAttribute("aria-pressed", String(isRead));
        var span = doneBtn.querySelector("[data-read-label]");
        if (span) span.textContent = isRead ? "Прочитано ✓" : "Отметить прочитанным";
      }
    }

    function markRead(value, silent) {
      var readMap = readJSON(KEYS.read, {});
      if (value) {
        if (!readMap[pageId]) {
          readMap[pageId] = new Date().toISOString();
          writeJSON(KEYS.read, readMap);
          if (!silent) showToast("Глава отмечена как прочитанная");
        }
      } else {
        delete readMap[pageId];
        writeJSON(KEYS.read, readMap);
        if (!silent) showToast("Отметка о прочтении снята");
      }
      syncReadUI();
    }

    if (doneBtn) {
      doneBtn.addEventListener("click", function () {
        var readMap = readJSON(KEYS.read, {});
        markRead(!readMap[pageId], false);
      });
    }
    syncReadUI();

    /* Личная заметка к главе */
    var noteToggle = document.querySelector("[data-toggle-note]");
    var noteEditor = document.getElementById("chapter-note-editor");
    var noteArea = document.getElementById("chapter-note-text");
    var noteStatus = document.getElementById("chapter-note-status");
    if (noteToggle && noteEditor && noteArea) {
      var notes = readJSON(KEYS.notes, {});
      if (notes[pageId]) {
        noteArea.value = notes[pageId];
        noteToggle.classList.add("is-active");
        noteToggle.textContent = "Заметка сохранена";
      }
      noteToggle.addEventListener("click", function () {
        noteEditor.hidden = !noteEditor.hidden;
        if (!noteEditor.hidden) noteArea.focus();
      });
      var saveTimer = null;
      noteArea.addEventListener("input", function () {
        if (noteStatus) noteStatus.textContent = "Сохранение…";
        if (saveTimer) clearTimeout(saveTimer);
        saveTimer = setTimeout(function () {
          var current = readJSON(KEYS.notes, {});
          var val = noteArea.value.trim();
          if (val) {
            current[pageId] = val;
            noteToggle.classList.add("is-active");
            noteToggle.textContent = "Заметка сохранена";
          } else {
            delete current[pageId];
            noteToggle.classList.remove("is-active");
            noteToggle.textContent = "Добавить заметку";
          }
          writeJSON(KEYS.notes, current);
          updateHeaderBadge();
          if (noteStatus) noteStatus.textContent = val ? "Сохранено локально" : "Заметка очищена";
        }, 350);
      });
    }

    /* Закладки отдельных абзацев */
    var proseParas = document.querySelectorAll(".prose p[id]");
    var passages = readJSON(KEYS.passages, []);

    function isPassageSaved(pid) {
      return passages.some(function (x) { return x.pageId === pageId && x.paraId === pid; });
    }

    proseParas.forEach(function (p) {
      var pid = p.getAttribute("id");
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "para-bookmark-btn";
      var saved = isPassageSaved(pid);
      btn.classList.toggle("is-saved", saved);
      btn.setAttribute("aria-label", saved ? "Убрать абзац из закладок" : "Сохранить абзац в закладки");
      btn.setAttribute("title", saved ? "Абзац в закладках" : "Сохранить абзац");
      btn.innerHTML = '<svg viewBox="0 0 24 24" fill="' + (saved ? "currentColor" : "none") + '" stroke="currentColor" stroke-width="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>';

      btn.addEventListener("click", function () {
        passages = readJSON(KEYS.passages, []);
        var idx = -1;
        for (var i = 0; i < passages.length; i++) {
          if (passages[i].pageId === pageId && passages[i].paraId === pid) {
            idx = i;
            break;
          }
        }
        if (idx !== -1) {
          passages.splice(idx, 1);
          btn.classList.remove("is-saved");
          btn.querySelector("svg").setAttribute("fill", "none");
          btn.setAttribute("title", "Сохранить абзац");
          btn.setAttribute("aria-label", "Сохранить абзац в закладки");
          showToast("Абзац удалён из закладок");
        } else {
          var clone = p.cloneNode(true);
          clone.querySelectorAll("button, .fn-ref").forEach(function (el) { el.remove(); });
          var rawText = clone.textContent.replace(/\s+/g, " ").trim();
          var excerpt = rawText.length > 210 ? rawText.slice(0, 207).trim() + "…" : rawText;
          passages.unshift({
            pageId: pageId,
            paraId: pid,
            href: pageInfo.href + "#" + pid,
            pageTitle: pageInfo.title,
            excerpt: excerpt,
            at: new Date().toISOString()
          });
          btn.classList.add("is-saved");
          btn.querySelector("svg").setAttribute("fill", "currentColor");
          btn.setAttribute("title", "Абзац в закладках");
          btn.setAttribute("aria-label", "Убрать абзац из закладок");
          showToast("Абзац сохранён в закладки");
        }
        writeJSON(KEYS.passages, passages);
        updateHeaderBadge();
      });

      p.appendChild(btn);
    });

    /* Подсветка абзаца при переходе по ссылке #p-N */
    if (window.location.hash && window.location.hash.length > 1) {
      try {
        var targetId = decodeURIComponent(window.location.hash.slice(1));
        var targetPara = document.getElementById(targetId);
        if (targetPara && targetPara.tagName === "P") {
          targetPara.classList.add("is-highlighted");
          setTimeout(function () {
            targetPara.classList.remove("is-highlighted");
          }, 3200);
        }
      } catch (e) {}
    }

    /* Предложение продолжить с места остановки */
    var scrollMap = readJSON(KEYS.scroll, {});
    var savedPos = scrollMap[pageId];
    var headerEl = document.querySelector(".chapter-header");
    if (savedPos && savedPos.pct >= 18 && savedPos.pct <= 86 && !window.location.hash && headerEl) {
      var banner = document.createElement("div");
      banner.className = "resume-banner";
      banner.innerHTML =
        '<span>Вы остановились на <strong>' + savedPos.pct + '%</strong> этой главы.</span>' +
        '<div class="resume-banner-actions">' +
          '<button type="button" class="btn btn-primary" style="padding:5px 12px;font-size:0.8rem;" data-resume-go>Продолжить</button>' +
          '<button type="button" class="btn btn-ghost" style="padding:5px 10px;font-size:0.8rem;" data-resume-dismiss>С начала</button>' +
        '</div>';
      headerEl.insertAdjacentElement("afterend", banner);
      banner.querySelector("[data-resume-go]").addEventListener("click", function () {
        var maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        window.scrollTo({ top: Math.round((savedPos.pct / 100) * maxScroll), behavior: "smooth" });
        banner.remove();
      });
      banner.querySelector("[data-resume-dismiss]").addEventListener("click", function () {
        banner.remove();
      });
    }

    /* Лента прогресса + автоотметка о прочтении */
    var bar = document.getElementById("reading-progress-bar");
    var scrollSaveTimer = null;
    var autoMarked = false;

    function onScroll() {
      var docH = document.documentElement.scrollHeight - window.innerHeight;
      var ratio = docH > 0 ? Math.min(1, Math.max(0, window.scrollY / docH)) : 1;
      var pct = Math.round(ratio * 100);
      if (bar) bar.style.width = (ratio * 100).toFixed(2) + "%";

      if (pct >= 88 && !autoMarked && docH > 200) {
        autoMarked = true;
        markRead(true, true);
      }

      if (scrollSaveTimer) clearTimeout(scrollSaveTimer);
      scrollSaveTimer = setTimeout(function () {
        var map = readJSON(KEYS.scroll, {});
        if (pct >= 92) {
          delete map[pageId];
        } else if (pct >= 12) {
          map[pageId] = { pct: pct, at: Date.now() };
        }
        writeJSON(KEYS.scroll, map);
      }, 280);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------------- Общая лента прогресса на остальных страницах ---------------- */

  function initSimpleScrollBar() {
    var bar = document.getElementById("reading-progress-bar");
    if (!bar) return;
    function update() {
      var docH = document.documentElement.scrollHeight - window.innerHeight;
      var ratio = docH > 0 ? Math.min(1, Math.max(0, window.scrollY / docH)) : 0;
      bar.style.width = (ratio * 100).toFixed(2) + "%";
    }
    window.addEventListener("scroll", update, { passive: true });
    update();
  }

  /* ---------------- Главная страница (index.html) ---------------- */

  function initIndexPage() {
    var readMap = readJSON(KEYS.read, {});
    var bms = readJSON(KEYS.bookmarks, {});
    var last = readJSON(KEYS.last, null);

    var total = READING_PAGES.length;
    var doneCount = 0;
    READING_PAGES.forEach(function (p) {
      if (readMap[p.id]) doneCount++;
    });

    /* Обновить статусы на строках оглавления */
    document.querySelectorAll(".toc-item[data-id]").forEach(function (li) {
      var id = li.getAttribute("data-id");
      var meta = li.querySelector(".toc-meta");
      if (readMap[id]) {
        li.classList.add("is-read");
        if (meta) {
          var s = document.createElement("span");
          s.className = "toc-status toc-status-read";
          s.textContent = "✓ прочитано";
          meta.appendChild(s);
        }
      }
      if (bms[id] && meta) {
        var b = document.createElement("span");
        b.className = "toc-status toc-status-saved";
        b.textContent = "★ в закладках";
        meta.appendChild(b);
      }
    });

    /* Обновить полосу прогресса */
    var pct = Math.round((doneCount / total) * 100);
    var fill = document.getElementById("edition-progress-fill");
    var text = document.getElementById("edition-progress-text");
    var pctEl = document.getElementById("edition-progress-pct");
    if (fill) fill.style.width = pct + "%";
    if (text) {
      text.innerHTML = doneCount > 0
        ? "Прочитано <strong>" + doneCount + " из " + total + "</strong> разделов издания"
        : "Чтение ещё не начато — всего <strong>" + total + "</strong> разделов (15 эпизодов, эпилог и послесловие)";
    }
    if (pctEl) pctEl.textContent = pct + "%";

    /* Кнопка «Продолжить чтение» */
    var continueBtn = document.getElementById("continue-reading-btn");
    if (continueBtn && last && last.href && last.id !== "redaktsiya") {
      continueBtn.href = last.href;
      continueBtn.textContent = "Продолжить: " + (last.shortTitle || last.title);
      continueBtn.hidden = false;
    } else if (continueBtn && last && last.id === "redaktsiya" && doneCount > 0) {
      var nextUnread = READING_PAGES.find(function (p) { return !readMap[p.id]; });
      if (nextUnread) {
        continueBtn.href = nextUnread.href;
        continueBtn.textContent = "Далее: " + nextUnread.shortTitle;
        continueBtn.hidden = false;
      }
    }

    /* Фильтрация оглавления по актам */
    var pills = document.querySelectorAll("[data-toc-filter]");
    var groups = document.querySelectorAll(".toc-group[data-group]");
    pills.forEach(function (pill) {
      pill.addEventListener("click", function () {
        var filter = pill.getAttribute("data-toc-filter");
        pills.forEach(function (p) {
          p.classList.toggle("is-active", p === pill);
          p.setAttribute("aria-pressed", String(p === pill));
        });
        groups.forEach(function (g) {
          g.hidden = filter !== "all" && g.getAttribute("data-group") !== filter;
        });
      });
    });
  }

  /* ---------------- Страница героев (personazhi.html) ---------------- */

  function initCharactersPage() {
    var pills = document.querySelectorAll("[data-char-filter]");
    var groups = document.querySelectorAll(".dossier-group[data-group]");
    var input = document.getElementById("char-filter-input");
    var empty = document.getElementById("char-empty-state");
    var currentGroup = "all";

    function applyFilter() {
      var q = input ? input.value.trim().toLowerCase() : "";
      var visibleTotal = 0;
      groups.forEach(function (group) {
        var gMatch = currentGroup === "all" || group.getAttribute("data-group") === currentGroup;
        var cards = group.querySelectorAll(".dossier-card");
        var visibleInGroup = 0;
        cards.forEach(function (card) {
          var text = card.textContent.toLowerCase();
          var show = gMatch && (!q || text.indexOf(q) !== -1);
          card.hidden = !show;
          if (show) visibleInGroup++;
        });
        group.hidden = visibleInGroup === 0;
        visibleTotal += visibleInGroup;
      });
      if (empty) empty.hidden = visibleTotal > 0;
    }

    pills.forEach(function (pill) {
      pill.addEventListener("click", function () {
        currentGroup = pill.getAttribute("data-char-filter");
        pills.forEach(function (p) {
          p.classList.toggle("is-active", p === pill);
          p.setAttribute("aria-pressed", String(p === pill));
        });
        applyFilter();
      });
    });

    if (input) input.addEventListener("input", applyFilter);
  }

  /* ---------------- Интерактивная карта Барселоны (mesta.html) ---------------- */

  function initMapPage() {
    var pins = document.querySelectorAll("[data-map-id]");
    var quickBtns = document.querySelectorAll("[data-map-btn]");
    var detailKicker = document.getElementById("map-detail-kicker");
    var detailTitle = document.getElementById("map-detail-title");
    var detailText = document.getElementById("map-detail-text");
    var detailLink = document.getElementById("map-detail-link");
    if (!pins.length || !detailTitle) return;

    function selectPlace(id) {
      var card = document.getElementById(id);
      if (!card) return;
      pins.forEach(function (pin) {
        pin.classList.toggle("is-active", pin.getAttribute("data-map-id") === id);
      });
      quickBtns.forEach(function (btn) {
        btn.classList.toggle("is-active", btn.getAttribute("data-map-btn") === id);
      });
      var role = card.querySelector(".dossier-role");
      var h3 = card.querySelector("h3");
      var p = card.querySelector("p");
      if (detailKicker && role) detailKicker.textContent = role.textContent;
      if (detailTitle && h3) detailTitle.textContent = h3.textContent;
      if (detailText && p) detailText.textContent = p.textContent;
      if (detailLink) detailLink.setAttribute("href", "#" + id);
    }

    pins.forEach(function (pin) {
      pin.addEventListener("click", function () {
        selectPlace(pin.getAttribute("data-map-id"));
      });
      pin.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectPlace(pin.getAttribute("data-map-id"));
        }
      });
    });

    quickBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        selectPlace(btn.getAttribute("data-map-btn"));
      });
    });

    if (window.location.hash) {
      var hid = window.location.hash.slice(1);
      if (document.getElementById(hid)) selectPlace(hid);
    } else {
      selectPlace("flassaders");
    }
  }

  /* ---------------- Страница закладок (zakladki.html) ---------------- */

  function initBookmarksPage() {
    var progressFill = document.getElementById("bm-progress-fill");
    var progressText = document.getElementById("bm-progress-text");
    var progressPct = document.getElementById("bm-progress-pct");
    var lastLink = document.getElementById("bm-last-link");
    var chaptersBox = document.getElementById("saved-chapters-list");
    var passagesBox = document.getElementById("saved-passages-list");
    var notesBox = document.getElementById("saved-notes-list");
    var readBox = document.getElementById("saved-read-list");
    var resetBtn = document.getElementById("reset-all-btn");
    var confirmBox = document.getElementById("reset-confirm-box");
    var confirmYes = document.getElementById("reset-confirm-yes");
    var confirmNo = document.getElementById("reset-confirm-no");

    function render() {
      var readMap = readJSON(KEYS.read, {});
      var bms = readJSON(KEYS.bookmarks, {});
      var passages = readJSON(KEYS.passages, []);
      var notes = readJSON(KEYS.notes, {});
      var last = readJSON(KEYS.last, null);

      var total = READING_PAGES.length;
      var readPages = READING_PAGES.filter(function (p) { return Boolean(readMap[p.id]); });
      var pct = Math.round((readPages.length / total) * 100);

      if (progressFill) progressFill.style.width = pct + "%";
      if (progressText) progressText.innerHTML = "Прочитано <strong>" + readPages.length + " из " + total + "</strong> разделов";
      if (progressPct) progressPct.textContent = pct + "%";

      if (lastLink) {
        if (last && last.href) {
          lastLink.href = last.href;
          lastLink.textContent = "Вернуться: " + (last.shortTitle || last.title);
          lastLink.hidden = false;
        } else {
          lastLink.href = "redaktsiya.html";
          lastLink.textContent = "Начать чтение";
          lastLink.hidden = false;
        }
      }

      /* Закладки глав */
      var bmKeys = Object.keys(bms);
      if (chaptersBox) {
        if (!bmKeys.length) {
          chaptersBox.innerHTML = '<div class="empty-state">Вы ещё не добавили ни одной главы в закладки. Нажмите «В закладки» (или клавишу <kbd>B</kbd>) на любой странице чтения.</div>';
        } else {
          chaptersBox.innerHTML = bmKeys.map(function (id) {
            var item = bms[id];
            return '<article class="saved-card">' +
              '<div class="saved-card-body">' +
                '<div class="saved-card-meta">' + escapeHtml(item.range || "Раздел") + (item.at ? " · " + formatDate(item.at) : "") + '</div>' +
                '<a class="saved-card-title" href="' + escapeHtml(item.href) + '">' + escapeHtml(item.title) + '</a>' +
              '</div>' +
              '<button type="button" class="btn btn-ghost" data-remove-bm="' + escapeHtml(id) + '">Убрать</button>' +
            '</article>';
          }).join("");
        }
      }

      /* Сохранённые абзацы */
      if (passagesBox) {
        if (!passages.length) {
          passagesBox.innerHTML = '<div class="empty-state">Отмеченных абзацев пока нет. При наведении на любой абзац в тексте слева появляется значок закладки.</div>';
        } else {
          passagesBox.innerHTML = passages.map(function (item, idx) {
            return '<article class="saved-card">' +
              '<div class="saved-card-body">' +
                '<div class="saved-card-meta">' + escapeHtml(item.pageTitle) + (item.at ? " · " + formatDate(item.at) : "") + '</div>' +
                '<p class="saved-card-excerpt">' + escapeHtml(item.excerpt) + '</p>' +
                '<div style="margin-top:8px;font-family:var(--font-sans);font-size:0.82rem;"><a href="' + escapeHtml(item.href) + '">Перейти к абзацу →</a></div>' +
              '</div>' +
              '<button type="button" class="btn btn-ghost" data-remove-passage="' + idx + '">Убрать</button>' +
            '</article>';
          }).join("");
        }
      }

      /* Личные заметки */
      var noteKeys = Object.keys(notes).filter(function (k) { return notes[k] && notes[k].trim(); });
      if (notesBox) {
        if (!noteKeys.length) {
          notesBox.innerHTML = '<div class="empty-state">Личных заметок пока нет. В конце каждого эпизода можно оставить свои впечатления — они хранятся только в вашем браузере.</div>';
        } else {
          notesBox.innerHTML = noteKeys.map(function (id) {
            var p = findReadingPage(id);
            var title = p ? p.title : id;
            var href = p ? p.href : "index.html";
            return '<article class="saved-card">' +
              '<div class="saved-card-body">' +
                '<div class="saved-card-meta">Заметка читателя</div>' +
                '<a class="saved-card-title" href="' + escapeHtml(href) + '">' + escapeHtml(title) + '</a>' +
                '<p class="saved-card-excerpt">' + escapeHtml(notes[id]) + '</p>' +
              '</div>' +
              '<button type="button" class="btn btn-ghost" data-remove-note="' + escapeHtml(id) + '">Удалить</button>' +
            '</article>';
          }).join("");
        }
      }

      /* Прочитанные разделы */
      if (readBox) {
        if (!readPages.length) {
          readBox.innerHTML = '<div class="empty-state">Список прочитанных разделов пока пуст. Главы отмечаются автоматически в конце страницы или кнопкой «Отметить прочитанным».</div>';
        } else {
          readBox.innerHTML = readPages.map(function (p) {
            return '<article class="saved-card">' +
              '<div class="saved-card-body">' +
                '<div class="saved-card-meta">' + escapeHtml(p.range) + " · прочитано " + formatDate(readMap[p.id]) + '</div>' +
                '<a class="saved-card-title" href="' + escapeHtml(p.href) + '">' + escapeHtml(p.title) + '</a>' +
              '</div>' +
              '<button type="button" class="btn btn-ghost" data-remove-read="' + escapeHtml(p.id) + '">Снять</button>' +
            '</article>';
          }).join("");
        }
      }

      updateHeaderBadge();
    }

    document.addEventListener("click", function (ev) {
      var btn = ev.target.closest("button");
      if (!btn) return;
      if (btn.hasAttribute("data-remove-bm")) {
        var bms = readJSON(KEYS.bookmarks, {});
        delete bms[btn.getAttribute("data-remove-bm")];
        writeJSON(KEYS.bookmarks, bms);
        render();
        showToast("Закладка удалена");
      } else if (btn.hasAttribute("data-remove-passage")) {
        var ps = readJSON(KEYS.passages, []);
        ps.splice(Number(btn.getAttribute("data-remove-passage")), 1);
        writeJSON(KEYS.passages, ps);
        render();
        showToast("Абзац удалён");
      } else if (btn.hasAttribute("data-remove-note")) {
        var ns = readJSON(KEYS.notes, {});
        delete ns[btn.getAttribute("data-remove-note")];
        writeJSON(KEYS.notes, ns);
        render();
        showToast("Заметка удалена");
      } else if (btn.hasAttribute("data-remove-read")) {
        var rm = readJSON(KEYS.read, {});
        delete rm[btn.getAttribute("data-remove-read")];
        writeJSON(KEYS.read, rm);
        render();
        showToast("Отметка снята");
      }
    });

    if (resetBtn && confirmBox && confirmYes && confirmNo) {
      resetBtn.addEventListener("click", function () {
        confirmBox.hidden = false;
        resetBtn.hidden = true;
      });
      confirmNo.addEventListener("click", function () {
        confirmBox.hidden = true;
        resetBtn.hidden = false;
      });
      confirmYes.addEventListener("click", function () {
        [KEYS.read, KEYS.bookmarks, KEYS.passages, KEYS.notes, KEYS.scroll, KEYS.last].forEach(function (k) {
          try { window.localStorage.removeItem(k); } catch (e) {}
        });
        confirmBox.hidden = true;
        resetBtn.hidden = false;
        render();
        showToast("Данные чтения очищены");
      });
    }

    render();
  }

  /* ---------------- Клавиатурные сокращения ---------------- */

  function initKeyboard() {
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape") {
        closeAllOverlays();
        return;
      }

      var tag = (ev.target && ev.target.tagName) ? ev.target.tagName.toLowerCase() : "";
      var isTyping = tag === "input" || tag === "textarea" || (ev.target && ev.target.isContentEditable);

      if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === "k") {
        ev.preventDefault();
        openSearch();
        return;
      }

      if (isTyping || ev.ctrlKey || ev.metaKey || ev.altKey) return;

      if (ev.key === "/") {
        ev.preventDefault();
        openSearch();
      } else if (ev.key === "t" || ev.key === "T" || ev.key === "е" || ev.key === "Е") {
        ev.preventDefault();
        openDrawer();
      } else if (ev.key === "b" || ev.key === "B" || ev.key === "и" || ev.key === "И") {
        if (typeof window.__toggleCurrentBookmark === "function") {
          ev.preventDefault();
          window.__toggleCurrentBookmark();
        }
      } else if (ev.key === "ArrowLeft") {
        var prev = document.querySelector("a[data-prev-page]");
        if (prev && prev.href) window.location.href = prev.href;
      } else if (ev.key === "ArrowRight") {
        var next = document.querySelector("a[data-next-page]");
        if (next && next.href) window.location.href = next.href;
      }
    });
  }

  /* ---------------- Инициализация ---------------- */

  function init() {
    applyPrefs(getPrefs());
    ensureOverlays();
    updateHeaderBadge();

    document.querySelectorAll("[data-toggle-settings]").forEach(function (btn) {
      btn.addEventListener("click", function (ev) {
        ev.stopPropagation();
        toggleSettings(btn);
      });
    });

    document.querySelectorAll("[data-open-drawer]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        openDrawer(btn);
      });
    });

    document.querySelectorAll("[data-open-search]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        openSearch(btn);
      });
    });

    document.addEventListener("click", function (ev) {
      if (settingsEl && !settingsEl.hidden) {
        if (!settingsEl.contains(ev.target) && !ev.target.closest("[data-toggle-settings]")) {
          settingsEl.hidden = true;
          document.querySelectorAll("[data-toggle-settings]").forEach(function (b) {
            b.setAttribute("aria-expanded", "false");
          });
        }
      }
      if (fnPopoverEl && !fnPopoverEl.contains(ev.target) && !ev.target.closest(".fn-ref")) {
        closeFootnotePopover();
      }
    });

    initFootnotes();
    initKeyboard();

    var pageId = getCurrentPageId();
    var readingPage = findReadingPage(pageId);

    if (readingPage) {
      initReadingPage(readingPage);
    } else {
      initSimpleScrollBar();
      if (pageId === "index") initIndexPage();
      if (pageId === "personazhi") initCharactersPage();
      if (pageId === "mesta") initMapPage();
      if (pageId === "zakladki") initBookmarksPage();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
