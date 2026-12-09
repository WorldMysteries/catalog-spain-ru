// Part 2 of Edition Pages Data: Act III (Parts 5 & 6), Anthology, Characters, Commentary

export const PAGES_PART_2 = [
  {
    slug: "act-3",
    file: "act-3.html",
    isHome: false,
    title: "Часть 5. Мнимый купец из Греции и потерянный сын графа Лудовико — Собака на сене — Лопе де Вега",
    dataTitle: "Действие III, часть 1. Плутовской маскарад Тристана и граф Лудовико",
    navCurrent: "act-1.html",
    bodyHtml: `
<main class="reader">
  <article class="ch">
    <p class="where"><a href="index.html">Собака на сене</a> · Действие третье · Часть 5 (Явления I–X)</p>
    <h1>Часть 5. Мнимый купец из Греции и потерянный сын графа Лудовико</h1>
    <p class="sub">Действие третье (явления I–X) · Улица Неаполя и палаццо старого графа Лудовико</p>
    <div class="ch-actions">
      <button type="button" id="bm">Поставить закладку</button>
    </div>
    <div class="scene-nav" role="group" aria-label="Подсветка реплик персонажей">
      <span class="scene-nav-label">Реплики:</span>
      <button type="button" class="role-filter-btn" data-role="all" aria-pressed="true">Все</button>
      <button type="button" class="role-filter-btn" data-role="tristan" aria-pressed="false">Тристан</button>
      <button type="button" class="role-filter-btn" data-role="teodoro" aria-pressed="false">Теодоро</button>
      <button type="button" data-role="ludovico" class="role-filter-btn" aria-pressed="false">Граф Лудовико</button>
    </div>

    <blockquote class="qblock">
      <p class="sense">Если единственная преграда между секретарём и графиней — отсутствие родословной, то плутоватый лакей Тристан берётся в один час «сочинить» хозяину знатного отца — и превращает трагический тупик чести в искромётный барочный маскарад.</p>
      <footer>Интрига грасьосо · Сцена в армянском кафтане и узнавание мнимого сына</footer>
    </blockquote>

    <div class="text">
      <h2 class="section-heading" id="sc-3-1">Явления I–IV. Кошель с тремястами эскудо и замысел Тристана</h2>
      <p>Третье действие начинается с того, что Тристан демонстрирует потрясённому Теодоро тяжёлый кошель с тремястами золотых эскудо и рассказывает, как маркиз Рикардо и граф Федерико наняли его убить собственного господина. Оставаться во дворце Бельфлор в прежнем положении смертельно опасно: женихи не остановятся, пока не устранят соперника, а графиня не может перешагнуть через сословную пропасть.</p>
      <p>Но у Тристана уже созрел гениальный план, достойный античной комедии Плавта и испанской пикарески. Всему Неаполю известно, что двадцать лет назад престарелый вельможа граф Лудовико отправил своего малолетнего сына по имени Теодорико к дяде-великому магистру на остров Мальту; по пути галеру захватили берберийские или турецкие корсары, и с тех пор о мальчике не было ни слуху ни духу. Возраст и имя совпадают, а сам Теодоро — круглый сирота родом из Испании, не помнящий своих родителей. Тристан решает явиться к старому графу под видом заморского купца из Греции и объявить, что секретарь графини де Бельфлор — и есть его пропавший сын!</p>

      <h2 class="section-heading" id="sc-3-5">Явления V–VIII. Армянский кафтан, «греческая» тарабарщина и слёзы Лудовико</h2>
      <p>Взяв напрокат у старьёвщика длинный восточный кафтан, высокую шапку-тюрбан и прихватив с собой приятеля Фурьо в качестве «переводчика и слуги», Тристан стучится в палаццо графа Лудовико. С неподражаемым апломбом он выдаёт себя за кипрского и константинопольского негоцианта, попавшего в Неаполь по торговым делам, и пересыпает свою речь комическими псевдогреческими словами собственного изобретения (<em>«Каталептикос! Метафразис! Теодорикос!»</em>).</p>
      <p>Он плетёт трогательную быль о том, как его отец, богатый армянский купец, некогда выкупил на невольничьем рынке в Турции прекрасного христианского мальчика благородной крови, воспитал его как родного, но перед смертью открыл ему тайну его неаполитанского происхождения. Когда же старый граф, дрожа от волнения, спрашивает, где ныне этот юноша, Тристан торжественно отвечает: он служит секретарём в доме графини Дианы де Бельфлор под именем Теодоро!</p>

      <div class="drama-scene">
        <div class="scene-header">
          <span class="scene-num">Действие третье · Явления VI–VIII</span>
          <span class="scene-title">Визит мнимого греческого купца в дом графа Лудовико</span>
          <span class="scene-cast">Граф Лудовико, его слуга Камило, Тристан (в армянском платье) и Фурьо</span>
        </div>

        <div class="speech" data-speaker="tristan">
          <div class="speaker">Тристан <span class="stage-inline">(важно кланяясь на восточный лад)</span></div>
          <div class="verse-lines">
            <div class="verse-line"><span class="verse-text">Да сохранит небесный небосвод</span></div>
            <div class="verse-line"><span class="verse-text">Сиятельство твоё, сеньор вельможный!</span></div>
            <div class="verse-line"><span class="verse-text">Из края, где восходит яркий Феб,</span></div>
            <div class="verse-line"><span class="verse-text">Приплыл я в гавань славного Неаполя</span></div>
            <div class="verse-line"><span class="verse-text">С товаром драгоценных жемчугов</span><span class="verse-num">5</span></div>
            <div class="verse-line"><span class="verse-text">И с вестью, что дороже всех алмазов!</span></div>
          </div>
        </div>

        <div class="speech" data-speaker="ludovico">
          <div class="speaker">Граф Лудовико</div>
          <div class="verse-lines">
            <div class="verse-line"><span class="verse-text">Кто ты, почтенный чужеземец? Речь</span></div>
            <div class="verse-line"><span class="verse-text">Твоя звучит учтиво и необычно.</span></div>
          </div>
        </div>

        <div class="speech" data-speaker="tristan">
          <div class="speaker">Тристан</div>
          <div class="verse-lines">
            <div class="verse-line"><span class="verse-text">Я грек из Кипра иль из Трапезунда,</span></div>
            <div class="verse-line"><span class="verse-text">По-нашему: <em>«астрологос пиратос,</em></span><span class="verse-num">10</span></div>
            <div class="verse-line"><span class="verse-text"><em>Метафразис, каталептикос, граф!»</em> <button type="button" class="fn-ref" data-fn="fn-3-1" aria-expanded="false">[1]</button></span></div>
            <div class="verse-line"><span class="verse-text">Отец мой в граде Константина купил</span></div>
            <div class="verse-line"><span class="verse-text">У злых корсаров мальчика-христианина,</span></div>
            <div class="verse-line"><span class="verse-text">Пленённого у берегов Мальтийских,</span></div>
            <div class="verse-line"><span class="verse-text">По имени… Теодорико, сын</span><span class="verse-num">15</span></div>
            <div class="verse-line"><span class="verse-text">Неаполитанского вельможи Лудовико!</span></div>
          </div>
        </div>
        <div class="fn-box" id="fn-3-1" hidden>
          <strong>[1] Макароническая «греческая» речь Тристана:</strong> Любимый приём комедии дель арте и театра Лопе де Вега: слуга-грасьосо громоздит учёные медицинские и грамматические термины (<em>каталепсия, метафраза, эпиграмма</em>), выдавая их за левантийский язык, а ослеплённый надеждой старик принимает каждое слово за чистую монету.
        </div>

        <div class="speech" data-speaker="ludovico">
          <div class="speaker">Граф Лудовико <span class="stage-inline">(всплеснув руками, со слезами)</span></div>
          <div class="verse-lines">
            <div class="verse-line"><span class="verse-text">О небеса! Ужели на закате</span></div>
            <div class="verse-line"><span class="verse-text">Моих печальных, одиноких дней</span></div>
            <div class="verse-line"><span class="verse-text">Вы возвращаете мне плоть и кровь?!</span></div>
            <div class="verse-line"><span class="verse-text">Скажи скорей, благословенный странник:</span><span class="verse-num">20</span></div>
            <div class="verse-line"><span class="verse-text">Где сын мой? Жив ли он? В какой земле?</span></div>
          </div>
        </div>

        <div class="speech" data-speaker="tristan">
          <div class="speaker">Тристан</div>
          <div class="verse-lines">
            <div class="verse-line"><span class="verse-text">Он здесь, в Неаполе, в двухстах шагах!</span></div>
            <div class="verse-line"><span class="verse-text">Не зная тайн высокой родословной,</span></div>
            <div class="verse-line"><span class="verse-text">Он служит секретарём у графини</span></div>
            <div class="verse-line"><span class="verse-text">Дианы де Бельфлор — и все кругом</span><span class="verse-num">25</span></div>
            <div class="verse-line"><span class="verse-text">Зовут его простолюдином Теодоро!</span></div>
          </div>
        </div>

        <div class="speech" data-speaker="ludovico">
          <div class="speaker">Граф Лудовико</div>
          <div class="verse-lines">
            <div class="verse-line"><span class="verse-text">Карету подавать! Нет, я пешком,</span></div>
            <div class="verse-line"><span class="verse-text">На крыльях радости лечу к Бельфлор!</span></div>
            <div class="verse-line"><span class="verse-text">Прими же перстень с крупным бриллиантом</span></div>
            <div class="verse-line"><span class="verse-text">За благовест о сыне дорогом!</span><span class="verse-num">30</span></div>
          </div>
        </div>
      </div>

      <h2 class="section-heading" id="sc-3-9">Явления IX–X. Бегство купца и новая встреча с заговорщиками</h2>
      <p>Не желая задерживаться в доме графа долее необходимого, Тристан под предлогом срочной выгрузки товаров в порту выскальзывает на улицу, сбрасывает накладную бороду и армянский кафтан — и нос к носу сталкивается с Рикардо и Федерико! Вельможи нетерпеливо спрашивают «наёмного убийцу», почему Теодоро всё ещё жив. Не моргнув глазом, Тристан объясняет, что не хотел убивать секретаря при дневном свете, но сегодня же ночью непременно уложит его на месте, и выманивает у доверчивых женихов ещё сотню золотых на «дорожных коней».</p>
    </div>

    <section class="persons">
      <h2>Действующие лица в этой части</h2>
      <div class="tags">
        <a href="characters.html#tristan">Тристан, лакей (мнимый купец)</a>
        <a href="characters.html#ludovico">Граф Лудовико</a>
        <a href="characters.html#teodoro">Теодоро</a>
        <a href="characters.html#federico">Граф Федерико</a>
        <a href="characters.html#ricardo">Маркиз Рикардо</a>
        <a href="characters.html#fabio">Фурьо и Камило</a>
      </div>
    </section>
  </article>

  <nav class="pager" aria-label="Следующая и предыдущая страницы">
    <a class="prev" href="act-2-2.html" rel="prev"><small>← Часть 4 (Действие II)</small><span>Диктовка письма, кровь на платке и наём Тристана</span></a>
    <a class="next" href="act-3-2.html" rel="next"><small>Часть 6 (Финал) →</small><span>Слёзы прощания, благородная исповедь и свадьба во дворце</span></a>
  </nav>
</main>`
  },
  {
    slug: "act-3-2",
    file: "act-3-2.html",
    isHome: false,
    title: "Часть 6. Слёзы прощания, благородная исповедь и свадьба во дворце — Собака на сене — Лопе де Вега",
    dataTitle: "Действие III, часть 2. Признание Теодоро и триумф любви",
    navCurrent: "act-1.html",
    bodyHtml: `
<main class="reader">
  <article class="ch">
    <p class="where"><a href="index.html">Собака на сене</a> · Действие третье · Часть 6 (Явления XI–XXIII)</p>
    <h1>Часть 6. Слёзы прощания, благородная исповедь и свадьба во дворце</h1>
    <p class="sub">Действие третье (явления XI–XXIII) · Парадная зала дворца графини де Бельфлор</p>
    <div class="ch-actions">
      <button type="button" id="bm">Поставить закладку</button>
    </div>
    <div class="scene-nav" role="group" aria-label="Подсветка реплик персонажей">
      <span class="scene-nav-label">Реплики:</span>
      <button type="button" class="role-filter-btn" data-role="all" aria-pressed="true">Все</button>
      <button type="button" class="role-filter-btn" data-role="diana" aria-pressed="false">Диана</button>
      <button type="button" class="role-filter-btn" data-role="teodoro" aria-pressed="false">Теодоро</button>
      <button type="button" class="role-filter-btn" data-role="tristan" aria-pressed="false">Тристан</button>
      <button type="button" class="role-filter-btn" data-role="ludovico" aria-pressed="false">Граф Лудовико</button>
    </div>

    <blockquote class="qblock">
      <p class="sense">Когда выдумка слуги дарит секретарю графскую корону и руку Дианы, Теодоро совершает поступок истинного дворянина духа: он сам открывает возлюбленной обман — и именно этой правдивостью окончательно покоряет её гордое сердце.</p>
      <footer>Развязка комедии · Дуэт прощания, приход графа Лудовико и обет молчания</footer>
    </blockquote>

    <div class="text">
      <h2 class="section-heading" id="sc-3-11">Явления XI–XIV. Прощальный дуэт в слезах: «Уезжай — и возвращайся!»</h2>
      <p>Ещё не ведая о том, какой переворот произвёл Тристан в доме графа Лудовико, Теодоро выходит к Диане в дорожном платье. Чтобы спасти свою жизнь от наёмных убийц и избавить графиню от мучительной борьбы между любовью и сословной честью, он просит дозволения сегодня же отплыть на корабле в Испанию. Диана потрясена: мысль о разлуке оказывается для неё невыносимее любого мезальянса.</p>
      <p>Между ними разыгрывается одна из самых лирических и психологически тонких сцен мирового театра: оба плачут, пряча слёзы друг от друга, а Диана в отчаянии то гонит возлюбленного прочь, то умоляет его остаться, пока наконец не произносит сквозь слёзы: <em>«Ты плачешь? — Нет, сеньора, это насморк…»</em></p>

      <div class="drama-scene">
        <div class="scene-header">
          <span class="scene-num">Действие третье · Из явлений XII–XIII</span>
          <span class="scene-title">Прощание Теодоро с Дианой перед отъездом в Испанию</span>
          <span class="scene-cast">Диана и Теодоро (чередование реплик и парный сонет разлуки)</span>
        </div>

        <div class="speech" data-speaker="teodoro">
          <div class="speaker">Теодоро</div>
          <div class="verse-lines">
            <div class="verse-line"><span class="verse-text">Я уезжаю в дальнюю Испанию,</span></div>
            <div class="verse-line"><span class="verse-text">Чтоб больше не смущать ваш гордый дом</span></div>
            <div class="verse-line"><span class="verse-text">Моим присутствием и дерзкой страстью.</span></div>
            <div class="verse-line"><span class="verse-text">Позвольте мне поцеловать вам руку.</span></div>
          </div>
        </div>

        <div class="speech" data-speaker="diana">
          <div class="speaker">Диана <span class="stage-inline">(отворачиваясь, чтобы скрыть слёзы)</span></div>
          <div class="verse-lines">
            <div class="verse-line"><span class="verse-text">Ступайте, Теодоро… В добрый час…</span><span class="verse-num">5</span></div>
            <div class="verse-line"><span class="verse-text">Нет, погодите! Вы… как будто в слезах?</span></div>
          </div>
        </div>

        <div class="speech" data-speaker="teodoro">
          <div class="speaker">Теодоро</div>
          <div class="verse-lines">
            <div class="verse-line"><span class="verse-text">Нет, госпожа: то ветер с моря дует…</span></div>
            <div class="verse-line"><span class="verse-text">А вы? На ваших веках блещет влага?</span></div>
          </div>
        </div>

        <div class="speech" data-speaker="diana">
          <div class="speaker">Диана</div>
          <div class="verse-lines">
            <div class="verse-line"><span class="verse-text">Пустяк… должно быть, лёгкая простуда.</span></div>
            <div class="verse-line"><span class="verse-text">Уйдите прочь! Не мучьте мне души!</span><span class="verse-num">10</span></div>
            <div class="verse-line"><span class="verse-text">Уйдите… но вернитесь через миг! <button type="button" class="fn-ref" data-fn="fn-32-1" aria-expanded="false">[1]</button></span></div>
          </div>
        </div>
        <div class="fn-box" id="fn-32-1" hidden>
          <strong>[1] Антитезы барочной страсти:</strong> Раздираемая между кастовым долгом и чувством, Диана в одной строке соединяет противоположные приказы (<em>«Vete… y vuelve»</em> — «Уходи… и вернись»), обнажая полное поражение рассудка перед любовью.
        </div>
      </div>

      <h2 class="section-heading" id="sc-3-15">Явления XV–XVIII. Торжественный приход графа Лудовико и обручение</h2>
      <p>В самый разгар прощания двери распахиваются настежь: в залу вступает престарелый граф Лудовико в сопровождении свиты, горожан, а также ничего не понимающих маркиза Рикардо и графа Федерико. Старый вельможа со слезами бросается на шею изумлённому Теодоро, называет его своим единственным сыном Теодорико, похищенным двадцать лет назад мальтийскими корсарами, и объявляет наследником своего графского титула и несметных поместий!</p>
      <p>Для Дианы это известие звучит как удар чудесного колокола: единственная преграда, разделявшая её с возлюбленным — неравенство крови, — рухнула на глазах у всего света! Не теряя ни секунды, графиня при всех подаёт Теодоро руку и объявляет, что отныне он — её законный супруг, граф де Бельфлор, а старому Лудовико достанутся сразу двое детей и два графских дома.</p>

      <h2 class="section-heading" id="sc-3-19">Явления XIX–XXIII. Благородная исповедь Теодоро и тайна чести</h2>
      <p>Казалось бы, комедия могла завершиться уже здесь — обычным водевильным торжеством обмана. Но Лопе де Вега поднимает финал на подлинную нравственную высоту. Когда гости и старый Лудовико выходят в соседний покой, а Теодоро остаётся наедине со своей невестой Дианой, он просит её выслушать тайное признание.</p>
      <p>Совесть не позволяет Теодоро купить любовь графини мошеннической проделкой лакея: он прямо открывает Диане, что вся история с греческим купцом и сыном графа Лудовико от первого до последнего слова выдумана Тристаном ради спасения его жизни, а сам он — всё тот же безродный секретарь, каким был утром. И если Диана считает свой титул осквернённым, он готов сейчас же отказаться от брака и удалиться в изгнание.</p>
      <p>Ответ Дианы — лучший венец всей комедии. Потрясённая благородством человека, который предпочёл правду графской короне, она отвечает: истинное величие заключено не в пергаментах родословной, а в высоте души, а для света вполне достаточно того, что граф Лудовико счастлив считать его сыном!</p>

      <div class="drama-scene">
        <div class="scene-header">
          <span class="scene-num">Действие третье · Явления XX–XXIII (Финал)</span>
          <span class="scene-title">Исповедь Теодоро перед Дианой и всеобщая развязка</span>
          <span class="scene-cast">Диана и Теодоро; затем Тристан, Лудовико, Рикардо, Федерико, Марсела, Фабьо и Доротея</span>
        </div>

        <div class="speech" data-speaker="teodoro">
          <div class="speaker">Теодоро <span class="stage-inline">(наедине с Дианой)</span></div>
          <div class="verse-lines">
            <div class="verse-line"><span class="verse-text">Сеньора, прежде чем алтарь священный</span></div>
            <div class="verse-line"><span class="verse-text">Соединит навеки наши руки,</span></div>
            <div class="verse-line"><span class="verse-text">Я должен вам открыть святую правду.</span></div>
            <div class="verse-line"><span class="verse-text">Я не рождён в палатах Лудовико:</span><span class="verse-num">15</span></div>
            <div class="verse-line"><span class="verse-text">Всю эту сказку выдумал Тристан,</span></div>
            <div class="verse-line"><span class="verse-text">Чтоб отвести кинжал моих врагов</span></div>
            <div class="verse-line"><span class="verse-text">И дать предлог для вашего согласья.</span></div>
            <div class="verse-line"><span class="verse-text">Но красть любовь обманом — слишком низко:</span></div>
            <div class="verse-line"><span class="verse-text">Я по природе честен, хоть безроден,</span><span class="verse-num">20</span></div>
            <div class="verse-line"><span class="verse-text">И возвращаю вам свободу слова!</span></div>
          </div>
        </div>

        <div class="speech" data-speaker="diana">
          <div class="speaker">Диана <span class="stage-inline">(с восхищением подавая ему руку)</span></div>
          <div class="verse-lines">
            <div class="verse-line"><span class="verse-text">О Теодоро! Если б даже кровь</span></div>
            <div class="verse-line"><span class="verse-text">Всех королей текла в твоих сосудах,</span></div>
            <div class="verse-line"><span class="verse-text">Ты не был бы достойней и прекрасней,</span></div>
            <div class="verse-line"><span class="verse-text">Чем в этот миг высокой прямоты!</span><span class="verse-num">25</span></div>
            <div class="verse-line"><span class="verse-text">Не в грамотах, а в сердце благородство;</span></div>
            <div class="verse-line"><span class="verse-text">Ведь для толпы важна одна видимость</span></div>
            <div class="verse-line"><span class="verse-text">Сословной чести, а для нас двоих —</span></div>
            <div class="verse-line"><span class="verse-text">Любовь и верность! Только берегись:</span></div>
            <div class="verse-line"><span class="verse-text">Плута Тристана я велю сегодня ж</span><span class="verse-num">30</span></div>
            <div class="verse-line"><span class="verse-text">Спустить на дно глубокого колодца,</span></div>
            <div class="verse-line"><span class="verse-text">Чтоб он нигде не выболтал секрет! <button type="button" class="fn-ref" data-fn="fn-32-2" aria-expanded="false">[2]</button></span></div>
          </div>
        </div>
        <div class="fn-box" id="fn-32-2" hidden>
          <strong>[2] «Спустить Тристана на дно колодца»:</strong> Иронический штрих Дианы: защитив внешнее приличие (<em>el qué dirán</em> — «что скажут люди»), графиня шутливо грозит единственному свидетелю подлога колодцем, но по ходатайству Теодоро меняет казнь на богатое свадебное награждение с Доротеей.
        </div>

        <div class="speech" data-speaker="tristan">
          <div class="speaker">Тристан <span class="stage-inline">(выглядывая из-за двери)</span></div>
          <div class="verse-lines">
            <div class="verse-line"><span class="verse-text">В колодец? Нагулявшись по Леванту?!</span></div>
            <div class="verse-line"><span class="verse-text">Уж лучше запечатайте мне рот</span></div>
            <div class="verse-line"><span class="verse-text">Рукою Доротеи и приданым:</span><span class="verse-num">35</span></div>
            <div class="verse-line"><span class="verse-text">Клянусь молчать, как рыба под водой!</span></div>
          </div>
        </div>

        <p class="stage-dir-block">Возвращаются граф Лудовико, маркиз Рикардо, граф Федерико, Марсела, Фабьо, Доротея и вся дворцовая челядь.</p>

        <div class="speech" data-speaker="teodoro">
          <div class="speaker">Теодоро <span class="stage-inline">(обращаясь ко всем и к зрителям)</span></div>
          <div class="verse-lines">
            <div class="verse-line"><span class="verse-text">Марсела с Фабьо обретают счастье,</span></div>
            <div class="verse-line"><span class="verse-text">Тристан берёт в супруги Доротею,</span></div>
            <div class="verse-line"><span class="verse-text">Рикардо с Федерико дарят им</span></div>
            <div class="verse-line"><span class="verse-text">Обещанные сотни золотых</span><span class="verse-num">40</span></div>
            <div class="verse-line"><span class="verse-text">Не за убийство, а на пир венчальный!</span></div>
            <div class="verse-line"><span class="verse-text">Так кончилась, почтенный наш сенат,</span></div>
            <div class="verse-line"><span class="verse-text">Комедия «Собака садовника»:</span></div>
            <div class="verse-line"><span class="verse-text">Храните тайну — и простите нас!</span></div>
          </div>
        </div>
      </div>

      <p>В финальной сцене все нити интриги сходятся в гармоничный узел: разоблачённые заговорщики Рикардо и Федерико вынуждены с хорошей миной при плохой игре превратить свои кровавые задатки Тристану в свадебные подарки; Марсела с богатым приданым от графини выходит замуж за Фабьо, Доротея достаётся остроумному Тристану, а Теодоро и Диана соединяют руки, обращаясь к публике («почтенному сенату») с традиционной просьбой хранить их счастливую тайну.</p>
    </div>

    <section class="persons">
      <h2>Действующие лица в финале</h2>
      <div class="tags">
        <a href="characters.html#diana">Диана, графиня де Бельфлор</a>
        <a href="characters.html#teodoro">Теодоро</a>
        <a href="characters.html#tristan">Тристан</a>
        <a href="characters.html#ludovico">Граф Лудовико</a>
        <a href="characters.html#marcela">Марсела и Фабьо</a>
        <a href="characters.html#anarda">Доротея</a>
        <a href="characters.html#ricardo">Рикардо и Федерико</a>
      </div>
    </section>
  </article>

  <nav class="pager" aria-label="Следующая и предыдущая страницы">
    <a class="prev" href="act-3.html" rel="prev"><small>← Часть 5</small><span>Мнимый купец из Греции и потерянный сын графа Лудовико</span></a>
    <a class="next" href="anthology.html" rel="next"><small>Поэтическая антология →</small><span>Сонеты и стихотворные вершины (с испанским оригиналом)</span></a>
  </nav>
</main>`
  },
  {
    slug: "anthology",
    file: "anthology.html",
    isHome: false,
    title: "Сонеты и стихотворные вершины — Собака на сене — Лопе де Вега",
    dataTitle: "Сонеты и стихотворные вершины (с испанским оригиналом)",
    navCurrent: "anthology.html",
    bodyHtml: `
<main class="reader">
  <article class="ch">
    <p class="where"><a href="index.html">Собака на сене</a> · Поэтическая антология · Перевод М. Л. Лозинского и оригинал Лопе де Вега</p>
    <h1>Сонеты и стихотворные вершины комедии</h1>
    <p class="sub">Избранные сонеты и лирические кульминации с параллельным испанским текстом 1618 года и стиховедческим разбором</p>
    <div class="ch-actions">
      <button type="button" id="bm">Поставить закладку</button>
    </div>

    <blockquote class="qblock">
      <p class="sense">«Сонеты хороши для тех, кто ждёт в уединенье» (El soneto está bien en los que aguardan), — писал Лопе де Вега в «Новом искусстве сочинять комедии». В «Собаке на сене» девять сонетов образуют внутренний лирический дневник героев.</p>
      <footer>Полиметрия испанского Золотого века · Итальянский одиннадцатисложник (эндекасиллабо) и русский пятистопный ямб</footer>
    </blockquote>

    <div class="text">
      <p>Драматургия Лопе де Вега строится на смене стихотворных размеров в зависимости от драматической ситуации: стремительный бытовой диалог и острословие ведутся восьмисложными <em>редондильями</em> (катренами с охватной рифмовкой <code>abba</code>), рассказы о прошлых событиях — эпическим <em>романсом</em> с единым ассонансом в чётных строках, жалобы влюблённых — десятистрочными <em>десинами</em>, а минуты высшего душевного напряжения наедине с собой — классическим четырнадцатистрочным <em>сонетом</em>.</p>

      <div class="bilingual-card">
        <span class="sonnet-badge">Сонет I · Действие I, явление IX · Пробуждение любви из зависти</span>
        <h3>Первый монолог Дианы («Mil veces he advertido en la belleza…»)</h3>
        <div class="bilingual-grid">
          <div class="bilingual-col">
            <h4>Испанский подлинник (Lope de Vega, 1618)</h4>
            <div class="verse-lines">
              <div class="verse-line"><span class="verse-text">Mil veces he advertido en la belleza,</span></div>
              <div class="verse-line"><span class="verse-text">gracia y entendimiento de Teodoro,</span></div>
              <div class="verse-line"><span class="verse-text">que a no ser desigual a mi decoro,</span></div>
              <div class="verse-line"><span class="verse-text">estimara su ingenio y gentileza.</span></div>
              <div class="verse-line"><span class="verse-text">Es el amor común naturaleza,</span></div>
              <div class="verse-line"><span class="verse-text">mas yo tengo mi honor por más tesoro;</span></div>
              <div class="verse-line"><span class="verse-text">que los respetos de quien soy adoro,</span></div>
              <div class="verse-line"><span class="verse-text">y aun el pensarlo tengo por bajeza.</span></div>
              <div class="verse-line"><span class="verse-text">La envidia bien sé yo que ha despertado</span></div>
              <div class="verse-line"><span class="verse-text">esta tristeza de mi pecho en vano,</span></div>
              <div class="verse-line"><span class="verse-text">pues que tomar no puedo lo envidiado.</span></div>
              <div class="verse-line"><span class="verse-text">¡Oh, quién menos fuera, o más liviano,</span></div>
              <div class="verse-line"><span class="verse-text">o él fuera más igual a mi estado,</span></div>
              <div class="verse-line"><span class="verse-text">que es mucha desigualdad para mi mano!</span></div>
            </div>
          </div>
          <div class="bilingual-col">
            <h4>Поэтический перевод (традиция М. Л. Лозинского)</h4>
            <div class="verse-lines">
              <div class="verse-line"><span class="verse-text">Сто тысяч раз я замечала взглядом</span></div>
              <div class="verse-line"><span class="verse-text">И красоту, и разум Теодоро;</span></div>
              <div class="verse-line"><span class="verse-text">Когда б не страх сословного укора,</span></div>
              <div class="verse-line"><span class="verse-text">Его б я почитала лучшим кладом.</span></div>
              <div class="verse-line"><span class="verse-text">Любовь — закон природы всем отрадам,</span></div>
              <div class="verse-line"><span class="verse-text">Но честь моя дороже мне позора:</span></div>
              <div class="verse-line"><span class="verse-text">Величью своему служу опорой</span></div>
              <div class="verse-line"><span class="verse-text">И саму мысль зову безумным ядом.</span></div>
              <div class="verse-line"><span class="verse-text">Лишь зависть к чуждой радости нежданно</span></div>
              <div class="verse-line"><span class="verse-text">В моей груди печаль разворошила,</span></div>
              <div class="verse-line"><span class="verse-text">Хоть взять чужое мне не по карману.</span></div>
              <div class="verse-line"><span class="verse-text">О, если б ниже я рожденьем стала,</span></div>
              <div class="verse-line"><span class="verse-text">Иль сделался он ровнею Диане,</span></div>
              <div class="verse-line"><span class="verse-text">Чтоб гордость мне руки не пеленала!</span></div>
            </div>
          </div>
        </div>
      </div>

      <div class="bilingual-card">
        <span class="sonnet-badge">Сонет II · Действие I, явление XIII · Сонет-письмо Дианы</span>
        <h3>Любовь, рождённая от ревности («Amar por ver amar, envidia ha sido…»)</h3>
        <div class="bilingual-grid">
          <div class="bilingual-col">
            <h4>Испанский подлинник (Lope de Vega, 1618)</h4>
            <div class="verse-lines">
              <div class="verse-line"><span class="verse-text">Amar por ver amar, envidia ha sido,</span></div>
              <div class="verse-line"><span class="verse-text">y primero que amar estar celosa</span></div>
              <div class="verse-line"><span class="verse-text">es invención de amor maravillosa,</span></div>
              <div class="verse-line"><span class="verse-text">y que por imposible se ha tenido.</span></div>
              <div class="verse-line"><span class="verse-text">De los celos mi amor ha procedido</span></div>
              <div class="verse-line"><span class="verse-text">por fuerza de una causa poderosa;</span></div>
              <div class="verse-line"><span class="verse-text">con que la más discreta y más hermosa</span></div>
              <div class="verse-line"><span class="verse-text">sujeta a su rigor el albedrío.</span></div>
              <div class="verse-line"><span class="verse-text">Estoy, sin ocasión, desconfiada,</span></div>
              <div class="verse-line"><span class="verse-text">celosa sin amor, aunque abrasada;</span></div>
              <div class="verse-line"><span class="verse-text">mirad qué extraño mal, qué nuevo efeto:</span></div>
              <div class="verse-line"><span class="verse-text">que quien jamás quiso bien, esté celosa,</span></div>
              <div class="verse-line"><span class="verse-text">y que pida consejo, temerosa,</span></div>
              <div class="verse-line"><span class="verse-text">a quien no sabe si tendrá secreto.</span></div>
            </div>
          </div>
          <div class="bilingual-col">
            <h4>Поэтический перевод</h4>
            <div class="verse-lines">
              <div class="verse-line"><span class="verse-text">Любить, увидя, как другой любим,</span></div>
              <div class="verse-line"><span class="verse-text">И ревновать ещё до дня влюбленья —</span></div>
              <div class="verse-line"><span class="verse-text">Такого чуда, полного смятенья,</span></div>
              <div class="verse-line"><span class="verse-text">Ещё не знал крылатый херувим.</span></div>
              <div class="verse-line"><span class="verse-text">Не ревность порождена огнём моим,</span></div>
              <div class="verse-line"><span class="verse-text">Но из ревнивой муки и томленья</span></div>
              <div class="verse-line"><span class="verse-text">Родился жар сердечного горенья,</span></div>
              <div class="verse-line"><span class="verse-text">И разум пал, недугом победим.</span></div>
              <div class="verse-line"><span class="verse-text">Ревную без прав, горю без упованья,</span></div>
              <div class="verse-line"><span class="verse-text">Люблю за то, что вижу ликованье</span></div>
              <div class="verse-line"><span class="verse-text">Чужой любви в моём родном дому;</span></div>
              <div class="verse-line"><span class="verse-text">И лишь прошу у зоркого рассудка:</span></div>
              <div class="verse-line"><span class="verse-text">Пойми без слов написанную шутку</span></div>
              <div class="verse-line"><span class="verse-text">И не вверяй разгадки никому!</span></div>
            </div>
          </div>
        </div>
      </div>

      <div class="bilingual-card">
        <span class="sonnet-badge">Сонет III · Действие I, явление XVIII · Монолог Теодоро</span>
        <h3>Сонет о дерзании Икара («Amar una mujer de alto linaje…»)</h3>
        <div class="bilingual-grid">
          <div class="bilingual-col">
            <h4>Испанский подлинник (Lope de Vega, 1618)</h4>
            <div class="verse-lines">
              <div class="verse-line"><span class="verse-text">Amar una mujer de alto linaje</span></div>
              <div class="verse-line"><span class="verse-text">un hombre humilde, no es locura extraña,</span></div>
              <div class="verse-line"><span class="verse-text">si ella con dulces muestras le acompaña</span></div>
              <div class="verse-line"><span class="verse-text">y da valor a su cobarde traje.</span></div>
              <div class="verse-line"><span class="verse-text">Aunque la envidia mi esperanza ultraje,</span></div>
              <div class="verse-line"><span class="verse-text">subir al sol es generosa hazaña:</span></div>
              <div class="verse-line"><span class="verse-text">que el mar de amor con honra desengaña</span></div>
              <div class="verse-line"><span class="verse-text">al Ícaro que muere en el viaje.</span></div>
              <div class="verse-line"><span class="verse-text">Si de mi pensamiento la osadía</span></div>
              <div class="verse-line"><span class="verse-text">culpare el mundo, baste a disculparme</span></div>
              <div class="verse-line"><span class="verse-text">que quien me abrasa el corazón me guía;</span></div>
              <div class="verse-line"><span class="verse-text">pues nadie pudo con razón culparme</span></div>
              <div class="verse-line"><span class="verse-text">de que me pierda en tan hermosa vía,</span></div>
              <div class="verse-line"><span class="verse-text">donde el morir es gloria y coronarme.</span></div>
            </div>
          </div>
          <div class="bilingual-col">
            <h4>Поэтический перевод</h4>
            <div class="verse-lines">
              <div class="verse-line"><span class="verse-text">Любить вельможную и знатную жену</span></div>
              <div class="verse-line"><span class="verse-text">Простолюдину — вовсе не безумье,</span></div>
              <div class="verse-line"><span class="verse-text">Коль ей самой угодно вольнодумье</span></div>
              <div class="verse-line"><span class="verse-text">И взор её сулит ему весну.</span></div>
              <div class="verse-line"><span class="verse-text">Пусть в крыльях восковых я утону,</span></div>
              <div class="verse-line"><span class="verse-text">Взлетев к светилу в дерзком раздумье:</span></div>
              <div class="verse-line"><span class="verse-text">Икар, упавший в пенное безмолвье,</span></div>
              <div class="verse-line"><span class="verse-text">Своим паденьем обессмертил волну!</span></div>
              <div class="verse-line"><span class="verse-text">И если свет осудит мой полёт,</span></div>
              <div class="verse-line"><span class="verse-text">Меня оправдывает пред веками</span></div>
              <div class="verse-line"><span class="verse-text">Само светило, что наверх зовёт:</span></div>
              <div class="verse-line"><span class="verse-text">Кто порицать осмелится словами</span></div>
              <div class="verse-line"><span class="verse-text">Того, кто гибнет у небесных ворот,</span></div>
              <div class="verse-line"><span class="verse-text">Венчая смерть бессмертными лучами?</span></div>
            </div>
          </div>
        </div>
      </div>

      <div class="bilingual-card">
        <span class="sonnet-badge">Сонет IV · Действие III, явление XIII · Парный сонет прощания</span>
        <h3>Слёзы при расставании («Теодоро: Я ухожу… — Диана: Ты плачешь?..»)</h3>
        <div class="bilingual-grid">
          <div class="bilingual-col">
            <h4>Испанский подлинник (Lope de Vega, 1618)</h4>
            <div class="verse-lines">
              <div class="verse-line"><span class="verse-text">Yo me parto, señora; vos quedáis</span></div>
              <div class="verse-line"><span class="verse-text">libre de mi importuno pensamiento;</span></div>
              <div class="verse-line"><span class="verse-text">que ya de vuestro altivo sufrimiento</span></div>
              <div class="verse-line"><span class="verse-text">vengada con mi ausencia os contempláis.</span></div>
              <div class="verse-line"><span class="verse-text">— ¿Lloras, Teodoro? — No, señora; dais</span></div>
              <div class="verse-line"><span class="verse-text">nombre de llanto a un tierno sentimiento.</span></div>
              <div class="verse-line"><span class="verse-text">— Pues ¿qué tienes? — Señora, el sentimiento</span></div>
              <div class="verse-line"><span class="verse-text">de ver que aun en mi muerte me envidiáis.</span></div>
              <div class="verse-line"><span class="verse-text">— Vete, Teodoro, vete, no me ruegues;</span></div>
              <div class="verse-line"><span class="verse-text">déjame sola con mi honor tirano.</span></div>
              <div class="verse-line"><span class="verse-text">— Ya voy, señora, donde nunca llegues</span></div>
              <div class="verse-line"><span class="verse-text">a ver mi llanto. — Escucha, tente, hermano…</span></div>
              <div class="verse-line"><span class="verse-text">Vete… mas vuelve luego, no me niegues</span></div>
              <div class="verse-line"><span class="verse-text">que soy mujer, aunque con cetro en mano.</span></div>
            </div>
          </div>
          <div class="bilingual-col">
            <h4>Поэтический перевод</h4>
            <div class="verse-lines">
              <div class="verse-line"><span class="verse-text">Я уезжаю, госпожа, и впредь</span></div>
              <div class="verse-line"><span class="verse-text">Не оскорблю ваш взор моим томленьем;</span></div>
              <div class="verse-line"><span class="verse-text">Моим изгнаньем и моим смиреньем</span></div>
              <div class="verse-line"><span class="verse-text">Насытится надменная вам твердь.</span></div>
              <div class="verse-line"><span class="verse-text">— Ты плачешь, Теодоро? — Нет, то смерть</span></div>
              <div class="verse-line"><span class="verse-text">Дымит в глазах прощальным сожаленьем.</span></div>
              <div class="verse-line"><span class="verse-text">— Но что с тобой? — Сеньора, с восхищеньем</span></div>
              <div class="verse-line"><span class="verse-text">Гляжу, как жаль вам жертву пожалеть.</span></div>
              <div class="verse-line"><span class="verse-text">— Ступай же прочь! Оставь меня с тираном</span></div>
              <div class="verse-line"><span class="verse-text">Моей проклятой чести родовой!</span></div>
              <div class="verse-line"><span class="verse-text">— Иду, сеньора, за морским туманом</span></div>
              <div class="verse-line"><span class="verse-text">Схоронить слёзы… — Погоди, постой!</span></div>
              <div class="verse-line"><span class="verse-text">Уйди… и возвратись: под этим саном</span></div>
              <div class="verse-line"><span class="verse-text">Томится сердце женщины живой!</span></div>
            </div>
          </div>
        </div>
      </div>

      <h2 class="section-heading">Крылатые афоризмы комедии</h2>
      <blockquote class="qblock">
        <p class="sense">«Любовь и честь ведут во мне войну: любовь велит шагнуть через порог, а честь куёт на сердце сто оков».</p>
        <footer>Диана де Бельфлор · Действие второе</footer>
      </blockquote>
      <blockquote class="qblock">
        <p class="sense">«Чтоб разлюбить красавицу надменную, вообрази в уме не блеск очей, а утренний горшок и нрав сварливый — и тотчас исцелишься от огня!»</p>
        <footer>Тристан («Аптека против любви») · Действие первое</footer>
      </blockquote>
      <blockquote class="qblock">
        <p class="sense">«Величье не в пергаментах гербов, а в прямоте возвышенного сердца».</p>
        <footer>Диана де Бельфлор в ответ на признание Теодоро · Действие третье</footer>
      </blockquote>
    </div>

    <section class="persons">
      <h2>Связанные разделы</h2>
      <div class="tags">
        <a href="act-1.html">К началу первого действия</a>
        <a href="characters.html">Действующие лица и Неаполь</a>
        <a href="commentary.html">Поэтика Лопе де Вега и перевод Лозинского</a>
      </div>
    </section>
  </article>

  <nav class="pager" aria-label="Следующая и предыдущая страницы">
    <a class="prev" href="act-3-2.html" rel="prev"><small>← Часть 6 (Финал комедии)</small><span>Слёзы прощания, благородная исповедь и свадьба во дворце</span></a>
    <a class="next" href="characters.html" rel="next"><small>Справочник →</small><span>Действующие лица и топография Неаполя</span></a>
  </nav>
</main>`
  },
  {
    slug: "characters",
    file: "characters.html",
    isHome: false,
    title: "Действующие лица и топография Неаполя — Собака на сене — Лопе де Вега",
    dataTitle: "Действующие лица и места Неаполя",
    navCurrent: "characters.html",
    bodyHtml: `
<main class="reader geroi">
  <article class="ch">
    <p class="where"><a href="index.html">Собака на сене</a> · Справочный аппарат · Герои и места</p>
    <h1>Действующие лица и топография Неаполя</h1>
    <p class="sub">Аннотированный словарь всех персонажей комедии, сословная иерархия двора Бельфлор и места действия</p>
    <div class="ch-actions">
      <button type="button" id="bm">Поставить закладку</button>
    </div>

    <div class="text">
      <h2>Господа и знатные женихи</h2>
      <ul class="cards">
        <li id="diana">
          <div class="card-head">
            <h3>Диана, графиня де Бельфлор (Diana, condesa de Belflor)</h3>
            <span class="role-badge">Главная героиня · Дама (Dama)</span>
          </div>
          <p>Молодая, богатая и гордая неаполитанская вдова (или наследница графского майората Бельфлор), стойко отвергающая сватовство знатнейших грандов. Узнав о ночном свидании своего секретаря Теодоро с камеристкой Марселой, воспламеняется любовью, рождённой из женской зависти. На протяжении всей пьесы мечется между кастовым понятием чести (<em>el honor</em>) и страстью, за что получает от Теодоро прозвище «собаки садовника» (собаки на сене). В финале ставит душевное благородство Теодоро выше родословных грамот.</p>
          <div class="char-quote">«Любовь проснулась в заговоре с завистью… Ах, если б не была я выше чином!»</div>
        </li>
        <li id="ricardo">
          <div class="card-head">
            <h3>Маркиз Рикардо (El marqués Ricardo)</h3>
            <span class="role-badge">Знатный жених · Соперник</span>
          </div>
          <p>Вельможа Неаполя, самодовольный и высокомерный претендент на руку Дианы. Считает любовь графини законной принадлежностью своего титула и богатства. Потерпев неудачу в сватовстве и узнав о милостях Дианы к секретарю, решается на подлое преступление — нанимает мнимого браво Тристана для тайного убийства Теодоро.</p>
        </li>
        <li id="federico">
          <div class="card-head">
            <h3>Граф Федерико (El conde Federico)</h3>
            <span class="role-badge">Двоюродный брат Дианы · Жених</span>
          </div>
          <p>Кузен графини де Бельфлор, также добивающийся её руки ради сохранения титула и земель внутри рода. Оскорблённый возвышением безродного секретаря, вступает в сговор с прежним соперником Рикардо, чтобы убрать Теодоро с дороги.</p>
        </li>
        <li id="ludovico">
          <div class="card-head">
            <h3>Граф Лудовико (El conde Ludovico)</h3>
            <span class="role-badge">Старый вельможа · Отец</span>
          </div>
          <p>Почтенный и богатый неаполитанский старец, двадцать лет назад потерявший единственного сына Теодорико, захваченного корсарами на пути к Мальте. С трогательной доверчивостью принимает выдумку Тристана за чудо небес и усыновляет Теодоро, даруя ему графское имя и состояние.</p>
        </li>
      </ul>

      <h2>Приближённые и слуги дворца Бельфлор</h2>
      <ul class="cards">
        <li id="teodoro">
          <div class="card-head">
            <h3>Теодоро (Teodoro)</h3>
            <span class="role-badge">Секретарь графини · Галан (Galán)</span>
          </div>
          <p>Умный, образованный и статный юноша испанского происхождения, служащий личным секретарём Дианы. В начале комедии искренне увлечён камеристкой Марселой, но, разгадав намёки графини, поддаётся честолюбивому порыву («полёту Икара»). Несмотря на временное малодушие по отношению к Марселе, в решающий миг проявляет высшую рыцарскую честность: отказывается обманывать Диану мнимым графским титулом и открывает ей правду.</p>
          <div class="char-quote">«Ведь вы точь-в-точь садовничья собака: сама не ест и людям не даёт!»</div>
        </li>
        <li id="tristan">
          <div class="card-head">
            <h3>Тристан (Tristán)</h3>
            <span class="role-badge">Лакей Теодоро · Грасьосо (Gracioso)</span>
          </div>
          <p>Подлинный двигатель комической интриги и одно из ярчайших воплощений амплуа <em>грасьосо</em> в испанском театре. Бывший солдат и острослов, он одинаково искусен в житейской философии, сводничестве и плутовском маскараде: сбивает со следа погоню, мирит поссорившихся влюблённых, выманивает четыреста эскудо у наёмников-вельмож и в армянском кафтане разыгрывает перед графом Лудовико греческого купца из Константинополя. В финале женится на Доротее.</p>
        </li>
        <li id="marcela">
          <div class="card-head">
            <h3>Марсела (Marcela)</h3>
            <span class="role-badge">Камеристка Дианы · Вторая дама</span>
          </div>
          <p>Молодая придворная девушка графини, пылко и преданно любящая Теодоро. Становится безвинной жертвой маятника страстей между графиней и секретарём: дважды отвергнутая Теодоро и запертая под замок ревнивой госпожой, она находит утешение и достойную партию в браке с Фабьо.</p>
        </li>
        <li id="anarda">
          <div class="card-head">
            <h3>Анарда и Доротея (Anarda, Dorotea)</h3>
            <span class="role-badge">Камеристки графини</span>
          </div>
          <p><strong>Анарда</strong> — тайно влюблённая в Теодоро и потому ревнивая к Марселе камеристка, охотно подслушивающая вместе с графиней и разжигающая её гнев. <strong>Доротея</strong> — рассудительная и приветливая подруга Марселы, в финале становящаяся невестой находчивого Тристана.</p>
        </li>
        <li id="fabio">
          <div class="card-head">
            <h3>Фабьо и мажордом Оттавьо (Fabio, Octavio)</h3>
            <span class="role-badge">Слуги дома Бельфлор</span>
          </div>
          <p><strong>Фабьо</strong> — лакей дворца, влюблённый в Марселу; в первом действии приносит графине старую шляпу вместо улики, а во втором — доносит женихам о пощёчине и двух тысячах эскудо. В финале получает руку Марселы. <strong>Оттавьо</strong> — пожилой и степенный дворецкий (мажордом) графини, хранитель казны и старинного уклада дома.</p>
        </li>
      </ul>

      <h2>Топография комедии: испанский Неаполь XVII века</h2>
      <ul class="cards">
        <li>
          <div class="card-head">
            <h3>Неаполь (Nápoles) и дворец Бельфлор</h3>
            <span class="role-badge">Место действия</span>
          </div>
          <p>В начале XVII века Неаполитанское королевство находилось под властью испанской короны и управлялось испанским вице-королём. Для мадридской публики Лопе де Вега Неаполь был городом пышных ренессансных палаццо, морских галер, средиземноморской торговли с Левантом и свободных куртуазных нравов, где испанский кодекс чести (<em>el pundonor</em>) сталкивался с итальянской живостью страстей.</p>
        </li>
        <li>
          <div class="card-head">
            <h3>Парадная лестница с люстрой и сад дворца</h3>
            <span class="role-badge">Сценическое пространство</span>
          </div>
          <p>Внутренняя география дворца Бельфлор имеет строгий символический смысл: ночная лестница с погашенной лампой — зона тайного нарушения границ; кабинет с конторкой и подушкой — место сословного подчинения секретаря госпоже; крытая галерея с портьерами — пространство подслушиваний и дипломатических писем-сонетов.</p>
        </li>
        <li>
          <div class="card-head">
            <h3>Мальта, Константинополь и морской путь в Испанию</h3>
            <span class="role-badge">Средиземноморский горизонт</span>
          </div>
          <p>Реальные приметы Средиземноморья эпохи Сервантеса и Лопе де Вега: остров Мальта — оплот рыцарей-иоаннитов в войне с османским флотом и берберийскими пиратами; именно поэтому рассказ Тристана о пленении мальчика по пути на Мальту и выкупе его армянским купцом в Константинополе звучит для неаполитанцев абсолютно правдоподобно.</p>
        </li>
      </ul>
      <p class="hint">Все имена и реалии сверены с мадридским первоизданием 1618 года (<em>Docena parte de las Comedias de Lope de Vega Carpio</em>) и классическим русским переводом М. Л. Лозинского.</p>
    </div>
  </article>

  <nav class="pager" aria-label="Следующая и предыдущая страницы">
    <a class="prev" href="anthology.html" rel="prev"><small>← Поэтическая антология</small><span>Сонеты и стихотворные вершины</span></a>
    <a class="next" href="commentary.html" rel="next"><small>Исследование →</small><span>О комедии: пословица, поэтика и сценическая судьба</span></a>
  </nav>
</main>`
  },
  {
    slug: "commentary",
    file: "commentary.html",
    isHome: false,
    title: "О комедии: пословица, поэтика Золотого века и сценическая судьба — Собака на сене — Лопе де Вега",
    dataTitle: "О комедии: история текста, поэтика и сцена",
    navCurrent: "commentary.html",
    bodyHtml: `
<main class="reader">
  <article class="ch">
    <p class="where"><a href="index.html">Собака на сене</a> · Историко-литературный комментарий</p>
    <h1>О комедии: пословица, поэтика Золотого века и сценическая судьба</h1>
    <p class="sub">Паремия о собаке садовника, реформа театра Лопе де Вега, конфликт чести и страсти и перевод Михаила Лозинского</p>
    <div class="ch-actions">
      <button type="button" id="bm">Поставить закладку</button>
    </div>

    <blockquote class="qblock">
      <p class="sense">«Дела любви — все таковы: пока предмет доступен, мы холодны; едва ж его коснулся кто другой — как в сердце вспыхивает пламень ревности».</p>
      <footer>Овидий и Лопе де Вега о механике ревнивого желания</footer>
    </blockquote>

    <div class="text">
      <h2 class="section-heading">1. История создания и испанская пословица</h2>
      <p>Комедия «Собака на сене» (исп. <em>El perro del hortelano</em>) была написана Феликсом Лопе де Вега и Карпьо (1562–1635) около 1613 года, в пору наивысшего расцвета его драматургического гения, и впервые увидела свет в Мадриде в 1618 году в составе «Одиннадцатой части комедий Лопе де Вега» (<em>Oncena parte de las comedias</em>). Из полутора тысяч пьес, созданных «Чудом природы» (как окрестил драматурга Сервантес), эта неаполитанская комедия по праву считается одной из самых совершенных по композиции и психологической тонкости.</p>
      <p>В заглавие вынесена старинная кастильская народная поговорка, зафиксированная уже в знаменитом «Словаре пословиц и присловий» Гонсало Корреаса (1627): <em>«El perro del hortelano, que ni come las berenjenas ni las deja comer»</em> — «Собака огородника (или садовника), которая ни сама не ест баклажанов (капусты), ни другим есть не даёт». Восходящая ещё к античным басням Эзопа притча обрёлa в русском языке точное идиоматическое соответствие — «собака на сене: сама не ест и другим не даёт».</p>

      <h2 class="section-heading">2. Конфликт чести (El Honor) и природы (El Amor)</h2>
      <p>Для зрителя испанского Золотого века колебания графини Дианы де Бельфлор отнюдь не были пустым женским капризом. В сословном обществе Габсбургской Испании понятие родовой чести (<em>honor</em> и <em>decoro</em>) воспринималось как нерушимый общественный закон: графиня, вышедшая замуж за собственного слугу-секретаря, подвергала гражданской смерти весь свой род и лишалась уважения света.</p>
      <p>Гениальность Лопе де Вега состоит в том, как он разрешает этот неразрешимый конфликт. С одной стороны, хитроумный маскарад Тристана с усыновлением Теодоро старым графом Лудовико спасает внешние приличия (<em>el qué dirán</em> — мнение толпы). С другой стороны, в сокровенной сцене объяснения Теодоро с Дианой драматург утверждает ренессансную гуманистическую идею: подлинное дворянство определяется не пергаментом родословной, а честностью и величием человеческого духа.</p>

      <h2 class="section-heading">3. «Новое искусство сочинять комедии» и полиметрия</h2>
      <p>В 1609 году Лопе де Вега опубликовал стихотворный трактат «Новое искусство сочинять комедии в наше время» (<em>Arte nuevo de hacer comedias en este tiempo</em>), в котором обосновал реформу европейского театра: отказ от схоластических «трёх единств», смешение высокого и комического, стремительность трёхактной композиции (завязка в первом акте, плетение интриги во втором и развязка лишь в последних сценах третьего акта) и гибкую систему стихотворных размеров.</p>
      <p>В «Собаке на сене» эта система работает с музыкальной точностью: лукавые пикировки в редондильях сменяются величественными сонетами (всего их в пьесе девять — рекордное число для комедий Лопе де Вега!), позволяющими услышать внутренний голос каждого героя.</p>

      <h2 class="section-heading">4. Перевод М. Л. Лозинского и сценическая легенда в России</h2>
      <p>На русский язык комедию переводили неоднократно уже в XIX столетии (П. И. Вейнберг, Н. М. Пятницкий), однако каноническим и непревзойдённым стал поэтический перевод выдающегося мастера русской школы художественного перевода Михаила Леонидовича Лозинского (1886–1955), выполненный в конце 1930-х годов. Лозинскому удалось сохранить искромётную лёгкость испанского диалога, афористическую чеканность сонетов и барочную игру смыслов.</p>
      <p>Именно в переводе М. Л. Лозинского «Собака на сене» обошла сотни театральных сцен и легла в основу знаменитой двухсерийной музыкальной кинокомедии режиссёра Яна Фрида (киностудия «Ленфильм», 1977) с музыкой Геннадия Гладкова и блистательным актёрским ансамблем — Маргаритой Тереховой (Диана), Михаилом Боярским (Теодоро), Арменом Джигарханяном (Тристан), Еленой Прокловой (Марсела), Николаем Караченцовым (маркиз Рикардо) и Эрнстом Романовым (граф Лудовико).</p>
    </div>

    <section class="persons">
      <h2>Навигация по изданию</h2>
      <div class="tags">
        <a href="index.html">К оглавлению издания</a>
        <a href="act-1.html">Читать с первого действия</a>
        <a href="anthology.html">Сонеты с испанским оригиналом</a>
        <a href="characters.html">Словарь действующих лиц</a>
      </div>
    </section>
  </article>

  <nav class="pager" aria-label="Следующая и предыдущая страницы">
    <a class="prev" href="characters.html" rel="prev"><small>← Справочник</small><span>Действующие лица и топография Неаполя</span></a>
    <a class="next" href="index.html" rel="next"><small>На главную →</small><span>Вернуться к оглавлению издания</span></a>
  </nav>
</main>`
  }
];
