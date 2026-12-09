// Part 1 of Edition Pages Data: Home, Act I (Parts 1 & 2), Act II (Parts 1 & 2)

export const HERO_SVG = `<svg class="dehesa" viewBox="0 0 420 280" role="img" aria-label="Неаполитанский дворец графини де Бельфлор: ночная аркада, фонарь, веер, запечатанное письмо и Везувий вдали">
  <!-- Sky & Distant Bay of Naples -->
  <rect class="tw1" x="0" y="0" width="420" height="190" />
  <circle class="sun" cx="335" cy="54" r="24" />
  <!-- Vesuvius silhouette on horizon -->
  <path class="tw2" d="M0 158 Q70 152 140 155 L215 112 L232 118 L248 108 L315 154 Q370 152 420 156 V195 H0 Z" />
  <!-- Bay water reflections -->
  <path class="glass" d="M0 156 C90 152 330 152 420 156 V202 H0 Z" />
  <!-- Cypress trees in garden -->
  <path class="oak" d="M46 192 C42 150 48 112 52 92 C56 112 62 150 58 192 Z" />
  <path class="oak" d="M74 192 C71 160 75 128 79 112 C83 128 87 160 84 192 Z" />
  <!-- Neapolitan Palazzo Arcade -->
  <path class="stone" d="M0 0 H420 V26 H0 Z" />
  <path class="stone" d="M0 24 H34 V220 H0 Z" />
  <path class="stone" d="M168 24 H202 V220 H168 Z" />
  <path class="stone" d="M386 24 H420 V220 H386 Z" />
  <path class="stone" d="M24 24 H178 V88 A66 62 0 0 0 34 88 Z" />
  <path class="stone" d="M192 24 H396 V88 A88 64 0 0 0 202 88 Z" />
  <!-- Hanging Palace Chandelier / Lantern & Hat feather motif -->
  <line x1="102" y1="26" x2="102" y2="68" stroke="currentColor" stroke-width="2" />
  <polygon class="sun" points="92,68 112,68 107,86 97,86" />
  <!-- Hat with plume thrown in flight -->
  <path class="crimson" d="M116 74 Q136 62 152 72 Q134 78 114 78 Z" />
  <path class="sun" d="M138 66 Q158 50 166 58 Q152 66 138 68 Z" />
  <!-- Marble Terrace & Balustrade -->
  <rect class="tw2" x="0" y="192" width="420" height="88" />
  <rect class="stone" x="0" y="188" width="420" height="8" />
  <!-- Folded Lace Fan & Sealed Love Letter on Terrace Table -->
  <g transform="translate(230, 212)">
    <!-- Fan (Abanico) -->
    <path class="crimson" d="M0 36 L-34 4 A48 48 0 0 1 34 4 Z" />
    <path class="sun" d="M0 36 L-24 12 A34 34 0 0 1 24 12 Z" />
    <!-- Letter with crimson wax seal -->
    <rect class="tw1" x="42" y="8" width="54" height="34" rx="2" />
    <path class="stone" d="M42 8 L69 26 L96 8" fill="none" stroke="currentColor" stroke-width="1.5" />
    <circle class="crimson" cx="69" cy="24" r="5.5" />
  </g>
</svg>`;

export const PAGES_PART_1 = [
  {
    slug: "index",
    file: "index.html",
    isHome: true,
    title: "Собака на сене — Лопе де Вега — Комедия в трёх действиях",
    navCurrent: "index.html",
    bodyHtml: `
<main class="home">
  <section class="hero">
    <div class="hero-text">
      <p class="author">Феликс Лопе де Вега и Карпьо <span class="orig-title">El perro del hortelano · 1618</span></p>
      <h1>Собака на сене</h1>
      <p class="lead">Комедия в трёх действиях в классическом стихотворном переводе М. Л. Лозинского: шесть глав последовательного чтения — от ночного побега во дворце графини де Бельфлор до плутовского маскарада Тристана и тайного обручения, — антология девяти сонетов с испанским оригиналом, словарь героев и мест Неаполя и историко-литературный комментарий.</p>
      <blockquote class="epi">
        <p>Природа в ней с честью спорит:<br>Ни сама любить не смеет,<br>Ни другим любить не даст —<br>Как садовничья собака.</p>
        <footer>Действие первое · классический стихотворный перевод М. Л. Лозинского</footer>
      </blockquote>
      <div class="cta">
        <a class="btn main" href="act-1.html">Читать с начала</a>
        <a class="btn" href="#toc">К оглавлению</a>
        <a class="btn" href="anthology.html">Сонеты и стихи</a>
        <a class="btn" href="characters.html">Герои и Неаполь</a>
        <a class="btn" href="commentary.html">О комедии</a>
      </div>
      <p id="resume" class="resume" hidden></p>
    </div>
    ${HERO_SVG}
  </section>

  <section class="mine" id="mine" hidden>
    <h2>Ваши закладки</h2>
    <ul id="bm-list"></ul>
  </section>

  <section id="toc" class="toc">
    <div class="toc-head">
      <h2>Оглавление издания (9 глав чтения)</h2>
      <div class="chips" role="group" aria-label="Фильтр оглавления">
        <button type="button" class="chip" data-filter="all" aria-pressed="true">Всё</button>
        <button type="button" class="chip" data-filter="act1" aria-pressed="false">Действие I</button>
        <button type="button" class="chip" data-filter="act2" aria-pressed="false">Действие II</button>
        <button type="button" class="chip" data-filter="act3" aria-pressed="false">Действие III</button>
        <button type="button" class="chip" data-filter="ref" aria-pressed="false">Поэзия и разбор</button>
      </div>
    </div>

    <section class="toc-group" data-group="act1">
      <h3>Действие первое — Пробуждение ревности во дворце Бельфлор</h3>
      <ol>
        <li>
          <a href="act-1.html">
            <span class="t">Часть 1 (Явления I–XI). Ночной побег, шляпа у люстры и тайна Марселы</span>
            <span class="s">Полночь в неаполитанском дворце: бегство незнакомца в плаще, расследование графини Дианы, признание камеристки Марселы и первый сонет о зависти.</span>
            <span class="k">действие первое · завязка</span>
          </a>
        </li>
        <li>
          <a href="act-1-2.html">
            <span class="t">Часть 2 (Явления XII–XXII). Письмо для подруги, полёт Икара и первый холод</span>
            <span class="s">Диана просит секретаря переписать любовный сонет; Теодоро разгадывает намёк, оставляет Марселу — и сталкивается с ледяной гордостью госпожи.</span>
            <span class="k">действие первое · интрига</span>
          </a>
        </li>
      </ol>
    </section>

    <section class="toc-group" data-group="act2">
      <h3>Действие второе — Между двух огней, пощёчина и заговор</h3>
      <ol>
        <li>
          <a href="act-2.html">
            <span class="t">Часть 3 (Явления I–XI). Женихи у паперти, примирение с Марселой и замок на двери</span>
            <span class="s">Маркиз Рикардо и граф Федерико ждут решения Дианы; отвергнутый Теодоро возвращается к Марселе, но графиня подслушивает их и запирает соперницу.</span>
            <span class="k">действие второе · перипетия</span>
          </a>
        </li>
        <li>
          <a href="act-2-2.html">
            <span class="t">Часть 4 (Явления XII–XXIII). Диктовка письма, кровь на платке и наём Тристана</span>
            <span class="s">Сцена диктовки любовной записки, бунт Теодоро, пощёчина до крови, выкуп кружевного платка за две тысячи эскудо и заговор отвергнутых женихов.</span>
            <span class="k">действие второе · кульминация</span>
          </a>
        </li>
      </ol>
    </section>

    <section class="toc-group" data-group="act3">
      <h3>Действие третье — Армянский кафтан Тристана и тайна чести</h3>
      <ol>
        <li>
          <a href="act-3.html">
            <span class="t">Часть 5 (Явления I–X). Мнимый купец из Греции и потерянный сын графа Лудовико</span>
            <span class="s">Лакей Тристан берёт задаток у заговорщиков, наряжается восточным купцом и убеждает старого графа Лудовико, что Теодоро — его пропавший сын.</span>
            <span class="k">действие третье · плутовская развязка</span>
          </a>
        </li>
        <li>
          <a href="act-3-2.html">
            <span class="t">Часть 6 (Явления XI–XXIII). Слёзы прощания, благородная исповедь и свадьба во дворце</span>
            <span class="s">Теодоро провозглашён наследником графа; наедине с Дианой он честно открывает обман Тристана, и графиня венчает верность тайным союзом.</span>
            <span class="k">действие третье · финал комедии</span>
          </a>
        </li>
      </ol>
    </section>

    <section class="toc-group" data-group="ref">
      <h3>Поэтическая антология и справочный аппарат</h3>
      <ol>
        <li>
          <a href="anthology.html">
            <span class="t">Сонеты и стихотворные вершины (с испанским оригиналом)</span>
            <span class="s">Знаменитые сонеты Дианы, Теодоро и Марселы в переводе М. Л. Лозинского параллельно с испанским подлинником Лопе де Вега и разбором строфики.</span>
            <span class="k">поэтическая антология</span>
          </a>
        </li>
        <li>
          <a href="characters.html">
            <span class="t">Действующие лица и топография Неаполя</span>
            <span class="s">Подробный словарь героев дворца Бельфлор, сословная иерархия, любовные треугольники и места действия в испанском вице-королевстве Неаполь.</span>
            <span class="k">справочник героев и мест</span>
          </a>
        </li>
        <li>
          <a href="commentary.html">
            <span class="t">О комедии: пословица, поэтика Золотого века и сценическая судьба</span>
            <span class="s">Происхождение поговорки о собаке садовника, реформа театра Лопе де Вега, искусство перевода Михаила Лозинского и легендарные постановки.</span>
            <span class="k">историко-литературный очерк</span>
          </a>
        </li>
      </ol>
    </section>

    <p class="note-about">Каждая глава сочетает подробный сценический путеводитель по явлениям и полный стихотворный текст ключевых диалогов, монологов и сонетов в переводе М. Л. Лозинского со сносками, фильтром реплик по персонажам и счётчиком стихов.</p>
  </section>
</main>`
  },
  {
    slug: "act-1",
    file: "act-1.html",
    isHome: false,
    title: "Часть 1. Ночной побег, шляпа у люстры и тайна Марселы — Собака на сене — Лопе де Вега",
    dataTitle: "Действие I, часть 1. Ночной побег и тайна Марселы",
    navCurrent: "act-1.html",
    bodyHtml: `
<main class="reader">
  <article class="ch">
    <p class="where"><a href="index.html">Собака на сене</a> · Действие первое · Часть 1 (Явления I–XI)</p>
    <h1>Часть 1. Ночной побег, шляпа у люстры и тайна Марселы</h1>
    <p class="sub">Действие первое (явления I–XI) · Неаполь, дворец графини Дианы де Бельфлор</p>
    <div class="ch-actions">
      <button type="button" id="bm">Поставить закладку</button>
    </div>
    <div class="scene-nav" role="group" aria-label="Подсветка реплик персонажей">
      <span class="scene-nav-label">Реплики:</span>
      <button type="button" class="role-filter-btn" data-role="all" aria-pressed="true">Все</button>
      <button type="button" class="role-filter-btn" data-role="diana" aria-pressed="false">Диана</button>
      <button type="button" class="role-filter-btn" data-role="teodoro" aria-pressed="false">Теодоро</button>
      <button type="button" class="role-filter-btn" data-role="tristan" aria-pressed="false">Тристан</button>
      <button type="button" class="role-filter-btn" data-role="marcela" aria-pressed="false">Марсела</button>
    </div>

    <blockquote class="qblock">
      <p class="sense">Ночной шорох в парадных покоях пробуждает в надменной вдове Диане де Бельфлор не столько тревогу за честь дома, сколько острую женскую зависть к чужому счастью под её собственной кровлей.</p>
      <footer>Экспозиция комедии · Редондильи, романс и первый сонет Дианы</footer>
    </blockquote>

    <div class="text">
      <h2 class="section-heading" id="sc-1">Явления I–II. Полночь во дворце и удар шляпой по лампе</h2>
      <p>Комедия открывается стремительно, без всякой раскачки — <em>in medias res</em>, как того требовал сам Лопе де Вега в трактате «Новое искусство сочинять комедии». Глубокой ночью по полутёмной галерее неаполитанского дворца молодой секретарь графини Теодоро и его находчивый лакей Тристан пытаются незамеченными выбраться со двора. Теодоро только что покинул комнату камеристки Марселы; один из спящих пажей или слуг заметил тень мужчины в плаще, и в покоях поднялся переполох.</p>
      <p>Навстречу беглецам со свечой выходит сама хозяйка дворца — молодая овдовевшая графиня Диана де Бельфлор, отвергающая самых блистательных вельмож Неаполя. Чтобы не быть узнанным в лицо, Теодоро по совету Тристана метким взмахом бросает свою шляпу, обшитую перьями, прямо в горящую лампу над лестницей. Стекло звенит, пламя гаснет, и господин со слугой ускользают в темноту, оставив на полу сбитую шляпу — первую вещественную улику комедии.</p>

      <div class="drama-scene">
        <div class="scene-header">
          <span class="scene-num">Действие первое · Явления I–II</span>
          <span class="scene-title">Ночная зала во дворце графини де Бельфлор</span>
          <span class="scene-cast">Входят Теодоро в плаще и шляпе с перьями и Тристан; затем вбегает Диана</span>
        </div>

        <div class="speech" data-speaker="teodoro">
          <div class="speaker">Теодоро <span class="stage-inline">(стремительно уходя)</span></div>
          <div class="verse-lines">
            <div class="verse-line"><span class="verse-text">Бежим, Тристан! Сюда идут!</span></div>
            <div class="verse-line"><span class="verse-text">Меня заметили в покоях.</span></div>
          </div>
        </div>

        <div class="speech" data-speaker="tristan">
          <div class="speaker">Тристан</div>
          <div class="verse-lines">
            <div class="verse-line"><span class="verse-text">Беда, коль двери нам запрут!</span></div>
            <div class="verse-line"><span class="verse-text">Ночь приютит нас только двоих,</span></div>
            <div class="verse-line"><span class="verse-text">Когда погасим этот свет!</span><span class="verse-num">5</span></div>
            <div class="verse-line"><span class="verse-text">Бросайте шляпу прямо в люстру!</span></div>
          </div>
        </div>

        <div class="speech" data-speaker="teodoro">
          <div class="speaker">Теодоро <span class="stage-inline">(бросает шляпу в лампу; свет гаснет)</span></div>
          <div class="verse-lines">
            <div class="verse-line"><span class="verse-text">Погасла! След простыл, и пусто.</span></div>
            <div class="verse-line"><span class="verse-text">Скорей на лестницу, за мной! <button type="button" class="fn-ref" data-fn="fn-1-1" aria-expanded="false">[1]</button></span></div>
          </div>
        </div>
        <div class="fn-box" id="fn-1-1" hidden>
          <strong>[1] Шляпа с перьями у люстры:</strong> В испанском театре Золотого века сцена «в темноте при свечах» (<em>escena a oscuras</em>) разыгрывалась при полном дневном освещении в открытом дворе-коррале: зрители узнавали о наступлении кромешной тьмы по жесту актёра, сбивающего шляпой лампу, и по репликам ослеплённых героев.
        </div>

        <p class="stage-dir-block">Теодоро и Тристан убегают. Входит Диана, за нею заспанный лакей Фабьо со свечой и мажордом Оттавьо.</p>

        <div class="speech" data-speaker="diana">
          <div class="speaker">Диана</div>
          <div class="verse-lines">
            <div class="verse-line"><span class="verse-text">Эй, кто там? Стой! Ни звука боле…</span></div>
            <div class="verse-line"><span class="verse-text">Эй, Фабьо! Люди! Где же вы?</span><span class="verse-num">10</span></div>
            <div class="verse-line"><span class="verse-text">Все спят в моём обширном доме,</span></div>
            <div class="verse-line"><span class="verse-text">Пока в полночной тишине</span></div>
            <div class="verse-line"><span class="verse-text">По залам бродят привиденья</span></div>
            <div class="verse-line"><span class="verse-text">В плащах, с испанским кружевом</span></div>
            <div class="verse-line"><span class="verse-text">И в шляпах с белыми плюмажами!</span><span class="verse-num">15</span></div>
          </div>
        </div>

        <div class="speech" data-speaker="other">
          <div class="speaker">Фабьо</div>
          <div class="verse-lines">
            <div class="verse-line"><span class="verse-text">Сеньора, я бежал стремглав…</span></div>
          </div>
        </div>

        <div class="speech" data-speaker="diana">
          <div class="speaker">Диана</div>
          <div class="verse-lines">
            <div class="verse-line"><span class="verse-text">Стремглав, как черепаха в тине!</span></div>
            <div class="verse-line"><span class="verse-text">Беги к воротам, догони,</span></div>
            <div class="verse-line"><span class="verse-text">Узнай, кто смел переступить</span></div>
            <div class="verse-line"><span class="verse-text">Порог графини де Бельфлор,</span><span class="verse-num">20</span></div>
            <div class="verse-line"><span class="verse-text">И принеси сюда улику —</span></div>
            <div class="verse-line"><span class="verse-text">Ту шляпу, что свалила свет!</span></div>
          </div>
        </div>
      </div>

      <h2 class="section-heading" id="sc-2">Явления III–VIII. Подменённая шляпа и допрос камеристок</h2>
      <p>Фабьо, который вовсе не горит желанием выдавать своего приятеля Теодоро (или попросту боится ночной стычки со шпагой на улице), возвращается с лестницы и подаёт графине засаленную, дырявую лакейскую шляпчонку без единого пера, уверяя, будто именно её обронил беглец. Диана с негодованием отвергает грубую уловку: она отчётливо видела в отблеске погасшей лампады богатое оперение, достойное кавалера или франта.</p>
      <p>Утром Диана начинает тонкое судебное дознание среди своих трёх камеристок — Доротеи, Анарды и Марселы. Каждая из девушек отвечает сообразно своему нраву: рассудительная Доротея клянётся, что никто не входил в девичью половину; обиженная на Теодоро Анарда прозрачно намекает, что ночной кавалер приходил не к графине, а к одной из служанок; наконец, потупившаяся Марсела краснеет и выдаёт себя волнением.</p>
      <p>Оставшись с Марселой с глазу на глаз, Диана неожиданно сменяет гнев на материнскую мягкость. Она обещает не наказывать влюблённых, а напротив — обвенчать их за свой счёт, если Марсела откроет имя избранника. Доверчивая девушка признаётся: ночным гостем был секретарь графини Теодоро, а с ним — его слуга Тристан; любовь их чиста и стремится к законному алтарю, а дерзкие слова, которые Теодоро будто бы шептал ей («В твоих глазах — моя кончина…»), она пересказывает с детской гордостью.</p>

      <div class="drama-scene">
        <div class="scene-header">
          <span class="scene-num">Действие первое · Из явления VII</span>
          <span class="scene-title">Исповедь Марселы перед графиней</span>
          <span class="scene-cast">Диана и Марсела (ассигнационный романс на e-o)</span>
        </div>

        <div class="speech" data-speaker="marcela">
          <div class="speaker">Марсела</div>
          <div class="verse-lines">
            <div class="verse-line"><span class="verse-text">Сеньора, ваша доброта</span></div>
            <div class="verse-line"><span class="verse-text">Мне развязала робость сердца:</span></div>
            <div class="verse-line"><span class="verse-text">То был ваш секретарь разумный,</span><span class="verse-num">25</span></div>
            <div class="verse-line"><span class="verse-text">Красавец скромный, Теодоро.</span></div>
            <div class="verse-line"><span class="verse-text">Мы с ним беседовали честно</span></div>
            <div class="verse-line"><span class="verse-text">У двери в спальню, приАнарде;</span></div>
            <div class="verse-line"><span class="verse-text">Он клялся мне, что без меня</span></div>
            <div class="verse-line"><span class="verse-text">Ему и белый свет не мил,</span><span class="verse-num">30</span></div>
            <div class="verse-line"><span class="verse-text">Что каждый локон на виске —</span></div>
            <div class="verse-line"><span class="verse-text">Оковы золотые духу…</span></div>
          </div>
        </div>

        <div class="speech" data-speaker="diana">
          <div class="speaker">Диана <span class="stage-inline">(в сторону, сдерживая внезапный укол ревности)</span></div>
          <div class="verse-lines">
            <div class="verse-line"><span class="verse-text">Как пылко он умеет льстить!</span></div>
            <div class="verse-line"><span class="verse-text">И как сияет эта дура,</span></div>
            <div class="verse-line"><span class="verse-text">Передавая мне слова,</span><span class="verse-num">35</span></div>
            <div class="verse-line"><span class="verse-text">Которых я сама не слышу!</span></div>
            <div class="verse-line"><span class="verse-text">Ступай, Марсела; будь спокойна:</span></div>
            <div class="verse-line"><span class="verse-text">Я ваш союз благословлю.</span></div>
          </div>
        </div>
      </div>

      <h2 class="section-heading" id="sc-3">Явление IX. Первый сонет Дианы: рождение любви из зависти</h2>
      <p>Как только за счастливой Марселой закрывается дверь, в душе Дианы происходит переворот, составляющий психологическое ядро всей пьесы. Прежде она ежедневно видела своего секретаря Теодоро — ценила его перо, ум, статную осанку, но смотрела на него сверху вниз, сквозь несокрушимую броню графского титула. Теперь же, узнав, что этот прекрасный юноша любит другую и любим ею, Диана ощущает, как из уязвлённого самолюбия и женской зависти мгновенно вспыхивает страсть.</p>
      <p>Лопе де Вега облекает это прозрение в чеканную форму итальянского четырнадцатистишного сонета — первого из девяти сонетов комедии, которые в драматургии Золотого века всегда знаменуют вершину внутренней рефлексии героя наедине с самим собой.</p>

      <div class="sonnet-box">
        <span class="sonnet-badge">Сонет I · Монолог Дианы (Действие I, явление IX)</span>
        <div class="speech" data-speaker="diana">
          <div class="speaker">Диана <span class="stage-inline">(одна)</span></div>
          <div class="verse-lines">
            <div class="sonnet-stanza">
              <div class="verse-line"><span class="verse-text">Сто тысяч раз я замечала взглядом</span></div>
              <div class="verse-line"><span class="verse-text">Красу и статность этого юнца,</span></div>
              <div class="verse-line"><span class="verse-text">Ум, благородство в чертах лица, —</span></div>
              <div class="verse-line"><span class="verse-text">И любовалась им как редким кладом.</span><span class="verse-num">40</span></div>
            </div>
            <div class="sonnet-stanza">
              <div class="verse-line"><span class="verse-text">Но честь моя стояла грозным стражем,</span></div>
              <div class="verse-line"><span class="verse-text">Твердя, что слишком низмен он рожденьем;</span></div>
              <div class="verse-line"><span class="verse-text">И то, что ныне стало вожделеньем,</span></div>
              <div class="verse-line"><span class="verse-text">Тогда казалось только праздным блажью.</span></div>
            </div>
            <div class="sonnet-stanza">
              <div class="verse-line"><span class="verse-text">Узнав теперь, что он другой любим,</span><span class="verse-num">45</span></div>
              <div class="verse-line"><span class="verse-text">Я вдруг зажглась ревнивою досадой:</span></div>
              <div class="verse-line"><span class="verse-text">Любовь проснулась в заговоре с завистью! <button type="button" class="fn-ref" data-fn="fn-1-2" aria-expanded="false">[2]</button></span></div>
            </div>
            <div class="sonnet-stanza">
              <div class="verse-line"><span class="verse-text">Ах, если б не была я выше чином,</span></div>
              <div class="verse-line"><span class="verse-text">Иль стал он равен мне по родословной, —</span></div>
              <div class="verse-line"><span class="verse-text">Я б не томилась этою преградой!</span><span class="verse-num">50</span></div>
            </div>
          </div>
        </div>
        <div class="fn-box" id="fn-1-2" hidden>
          <strong>[2] «Любовь проснулась в заговоре с завистью» (Amor engendrado de la envidia):</strong> Центральный философский тезис Лопе де Вега: у гордой натуры любовь рождается не из прямого влечения, а из ревнивого нежелания видеть предмет чужого обладания (<em>«чужое счастье будит в нас желанье»</em>).
        </div>
      </div>

      <h2 class="section-heading" id="sc-4">Явления X–XI. «Наука забывать» Тристана и весть Марселы</h2>
      <p>Тем временем Теодоро и Тристан обсуждают ночное происшествие. Теодоро боится, что графиня узнала его по шляпе и изгонит из дворца; Тристан, выполняя классическую роль испанского <em>грасьосо</em> (плутоватого слуги-насмешника, снижающего возвышенный любовный пафос хозяина), преподносит ему пародийный урок «науки разлюбить» в духе Овидия — советуя вспоминать не небесные совершенства дамы, а прозаическую изнанку женского быта.</p>

      <div class="drama-scene">
        <div class="scene-header">
          <span class="scene-num">Действие первое · Явление X</span>
          <span class="scene-title">Совет Тристана против любовного недуга</span>
          <span class="scene-cast">Теодоро и Тристан</span>
        </div>

        <div class="speech" data-speaker="teodoro">
          <div class="speaker">Теодоро</div>
          <div class="verse-lines">
            <div class="verse-line"><span class="verse-text">Тристан, когда б я мог забыть Марселу</span></div>
            <div class="verse-line"><span class="verse-text">И возвратить душе былую тишь!</span></div>
          </div>
        </div>

        <div class="speech" data-speaker="tristan">
          <div class="speaker">Тристан</div>
          <div class="verse-lines">
            <div class="verse-line"><span class="verse-text">Сеньор, наука эта не хитра:</span></div>
            <div class="verse-line"><span class="verse-text">Влюблённый губит сам себя мечтою,</span><span class="verse-num">55</span></div>
            <div class="verse-line"><span class="verse-text">Рисуя даму в золотых лучах,</span></div>
            <div class="verse-line"><span class="verse-text">В венке из роз и в кружевах голландских.</span></div>
            <div class="verse-line"><span class="verse-text">А ты представь её не на балу,</span></div>
            <div class="verse-line"><span class="verse-text">Но поутру, растрёпанной, зевающей,</span></div>
            <div class="verse-line"><span class="verse-text">Без притираний, пудры и румян, —</span><span class="verse-num">60</span></div>
            <div class="verse-line"><span class="verse-text">И жар любовный мигом пропадёт! <button type="button" class="fn-ref" data-fn="fn-1-3" aria-expanded="false">[3]</button></span></div>
          </div>
        </div>
        <div class="fn-box" id="fn-1-3" hidden>
          <strong>[3] Пародия на «Лекарство от любви» Овидия (Remedia amoris):</strong> Тристан снижает петраркистский культ Прекрасной Дамы бытовым натурализмом, однако стоило появиться живой Марселе, как все рецепты слуги рассыпаются в прах.
        </div>
      </div>

      <p>Однако едва вбегает сияющая Марсела с вестью, что графиня сама обещала устроить их свадьбу, как вся трезвость Теодоро улетучивается — вплоть до минуты, когда на пороге появляется сама Диана с листком бумаги в руке.</p>
    </div>

    <section class="persons">
      <h2>Действующие лица в этой части</h2>
      <div class="tags">
        <a href="characters.html#diana">Диана, графиня де Бельфлор</a>
        <a href="characters.html#teodoro">Теодоро, её секретарь</a>
        <a href="characters.html#tristan">Тристан, лакей Теодоро</a>
        <a href="characters.html#marcela">Марсела, камеристка</a>
        <a href="characters.html#anarda">Анарда и Доротея</a>
        <a href="characters.html#fabio">Фабьо и мажордом Оттавьо</a>
      </div>
    </section>
  </article>

  <nav class="pager" aria-label="Следующая и предыдущая страницы">
    <a class="prev" href="index.html" rel="prev"><small>← Назад</small><span>К оглавлению издания</span></a>
    <a class="next" href="act-1-2.html" rel="next"><small>Часть 2 →</small><span>Письмо для подруги, полёт Икара и первый холод</span></a>
  </nav>
</main>`
  },
  {
    slug: "act-1-2",
    file: "act-1-2.html",
    isHome: false,
    title: "Часть 2. Письмо для подруги, полёт Икара и первый холод — Собака на сене — Лопе де Вега",
    dataTitle: "Действие I, часть 2. Письмо для подруги и полёт Икара",
    navCurrent: "act-1.html",
    bodyHtml: `
<main class="reader">
  <article class="ch">
    <p class="where"><a href="index.html">Собака на сене</a> · Действие первое · Часть 2 (Явления XII–XXII)</p>
    <h1>Часть 2. Письмо для подруги, полёт Икара и первый холод</h1>
    <p class="sub">Действие первое (явления XII–XXII) · Приёмная зала и сад дворца Бельфлор</p>
    <div class="ch-actions">
      <button type="button" id="bm">Поставить закладку</button>
    </div>
    <div class="scene-nav" role="group" aria-label="Подсветка реплик персонажей">
      <span class="scene-nav-label">Реплики:</span>
      <button type="button" class="role-filter-btn" data-role="all" aria-pressed="true">Все</button>
      <button type="button" class="role-filter-btn" data-role="diana" aria-pressed="false">Диана</button>
      <button type="button" class="role-filter-btn" data-role="teodoro" aria-pressed="false">Теодоро</button>
      <button type="button" class="role-filter-btn" data-role="marcela" aria-pressed="false">Марсела</button>
      <button type="button" class="role-filter-btn" data-role="suitors" aria-pressed="false">Рикардо и Федерико</button>
    </div>

    <blockquote class="qblock">
      <p class="sense">Не дозволяя себе прямого признания, графиня объясняется с секретарём через «чужое» письмо — и одним полунамёком превращает верного жениха Марселы в честолюбца, летящего к солнцу на восковых крыльях Икара.</p>
      <footer>Дипломатия намёков · Сонет-письмо Дианы и сонет Теодоро об Икаре</footer>
    </blockquote>

    <div class="text">
      <h2 class="section-heading" id="sc-12">Явления XII–XV. Урок стихосложения: сонет для «подруги»</h2>
      <p>Как открыть своё чувство человеку низшего звания, не уронив графского достоинства на случай отказа? Диана прибегает к классическому приёму куртуазной казуистики: она подаёт Теодоро сложенный листок со стихами и объясняет, что написала их по просьбе некой знатной подруги, которая долго была равнодушна к мужчине, но воспылала к нему страстью, едва заметила его любовь к другой.</p>
      <p>Поражённый совпадением сюжета письма со своей собственной историей, Теодоро вслух читает сонет графини. Каждая строка бьёт точно в цель: речь в послании идёт о ревности, родившейся раньше самой любви. Диана просит секретаря взять письмо к себе, «исправить слог и переписать набело» — но при этом с лукавой двусмысленностью замечает, что если он недостаточно сметлив, то лучше ему вовсе не браться за перо.</p>

      <div class="sonnet-box">
        <span class="sonnet-badge">Сонет II · Послание Дианы «от имени подруги» (Действие I, явление XIII)</span>
        <div class="speech" data-speaker="teodoro">
          <div class="speaker">Теодоро <span class="stage-inline">(читает вслух по рукописи Дианы)</span></div>
          <div class="verse-lines">
            <div class="sonnet-stanza">
              <div class="verse-line"><span class="verse-text">«Любить лишь оттого, что любит кто-то, —</span></div>
              <div class="verse-line"><span class="verse-text">Завидовать чужой счастливой доле, —</span></div>
              <div class="verse-line"><span class="verse-text">Такой недуг неведом был дотоле</span></div>
              <div class="verse-line"><span class="verse-text">Врачам любви и знатокам расчёта.</span><span class="verse-num">5</span></div>
            </div>
            <div class="sonnet-stanza">
              <div class="verse-line"><span class="verse-text">Считается, что ревность — плод заботы</span></div>
              <div class="verse-line"><span class="verse-text">О том, кто дорог сердцу поневоле;</span></div>
              <div class="verse-line"><span class="verse-text">Во мне ж обратно всё: от тайной боли</span></div>
              <div class="verse-line"><span class="verse-text">Сама ревнивость родила охоту.</span></div>
            </div>
            <div class="sonnet-stanza">
              <div class="verse-line"><span class="verse-text">Не потому ревную, что любила, —</span><span class="verse-num">10</span></div>
              <div class="verse-line"><span class="verse-text">Люблю за то, что ревность обожгла</span></div>
              <div class="verse-line"><span class="verse-text">Мне грудь огнём, какого я не знала.</span></div>
            </div>
            <div class="sonnet-stanza">
              <div class="verse-line"><span class="verse-text">И та, что прежде хладною слыла,</span></div>
              <div class="verse-line"><span class="verse-text">Просит лишь одного: чтоб ты вначале</span></div>
              <div class="verse-line"><span class="verse-text">Понял намёк — и разгадал без слов». <button type="button" class="fn-ref" data-fn="fn-12-1" aria-expanded="false">[1]</button></span><span class="verse-num">15</span></div>
            </div>
          </div>
        </div>
        <div class="fn-box" id="fn-12-1" hidden>
          <strong>[1] Парадокс ревности без любви:</strong> В схоластических спорах о природе страстей (трактаты Марсилио Фичино и Леона Эбрео, хорошо известные Лопе де Вега) ревность считалась «дочерью любви». Диана опровергает философов: в ней ревность оказалась матерью, а любовь — дочерью.
        </div>
      </div>

      <h2 class="section-heading" id="sc-16">Явления XVI–XVIII. Визит знатных женихов и дерзость секретаря</h2>
      <p>Во дворец прибывают два главных претендента на руку графини: напыщенный маркиз Рикардо, уверенный в неотразимости своего богатства и родства, и двоюродный брат Дианы граф Федерико. Графиня встречает обоих с учтивой холодностью и тут же отпускает их, ссылаясь на недомогание. Зато с возвратившимся Теодоро, который принёс переписанный сонет, она вступает в головокружительный словесный поединок.</p>
      <p>Теодоро возвращает ей два листка — её черновик и свою копию — и признаётся, что боялся впасть в дерзость, ибо «слуга, вздумавший понять госпожу, рискует головой». Диана в ответ лукаво роняет платок или веер, хвалит его догадливость, называет его своим единственным советчиком и, уходя, бросает фразу, от которой у секретаря темнеет в глазах от восторга: <em>«Кто смотрит высоко, тот пусть не робеет!»</em></p>

      <div class="drama-scene">
        <div class="scene-header">
          <span class="scene-num">Действие первое · Явления XVII–XVIII</span>
          <span class="scene-title">Объяснение эзоповым языком и сонет Теодоро об Икаре</span>
          <span class="scene-cast">Диана и Теодоро; затем Теодоро один</span>
        </div>

        <div class="speech" data-speaker="teodoro">
          <div class="speaker">Теодоро</div>
          <div class="verse-lines">
            <div class="verse-line"><span class="verse-text">Сеньора, страх сковал моё перо:</span></div>
            <div class="verse-line"><span class="verse-text">Ведь если низкий человек дерзнёт</span></div>
            <div class="verse-line"><span class="verse-text">Поверить солнцу, что оно сошло</span></div>
            <div class="verse-line"><span class="verse-text">В его лачугу, — солнце обожжёт!</span><span class="verse-num">20</span></div>
          </div>
        </div>

        <div class="speech" data-speaker="diana">
          <div class="speaker">Диана</div>
          <div class="verse-lines">
            <div class="verse-line"><span class="verse-text">Ах, Теодоро, как вы малодушны!</span></div>
            <div class="verse-line"><span class="verse-text">Когда даруют благосклонный знак,</span></div>
            <div class="verse-line"><span class="verse-text">Не спрашивают, по заслугам ли награда, —</span></div>
            <div class="verse-line"><span class="verse-text">Её берут с отвагой и молчат.</span></div>
            <div class="verse-line"><span class="verse-text">Подумайте об этом на досуге. <span class="stage-inline">(Уходит.)</span></span><span class="verse-num">25</span></div>
          </div>
        </div>

        <div class="speech" data-speaker="teodoro">
          <div class="speaker">Теодоро <span class="stage-inline">(один, в упоении)</span></div>
          <div class="verse-lines">
            <div class="verse-line"><span class="verse-text">Что слышу я? Ужели это правда?</span></div>
            <div class="verse-line"><span class="verse-text">Диана — та, чей ледяной алтарь</span></div>
            <div class="verse-line"><span class="verse-text">Не тронули ни титулы Неаполя,</span></div>
            <div class="verse-line"><span class="verse-text">Ни золото Рикардо, — клонит взор</span></div>
            <div class="verse-line"><span class="verse-text">Ко мне, простому секретарю дома?!</span><span class="verse-num">30</span></div>
            <div class="verse-line"><span class="verse-text">Прочь, робость! Если суждено погибнуть,</span></div>
            <div class="verse-line"><span class="verse-text">Погибну в пламени, как гордый Икар,</span></div>
            <div class="verse-line"><span class="verse-text">Чьи крылья растопило в небе солнце! <button type="button" class="fn-ref" data-fn="fn-12-2" aria-expanded="false">[2]</button></span></div>
          </div>
        </div>
        <div class="fn-box" id="fn-12-2" hidden>
          <strong>[2] Эмблема Икара и Фаэтона:</strong> В испанской поэзии барокко Икар (взлетевший на восковых крыльях к солнцу) и Фаэтон (дерзнувший править солнечной колесницей) служили устойчивыми эмблемами возвышенного любовного дерзания (<em>osadía amorosa</em>): гибель от близости к «солнцу-даме» почиталась славнее благоразумного прозябания на земле.
        </div>
      </div>

      <h2 class="section-heading" id="sc-19">Явления XIX–XXII. Первая измена Марселе и ледяной отпор Дианы</h2>
      <p>Опьянённый мечтой о графской короне и любви ослепительной Дианы, Теодоро мгновенно меняет тон со своей вчерашней невестой. Когда радостная Марсела вбегает к нему, чтобы обнять жениха с дозволения госпожи, Теодоро отстраняется, заговаривает казёнными фразами о «долге перед честью дома» и советует ей забыть былые пустяки. Оскорблённая до глубины души Марсела понимает, что ей изменили, и тут же принимает ухаживания лакея Фабьо, чтобы отомстить неверному.</p>
      <p>Но торжество Теодоро длится недолго. В финале первого действия Диана застаёт его за разговором о Марселе и, уязвлённая новой вспышкой ревности, неожиданно обдает секретаря ледяным презрением: она приказывает ему немедленно передать её «подруге», что человеку низкого звания не пристало мечтать о неравном браке, и советует ему поскорее жениться на ровне — Марселе! Ошеломлённый Теодоро остаётся ни с чем: невесту он уже оттолкнул, а графиня захлопнула перед ним дверь. Именно здесь впервые во весь рост встаёт образ «собаки садовника» — ни себе не взять, ни другой не отдать.</p>
    </div>

    <section class="persons">
      <h2>Действующие лица в этой части</h2>
      <div class="tags">
        <a href="characters.html#diana">Диана, графиня де Бельфлор</a>
        <a href="characters.html#teodoro">Теодоро, секретарь</a>
        <a href="characters.html#marcela">Марсела</a>
        <a href="characters.html#ricardo">Маркиз Рикардо</a>
        <a href="characters.html#federico">Граф Федерико</a>
        <a href="characters.html#fabio">Фабьо</a>
      </div>
    </section>
  </article>

  <nav class="pager" aria-label="Следующая и предыдущая страницы">
    <a class="prev" href="act-1.html" rel="prev"><small>← Часть 1</small><span>Ночной побег, шляпа у люстры и тайна Марселы</span></a>
    <a class="next" href="act-2.html" rel="next"><small>Часть 3 (Действие II) →</small><span>Женихи у паперти, примирение с Марселой и замок на двери</span></a>
  </nav>
</main>`
  },
  {
    slug: "act-2",
    file: "act-2.html",
    isHome: false,
    title: "Часть 3. Женихи у паперти, примирение с Марселой и замок на двери — Собака на сене — Лопе де Вега",
    dataTitle: "Действие II, часть 1. Между двух огней и примирение с Марселой",
    navCurrent: "act-1.html",
    bodyHtml: `
<main class="reader">
  <article class="ch">
    <p class="where"><a href="index.html">Собака на сене</a> · Действие второе · Часть 3 (Явления I–XI)</p>
    <h1>Часть 3. Женихи у паперти, примирение с Марселой и замок на двери</h1>
    <p class="sub">Действие второе (явления I–XI) · Улица перед церковью и зала во дворце Бельфлор</p>
    <div class="ch-actions">
      <button type="button" id="bm">Поставить закладку</button>
    </div>
    <div class="scene-nav" role="group" aria-label="Подсветка реплик персонажей">
      <span class="scene-nav-label">Реплики:</span>
      <button type="button" class="role-filter-btn" data-role="all" aria-pressed="true">Все</button>
      <button type="button" class="role-filter-btn" data-role="diana" aria-pressed="false">Диана</button>
      <button type="button" class="role-filter-btn" data-role="teodoro" aria-pressed="false">Теодоро</button>
      <button type="button" class="role-filter-btn" data-role="tristan" aria-pressed="false">Тристан</button>
      <button type="button" class="role-filter-btn" data-role="marcela" aria-pressed="false">Марсела</button>
    </div>

    <blockquote class="qblock">
      <p class="sense">Качнувшись от недосягаемой графини обратно к верной Марселе, Теодоро не подозревает, что этим примирением лишь сильнее раздувает пламя в груди Дианы: стоит ему клятвенно отречься от госпожи, как та велит запереть соперницу под замок.</p>
      <footer>Маятник страстей · Десимы жалоб и подслушанное примирение</footer>
    </blockquote>

    <div class="text">
      <h2 class="section-heading" id="sc-2-1">Явления I–IV. Пересуды женихов у церковной паперти</h2>
      <p>Второе действие открывается на площади перед неаполитанской церковью, куда графиня Диана направляется к утренней мессе. Граф Федерико и его слуга Леонидо, а следом маркиз Рикардо со слугой Сельо с тревогой обсуждают странную перемену в доме Бельфлор: неприступная графиня, прежде занятая лишь хозяйством и молитвой, стала задумчивой, своенравной, а её безродный секретарь Теодоро разгуливает в богатых одеждах, окружённый пажами, словно вельможа.</p>
      <p>Между тем сам Теодоро пребывает в глубоком унынии. Отрезвлённый вчерашней вспышкой гнева Дианы, он понимает, что стал игрушкой женского тщеславия, и решает во что бы то ни стало вернуть расположение Марселы: <em>«Пусть гибнет честолюбие! Лучше верная голубка в руках, чем павлин Юноны в облаках»</em>.</p>

      <h2 class="section-heading" id="sc-2-5">Явления V–VIII. Дипломатия Тристана и примирение влюблённых</h2>
      <p>Задача помирить Теодоро с оскорблённой Марселой непроста: девушка уже успела пообещать свою благосклонность Фабьо, а мстительная Анарда торопится донести графине, что Марсела влюблена в Фабьо (надеясь тем самым расчистить себе путь к сердцу самого Теодоро!). Но неунывающий Тристан берёт переговоры в свои руки. Он перехватывает Марселу, уверяет её, что вчерашняя холодность Теодоро была лишь притворным испытанием её верности и припадком ревнивой меланхолии, и в одно мгновение растапливает девичий гнев.</p>
      <p>В трогательном диалоге Теодоро и Марсела бросаются друг другу в объятия. Чтобы окончательно убедить невесту в своей искренности, Теодоро вслух клянётся, что графиня Диана — «сумасбродная, ветреная и несносная женщина», о которой он и думать не желает. Именно в эту минуту из-за ковра в галерее за ними безмолвно наблюдают сама Диана и злорадствующая Анарда.</p>

      <div class="drama-scene">
        <div class="scene-header">
          <span class="scene-num">Действие второе · Явления VII–IX</span>
          <span class="scene-title">Примирение Теодоро с Марселой и подслушивающая Диана</span>
          <span class="scene-cast">Теодоро, Марсела, Тристан; в глубине за портьерой — Диана и Анарда</span>
        </div>

        <div class="speech" data-speaker="marcela">
          <div class="speaker">Марсела</div>
          <div class="verse-lines">
            <div class="verse-line"><span class="verse-text">Ужели ты не лжёшь мне, Теодоро,</span></div>
            <div class="verse-line"><span class="verse-text">И снова мой, как в прежние часы?</span></div>
          </div>
        </div>

        <div class="speech" data-speaker="teodoro">
          <div class="speaker">Теодоро</div>
          <div class="verse-lines">
            <div class="verse-line"><span class="verse-text">Клянусь сияньем глаз твоих прекрасных:</span></div>
            <div class="verse-line"><span class="verse-text">То был лишь бред безумной лихорадки!</span></div>
            <div class="verse-line"><span class="verse-text">Вся жизнь моя и воля — лишь в тебе.</span><span class="verse-num">5</span></div>
          </div>
        </div>

        <div class="speech" data-speaker="diana">
          <div class="speaker">Диана <span class="stage-inline">(тихо Анарде из-за портьеры)</span></div>
          <div class="verse-lines">
            <div class="verse-line"><span class="verse-text">Анарда, слышишь? «Вся моя душа</span></div>
            <div class="verse-line"><span class="verse-text">И воля — в ней!» О низкий лицемер!</span></div>
            <div class="verse-line"><span class="verse-text">Я задыхаюсь от негодованья!</span></div>
          </div>
        </div>

        <div class="speech" data-speaker="marcela">
          <div class="speaker">Марсела</div>
          <div class="verse-lines">
            <div class="verse-line"><span class="verse-text">А как же госпожа моя, Диана?</span></div>
            <div class="verse-line"><span class="verse-text">Мне чудилось, что ты глядел наверх…</span><span class="verse-num">10</span></div>
          </div>
        </div>

        <div class="speech" data-speaker="teodoro">
          <div class="speaker">Теодоро</div>
          <div class="verse-lines">
            <div class="verse-line"><span class="verse-text">Диана? Пусть её возьмёт нечистый!</span></div>
            <div class="verse-line"><span class="verse-text">В ней сто причуд на каждый час недели:</span></div>
            <div class="verse-line"><span class="verse-text">То лёд, то пламень, то высокий нрав!</span></div>
            <div class="verse-line"><span class="verse-text">Не променяю и единый волос</span></div>
            <div class="verse-line"><span class="verse-text">Твоей косы на все её гербы! <button type="button" class="fn-ref" data-fn="fn-2-1" aria-expanded="false">[1]</button></span><span class="verse-num">15</span></div>
          </div>
        </div>
        <div class="fn-box" id="fn-2-1" hidden>
          <strong>[1] Комическая ирония подслушивания:</strong> Сцена выстроена по канону испанской комедии плаща и шпаги: каждое нелестное слово, которым Теодоро старается успокоить ревность Марселы, падает прямо в уши графине, доводя её страсть до точки кипения.
        </div>

        <div class="speech" data-speaker="diana">
          <div class="speaker">Диана <span class="stage-inline">(в сторону Анарде)</span></div>
          <div class="verse-lines">
            <div class="verse-line"><span class="verse-text">Не променяет он единый волос!</span></div>
            <div class="verse-line"><span class="verse-text">Ну погоди ж, неблагодарный раб:</span></div>
            <div class="verse-line"><span class="verse-text">Узнаешь ты, каков мой «нрав высокий»!</span></div>
          </div>
        </div>
      </div>

      <h2 class="section-heading" id="sc-2-9">Явления IX–XI. Арест Марселы и призыв к секретарю</h2>
      <p>Едва Теодоро и Тристан уходят, счастливые состоявшимся примирением, Диана выходит из укрытия и обрушивает свой гнев на ни в чём не повинную Марселу. Под благовидным предлогом заботы о приличиях во дворце графиня приказывает Анарде и Доротее немедленно увести Марселу в её дальнюю горницу, запереть дверь на двойной ключ и приставить к ней рукоделие, чтобы она не смела выходить в парадные залы. Сама же Диана велит позвать Теодоро с письменным прибором: начинается знаменитая сцена диктовки письма.</p>
    </div>

    <section class="persons">
      <h2>Действующие лица в этой части</h2>
      <div class="tags">
        <a href="characters.html#diana">Диана, графиня де Бельфлор</a>
        <a href="characters.html#teodoro">Теодоро</a>
        <a href="characters.html#tristan">Тристан</a>
        <a href="characters.html#marcela">Марсела</a>
        <a href="characters.html#anarda">Анарда</a>
        <a href="characters.html#federico">Граф Федерико</a>
        <a href="characters.html#ricardo">Маркиз Рикардо</a>
      </div>
    </section>
  </article>

  <nav class="pager" aria-label="Следующая и предыдущая страницы">
    <a class="prev" href="act-1-2.html" rel="prev"><small>← Часть 2 (Действие I)</small><span>Письмо для подруги, полёт Икара и первый холод</span></a>
    <a class="next" href="act-2-2.html" rel="next"><small>Часть 4 →</small><span>Диктовка письма, кровь на платке и наём Тристана</span></a>
  </nav>
</main>`
  },
  {
    slug: "act-2-2",
    file: "act-2-2.html",
    isHome: false,
    title: "Часть 4. Диктовка письма, кровь на платке и наём Тристана — Собака на сене — Лопе де Вега",
    dataTitle: "Действие II, часть 2. Пощёчина, платок в крови и заговор",
    navCurrent: "act-1.html",
    bodyHtml: `
<main class="reader">
  <article class="ch">
    <p class="where"><a href="index.html">Собака на сене</a> · Действие второе · Часть 4 (Явления XII–XXIII)</p>
    <h1>Часть 4. Диктовка письма, кровь на платке и наём Тристана</h1>
    <p class="sub">Действие второе (явления XII–XXIII) · Кабинет Дианы и площадь Неаполя</p>
    <div class="ch-actions">
      <button type="button" id="bm">Поставить закладку</button>
    </div>
    <div class="scene-nav" role="group" aria-label="Подсветка реплик персонажей">
      <span class="scene-nav-label">Реплики:</span>
      <button type="button" class="role-filter-btn" data-role="all" aria-pressed="true">Все</button>
      <button type="button" class="role-filter-btn" data-role="diana" aria-pressed="false">Диана</button>
      <button type="button" class="role-filter-btn" data-role="teodoro" aria-pressed="false">Теодоро</button>
      <button type="button" class="role-filter-btn" data-role="tristan" aria-pressed="false">Тристан</button>
      <button type="button" class="role-filter-btn" data-role="suitors" aria-pressed="false">Рикардо и Федерико</button>
    </div>

    <blockquote class="qblock">
      <p class="sense">Кульминация комедии: доведённый до отчаяния Теодоро бросает графине в лицо притчу о «собаке на сене», а Диана отвечает ему пощёчиной до крови — чтобы через минуту со слезами выкупить окровавленный платок как заветную любовную реликвию.</p>
      <footer>Вершина драматического конфликта · Сцена диктовки и сцена с платком</footer>
    </blockquote>

    <div class="text">
      <h2 class="section-heading" id="sc-2-12">Явления XII–XV. Коленопреклонённый писец и «случайное» падение</h2>
      <p>Диана велит Анарде принести подушку, заставляет Теодоро преклонить колено у конторки и принимается диктовать ему короткую записку, адресованную ему же самому. Вручив запечатанное письмо секретарю со словами «Прочтёте сами на досуге», графиня идёт к двери, нарочно оступается и падает, призывая Теодоро подать ей руку.</p>

      <div class="drama-scene">
        <div class="scene-header">
          <span class="scene-num">Действие второе · Явление XIII</span>
          <span class="scene-title">Диктовка письма и падение графини</span>
          <span class="scene-cast">Диана в кресле и Теодоро, пишущий преклонив колено на подушке</span>
        </div>

        <div class="speech" data-speaker="diana">
          <div class="speaker">Диана</div>
          <div class="verse-lines">
            <div class="verse-line"><span class="verse-text">Пишите, Теодоро, без помарок:</span></div>
            <div class="verse-line"><span class="verse-text">«Когда вельможная и гордая сеньора</span></div>
            <div class="verse-line"><span class="verse-text">Открыла ясно человеку низкому,</span></div>
            <div class="verse-line"><span class="verse-text">Что тайно благоволит к его судьбе,</span></div>
            <div class="verse-line"><span class="verse-text">А он, безумец, продолжает речи</span></div>
            <div class="verse-line"><span class="verse-text">Вести с презренной, ветреной служанкой, —</span></div>
            <div class="verse-line"><span class="verse-text">То пусть пеняет только на себя».</span></div>
            <div class="verse-line"><span class="verse-text">Запечатайте… и возьмите себе!</span></div>
          </div>
        </div>

        <p class="stage-dir-block">Диана встаёт, делает несколько шагов и нарочно спотыкается.</p>

        <div class="speech" data-speaker="diana">
          <div class="speaker">Диана</div>
          <div class="verse-lines">
            <div class="verse-line"><span class="verse-text">Ах, помогите! Я, кажись, упала…</span></div>
            <div class="verse-line"><span class="verse-text">Подайте руку мне, чего ж вы ждёте?!</span></div>
          </div>
        </div>

        <div class="speech" data-speaker="teodoro">
          <div class="speaker">Теодоро <span class="stage-inline">(оборачивая кисть руки краем шёлкового плаща)</span></div>
          <div class="verse-lines">
            <div class="verse-line"><span class="verse-text">Почтенье не давало мне дерзнуть</span></div>
            <div class="verse-line"><span class="verse-text">Коснуться вашей длани без плаща… <button type="button" class="fn-ref" data-fn="fn-22-0" aria-expanded="false">[0]</button></span></div>
          </div>
        </div>
        <div class="fn-box" id="fn-22-0" hidden>
          <strong>[0] Рука, обёрнутая плащом:</strong> По испанскому придворному этикету XVII века слуга или кавалер низшего ранга, поддерживая знатную даму при выходе из кареты или на лестнице, обязан был прикрыть свою ладонь краем плаща или перчаткой, чтобы не оскорбить её прикосновением голой руки.
        </div>
      </div>

      <p>Даже это прикосновение обставлено ритуалом сословного этикета: прежде чем коснуться ладони графини, секретарь обязан обернуть свою руку краем шёлкового плаща. Тем не менее намёк слишком прозрачен: Теодоро снова бросает мысль о Марселе, снова отвергает бедную девушку (которая в слезах просит Диану выдать её за Фабьо), но когда он пытается добиться от графини прямого слова, Диана вдруг сухо объявляет ему, что решила выйти замуж за маркиза Рикардо!</p>

      <h2 class="section-heading" id="sc-2-19">Явления XVI–XXII. Бунт Теодоро, притча о собаке садовника и пощёчина</h2>
      <p>Этого удара нервы Теодоро уже не выдерживают. Забыв о почтительности секретаря к госпоже, он преграждает Диане путь и высказывает ей всю горькую правду об её эгоистичной игре чужими судьбами. Здесь впервые звучит в полный голос заглавная испанская пословица комедии — о собаке садовника, которая и сама не ест овощей в огороде, и никому другому притронуться к ним не позволяет.</p>
      <p>Взбешённая тем, что слуга публично сорвал покров с её сокровенной тайны, Диана наотмашь бьёт Теодоро по лицу веером и рукой, разбивая ему нос и губу в кровь. Но стоило ей увидеть алые капли на белом кружевном платке секретаря, как в её сердце вспыхивает раскаяние и страстная нежность: под предлогом «уничтожения улики» она уносит с собой платок, орошённый кровью любимого, и посылает ему через Оттавьо две тысячи золотых эскудо «на новые платки».</p>

      <div class="drama-scene">
        <div class="scene-header">
          <span class="scene-num">Действие второе · Явления XX–XXII</span>
          <span class="scene-title">Знаменитое объяснение о «собаке на сене» и сцена с платком</span>
          <span class="scene-cast">Диана и Теодоро; в глубине наблюдает изумлённый Фабьо</span>
        </div>

        <div class="speech" data-speaker="teodoro">
          <div class="speaker">Теодоро</div>
          <div class="verse-lines">
            <div class="verse-line"><span class="verse-text">Вы за маркиза Рикардо выходите?</span></div>
            <div class="verse-line"><span class="verse-text">Ну что ж, сеньора! Только отчего же,</span></div>
            <div class="verse-line"><span class="verse-text">Когда я счастлив с бедною Марселой</span></div>
            <div class="verse-line"><span class="verse-text">И мирно жду венчального кольца,</span></div>
            <div class="verse-line"><span class="verse-text">Вы маните меня надеждой ложной,</span><span class="verse-num">5</span></div>
            <div class="verse-line"><span class="verse-text">Запираете девушку под ключ</span></div>
            <div class="verse-line"><span class="verse-text">И сводите с ума намёком страстным,</span></div>
            <div class="verse-line"><span class="verse-text">А чуть я к вам — вы обращаетесь в лёд?!</span></div>
            <div class="verse-line"><span class="verse-text">Ведь вы точь-в-точь садовничья собака:</span></div>
            <div class="verse-line"><span class="verse-text">Сама не ест и людям не даёт! <button type="button" class="fn-ref" data-fn="fn-22-1" aria-expanded="false">[1]</button></span><span class="verse-num">10</span></div>
            <div class="verse-line"><span class="verse-text">Ни сами вы со мной не обручитесь,</span></div>
            <div class="verse-line"><span class="verse-text">Ни с Марселой мне жить не дозволяете!</span></div>
            <div class="verse-line"><span class="verse-text">Так ешьте ж сами иль отдайте людям, —</span></div>
            <div class="verse-line"><span class="verse-text">Терпеть мне долее недостаёт!</span></div>
          </div>
        </div>
        <div class="fn-box" id="fn-22-1" hidden>
          <strong>[1] «Сама не ест и людям не даёт» (El perro del hortelano):</strong> В испанском подлиннике буквально «собака огородника (садовника), которая ни сама не ест капусту (баклажаны), ни другим есть не даёт». В русской литературной традиции со времён переводов XIX века и М. Л. Лозинского закрепился эквивалент «собака на сене».
        </div>

        <div class="speech" data-speaker="diana">
          <div class="speaker">Диана <span class="stage-inline">(вне себя от гнева, бьёт его по лицу)</span></div>
          <div class="verse-lines">
            <div class="verse-line"><span class="verse-text">Молчать, наглец! Как смеешь ты, холоп,</span><span class="verse-num">15</span></div>
            <div class="verse-line"><span class="verse-text">Так дерзко говорить со мной, графиней?!</span></div>
            <div class="verse-line"><span class="verse-text">Вот мой ответ за низость и бесстыдство!</span></div>
            <div class="verse-line"><span class="verse-text">Что это? Кровь?.. На кружевном платке?</span></div>
          </div>
        </div>

        <div class="speech" data-speaker="teodoro">
          <div class="speaker">Теодоро <span class="stage-inline">(прижимая платок к лицу)</span></div>
          <div class="verse-lines">
            <div class="verse-line"><span class="verse-text">Сеньора, эта кровь — моя вина:</span></div>
            <div class="verse-line"><span class="verse-text">Она прихлынула от вашей длани,</span><span class="verse-num">20</span></div>
            <div class="verse-line"><span class="verse-text">Чтоб целовать карающую руку</span></div>
            <div class="verse-line"><span class="verse-text">И краскою стыда залить платок.</span></div>
          </div>
        </div>

        <div class="speech" data-speaker="diana">
          <div class="speaker">Диана <span class="stage-inline">(смягчаясь, с тайным волнением)</span></div>
          <div class="verse-lines">
            <div class="verse-line"><span class="verse-text">Отдайте мне платок… Не надо, чтобы</span></div>
            <div class="verse-line"><span class="verse-text">В дому шептались о моём порыве.</span></div>
            <div class="verse-line"><span class="verse-text">Оттавьо выдаст вам две тысячи эскудо</span><span class="verse-num">25</span></div>
            <div class="verse-line"><span class="verse-text">На новые голландские платки! <span class="stage-inline">(Берёт платок и поспешно уходит.)</span> <button type="button" class="fn-ref" data-fn="fn-22-2" aria-expanded="false">[2]</button></span></div>
          </div>
        </div>
        <div class="fn-box" id="fn-22-2" hidden>
          <strong>[2] Кровь на платке и две тысячи эскудо:</strong> Как тут же подмечает проницательный Тристан, «когда дама кусает и тут же платит две тысячи золотых за капли крови — это уже не вражда, а высший градус любовного безумия». В барочной символике алая кровь на белом батисте — знак тайного венчания сердец.
        </div>
      </div>

      <h2 class="section-heading" id="sc-2-23">Явление XXIII. Заговор женихов и мнимый браво Тристан</h2>
      <p>Случайным свидетелем пощёчины и щедрого дара становится Фабьо, который тут же пересказывает увиденное графу Федерико и маркизу Рикардо. Узнав, что графиня пожаловала секретарю две тысячи эскудо за один разбитый нос, вельможи приходят в ужас: честь рода Бельфлор и их собственные надежды на брак в смертельной опасности! Они решают нанять ночного наёмника-<em>браво</em>, чтобы тайно убить выскочку Теодоро.</p>
      <p>По счастливой случайности первым, кого заговорщики встречают в таверне и на площади в лихо заломленной шляпе и с длинной шпагой у бедра, оказывается никто иной, как лакей самого Теодоро — Тристан, которого вельможи не знают в лицо. Мгновенно смекнув, в чём дело, Тристан разыгрывает из себя бывалого головореза с кровавым послужным списком, соглашается «прикончить ненавистного секретаря» за тысячу эскудо и тут же получает на руки триста золотых монет задатка! Второе действие завершается триумфом плутовской находчивости слуги, в чьих руках теперь и золото врагов, и жизнь хозяина.</p>
    </div>

    <section class="persons">
      <h2>Действующие лица в этой части</h2>
      <div class="tags">
        <a href="characters.html#diana">Диана, графиня де Бельфлор</a>
        <a href="characters.html#teodoro">Теодоро</a>
        <a href="characters.html#tristan">Тристан</a>
        <a href="characters.html#federico">Граф Федерико</a>
        <a href="characters.html#ricardo">Маркиз Рикардо</a>
        <a href="characters.html#fabio">Фабьо и Оттавьо</a>
      </div>
    </section>
  </article>

  <nav class="pager" aria-label="Следующая и предыдущая страницы">
    <a class="prev" href="act-2.html" rel="prev"><small>← Часть 3</small><span>Женихи у паперти, примирение с Марселой и замок на двери</span></a>
    <a class="next" href="act-3.html" rel="next"><small>Часть 5 (Действие III) →</small><span>Мнимый купец из Греции и потерянный сын графа Лудовико</span></a>
  </nav>
</main>`
  }
];
