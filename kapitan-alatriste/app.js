/* Капитан Алатристе — общий скрипт читальни: оформление, настройки чтения, закладки, прогресс */
(function () {
  'use strict';

  /* ================= ДАННЫЕ ================= */
  var CHAPTERS = [
    { slug: 'taverna', n: 'I', title: 'Таверна «У турка»', min: 5,
      lead: 'Иньиго Бальбоа вспоминает, как попал к капитану, чем тот живёт, кто собирается в таверне на улице Толедо — и какое предложение однажды принесли Алатристе.' },
    { slug: 'maski', n: 'II', title: 'Люди в масках', min: 4,
      lead: 'Тёмный дом на окраине, два человека с закрытыми лицами и заказ, в котором с каждой минутой всё меньше ясности: припугнуть или убить?' },
    { slug: 'dama', n: 'III', title: 'Маленькая дама', min: 4,
      lead: 'Будни таверны и первое чудо в жизни Иньиго: карета, в окне которой — светловолосая девочка с глазами цвета неба.' },
    { slug: 'zasada', n: 'IV', title: 'Засада', min: 4,
      lead: 'Ночь, глухая улица, два путника и два клинка. Всё идёт по плану — пока один из англичан не просит пощады не для себя.' },
    { slug: 'anglichane', n: 'V', title: 'Англичане', min: 5,
      lead: 'Алатристе возвращается на место схватки и узнаёт, кого едва не убил. Ставки оказываются выше, чем он мог вообразить.' },
    { slug: 'vragi', n: 'VI', title: 'Искусство наживать врагов', min: 4,
      lead: 'Город гудит от новости о приезде наследника английского престола, а капитан считает тех, кто теперь жаждет его крови.' },
    { slug: 'prado', n: 'VII', title: 'Улица Прадо', min: 4,
      lead: 'Праздничный парад карет, голубая лента инфанты — и альгвасилы на пороге: капитана зовут на разговор, от которого не откажешься.' },
    { slug: 'priyut', n: 'VIII', title: 'Приют духов', min: 5,
      lead: 'Допрос в полуразрушенном доме, угроза от человека в чёрно-белой рясе — и ночная засада на выходе.' },
    { slug: 'san-felipe', n: 'IX', title: 'Ступени Сан-Фелипе', min: 4,
      lead: 'Столичные сплетни, поэты и всезнайки на церковных ступенях — и две пары глаз, неотрывно следящих за капитаном.' },
    { slug: 'teatr', n: 'X', title: 'Театр «Принсипе»', min: 5,
      lead: 'Премьера Лопе де Веги, шумный партер и драка, в которой на стороне Алатристе внезапно оказываются самые неожиданные союзники.' },
    { slug: 'pechat', n: 'XI', title: 'Печать и письмо', min: 5,
      lead: 'Ночь в тюрьме, утро в королевском дворце — и разговор, в котором выясняется, чьи руки на самом деле дёргали за ниточки.' },
    { slug: 'epilog', n: 'Э', title: 'Слово Малатесты', min: 5, kind: 'epilogue',
      lead: 'Под дождём у ворот Алькасара Иньиго слышит послание, адресованное капитану. Счёт не закрыт. И — приложение с «перлами поэзии».' }
  ];

  var NAV = [
    { href: 'index.html', label: 'Оглавление' },
    { href: 'personazhi.html', label: 'Герои' },
    { href: 'o-knige.html', label: 'О романе' },
    { href: 'slovar.html', label: 'Словарь и места' },
    { href: 'zakladki.html', label: 'Закладки' }
  ];

  var S = { type: 'info', slug: '', ci: -1 };

  /* ================= ХРАНИЛИЩЕ ================= */
  var LS = {
    get: function (k, d) {
      try { var v = localStorage.getItem('alatriste:' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; }
    },
    set: function (k, v) {
      try { localStorage.setItem('alatriste:' + k, JSON.stringify(v)); } catch (e) { /* ignore */ }
    }
  };

  var DEFAULTS = { theme: 'paper', size: 19, font: 'serif', width: 'normal', lh: 'normal' };
  var saved = LS.get('prefs', null);
  var prefs = Object.assign({}, DEFAULTS, saved || {});
  if (!saved && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) prefs.theme = 'night';

  function applyPrefs() {
    var r = document.documentElement;
    r.setAttribute('data-theme', prefs.theme);
    r.setAttribute('data-font', prefs.font);
    r.setAttribute('data-width', prefs.width);
    r.setAttribute('data-lh', prefs.lh);
    r.style.setProperty('--fs', Math.max(15, Math.min(30, +prefs.size || 19)) + 'px');
  }
  function savePrefs() { LS.set('prefs', prefs); applyPrefs(); }
  applyPrefs();

  /* ================= СТИЛИ ================= */
  var CSS = [
    ':root{--ui:system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;--head:"Playfair Display","PT Serif",Georgia,"Times New Roman",serif;--read:"PT Serif",Georgia,"Times New Roman",serif;--fs:19px;--lh:1.75;--measure:680px;',
    '--bg:#f6f0e3;--bg2:#eee4cf;--card:#fbf7ed;--ink:#2b2117;--muted:#6e6150;--line:#dccfb3;--accent:#8a2a20;--on-accent:#fff;--gold:#b0832c;--ok:#3c7d4b;--shadow:0 10px 32px rgba(70,45,10,.13);',
    '--sky-a:#26314f;--sky-b:#d48d57;--moon:#f6e7b8;--far:#3b3652;--mid:#2c2539;--near:#1b1626;--figure:#0d0a11;--glow:#ffcf6e}',
    'html[data-theme=sepia]{--bg:#eadcbc;--bg2:#e0cfa5;--card:#f2e6c9;--ink:#3a2a16;--muted:#6d5835;--line:#cdb88a;--accent:#7a2f14;--gold:#9a6e1c;--sky-a:#3a2c3c;--sky-b:#c9803f}',
    'html[data-theme=night]{color-scheme:dark;--bg:#13100d;--bg2:#1a1612;--card:#1f1a15;--ink:#e6dcc6;--muted:#a69884;--line:#372e25;--accent:#e08a5c;--on-accent:#1a0f08;--gold:#d9a94a;--ok:#6fbf84;--shadow:0 10px 32px rgba(0,0,0,.55);--sky-a:#090c18;--sky-b:#52303a;--far:#241f35;--mid:#1b1626;--near:#110d19}',
    'html[data-font=sans]{--read:"Inter",system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif}',
    'html[data-width=narrow]{--measure:540px}html[data-width=wide]{--measure:830px}',
    'html[data-lh=tight]{--lh:1.55}html[data-lh=loose]{--lh:2}',
    '*{box-sizing:border-box}',
    'body{margin:0;background:var(--bg);color:var(--ink);font:400 16px/1.55 var(--ui);min-height:100vh;display:flex;flex-direction:column;transition:background .25s,color .25s;-webkit-text-size-adjust:100%}',
    'main{flex:1}a{color:var(--accent)}img,svg{max-width:100%}',
    'svg.i{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;flex:none}',
    /* верхняя панель */
    '.topbar{position:sticky;top:0;z-index:50;background:var(--bg);background:color-mix(in srgb,var(--bg) 90%,transparent);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);border-bottom:1px solid var(--line)}',
    '.tb-in{display:flex;align-items:center;gap:6px;width:min(1180px,calc(100% - 20px));margin:0 auto;height:56px}',
    '.brand{display:flex;align-items:center;gap:9px;text-decoration:none;color:var(--ink);font:700 17px var(--head);white-space:nowrap;padding:0 6px}',
    '.brand svg{color:var(--accent)}',
    '.tb-ctx{flex:1;text-align:center;color:var(--muted);font-size:13.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}',
    '.tb-act{display:flex;gap:2px;margin-left:auto}',
    '.ib{width:42px;height:42px;display:inline-grid;place-items:center;border:0;background:transparent;color:var(--ink);border-radius:12px;cursor:pointer;font:700 16px var(--head)}',
    '.ib:hover,.ib.on{background:var(--bg2)}.ib.on svg{fill:var(--accent);stroke:var(--accent)}',
    '.progress{height:3px}.progress i{display:block;height:100%;width:0;background:linear-gradient(90deg,var(--gold),var(--accent));transition:width .1s}',
    '@media(max-width:620px){.brand span{display:none}}',
    /* панель настроек */
    '.panel{position:fixed;z-index:60;top:62px;right:max(10px,calc((100vw - 1180px)/2));width:min(350px,calc(100vw - 20px));background:var(--card);border:1px solid var(--line);border-radius:18px;box-shadow:var(--shadow);padding:16px 16px 12px;display:none}',
    '.panel.open{display:block}',
    '@media(max-width:600px){.panel{top:auto;bottom:0;left:0;right:0;width:100%;border-radius:22px 22px 0 0;padding-bottom:20px}}',
    '.pn-h{font:700 17px var(--head);margin:0 0 10px;display:flex;justify-content:space-between;align-items:center}',
    '.pn-row{display:grid;grid-template-columns:74px 1fr;gap:10px;align-items:center;margin:10px 0}',
    '.pn-l{font-size:13px;color:var(--muted)}',
    '.seg{display:flex;gap:6px;flex-wrap:wrap}',
    '.seg button,.sbtn{flex:1;min-width:0;padding:8px 6px;border:1px solid var(--line);background:var(--bg);color:var(--ink);border-radius:10px;cursor:pointer;font:500 13px var(--ui)}',
    '.seg button.on{border-color:var(--accent);background:var(--accent);color:var(--on-accent)}',
    '.seg .sw{flex:none;width:46px;height:34px;border-radius:10px;position:relative;font-size:0}',
    '.sw.paper{background:#f6f0e3}.sw.sepia{background:#e6d5ae}.sw.night{background:#17130f}',
    '.seg .sw.on{outline:2px solid var(--accent);outline-offset:2px;background-clip:padding-box;border-color:var(--line)}',
    '.sw.paper.on{background:#f6f0e3}.sw.sepia.on{background:#e6d5ae}.sw.night.on{background:#17130f}',
    '.sw::after{content:"Аа";position:absolute;inset:0;display:grid;place-items:center;font:700 14px var(--head)}',
    '.sw.paper::after{color:#2b2117}.sw.sepia::after{color:#3a2a16}.sw.night::after{color:#e6dcc6}',
    '.size{display:flex;align-items:center;gap:8px}.size input{flex:1;accent-color:var(--accent);min-width:0}',
    '.size button{width:36px;height:34px;border:1px solid var(--line);background:var(--bg);color:var(--ink);border-radius:10px;cursor:pointer;font:700 13px var(--head)}',
    '.pn-hint{font-size:12.5px;color:var(--muted);margin:12px 0 0;line-height:1.5}',
    '.pn-reset{margin-top:6px;background:none;border:0;color:var(--accent);cursor:pointer;font:600 13px var(--ui);padding:4px 0;text-decoration:underline}',
    /* шторка с оглавлением */
    '.scrim{position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:70;opacity:0;pointer-events:none;transition:opacity .25s}.scrim.open{opacity:1;pointer-events:auto}',
    '.drawer{position:fixed;z-index:80;top:0;bottom:0;left:0;width:min(390px,90vw);background:var(--card);transform:translateX(-104%);transition:transform .28s;display:flex;flex-direction:column;box-shadow:var(--shadow)}.drawer.open{transform:none}',
    '.dr-top{display:flex;justify-content:space-between;align-items:center;padding:12px 12px 8px 18px;border-bottom:1px solid var(--line);font:700 18px var(--head)}',
    '.dr-body{overflow:auto;padding:8px 10px 24px;flex:1}',
    '.dr-h{font:600 11.5px var(--ui);letter-spacing:.14em;text-transform:uppercase;color:var(--muted);margin:16px 10px 6px}',
    '.dr-l{list-style:none;margin:0;padding:0}.dr-l a{display:grid;grid-template-columns:38px 1fr auto;gap:8px;align-items:center;padding:10px;border-radius:12px;text-decoration:none;color:var(--ink);font-size:15px}',
    '.dr-l a:hover{background:var(--bg2)}.dr-l a.cur{background:var(--bg2);box-shadow:inset 3px 0 0 var(--accent)}',
    '.dr-l .n{font:700 15px var(--head);color:var(--accent);text-align:center}.dr-l .s{font-size:12px;color:var(--muted)}.dr-l .s.ok{color:var(--ok)}',
    '.dr-l.plain a{grid-template-columns:1fr}',
    /* уведомления */
    '.toast{position:fixed;z-index:90;left:50%;bottom:22px;transform:translate(-50%,24px);opacity:0;background:var(--ink);color:var(--bg);padding:12px 16px;border-radius:14px;box-shadow:var(--shadow);display:flex;gap:16px;align-items:center;font-size:14.5px;max-width:calc(100vw - 20px);transition:opacity .3s,transform .3s;pointer-events:none}',
    '.toast.show{opacity:1;transform:translate(-50%,0);pointer-events:auto}',
    '.toast button{background:none;border:0;color:var(--gold);font:700 14.5px var(--ui);cursor:pointer;text-decoration:underline;padding:0;white-space:nowrap}',
    '.totop{position:fixed;z-index:40;right:16px;bottom:18px;width:44px;height:44px;border-radius:50%;border:1px solid var(--line);background:var(--card);color:var(--ink);box-shadow:var(--shadow);cursor:pointer;display:grid;place-items:center;opacity:0;pointer-events:none;transition:opacity .25s}',
    '.totop.show{opacity:1;pointer-events:auto}',
    /* герой главы и страниц */
    '.c-hero{position:relative;overflow:hidden;padding:56px 0 36px;border-bottom:1px solid var(--line);background:radial-gradient(1000px 320px at 50% -60px,var(--bg2),transparent)}',
    '.c-hero .in{position:relative;width:min(820px,calc(100% - 40px));margin:0 auto;text-align:center}',
    '.c-num{position:absolute;left:50%;top:-42px;transform:translateX(-50%);font:900 200px/1 var(--head);color:transparent;-webkit-text-stroke:1.5px var(--gold);opacity:.3;pointer-events:none;white-space:nowrap;user-select:none}',
    '.kicker{position:relative;margin:0;font:600 12.5px var(--ui);letter-spacing:.2em;text-transform:uppercase;color:var(--accent)}',
    '.c-hero h1{position:relative;font:800 clamp(32px,6.2vw,56px)/1.1 var(--head);margin:.3em 0 .4em;letter-spacing:-.01em}',
    '.c-lead{position:relative;font:italic 400 19px/1.65 "PT Serif",Georgia,serif;color:var(--muted);max-width:660px;margin:0 auto}',
    '.c-meta{position:relative;color:var(--muted);font-size:13.5px;margin-top:20px;display:flex;gap:6px 18px;justify-content:center;flex-wrap:wrap}',
    /* читаемый текст */
    '.reader{width:min(var(--measure),calc(100% - 40px));margin:0 auto;padding:10px 0 30px;font-family:var(--read);font-size:var(--fs);line-height:var(--lh);overflow-wrap:break-word}',
    '.reader p{margin:0 0 1.05em;text-wrap:pretty}',
    '.reader h2{font:700 1.45em/1.25 var(--head);margin:1.9em 0 .7em}',
    '.reader h2::after{content:"";display:block;width:54px;height:2px;background:var(--gold);margin-top:.5em}',
    '.reader>h2:first-child,.reader>.warn+h2{margin-top:.8em}',
    '.reader h3{font:700 1.15em/1.3 var(--head);margin:1.5em 0 .4em}',
    '.reader>h2:first-child+p::first-letter,.reader>.warn+h2+p::first-letter{font-family:var(--head);float:left;font-size:3.5em;line-height:.82;padding:.07em .1em 0 0;color:var(--accent);font-weight:700}',
    '.reader p[id]{scroll-margin-top:84px;border-radius:4px}',
    '.reader p.marked{box-shadow:-14px 0 0 -11px var(--gold);background:linear-gradient(90deg,color-mix(in srgb,var(--gold) 14%,transparent),transparent 70%)}',
    '@keyframes flash{from{background-color:color-mix(in srgb,var(--gold) 45%,transparent)}to{background-color:transparent}}.reader p.flash{animation:flash 2.2s ease-out}',
    '.reader ul,.reader ol{padding-left:1.3em;margin:0 0 1.1em}.reader li{margin:.3em 0}',
    '.reader blockquote{margin:1.4em 0;padding:.2em 0 .2em 1.1em;border-left:3px solid var(--gold);color:var(--muted);font-style:italic}',
    '.callout{margin:1.7em 0;padding:1em 1.2em 1em 1.3em;border-radius:14px;background:var(--card);border:1px solid var(--line);border-left:4px solid var(--accent);font-size:.93em;line-height:1.65}',
    '.callout.epoch{border-left-color:var(--gold)}',
    '.callout .t{display:block;font:700 11.5px/1 var(--ui);letter-spacing:.14em;text-transform:uppercase;color:var(--accent);margin-bottom:.8em}.callout.epoch .t{color:var(--gold)}',
    '.callout p:last-child{margin-bottom:0}',
    '.cast{list-style:none;padding:0!important;margin:0 0 1.2em;display:grid;gap:10px}',
    '.reader .cast li{margin:0;padding:12px 15px;background:var(--card);border:1px solid var(--line);border-radius:12px;font:400 14.5px/1.55 var(--ui)}',
    '.cast strong{display:block;font:700 1.12em var(--head);margin-bottom:2px}',
    '.warn{font:400 13.5px/1.55 var(--ui);color:var(--muted);border:1px dashed var(--line);border-radius:12px;padding:10px 14px;margin:0 0 1.4em}',
    /* навигация между главами */
    '.pager{width:min(max(var(--measure),640px),calc(100% - 40px));margin:18px auto 6px;display:grid;grid-template-columns:1fr 1fr;gap:14px}',
    '@media(max-width:560px){.pager{grid-template-columns:1fr}}',
    '.pg{display:block;padding:16px 18px;border:1px solid var(--line);background:var(--card);border-radius:16px;text-decoration:none;color:var(--ink);transition:transform .2s,border-color .2s,box-shadow .2s}',
    '.pg:hover{transform:translateY(-2px);border-color:var(--accent);box-shadow:var(--shadow)}',
    '.pg small{display:block;color:var(--muted);font-size:12px;letter-spacing:.08em;text-transform:uppercase;margin-bottom:5px}.pg b{font:700 18px/1.3 var(--head)}.pg.next{text-align:right}',
    '.end-links{text-align:center;margin:10px 0 0;font-size:14px}.end-links a{margin:0 10px}',
    /* главная */
    '.home-hero{width:min(1120px,calc(100% - 40px));margin:0 auto;padding:46px 0 22px;display:grid;grid-template-columns:1.08fr .92fr;gap:40px;align-items:center}',
    '@media(max-width:860px){.home-hero{grid-template-columns:1fr;gap:26px;padding-top:28px}}',
    '.home-hero h1{font:900 clamp(40px,7vw,74px)/1 var(--head);margin:.18em 0 .3em;letter-spacing:-.015em}',
    '.home-hero .author{font:600 12.5px var(--ui);letter-spacing:.2em;text-transform:uppercase;color:var(--accent)}',
    '.home-hero .desc{font-size:17.5px;line-height:1.7;color:var(--muted);margin:0}',
    '.tagline{border-left:3px solid var(--gold);padding:4px 0 4px 16px;margin:22px 0;font:italic 400 20px/1.55 "PT Serif",Georgia,serif}',
    '.cta{display:flex;flex-wrap:wrap;gap:10px;margin-top:22px}',
    '.btn{display:inline-flex;align-items:center;gap:8px;padding:12px 22px;border-radius:999px;font:600 15px var(--ui);text-decoration:none;border:1px solid var(--line);color:var(--ink);background:var(--card);cursor:pointer;transition:transform .15s,box-shadow .15s}',
    '.btn:hover{transform:translateY(-1px);box-shadow:var(--shadow)}.btn.primary{background:var(--accent);border-color:var(--accent);color:var(--on-accent)}',
    '.stats{display:flex;flex-wrap:wrap;gap:8px;margin-top:22px}.stat{padding:8px 13px;border:1px solid var(--line);border-radius:12px;background:var(--card);font-size:13px;color:var(--muted)}.stat b{color:var(--ink)}',
    '.cover{border-radius:24px;overflow:hidden;border:1px solid var(--line);box-shadow:var(--shadow);background:var(--near)}.cover svg{display:block;width:100%;height:auto}',
    '.sec{width:min(1120px,calc(100% - 40px));margin:34px auto}',
    '.sec>h2,.sec-h{font:800 clamp(24px,4vw,32px)/1.2 var(--head);margin:0 0 6px}',
    '.sub{color:var(--muted);margin:0 0 18px;font-size:15.5px}',
    '.tools{display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between;margin:0 0 18px}',
    '.filter{width:100%;max-width:380px;padding:11px 14px;border:1px solid var(--line);border-radius:12px;background:var(--card);color:var(--ink);font:inherit;font-size:15px}',
    '.overall{font-size:14px;color:var(--muted)}.overall b{color:var(--ink)}',
    '.grp{font:700 13px var(--ui);letter-spacing:.14em;text-transform:uppercase;color:var(--gold);margin:26px 0 12px}',
    '.toc{list-style:none;margin:0;padding:0;display:grid;gap:12px}',
    '.toc-item{display:grid;grid-template-columns:64px 1fr auto;gap:14px;align-items:center;padding:17px 20px;background:var(--card);border:1px solid var(--line);border-radius:16px;text-decoration:none;color:var(--ink);transition:transform .2s,border-color .2s,box-shadow .2s;position:relative;overflow:hidden}',
    '.toc-item:hover{transform:translateY(-2px);border-color:var(--accent);box-shadow:var(--shadow)}',
    '.toc-n{font:800 26px var(--head);color:var(--accent);text-align:center}',
    '.toc-b b{display:block;font:700 19px/1.3 var(--head)}.toc-b span{display:block;color:var(--muted);font-size:14.5px;line-height:1.55;margin-top:5px}',
    '.toc-st{font-size:12.5px;white-space:nowrap;color:var(--muted);text-align:right}.toc-st.ok{color:var(--ok);font-weight:600}',
    '.toc-bar{position:absolute;left:0;bottom:0;height:3px;background:var(--gold)}',
    '@media(max-width:560px){.toc-item{grid-template-columns:44px 1fr;padding:14px}.toc-st{grid-column:2;text-align:left}.toc-n{font-size:21px}}',
    '.empty{padding:24px;text-align:center;color:var(--muted);border:1px dashed var(--line);border-radius:14px}',
    '.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:14px}',
    '.card{display:block;padding:20px;border:1px solid var(--line);border-radius:18px;background:var(--card);text-decoration:none;color:var(--ink);transition:transform .2s,border-color .2s}',
    '.card:hover{transform:translateY(-2px);border-color:var(--accent)}.card h3{font:700 19px var(--head);margin:0 0 6px}.card p{margin:0;color:var(--muted);font-size:14.5px;line-height:1.55}',
    /* справочные страницы */
    '.char-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(310px,1fr));gap:16px;margin-bottom:10px}',
    '.char{padding:20px;border:1px solid var(--line);border-radius:18px;background:var(--card)}',
    '.char h3{font:700 20px/1.25 var(--head);margin:0}.char .role{color:var(--accent);font-size:12px;text-transform:uppercase;letter-spacing:.1em;margin:5px 0 10px;font-weight:600}',
    '.char p{margin:0 0 10px;font-size:15px;line-height:1.62}',
    '.tags{display:flex;flex-wrap:wrap;gap:6px;margin-top:4px}.tags a,.tags span{font-size:12px;padding:3px 9px;border-radius:999px;border:1px solid var(--line);text-decoration:none;color:var(--muted);background:var(--bg)}',
    '.tags a:hover{border-color:var(--accent);color:var(--accent)}.tags .real{color:var(--gold);border-color:var(--gold)}',
    '.gl{display:grid;grid-template-columns:minmax(150px,230px) 1fr;gap:6px 26px;margin:0 0 10px}',
    '.gl dt{font:700 17px/1.4 var(--head);padding-top:12px;border-top:1px solid var(--line)}.gl dd{margin:0;padding:12px 0 6px;border-top:1px solid var(--line);font-size:15.5px;line-height:1.65;color:var(--ink)}',
    '@media(max-width:620px){.gl{grid-template-columns:1fr}.gl dd{border-top:0;padding-top:0}}',
    '.bm{display:grid;grid-template-columns:1fr auto;gap:12px;padding:16px 18px;border:1px solid var(--line);background:var(--card);border-radius:14px;align-items:center;margin-bottom:10px}',
    '.bm a{text-decoration:none;color:var(--ink);display:block}.bm b{font:700 17px var(--head)}.bm q{display:block;font:italic 15px/1.55 "PT Serif",Georgia,serif;color:var(--muted);margin-top:5px;quotes:none}',
    '.bm small{color:var(--muted);font-size:12px}.del{border:1px solid var(--line);background:var(--bg);color:var(--ink);border-radius:10px;padding:8px 12px;cursor:pointer;font:500 13px var(--ui)}.del:hover{border-color:var(--accent);color:var(--accent)}',
    '.pr-row{display:grid;grid-template-columns:44px 1fr 90px;gap:12px;align-items:center;padding:10px 4px;border-bottom:1px solid var(--line);text-decoration:none;color:var(--ink)}',
    '.pr-row .n{font:700 17px var(--head);color:var(--accent);text-align:center}.pr-row .bar{height:6px;background:var(--bg2);border-radius:6px;overflow:hidden}.pr-row .bar i{display:block;height:100%;background:var(--gold)}.pr-row .s{font-size:12.5px;color:var(--muted);text-align:right}.pr-row .s.ok{color:var(--ok);font-weight:600}',
    '.pr-row .tt{display:block;font-size:15px;margin-bottom:5px}',
    '.row-btns{display:flex;gap:10px;flex-wrap:wrap;margin-top:20px}',
    /* подвал */
    '.foot{margin-top:44px;border-top:1px solid var(--line);background:var(--bg2);padding:30px 0 40px;font-size:14px;color:var(--muted)}',
    '.foot .in{width:min(1120px,calc(100% - 40px));margin:0 auto}.foot p{margin:0 0 10px;line-height:1.65;max-width:820px}.foot b{color:var(--ink);font-family:var(--head)}',
    '.foot nav{display:flex;flex-wrap:wrap;gap:6px 20px;margin:14px 0}.foot nav a{color:var(--ink);text-decoration:none;font-weight:500}.foot nav a:hover{color:var(--accent);text-decoration:underline}',
    '.foot .small{font-size:12.5px}',
    '.noscript{max-width:640px;margin:40px auto;padding:20px;border:1px solid var(--line);border-radius:14px;text-align:center}',
    '@media(prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}',
    '@media print{.topbar,.panel,.drawer,.scrim,.toast,.pager,.foot,.totop,.c-num{display:none!important}body{background:#fff;color:#000}.reader{width:100%;font-size:12pt}.callout,.cast li{border-color:#999;background:#fff}}'
  ].join('\n');

  (function injectHead() {
    var st = document.createElement('style');
    st.id = 'site-css';
    st.textContent = CSS;
    document.head.appendChild(st);
    var pc = document.createElement('link');
    pc.rel = 'preconnect'; pc.href = 'https://fonts.googleapis.com';
    document.head.appendChild(pc);
    var pc2 = document.createElement('link');
    pc2.rel = 'preconnect'; pc2.href = 'https://fonts.gstatic.com'; pc2.crossOrigin = '';
    document.head.appendChild(pc2);
    var f = document.createElement('link');
    f.rel = 'stylesheet';
    f.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=PT+Serif:ital,wght@0,400;0,700;1,400&family=Playfair+Display:wght@500;700;800;900&display=swap';
    document.head.appendChild(f);
  })();

  /* ================= УТИЛИТЫ ================= */
  var I = {
    menu: '<svg class="i" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h10"/></svg>',
    bm: '<svg class="i" viewBox="0 0 24 24"><path d="M6.5 3.5h11v17l-5.5-4-5.5 4z"/></svg>',
    close: '<svg class="i" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    up: '<svg class="i" viewBox="0 0 24 24"><path d="M6 14l6-6 6 6"/></svg>',
    sword: '<svg class="i" viewBox="0 0 24 24"><path d="M20 4L10 14M7.5 11.5l5 5M8.5 15.5L4 20"/></svg>'
  };
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function h(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function idxOf(slug) { for (var i = 0; i < CHAPTERS.length; i++) if (CHAPTERS[i].slug === slug) return i; return -1; }
  function label(i) { var c = CHAPTERS[i]; return c.kind === 'epilogue' ? 'Эпилог' : 'Глава ' + c.n; }
  function novelCount() { return CHAPTERS.filter(function (c) { return !c.kind; }).length; }
  function totalMin() { return CHAPTERS.reduce(function (a, c) { return a + c.min; }, 0); }
  function pct(n) { return Math.round(n * 100); }

  var toastEl, toastTimer, panel, drawer, scrim, barEl, topBtn, bmBtn;

  function toast(msg, actLabel, actFn, ms) {
    toastEl.innerHTML = '<span>' + esc(msg) + '</span>';
    if (actLabel) {
      var b = h('button', '', esc(actLabel));
      b.addEventListener('click', function () { toastEl.classList.remove('show'); if (actFn) actFn(); });
      toastEl.appendChild(b);
    }
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, ms || 3200);
  }

  /* ================= СБОРКА ОБОЛОЧКИ ================= */
  function buildTopbar(ctx, isChapter) {
    var t = h('header', 'topbar');
    t.innerHTML =
      '<div class="tb-in">' +
      '<button class="ib" id="btn-toc" aria-label="Оглавление" title="Оглавление">' + I.menu + '</button>' +
      '<a class="brand" href="index.html">' + I.sword + '<span>Капитан Алатристе</span></a>' +
      '<div class="tb-ctx">' + esc(ctx) + '</div>' +
      '<div class="tb-act">' +
      (isChapter ? '<button class="ib" id="btn-bm" aria-label="Закладка (B)" title="Закладка на текущем абзаце (B)">' + I.bm + '</button>' : '') +
      '<button class="ib" id="btn-set" aria-label="Настройки чтения" title="Настройки чтения">Aa</button>' +
      '</div></div><div class="progress"><i id="bar"></i></div>';
    document.body.insertBefore(t, document.body.firstChild);
    barEl = $('#bar', t);
    bmBtn = $('#btn-bm', t);
  }

  function buildPanel() {
    panel = h('div', 'panel');
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', 'Настройки чтения');
    panel.innerHTML =
      '<div class="pn-h"><span>Настройки чтения</span><button class="ib" id="pn-x" aria-label="Закрыть" style="width:32px;height:32px">' + I.close + '</button></div>' +
      '<div class="pn-row"><span class="pn-l">Тема</span><div class="seg">' +
      '<button class="sw paper" data-set="theme" data-val="paper" title="Бумага" aria-label="Тема: бумага">Бумага</button>' +
      '<button class="sw sepia" data-set="theme" data-val="sepia" title="Сепия" aria-label="Тема: сепия">Сепия</button>' +
      '<button class="sw night" data-set="theme" data-val="night" title="Ночь" aria-label="Тема: ночь">Ночь</button></div></div>' +
      '<div class="pn-row"><span class="pn-l">Размер</span><div class="size"><button id="fs-m" aria-label="Меньше">A−</button><input type="range" id="fs" min="15" max="30" step="1" aria-label="Размер шрифта"><button id="fs-p" aria-label="Больше">A+</button></div></div>' +
      '<div class="pn-row"><span class="pn-l">Шрифт</span><div class="seg"><button data-set="font" data-val="serif">С засечками</button><button data-set="font" data-val="sans">Без засечек</button></div></div>' +
      '<div class="pn-row"><span class="pn-l">Строка</span><div class="seg"><button data-set="width" data-val="narrow">Узкая</button><button data-set="width" data-val="normal">Средняя</button><button data-set="width" data-val="wide">Широкая</button></div></div>' +
      '<div class="pn-row"><span class="pn-l">Интервал</span><div class="seg"><button data-set="lh" data-val="tight">Плотный</button><button data-set="lh" data-val="normal">Обычный</button><button data-set="lh" data-val="loose">Свободный</button></div></div>' +
      '<p class="pn-hint">Клавиши: ← → — соседние главы, B — закладка, + / − — размер шрифта. Двойной клик по абзацу тоже ставит закладку.</p>' +
      '<button class="pn-reset" id="pn-reset">Сбросить настройки</button>';
    document.body.appendChild(panel);

    var range = $('#fs', panel);
    function sync() {
      $$('[data-set]', panel).forEach(function (b) {
        b.classList.toggle('on', String(prefs[b.getAttribute('data-set')]) === b.getAttribute('data-val'));
      });
      range.value = prefs.size;
    }
    panel.addEventListener('click', function (e) {
      var b = e.target.closest('[data-set]');
      if (!b) return;
      prefs[b.getAttribute('data-set')] = b.getAttribute('data-val');
      savePrefs(); sync();
    });
    range.addEventListener('input', function () { prefs.size = +range.value; savePrefs(); });
    $('#fs-m', panel).addEventListener('click', function () { changeSize(-1); sync(); });
    $('#fs-p', panel).addEventListener('click', function () { changeSize(1); sync(); });
    $('#pn-x', panel).addEventListener('click', closeAll);
    $('#pn-reset', panel).addEventListener('click', function () { prefs = Object.assign({}, DEFAULTS); savePrefs(); sync(); });
    panel._sync = sync;
    sync();
  }

  function changeSize(d) {
    prefs.size = Math.max(15, Math.min(30, (+prefs.size || 19) + d));
    savePrefs();
    if (panel && panel._sync) panel._sync();
  }

  function buildDrawer() {
    scrim = h('div', 'scrim');
    drawer = h('aside', 'drawer');
    drawer.setAttribute('aria-label', 'Оглавление');
    document.body.appendChild(scrim);
    document.body.appendChild(drawer);
    scrim.addEventListener('click', closeAll);
  }

  function renderDrawer() {
    var pr = LS.get('progress', {});
    var html = '<div class="dr-top"><span>Оглавление</span><button class="ib" id="dr-x" aria-label="Закрыть" style="width:36px;height:36px">' + I.close + '</button></div><div class="dr-body">';
    html += '<div class="dr-h">Главы</div><ul class="dr-l">';
    CHAPTERS.forEach(function (c, i) {
      var p = pr[c.slug] || {};
      var st = p.done ? '✓' : (p.pct > 0.03 ? pct(p.pct) + '%' : '');
      html += '<li><a class="' + (i === S.ci ? 'cur' : '') + '" href="' + c.slug + '.html"><span class="n">' + esc(c.n) + '</span><span>' + esc(c.title) + '</span><span class="s' + (p.done ? ' ok' : '') + '">' + st + '</span></a></li>';
    });
    html += '</ul><div class="dr-h">Разделы</div><ul class="dr-l plain">';
    NAV.forEach(function (n) { html += '<li><a href="' + n.href + '">' + esc(n.label) + '</a></li>'; });
    html += '</ul></div>';
    drawer.innerHTML = html;
    $('#dr-x', drawer).addEventListener('click', closeAll);
  }

  function openDrawer() { closePanel(); renderDrawer(); drawer.classList.add('open'); scrim.classList.add('open'); }
  function closePanel() { panel.classList.remove('open'); }
  function closeAll() { closePanel(); drawer.classList.remove('open'); scrim.classList.remove('open'); }

  function buildFooter() {
    var f = h('footer', 'foot');
    f.innerHTML = '<div class="in">' +
      '<p><b>Капитан Алатристе</b> — читальня-путеводитель по роману Артуро Переса-Реверте (1996): пересказ по главам, ключевые сцены, герои, словарь и места.</p>' +
      '<p class="small">Страницы содержат авторский пересказ, пояснения и справочные материалы — не текст романа и не текст перевода. Роман охраняется авторским правом: полный текст ищите в печатных и легальных электронных изданиях (русский перевод — Александр Богдановский).</p>' +
      '<nav>' + NAV.map(function (n) { return '<a href="' + n.href + '">' + esc(n.label) + '</a>'; }).join('') + '</nav>' +
      '<p class="small">Тема, размер шрифта, закладки и прогресс чтения хранятся только в вашем браузере и работают без интернета.</p></div>';
    document.body.appendChild(f);
  }

  /* ================= ЗАКЛАДКИ ================= */
  function bookmarks() { return LS.get('bookmarks', []); }

  /* ================= СТРАНИЦА ГЛАВЫ ================= */
  var reader, paras = [];

  function topPara() {
    for (var i = 0; i < paras.length; i++) {
      if (paras[i].getBoundingClientRect().bottom > 90) return paras[i];
    }
    return paras[paras.length - 1];
  }

  function goPara(id, smooth) {
    var t = document.getElementById(id);
    if (!t) return;
    var y = t.getBoundingClientRect().top + window.pageYOffset - 84;
    window.scrollTo({ top: Math.max(0, y), behavior: smooth ? 'smooth' : 'instant' });
    t.classList.add('flash');
    setTimeout(function () { t.classList.remove('flash'); }, 2300);
  }

  function snippet(p) {
    var t = (p.textContent || '').replace(/\s+/g, ' ').trim();
    return t.length > 150 ? t.slice(0, 147).replace(/\s+\S*$/, '') + '…' : t;
  }

  function markBookmarks() {
    var ids = bookmarks().filter(function (b) { return b.slug === S.slug; }).map(function (b) { return b.p; });
    paras.forEach(function (p) { p.classList.toggle('marked', ids.indexOf(p.id) >= 0); });
  }

  function toggleBookmark(p) {
    p = p || topPara();
    if (!p) return;
    var id = S.slug + '#' + p.id;
    var list = bookmarks();
    var at = -1;
    list.forEach(function (b, i) { if (b.id === id) at = i; });
    if (at >= 0) {
      list.splice(at, 1);
      toast('Закладка удалена');
    } else {
      list.unshift({ id: id, slug: S.slug, p: p.id, text: snippet(p), ts: Date.now() });
      toast('Закладка добавлена', 'Все закладки', function () { location.href = 'zakladki.html'; });
    }
    LS.set('bookmarks', list);
    markBookmarks();
    updateBmBtn();
  }

  function updateBmBtn() {
    if (!bmBtn) return;
    var p = topPara();
    var id = p ? S.slug + '#' + p.id : '';
    var on = bookmarks().some(function (b) { return b.id === id; });
    bmBtn.classList.toggle('on', on);
  }

  function buildChapter(ci) {
    var c = CHAPTERS[ci];
    reader = document.getElementById('reader');
    if (!reader) return;
    var ep = c.kind === 'epilogue';
    var kick = ep ? 'Эпилог' : 'Глава ' + (ci + 1) + ' из ' + novelCount();
    var hero = h('section', 'c-hero',
      '<div class="in"><div class="c-num" aria-hidden="true">' + esc(c.n) + '</div>' +
      '<p class="kicker">' + kick + '</p><h1>' + esc(c.title) + '</h1>' +
      '<p class="c-lead">' + esc(c.lead) + '</p>' +
      '<div class="c-meta"><span>≈ ' + c.min + ' мин чтения</span><span>Пересказ и комментарий</span><span>Содержит спойлеры</span></div></div>');
    reader.parentNode.insertBefore(hero, reader);

    paras = $$('p', reader);
    paras.forEach(function (p, i) {
      if (!p.id) p.id = 'p' + (i + 1);
      p.addEventListener('dblclick', function () { toggleBookmark(p); });
    });
    markBookmarks();

    var prev = ci > 0 ? CHAPTERS[ci - 1] : null;
    var next = ci < CHAPTERS.length - 1 ? CHAPTERS[ci + 1] : null;
    var pager = h('nav', 'pager');
    pager.setAttribute('aria-label', 'Навигация по главам');
    pager.innerHTML =
      (prev ? '<a class="pg prev" href="' + prev.slug + '.html"><small>← ' + esc(label(ci - 1)) + '</small><b>' + esc(prev.title) + '</b></a>'
        : '<a class="pg prev" href="index.html"><small>← К началу</small><b>Оглавление</b></a>') +
      (next ? '<a class="pg next" href="' + next.slug + '.html"><small>' + esc(label(ci + 1)) + ' →</small><b>' + esc(next.title) + '</b></a>'
        : '<a class="pg next" href="o-knige.html"><small>Дальше →</small><b>О романе и цикле</b></a>');
    reader.parentNode.insertBefore(pager, reader.nextSibling);
    var links = h('p', 'end-links', '<a href="index.html">Оглавление</a><a href="personazhi.html">Герои</a><a href="zakladki.html">Закладки</a>');
    pager.parentNode.insertBefore(links, pager.nextSibling);

    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (en) {
        if (en[0].isIntersecting) markDone();
      }, { threshold: 0.6 });
      io.observe(pager);
    }

    // возобновление чтения
    var pr = LS.get('progress', {})[S.slug];
    var hash = location.hash.replace('#', '');
    if (hash && document.getElementById(hash)) {
      setTimeout(function () { goPara(hash, false); }, 80);
    } else if (pr && pr.pct > 0.03 && pr.pct < 0.96 && pr.para) {
      setTimeout(function () {
        toast('Вы остановились на ' + pct(pr.pct) + '%', 'Продолжить', function () { goPara(pr.para, true); }, 9000);
      }, 500);
    }
    LS.set('last', { slug: S.slug, ts: Date.now() });
  }

  function markDone() {
    var pr = LS.get('progress', {});
    var cur = pr[S.slug] || {};
    if (cur.done) return;
    cur.done = true; cur.ts = Date.now();
    pr[S.slug] = cur;
    LS.set('progress', pr);
  }

  var saveTimer;
  function scheduleSave(p) {
    if (!S.moved) return; // не затираем сохранённое место, пока пользователь не начал прокрутку
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () {
      var pr = LS.get('progress', {});
      var cur = pr[S.slug] || {};
      var tp = topPara();
      cur.pct = p; cur.para = tp ? tp.id : '';
      cur.ts = Date.now();
      if (p >= 0.96) cur.done = true;
      pr[S.slug] = cur;
      LS.set('progress', pr);
      LS.set('last', { slug: S.slug, ts: cur.ts });
    }, 350);
  }

  /* ================= ГЛАВНАЯ ================= */
  function continueTarget() {
    var last = LS.get('last', null);
    if (!last) return null;
    var i = idxOf(last.slug);
    if (i < 0) return null;
    var p = LS.get('progress', {})[last.slug] || {};
    if (p.done && i < CHAPTERS.length - 1) return { i: i + 1, fresh: true };
    return { i: i, fresh: false, pct: p.pct || 0 };
  }

  function statusOf(slug, pr) {
    var p = pr[slug] || {};
    if (p.done) return { t: '✓ прочитано', ok: true, w: 100 };
    if (p.pct > 0.03) return { t: 'читаете · ' + pct(p.pct) + '%', ok: false, w: pct(p.pct) };
    return { t: '', ok: false, w: 0 };
  }

  function renderHome() {
    var root = document.getElementById('toc-root');
    var pr = LS.get('progress', {});
    if (root) {
      var groups = [
        { t: 'Роман — одиннадцать глав', items: CHAPTERS.filter(function (c) { return !c.kind; }) },
        { t: 'Эпилог и приложение', items: CHAPTERS.filter(function (c) { return c.kind; }) }
      ];
      var html = '';
      groups.forEach(function (g) {
        html += '<div class="grp-wrap"><h3 class="grp">' + g.t + '</h3><ol class="toc">';
        g.items.forEach(function (c) {
          var st = statusOf(c.slug, pr);
          html += '<li data-q="' + esc((c.title + ' ' + c.lead).toLowerCase()) + '"><a class="toc-item" href="' + c.slug + '.html">' +
            '<span class="toc-n">' + esc(c.n) + '</span>' +
            '<span class="toc-b"><b>' + esc(c.title) + '</b><span>' + esc(c.lead) + '</span></span>' +
            '<span class="toc-st' + (st.ok ? ' ok' : '') + '">≈ ' + c.min + ' мин' + (st.t ? '<br>' + st.t : '') + '</span>' +
            (st.w ? '<i class="toc-bar" style="width:' + st.w + '%"></i>' : '') + '</a></li>';
        });
        html += '</ol></div>';
      });
      html += '<div class="empty" id="toc-empty" hidden>Ничего не найдено. Попробуйте другое слово — например, «англичане» или «театр».</div>';
      root.innerHTML = html;

      var f = document.getElementById('toc-filter');
      if (f) {
        f.addEventListener('input', function () {
          var q = f.value.trim().toLowerCase();
          var shown = 0;
          $$('li[data-q]', root).forEach(function (li) {
            var ok = !q || li.getAttribute('data-q').indexOf(q) >= 0;
            li.hidden = !ok; if (ok) shown++;
          });
          $$('.grp-wrap', root).forEach(function (g) {
            g.hidden = !$$('li:not([hidden])', g).length;
          });
          document.getElementById('toc-empty').hidden = shown > 0;
        });
      }
    }

    var done = CHAPTERS.filter(function (c) { return (pr[c.slug] || {}).done; }).length;
    var ov = document.getElementById('overall');
    if (ov) ov.innerHTML = 'Прочитано: <b>' + done + '</b> из <b>' + CHAPTERS.length + '</b>';

    var btn = document.getElementById('btn-continue');
    var tg = continueTarget();
    if (btn && tg) {
      btn.href = CHAPTERS[tg.i].slug + '.html';
      btn.textContent = tg.fresh
        ? 'Читать дальше · ' + label(tg.i)
        : 'Продолжить · ' + label(tg.i) + (tg.pct > 0.03 ? ' (' + pct(tg.pct) + '%)' : '');
    }
    var st = document.getElementById('st-min');
    if (st) st.textContent = '≈ ' + totalMin() + ' мин';
  }

  /* ================= СТРАНИЦА ЗАКЛАДОК ================= */
  function renderBookmarks() {
    var root = document.getElementById('bm-root');
    if (!root) return;
    var pr = LS.get('progress', {});
    var list = bookmarks();
    var tg = continueTarget();
    var html = '';

    if (tg) {
      html += '<div class="card" style="margin-bottom:26px"><h3>' + (tg.fresh ? 'Читать дальше' : 'Продолжить чтение') + '</h3><p>' +
        esc(label(tg.i) + ' · ' + CHAPTERS[tg.i].title) + (tg.pct > 0.03 ? ' — вы остановились на ' + pct(tg.pct) + '%' : '') + '</p>' +
        '<div class="row-btns"><a class="btn primary" href="' + CHAPTERS[tg.i].slug + '.html">Открыть</a></div></div>';
    }

    html += '<h2 class="sec-h">Закладки</h2><p class="sub">Закладку можно поставить на любом абзаце: кнопка с ленточкой вверху страницы, клавиша B или двойной клик по абзацу.</p>';
    if (!list.length) {
      html += '<div class="empty">Закладок пока нет. Откройте любую главу и отметьте абзац, к которому хотите вернуться.</div>';
    } else {
      list.forEach(function (b) {
        var i = idxOf(b.slug);
        if (i < 0) return;
        var d = new Date(b.ts);
        html += '<div class="bm"><a href="' + b.slug + '.html#' + esc(b.p) + '"><b>' + esc(label(i) + ' · ' + CHAPTERS[i].title) + '</b>' +
          '<q>' + esc(b.text) + '</q><small>' + d.toLocaleDateString('ru-RU') + '</small></a>' +
          '<button class="del" data-id="' + esc(b.id) + '">Удалить</button></div>';
      });
    }

    html += '<h2 class="sec-h" style="margin-top:38px">Прогресс по главам</h2><p class="sub">Глава считается прочитанной, когда вы доходите до её конца.</p>';
    CHAPTERS.forEach(function (c) {
      var st = statusOf(c.slug, pr);
      html += '<a class="pr-row" href="' + c.slug + '.html"><span class="n">' + esc(c.n) + '</span>' +
        '<span><span class="tt">' + esc(c.title) + '</span><span class="bar" style="display:block"><i style="width:' + st.w + '%"></i></span></span>' +
        '<span class="s' + (st.ok ? ' ok' : '') + '">' + (st.t || '—') + '</span></a>';
    });
    html += '<div class="row-btns"><button class="btn" id="reset-pr">Сбросить прогресс</button><button class="btn" id="reset-bm">Удалить все закладки</button></div>';
    root.innerHTML = html;

    if (root._bound) return;
    root._bound = true;
    root.addEventListener('click', function (e) {
      var d = e.target.closest('.del');
      if (d) {
        var id = d.getAttribute('data-id');
        LS.set('bookmarks', bookmarks().filter(function (b) { return b.id !== id; }));
        renderBookmarks();
        return;
      }
      if (e.target.id === 'reset-pr' && confirm('Сбросить прогресс чтения по всем главам?')) {
        LS.set('progress', {}); LS.set('last', null); renderBookmarks();
      }
      if (e.target.id === 'reset-bm' && confirm('Удалить все закладки?')) {
        LS.set('bookmarks', []); renderBookmarks();
      }
    });
  }

  /* ================= ГЛОБАЛЬНЫЕ СОБЫТИЯ ================= */
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      var el = document.documentElement;
      var max = el.scrollHeight - window.innerHeight;
      var p = max > 0 ? Math.min(1, Math.max(0, window.pageYOffset / max)) : 0;
      if (barEl) barEl.style.width = (p * 100) + '%';
      if (topBtn) topBtn.classList.toggle('show', window.pageYOffset > 700);
      if (S.ci >= 0 && S.type === 'chapter') {
        scheduleSave(p);
        updateBmBtn();
        if (p >= 0.985) markDone();
      }
    });
  }

  function bindGlobal() {
    $('#btn-toc').addEventListener('click', openDrawer);
    $('#btn-set').addEventListener('click', function (e) {
      e.stopPropagation();
      var open = !panel.classList.contains('open');
      closeAll();
      if (open) panel.classList.add('open');
    });
    if (bmBtn) bmBtn.addEventListener('click', function () { toggleBookmark(); });
    document.addEventListener('click', function (e) {
      if (panel.classList.contains('open') && !panel.contains(e.target) && !e.target.closest('#btn-set')) closePanel();
    });
    window.addEventListener('scroll', function () { S.moved = true; onScroll(); }, { passive: true });
    window.addEventListener('resize', onScroll);
    document.addEventListener('keydown', function (e) {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      var tag = (e.target.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
      if (e.key === 'Escape') { closeAll(); return; }
      if (e.key === '+' || e.key === '=') { changeSize(1); return; }
      if (e.key === '-' || e.key === '_') { changeSize(-1); return; }
      if (S.ci < 0) return;
      if (e.key === 'ArrowLeft') location.href = S.ci > 0 ? CHAPTERS[S.ci - 1].slug + '.html' : 'index.html';
      if (e.key === 'ArrowRight' && S.ci < CHAPTERS.length - 1) location.href = CHAPTERS[S.ci + 1].slug + '.html';
      if ((e.key === 'b' || e.key === 'B' || e.key === 'и' || e.key === 'И') && S.type === 'chapter') toggleBookmark();
    });
    onScroll();
  }

  /* ================= СТАРТ ================= */
  function init() {
    var body = document.body;
    S.type = body.getAttribute('data-page') || 'info';
    S.slug = body.getAttribute('data-slug') || '';
    S.ci = idxOf(S.slug);
    var isChapter = S.type === 'chapter' && S.ci >= 0;
    if (!isChapter) S.ci = -1;
    var ctx = isChapter ? label(S.ci) + ' · ' + CHAPTERS[S.ci].title : (body.getAttribute('data-ctx') || '');

    buildTopbar(ctx, isChapter);
    buildPanel();
    buildDrawer();
    toastEl = h('div', 'toast');
    toastEl.setAttribute('role', 'status');
    document.body.appendChild(toastEl);

    if (isChapter) buildChapter(S.ci);
    if (S.type === 'home') renderHome();
    if (S.type === 'bookmarks') renderBookmarks();
    buildFooter();

    topBtn = h('button', 'totop', I.up);
    topBtn.setAttribute('aria-label', 'Наверх');
    topBtn.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
    document.body.appendChild(topBtn);

    bindGlobal();
    var ns = $('.noscript');
    if (ns) ns.parentNode.removeChild(ns);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
