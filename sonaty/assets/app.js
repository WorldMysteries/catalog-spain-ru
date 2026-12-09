/* Сонаты — общий скрипт: оформление, настройки чтения, навигация, прогресс */
(function () {
  'use strict';

  /* ---------- хранилище ---------- */
  var LS = {
    get: function (k, d) {
      try { var v = localStorage.getItem('sonaty.' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; }
    },
    set: function (k, v) {
      try { localStorage.setItem('sonaty.' + k, JSON.stringify(v)); } catch (e) {}
    }
  };

  /* ---------- данные ---------- */
  // порядок массива — по жизни героя (весна → зима)
  var SONATAS = [
    { id: 'vesna', href: 'vesennyaya-sonata.html', num: 'I', title: 'Весенняя соната', es: 'Sonata de primavera', year: 1904, pub: 3, season: 'spring', seasonName: 'Весна', age: 'Юность', place: 'Италия',
      desc: 'Лигурия, княжеский дом и белое одеяние будущей монахини. Первая большая любовь маркиза — и первое поражение.' },
    { id: 'leto', href: 'letnyaya-sonata.html', num: 'II', title: 'Летняя соната', es: 'Sonata de estío', year: 1903, pub: 2, season: 'summer', seasonName: 'Лето', age: 'Расцвет', place: 'Мексика',
      desc: 'Тропики, парусник, акулы и загадочная Нинья Чоле. Страсть без границ и без пощады.' },
    { id: 'osen', href: 'osennyaya-sonata.html', num: 'III', title: 'Осенняя соната', es: 'Sonata de otoño', year: 1902, pub: 1, season: 'autumn', seasonName: 'Осень', age: 'Зрелость', place: 'Галисия',
      desc: 'Письмо умирающей Кончи, старый пасо Брандесо, туман и последняя ночь любви.' },
    { id: 'zima', href: 'zimnyaya-sonata.html', num: 'IV', title: 'Зимняя соната', es: 'Sonata de invierno', year: 1905, pub: 4, season: 'winter', seasonName: 'Зима', age: 'Закат', place: 'Наварра',
      desc: 'Карлистская война, двор в Эстелье, потерянная рука и прощание с любовью — «возможно, навсегда».' }
  ];
  window.SONATAS = SONATAS;

  /* ---------- настройки чтения ---------- */
  var settings = (function () {
    var s = LS.get('settings', {});
    return { theme: s.theme || null, size: s.size || 19, font: s.font || 'serif' };
  })();

  function applySettings() {
    var r = document.documentElement;
    var t = settings.theme || (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    r.setAttribute('data-theme', t);
    r.setAttribute('data-font', settings.font);
    r.style.setProperty('--fs', settings.size + 'px');
  }
  applySettings();

  /* ---------- стили ---------- */
  var CSS = '' +
':root{--fs:19px;--serif:"Literata","PT Serif",Georgia,"Times New Roman",serif;--display:"Playfair Display","Literata",Georgia,serif;--sans:"Inter",system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;--ink:#8a3b2b;--ha:#5a2230;--hb:#1c1410}' +
'html[data-theme=light]{--bg:#faf7f1;--surface:#ffffff;--soft:#f3eee4;--text:#27221d;--muted:#6d655b;--line:#e6dfd2;--shadow:0 14px 34px -16px rgba(60,40,20,.35)}' +
'html[data-theme=sepia]{--bg:#f1e7d0;--surface:#f7efdc;--soft:#eadfc4;--text:#3a2e1f;--muted:#76674f;--line:#dccfae;--shadow:0 14px 34px -16px rgba(70,45,10,.4)}' +
'html[data-theme=dark]{--bg:#14120f;--surface:#1d1a16;--soft:#25211c;--text:#e9e2d5;--muted:#a3998b;--line:#332e27;--ink:#e3a487;--shadow:0 14px 34px -16px rgba(0,0,0,.8)}' +
'[data-season=spring]{--ink:#3f6b3d;--ha:#5a8a52;--hb:#1f3a2a}' +
'[data-season=summer]{--ink:#b4440f;--ha:#d0661f;--hb:#561c0b}' +
'[data-season=autumn]{--ink:#8a5518;--ha:#b27a2c;--hb:#3b2208}' +
'[data-season=winter]{--ink:#3d5f85;--ha:#5a82ad;--hb:#14233a}' +
'html[data-theme=dark] [data-season=spring]{--ink:#9bc794}' +
'html[data-theme=dark] [data-season=summer]{--ink:#ff9d6a}' +
'html[data-theme=dark] [data-season=autumn]{--ink:#e3a85f}' +
'html[data-theme=dark] [data-season=winter]{--ink:#94b8e0}' +
'*,*::before,*::after{box-sizing:border-box}' +
'html{scroll-behavior:smooth;-webkit-text-size-adjust:100%}' +
'body{margin:0;background:var(--bg);color:var(--text);font-family:var(--sans);line-height:1.6;transition:background .3s,color .3s}' +
'img,svg{max-width:100%}' +
'a{color:var(--ink);text-underline-offset:3px}' +
'.container{width:min(1120px,100% - 2rem);margin-inline:auto}' +
'.sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}' +
/* шапка */
'.site-header{position:sticky;top:0;z-index:50;background:color-mix(in srgb,var(--bg) 90%,transparent);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);border-bottom:1px solid var(--line)}' +
'.bar{display:flex;align-items:center;gap:1rem;height:62px}' +
'.brand{display:flex;align-items:center;gap:.7rem;text-decoration:none;color:var(--text);font-family:var(--display);font-weight:700;font-size:1.15rem;line-height:1.05}' +
'.brand small{display:block;font-family:var(--sans);font-weight:500;font-size:.64rem;letter-spacing:.16em;text-transform:uppercase;color:var(--muted);margin-top:3px}' +
'.brand-mark{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:var(--text);color:var(--bg);font-size:1rem;flex:none}' +
'.nav{margin-left:auto;display:flex;gap:.2rem}' +
'.nav a{padding:.45rem .85rem;border-radius:999px;text-decoration:none;color:var(--muted);font-size:.92rem;font-weight:500}' +
'.nav a:hover,.nav a[aria-current]{color:var(--text);background:var(--soft)}' +
'.tools{display:flex;gap:.4rem}' +
'.icon-btn{height:38px;min-width:38px;padding:0 .7rem;border-radius:999px;border:1px solid var(--line);background:var(--surface);color:var(--text);font:600 .95rem var(--serif);cursor:pointer;transition:background .2s,transform .1s}' +
'.icon-btn:hover{background:var(--soft)}.icon-btn:active{transform:scale(.96)}' +
'.burger{display:none;font-family:var(--sans)}' +
'.panel{position:absolute;right:max(1rem,calc((100vw - 1120px)/2));top:68px;width:min(320px,calc(100vw - 2rem));background:var(--surface);border:1px solid var(--line);border-radius:16px;box-shadow:var(--shadow);padding:1.1rem;z-index:60}' +
'.panel[hidden]{display:none}' +
'.panel h4{margin:0 0 .5rem;font:600 .7rem var(--sans);letter-spacing:.14em;text-transform:uppercase;color:var(--muted)}' +
'.panel .row{display:flex;align-items:center;gap:.6rem;margin-bottom:1rem}' +
'.panel .row:last-child{margin-bottom:0}' +
'.panel input[type=range]{flex:1;accent-color:var(--ink)}' +
'.seg{display:flex;gap:.4rem;flex:1}' +
'.seg button{flex:1;padding:.5rem .3rem;border-radius:10px;border:1px solid var(--line);background:var(--bg);color:var(--text);font:500 .85rem var(--sans);cursor:pointer}' +
'.seg button[aria-pressed=true]{border-color:var(--ink);box-shadow:inset 0 0 0 1px var(--ink);font-weight:600}' +
'.seg .t-light{background:#faf7f1;color:#27221d}.seg .t-sepia{background:#f1e7d0;color:#3a2e1f}.seg .t-dark{background:#14120f;color:#e9e2d5}' +
'.progress{position:fixed;top:0;left:0;height:3px;width:0;background:var(--ink);z-index:100;transition:width .1s linear}' +
/* hero */
'.hero{position:relative;color:#fff;background:linear-gradient(135deg,var(--ha),var(--hb));overflow:hidden}' +
'.hero::before{content:"";position:absolute;inset:0;background:radial-gradient(620px 320px at 85% 8%,rgba(255,255,255,.2),transparent 60%),radial-gradient(520px 420px at 4% 115%,rgba(0,0,0,.4),transparent 60%)}' +
'.hero::after{content:attr(data-num);position:absolute;right:3%;bottom:-.18em;font:700 clamp(10rem,26vw,22rem)/1 var(--display);opacity:.09;pointer-events:none}' +
'.hero-inner{position:relative;z-index:1;padding:3.2rem 0 3.4rem}' +
'.crumbs{margin:0 0 1.6rem;font-size:.85rem;opacity:.85}.crumbs a{color:#fff}' +
'.eyebrow{margin:0 0 .8rem;font:600 .75rem var(--sans);letter-spacing:.2em;text-transform:uppercase;opacity:.85}' +
'.hero h1{margin:0;font:800 clamp(2.4rem,6.4vw,4.6rem)/1.05 var(--display);letter-spacing:-.01em}' +
'.hero-es{margin:.7rem 0 0;font:italic 400 1.15rem var(--serif);opacity:.85}' +
'.hero-sub{max-width:40rem;margin:1.4rem 0 0;font:400 1.15rem/1.6 var(--serif);opacity:.95}' +
'.chips{list-style:none;padding:0;margin:1.8rem 0 0;display:flex;flex-wrap:wrap;gap:.5rem}' +
'.chips li{padding:.35rem .85rem;border-radius:999px;background:rgba(255,255,255,.15);border:1px solid rgba(255,255,255,.28);font-size:.85rem;font-weight:500;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}' +
'.btns{display:flex;flex-wrap:wrap;gap:.7rem;margin-top:2rem}' +
'.btn{display:inline-flex;align-items:center;gap:.5rem;padding:.8rem 1.4rem;border-radius:999px;border:1.5px solid transparent;font:600 .95rem var(--sans);text-decoration:none;cursor:pointer;transition:transform .15s,background .2s}' +
'.btn:hover{transform:translateY(-2px)}' +
'.btn-light{background:#fff;color:#2a1a12}' +
'.btn-ghost{border-color:rgba(255,255,255,.55);color:#fff;background:transparent}.btn-ghost:hover{background:rgba(255,255,255,.12)}' +
'.btn-ink{background:var(--ink);color:var(--bg)}' +
'.btn-line{border-color:var(--line);color:var(--text);background:var(--surface)}' +
/* читалка */
'.reader{display:grid;grid-template-columns:230px minmax(0,1fr);gap:3.5rem;padding:2.6rem 0 1rem;align-items:start}' +
'.reader.solo{grid-template-columns:minmax(0,1fr);justify-items:center}' +
'.toc-wrap{position:sticky;top:84px;font-size:.9rem}' +
'.toc-box summary{list-style:none;font:600 .7rem var(--sans);letter-spacing:.16em;text-transform:uppercase;color:var(--muted);margin-bottom:.8rem;cursor:pointer}' +
'.toc-box summary::-webkit-details-marker{display:none}' +
'.toc-box ol{list-style:none;margin:0;padding:0;border-left:2px solid var(--line)}' +
'.toc-box li a{display:block;padding:.4rem 0 .4rem 1rem;margin-left:-2px;border-left:2px solid transparent;text-decoration:none;color:var(--muted);line-height:1.35}' +
'.toc-box li a:hover{color:var(--text)}' +
'.toc-box li a.active{color:var(--ink);border-left-color:var(--ink);font-weight:600}' +
'.prose{width:100%;max-width:44rem;font-family:var(--serif);font-size:var(--fs);line-height:1.78;hyphens:auto;-webkit-hyphens:auto;overflow-wrap:break-word}' +
'html[data-font=sans] .prose{font-family:var(--sans);line-height:1.7}' +
'.prose p{margin:0 0 1.15em}' +
'.prose .lead{font-size:1.18em;line-height:1.6;color:var(--text)}' +
'.prose>.lead:first-of-type::first-letter{float:left;font:700 3.7em/.82 var(--display);padding:.08em .1em 0 0;color:var(--ink)}' +
'.prose h2{margin:2.4em 0 .7em;font:700 1.65em/1.2 var(--display);scroll-margin-top:84px}' +
'.prose h2::before{content:"";display:block;width:2.2rem;height:3px;background:var(--ink);margin-bottom:.7rem;border-radius:2px}' +
'.prose h3{margin:1.6em 0 .4em;font:700 1.15em/1.3 var(--display)}' +
'.prose ul{padding-left:1.2em}.prose li{margin-bottom:.55em}.prose li::marker{color:var(--ink)}' +
'.prose em{font-style:italic}' +
'.prose .es{font-style:italic;color:var(--muted)}' +
'.pull{margin:2em 0;padding:.2em 0 .2em 1.4rem;border-left:4px solid var(--ink);font:italic 500 1.3em/1.5 var(--display)}' +
'.pull cite{display:block;margin-top:.6em;font:500 .6em var(--sans);font-style:normal;letter-spacing:.06em;color:var(--muted)}' +
'.callout{margin:1.6em 0;padding:1rem 1.3rem;background:var(--soft);border-left:4px solid var(--ink);border-radius:0 12px 12px 0;font-size:.92em;line-height:1.65}' +
'.callout strong{display:block;font:700 .72rem var(--sans);letter-spacing:.14em;text-transform:uppercase;color:var(--ink);margin-bottom:.3rem}' +
'.callout p:last-child{margin-bottom:0}' +
'.facts{display:grid;grid-template-columns:max-content 1fr;gap:.55rem 1.6rem;margin:1.2em 0;padding:1.1rem 1.3rem;background:var(--surface);border:1px solid var(--line);border-radius:14px;font-family:var(--sans);font-size:.88em;line-height:1.5}' +
'.facts dt{color:var(--muted);font-weight:500}.facts dd{margin:0;font-weight:600}' +
'.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:.9rem;margin:1.2em 0}' +
'.char{padding:1rem 1.1rem;background:var(--surface);border:1px solid var(--line);border-top:3px solid var(--ink);border-radius:12px;font-family:var(--sans);font-size:.85em;line-height:1.5}' +
'.char h3{margin:0 0 .3rem;font:700 1.1em var(--display)}' +
'.char p{margin:0;color:var(--muted)}' +
'details.spoiler{margin:1.6em 0;border:1px dashed var(--ink);border-radius:12px;background:var(--surface);font-size:.95em}' +
'details.spoiler summary{padding:.9rem 1.2rem;cursor:pointer;font:600 .9rem var(--sans);color:var(--ink);list-style:none;display:flex;gap:.6rem;align-items:center}' +
'details.spoiler summary::-webkit-details-marker{display:none}' +
'details.spoiler summary::before{content:"▸";transition:transform .2s}' +
'details.spoiler[open] summary::before{transform:rotate(90deg)}' +
'details.spoiler .inner{padding:0 1.3rem 1rem}' +
'.table-wrap{overflow-x:auto;margin:1.4em 0}' +
'table.t{width:100%;border-collapse:collapse;font:400 .82em/1.45 var(--sans)}' +
'table.t th{text-align:left;font-weight:600;color:var(--muted);font-size:.85em;letter-spacing:.06em;text-transform:uppercase}' +
'table.t th,table.t td{padding:.7rem .8rem;border-bottom:1px solid var(--line);vertical-align:top}' +
'.timeline{list-style:none;padding:0;margin:1.6em 0;border-left:2px solid var(--line)}' +
'.timeline li{position:relative;padding:0 0 1.3em 1.6rem;margin:0}' +
'.timeline li::before{content:"";position:absolute;left:-7px;top:.55em;width:12px;height:12px;border-radius:50%;background:var(--ink);border:3px solid var(--bg)}' +
'.timeline b{font:700 .95em var(--display);color:var(--ink);display:block}' +
/* пейджер */
'.pager{display:grid;grid-template-columns:1fr 1fr;gap:1rem;max-width:44rem;margin:2.6rem 0 0}' +
'.pager a{display:block;padding:1.1rem 1.3rem;border:1px solid var(--line);border-radius:14px;background:var(--surface);text-decoration:none;color:var(--text);transition:transform .15s,box-shadow .2s}' +
'.pager a:hover{transform:translateY(-3px);box-shadow:var(--shadow)}' +
'.pager small{display:block;font:600 .68rem var(--sans);letter-spacing:.14em;text-transform:uppercase;color:var(--muted);margin-bottom:.3rem}' +
'.pager b{font:700 1.1rem var(--display);color:var(--ink)}' +
'.pager .next{text-align:right;grid-column:2}' +
'.markread{grid-column:1/-1;display:flex;justify-content:center}' +
'.markread .btn[aria-pressed=true]{background:var(--ink);color:var(--bg)}' +
/* главная */
'.home-hero{--ha:#5a2230;--hb:#17100c}' +
'.home-hero h1{font-size:clamp(3.2rem,11vw,7.5rem);letter-spacing:-.02em}' +
'.seasons-strip{display:flex;height:6px}.seasons-strip i{flex:1}' +
'.seasons-strip i:nth-child(1){background:#5a8a52}.seasons-strip i:nth-child(2){background:#d0661f}.seasons-strip i:nth-child(3){background:#b27a2c}.seasons-strip i:nth-child(4){background:#5a82ad}' +
'.section{padding:4rem 0}' +
'.section h2{margin:0 0 .6rem;font:700 clamp(1.7rem,3.4vw,2.4rem)/1.2 var(--display)}' +
'.section .kicker{margin:0 0 .6rem;font:600 .72rem var(--sans);letter-spacing:.2em;text-transform:uppercase;color:var(--ink)}' +
'.section .sub{max-width:40rem;color:var(--muted);font:400 1.05rem/1.65 var(--serif);margin:0 0 2rem}' +
'.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:1rem;margin-top:2rem}' +
'.stat{padding:1.2rem;border:1px solid var(--line);border-radius:14px;background:var(--surface)}' +
'.stat b{display:block;font:800 2.4rem/1 var(--display);color:var(--ink)}' +
'.stat span{display:block;margin-top:.4rem;font-size:.85rem;color:var(--muted)}' +
'.order-toggle{display:inline-flex;gap:.3rem;padding:.3rem;border:1px solid var(--line);border-radius:999px;background:var(--surface);margin-bottom:1.6rem}' +
'.order-toggle button{padding:.5rem 1rem;border:0;border-radius:999px;background:transparent;color:var(--muted);font:600 .85rem var(--sans);cursor:pointer}' +
'.order-toggle button[aria-pressed=true]{background:var(--text);color:var(--bg)}' +
'.grid4{display:grid;grid-template-columns:repeat(4,1fr);gap:1.1rem}' +
'.season-card{position:relative;display:flex;flex-direction:column;padding:1.5rem 1.4rem 1.3rem;border-radius:18px;background:var(--surface);border:1px solid var(--line);text-decoration:none;color:var(--text);overflow:hidden;transition:transform .2s,box-shadow .25s}' +
'.season-card::before{content:"";position:absolute;left:0;right:0;top:0;height:6px;background:linear-gradient(90deg,var(--ha),var(--hb))}' +
'.season-card:hover{transform:translateY(-6px);box-shadow:var(--shadow)}' +
'.sc-num{font:800 2.6rem/1 var(--display);color:var(--ink);opacity:.9}' +
'.sc-season{margin-top:.8rem;font:600 .7rem var(--sans);letter-spacing:.16em;text-transform:uppercase;color:var(--muted)}' +
'.season-card h3{margin:.3rem 0 0;font:700 1.35rem/1.2 var(--display)}' +
'.sc-es{margin:.2rem 0 .8rem;font:italic .9rem var(--serif);color:var(--muted)}' +
'.sc-desc{margin:0 0 1rem;font:400 .95rem/1.55 var(--serif);flex:1}' +
'.sc-meta{list-style:none;display:flex;flex-wrap:wrap;gap:.35rem;margin:0 0 1rem;padding:0}' +
'.sc-meta li{padding:.2rem .6rem;border-radius:999px;background:var(--soft);font-size:.75rem;font-weight:500;color:var(--muted)}' +
'.sc-bar{display:block;height:4px;border-radius:2px;background:var(--soft);overflow:hidden}' +
'.sc-bar i{display:block;height:100%;background:var(--ink);width:0}' +
'.sc-cta{margin-top:.9rem;font:600 .88rem var(--sans);color:var(--ink)}' +
'.sc-done{position:absolute;right:1rem;top:1.3rem;font:600 .72rem var(--sans);color:var(--ink);border:1px solid var(--ink);border-radius:999px;padding:.15rem .6rem}' +
'.route{list-style:none;margin:2rem 0 0;padding:0;display:grid;grid-template-columns:repeat(4,1fr);position:relative}' +
'.route::before{content:"";position:absolute;left:12.5%;right:12.5%;top:13px;height:2px;background:repeating-linear-gradient(90deg,var(--line) 0 8px,transparent 8px 14px)}' +
'.route li{position:relative;text-align:center;padding:0 .8rem}' +
'.route li::before{content:"";display:block;width:28px;height:28px;margin:0 auto .9rem;border-radius:50%;background:var(--ha);border:5px solid var(--bg);box-shadow:0 0 0 2px var(--ha)}' +
'.route b{display:block;font:700 1.15rem var(--display)}' +
'.route span{display:block;margin-top:.2rem;font-size:.88rem;color:var(--muted)}' +
'.two{display:grid;grid-template-columns:1fr 1fr;gap:1.2rem}' +
'.box{padding:1.6rem;border-radius:18px;background:var(--surface);border:1px solid var(--line)}' +
'.box h3{margin:0 0 .5rem;font:700 1.25rem var(--display)}' +
'.box p{margin:0;font:400 1rem/1.65 var(--serif);color:var(--muted)}' +
'.box ol{margin:.5rem 0 0;padding-left:1.2rem;font:400 1rem/1.7 var(--serif);color:var(--muted)}' +
'.teasers{display:grid;grid-template-columns:repeat(3,1fr);gap:1.1rem}' +
'.teaser{display:block;padding:1.6rem;border-radius:18px;background:var(--soft);text-decoration:none;color:var(--text);transition:transform .2s}' +
'.teaser:hover{transform:translateY(-4px)}' +
'.teaser small{font:600 .7rem var(--sans);letter-spacing:.16em;text-transform:uppercase;color:var(--ink)}' +
'.teaser h3{margin:.4rem 0 .5rem;font:700 1.35rem var(--display)}' +
'.teaser p{margin:0;font:400 .98rem/1.6 var(--serif);color:var(--muted)}' +
'.quote-band{background:var(--text);color:var(--bg);text-align:center;padding:4rem 0}' +
'.quote-band blockquote{margin:0 auto;max-width:46rem;font:italic 500 clamp(1.4rem,3vw,2.1rem)/1.45 var(--display)}' +
'.quote-band cite{display:block;margin-top:1.2rem;font:500 .85rem var(--sans);font-style:normal;letter-spacing:.14em;text-transform:uppercase;opacity:.65}' +
/* словарь */
'.search{width:100%;max-width:44rem;padding:.9rem 1.2rem;border-radius:999px;border:1px solid var(--line);background:var(--surface);color:var(--text);font:400 1rem var(--sans);margin:0 0 1.6rem}' +
'.search:focus{outline:2px solid var(--ink);outline-offset:2px}' +
'.term{padding:1.2rem 0;border-bottom:1px solid var(--line)}' +
'.term h3{margin:0 0 .3rem;font:700 1.2em var(--display)}' +
'.term .tag{display:inline-block;margin-left:.5rem;padding:.1rem .6rem;border-radius:999px;background:var(--soft);font:500 .6em var(--sans);color:var(--muted);vertical-align:middle}' +
'.term p{margin:0}' +
'.empty{color:var(--muted);font-style:italic}' +
/* подвал и прочее */
'.footer{margin-top:4rem;padding:2.5rem 0 3rem;border-top:1px solid var(--line);background:var(--soft);font-size:.9rem;color:var(--muted)}' +
'.footer .cols{display:grid;grid-template-columns:2fr 1fr 1fr;gap:2rem}' +
'.footer b{display:block;color:var(--text);margin-bottom:.5rem;font-family:var(--display);font-size:1.05rem}' +
'.footer a{display:block;color:var(--muted);text-decoration:none;padding:.15rem 0}.footer a:hover{color:var(--ink)}' +
'.footer p{margin:0;line-height:1.6}' +
'.totop{position:fixed;right:1.2rem;bottom:1.2rem;width:46px;height:46px;border-radius:50%;border:1px solid var(--line);background:var(--surface);color:var(--text);font-size:1.2rem;cursor:pointer;box-shadow:var(--shadow);opacity:0;pointer-events:none;transform:translateY(10px);transition:.25s;z-index:40}' +
'.totop.show{opacity:1;pointer-events:auto;transform:none}' +
'.toast{position:fixed;left:50%;bottom:1.4rem;transform:translate(-50%,30px);opacity:0;z-index:90;display:flex;gap:.8rem;align-items:center;padding:.8rem 1rem .8rem 1.3rem;border-radius:999px;background:var(--text);color:var(--bg);box-shadow:var(--shadow);font:500 .9rem var(--sans);transition:.35s;max-width:calc(100vw - 2rem)}' +
'.toast.show{opacity:1;transform:translate(-50%,0)}' +
'.toast button{border:0;border-radius:999px;padding:.4rem .9rem;font:600 .82rem var(--sans);cursor:pointer;background:var(--bg);color:var(--text)}' +
'.toast .x{background:transparent;color:var(--bg);opacity:.7;padding:.4rem .5rem}' +
/* адаптив */
'@media (max-width:1020px){.grid4{grid-template-columns:repeat(2,1fr)}.reader{grid-template-columns:1fr;gap:1.5rem}.toc-wrap{position:static;border:1px solid var(--line);border-radius:14px;padding:1rem 1.2rem;background:var(--surface)}.toc-box summary{margin-bottom:0}.toc-box[open] summary{margin-bottom:.8rem}.stats{grid-template-columns:repeat(2,1fr)}}' +
'@media (max-width:760px){.burger{display:inline-block}.nav{display:none;position:absolute;left:0;right:0;top:62px;flex-direction:column;background:var(--bg);border-bottom:1px solid var(--line);padding:.6rem 1rem 1rem;margin:0}.nav.open{display:flex}.nav a{padding:.7rem 1rem}.two,.teasers,.footer .cols{grid-template-columns:1fr}.route{grid-template-columns:1fr;gap:1.4rem}.route::before{display:none}.route li{text-align:left;display:grid;grid-template-columns:40px 1fr;padding:0}.route li::before{margin:0}.pager{grid-template-columns:1fr}.pager .next{grid-column:auto}.facts{grid-template-columns:1fr;gap:.1rem}.facts dd{margin-bottom:.6rem}.hero-inner{padding:2.2rem 0 2.6rem}.section{padding:3rem 0}}' +
'@media (max-width:560px){.grid4{grid-template-columns:1fr}.bar .brand small{display:none}}' +
'@media (prefers-reduced-motion:reduce){*{transition:none!important;scroll-behavior:auto!important}}' +
'@media print{.site-header,.progress,.toc-wrap,.totop,.pager,.footer,.toast{display:none!important}.hero{color:#000;background:none}.hero::before,.hero::after{display:none}.reader{display:block}body{background:#fff;color:#000}}';

  var st = document.createElement('style');
  st.textContent = CSS;
  document.head.appendChild(st);

  var fl = document.createElement('link');
  fl.rel = 'stylesheet';
  fl.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Literata:ital,opsz,wght@0,7..72,400..700;1,7..72,400..700&family=Playfair+Display:wght@500;700;800&display=swap';
  document.head.appendChild(fl);

  /* ---------- утилиты ---------- */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function onReady(fn) { if (document.readyState !== 'loading') fn(); else document.addEventListener('DOMContentLoaded', fn); }
  function byId(id) { for (var i = 0; i < SONATAS.length; i++) if (SONATAS[i].id === id) return SONATAS[i]; return null; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  function toast(msg, actionText, action) {
    var t = document.createElement('div');
    t.className = 'toast';
    t.setAttribute('role', 'status');
    var s = document.createElement('span'); s.textContent = msg; t.appendChild(s);
    if (actionText) {
      var b = document.createElement('button'); b.textContent = actionText;
      b.onclick = function () { action(); close(); }; t.appendChild(b);
    }
    var x = document.createElement('button'); x.className = 'x'; x.setAttribute('aria-label', 'Закрыть'); x.textContent = '✕';
    x.onclick = function () { close(); }; t.appendChild(x);
    document.body.appendChild(t);
    requestAnimationFrame(function () { t.classList.add('show'); });
    var timer = setTimeout(close, 9000);
    function close() { clearTimeout(timer); t.classList.remove('show'); setTimeout(function () { t.remove(); }, 400); }
  }

  /* ---------- шапка и подвал ---------- */
  function buildChrome() {
    var page = document.body.getAttribute('data-page') || '';
    var cur = function (p) { return p === page ? ' aria-current="page"' : ''; };
    var header = document.createElement('header');
    header.className = 'site-header';
    header.innerHTML =
      '<div class="container bar">' +
      '<a class="brand" href="index.html"><span class="brand-mark">♪</span><span>Сонаты<small>Валье-Инклан</small></span></a>' +
      '<nav class="nav" id="nav" aria-label="Основное меню">' +
      '<a href="index.html#sonaty"' + (page === 'sonata' ? ' aria-current="page"' : '') + '>Четыре сонаты</a>' +
      '<a href="markiz.html"' + cur('markiz') + '>Маркиз де Брадомин</a>' +
      '<a href="avtor.html"' + cur('avtor') + '>Автор</a>' +
      '<a href="slovar.html"' + cur('slovar') + '>Словарь</a>' +
      '</nav>' +
      '<div class="tools"><button class="icon-btn" id="btnAa" aria-label="Настройки чтения" aria-expanded="false">Aa</button>' +
      '<button class="icon-btn burger" id="btnMenu" aria-label="Меню">☰</button></div>' +
      '</div>' +
      '<div class="panel" id="panel" hidden>' +
      '<h4>Размер текста</h4><div class="row"><button class="icon-btn" id="szMinus" aria-label="Меньше">A−</button><input type="range" id="szRange" min="16" max="26" step="1" aria-label="Размер текста"><button class="icon-btn" id="szPlus" aria-label="Больше">A+</button></div>' +
      '<h4>Шрифт</h4><div class="row"><div class="seg" id="fontSeg"><button data-v="serif" aria-pressed="false">С засечками</button><button data-v="sans" aria-pressed="false">Без засечек</button></div></div>' +
      '<h4>Тема</h4><div class="row"><div class="seg" id="themeSeg"><button class="t-light" data-v="light" aria-pressed="false">Светлая</button><button class="t-sepia" data-v="sepia" aria-pressed="false">Сепия</button><button class="t-dark" data-v="dark" aria-pressed="false">Тёмная</button></div></div>' +
      '</div>';
    document.body.insertBefore(header, document.body.firstChild);

    var footer = document.createElement('footer');
    footer.className = 'footer';
    footer.innerHTML =
      '<div class="container cols">' +
      '<div><b>Сонаты · Записки маркиза де Брадомина</b><p>Читательский путеводитель по циклу Рамона дель Валье-Инклана: сюжеты, герои, мотивы, контекст. Пересказы и комментарии — авторские; сами повести читайте в изданиях и переводах.</p></div>' +
      '<div><b>Сонаты</b>' + SONATAS.map(function (s) { return '<a href="' + s.href + '">' + s.title + '</a>'; }).join('') + '</div>' +
      '<div><b>Разделы</b><a href="markiz.html">Маркиз де Брадомин</a><a href="avtor.html">Об авторе</a><a href="slovar.html">Словарь и контекст</a></div>' +
      '</div>';
    document.body.appendChild(footer);

    var top = document.createElement('button');
    top.className = 'totop'; top.setAttribute('aria-label', 'Наверх'); top.textContent = '↑';
    top.onclick = function () { window.scrollTo({ top: 0 }); };
    document.body.appendChild(top);
    window.addEventListener('scroll', function () { top.classList.toggle('show', window.scrollY > 700); }, { passive: true });

    /* меню */
    var nav = $('#nav');
    $('#btnMenu').onclick = function () { nav.classList.toggle('open'); };

    /* панель настроек */
    var panel = $('#panel'), btnAa = $('#btnAa');
    btnAa.onclick = function (e) {
      e.stopPropagation();
      panel.hidden = !panel.hidden;
      btnAa.setAttribute('aria-expanded', String(!panel.hidden));
    };
    document.addEventListener('click', function (e) {
      if (!panel.hidden && !panel.contains(e.target) && e.target !== btnAa) { panel.hidden = true; btnAa.setAttribute('aria-expanded', 'false'); }
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { panel.hidden = true; nav.classList.remove('open'); } });

    var range = $('#szRange');
    function sync() {
      range.value = settings.size;
      var curTheme = document.documentElement.getAttribute('data-theme');
      $$('#themeSeg button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-v') === curTheme)); });
      $$('#fontSeg button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-v') === settings.font)); });
    }
    function save() { LS.set('settings', settings); applySettings(); sync(); }
    range.oninput = function () { settings.size = +range.value; save(); };
    $('#szMinus').onclick = function () { settings.size = clamp(settings.size - 1, 16, 26); save(); };
    $('#szPlus').onclick = function () { settings.size = clamp(settings.size + 1, 16, 26); save(); };
    $$('#themeSeg button').forEach(function (b) { b.onclick = function () { settings.theme = b.getAttribute('data-v'); save(); }; });
    $$('#fontSeg button').forEach(function (b) { b.onclick = function () { settings.font = b.getAttribute('data-v'); save(); }; });
    sync();
  }

  /* ---------- страница сонаты ---------- */
  function initSonata() {
    var article = $('.prose[data-sonata], .prose[data-doc]');
    if (!article) return;
    var isSonata = article.hasAttribute('data-sonata');
    var id = article.getAttribute('data-sonata') || article.getAttribute('data-doc');
    var idx = SONATAS.indexOf(byId(id));

    /* индикатор прогресса */
    var bar = document.createElement('div');
    bar.className = 'progress';
    bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);

    /* время чтения */
    var words = (article.textContent || '').trim().split(/\s+/).length;
    var mins = Math.max(1, Math.round(words / 170));
    $$('[data-readtime]').forEach(function (el) { el.textContent = '≈ ' + mins + ' мин чтения'; });

    /* оглавление */
    var heads = $$('h2', article);
    var tocList = $('#toc');
    var links = [];
    heads.forEach(function (h, i) {
      if (!h.id) h.id = 's' + (i + 1);
      if (tocList) {
        var li = document.createElement('li');
        var a = document.createElement('a');
        a.href = '#' + h.id; a.textContent = h.textContent;
        li.appendChild(a); tocList.appendChild(li); links.push(a);
      }
    });
    var box = $('.toc-box');
    function tocState() {
      if (!box) return;
      if (window.innerWidth > 1020) { box.open = true; box.querySelector('summary').style.pointerEvents = 'none'; }
      else { box.querySelector('summary').style.pointerEvents = ''; }
    }
    tocState(); window.addEventListener('resize', tocState);
    $$('.toc-box a').forEach(function (a) { a.addEventListener('click', function () { if (window.innerWidth <= 1020 && box) box.open = false; }); });

    /* пейджер */
    var pager = $('#pager');
    if (pager) {
      var prev = SONATAS[idx - 1], next = SONATAS[idx + 1];
      var html = '<div class="markread"><button class="btn btn-line" id="markRead" aria-pressed="false">✓ Отметить как прочитанную</button></div>';
      html += prev ? '<a class="prev" href="' + prev.href + '"><small>← Предыдущая</small><b>' + prev.title + '</b></a>'
                   : '<a class="prev" href="markiz.html"><small>← Сначала</small><b>Маркиз де Брадомин</b></a>';
      html += next ? '<a class="next" href="' + next.href + '"><small>Следующая →</small><b>' + next.title + '</b></a>'
                   : '<a class="next" href="avtor.html"><small>Дальше →</small><b>Об авторе</b></a>';
      pager.className = 'pager';
      pager.innerHTML = html;
      var mr = $('#markRead');
      var readList = LS.get('read', []);
      function paintRead() {
        var on = readList.indexOf(id) > -1;
        mr.setAttribute('aria-pressed', String(on));
        mr.textContent = on ? '✓ Прочитано' : '✓ Отметить как прочитанную';
      }
      mr.onclick = function () {
        var i = readList.indexOf(id);
        if (i > -1) readList.splice(i, 1); else readList.push(id);
        LS.set('read', readList); paintRead();
      };
      paintRead();
    }

    /* скролл: прогресс, оглавление, сохранение позиции */
    var progress = LS.get('progress', {});
    var ticking = false, saveTimer = null;
    function pctNow() {
      var r = article.getBoundingClientRect();
      var total = r.height - window.innerHeight * 0.55;
      return total <= 0 ? 100 : clamp((-r.top + window.innerHeight * 0.1) / total * 100, 0, 100);
    }
    function update() {
      ticking = false;
      var p = pctNow();
      bar.style.width = p + '%';
      var activeIdx = -1;
      heads.forEach(function (h, i) { if (h.getBoundingClientRect().top < 140) activeIdx = i; });
      links.forEach(function (a, i) { a.classList.toggle('active', i === activeIdx); });
      if (!isSonata) return;
      clearTimeout(saveTimer);
      saveTimer = setTimeout(function () {
        var rec = progress[id] || { pct: 0, max: 0 };
        rec.pct = Math.round(p); rec.max = Math.max(rec.max || 0, Math.round(p));
        progress[id] = rec; LS.set('progress', progress);
        LS.set('last', { id: id, pct: Math.round(p) });
      }, 300);
    }
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    window.addEventListener('resize', update);
    update();

    /* возобновление чтения */
    var saved = progress[id];
    if (isSonata && saved && saved.pct > 4 && saved.pct < 96 && window.scrollY < 120 && !location.hash) {
      setTimeout(function () {
        toast('Вы остановились на ' + saved.pct + '%', 'Продолжить', function () {
          var r = article.getBoundingClientRect();
          var total = r.height - window.innerHeight * 0.55;
          window.scrollTo({ top: window.scrollY + r.top + total * saved.pct / 100 - window.innerHeight * 0.1 });
        });
      }, 700);
    }
  }

  /* ---------- главная ---------- */
  function initHome() {
    var holder = $('#cards');
    if (!holder) return;
    var progress = LS.get('progress', {});
    var readList = LS.get('read', []);
    var mode = 'life';

    function render() {
      var list = SONATAS.slice();
      if (mode === 'pub') list.sort(function (a, b) { return a.pub - b.pub; });
      holder.innerHTML = list.map(function (s) {
        var max = readList.indexOf(s.id) > -1 ? 100 : ((progress[s.id] || {}).max || 0);
        var label = mode === 'pub' ? ('Вышла ' + s.pub + '-й · ' + s.year) : ('Часть ' + s.num + ' · ' + s.age);
        return '<a class="season-card" data-season="' + s.season + '" href="' + s.href + '">' +
          (max >= 100 ? '<span class="sc-done">✓ прочитано</span>' : '') +
          '<span class="sc-num">' + (mode === 'pub' ? s.pub : s.num) + '</span>' +
          '<span class="sc-season">' + s.seasonName + ' · ' + label + '</span>' +
          '<h3>' + s.title + '</h3>' +
          '<p class="sc-es">' + s.es + ' · ' + s.year + '</p>' +
          '<p class="sc-desc">' + s.desc + '</p>' +
          '<ul class="sc-meta"><li>' + s.place + '</li><li>' + s.age + '</li></ul>' +
          '<span class="sc-bar"><i style="width:' + max + '%"></i></span>' +
          '<span class="sc-cta">' + (max > 3 && max < 100 ? 'Продолжить — ' + max + '%' : 'Открыть →') + '</span></a>';
      }).join('');
    }
    $$('.order-toggle button').forEach(function (b) {
      b.onclick = function () {
        mode = b.getAttribute('data-mode');
        $$('.order-toggle button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        render();
      };
    });
    render();

    var last = LS.get('last', null);
    var cont = $('#continue');
    if (cont && last && byId(last.id) && last.pct > 2 && last.pct < 98) {
      var s = byId(last.id);
      cont.href = s.href;
      cont.textContent = 'Продолжить: ' + s.title + ' — ' + last.pct + '%';
      cont.hidden = false;
    }
  }

  /* ---------- словарь ---------- */
  function initGlossary() {
    var q = $('#q');
    if (!q) return;
    var terms = $$('.term');
    var empty = $('#empty');
    q.addEventListener('input', function () {
      var v = q.value.trim().toLowerCase(), shown = 0;
      terms.forEach(function (t) {
        var ok = !v || t.textContent.toLowerCase().indexOf(v) > -1;
        t.hidden = !ok; if (ok) shown++;
      });
      empty.hidden = shown > 0;
    });
  }

  onReady(function () {
    buildChrome();
    initSonata();
    initHome();
    initGlossary();
  });
})();
