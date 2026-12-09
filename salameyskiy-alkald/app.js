(function(){
  "use strict";
  var PAGES=[
    {f:"index.html",t:"Обложка и оглавление",g:"Издание"},
    {f:"glava-1.html",t:"Солдаты у Саламеи",n:"Хорнада I · Глава 1",g:"Хорнада первая"},
    {f:"glava-2.html",t:"Чердак и обнажённые шпаги",n:"Хорнада I · Глава 2",g:"Хорнада первая"},
    {f:"glava-3.html",t:"Дон Лопе и Педро Креспо",n:"Хорнада I · Глава 3",g:"Хорнада первая"},
    {f:"glava-4.html",t:"Серенада под окном",n:"Хорнада II · Глава 4",g:"Хорнада вторая"},
    {f:"glava-5.html",t:"Отцовские наставления",n:"Хорнада II · Глава 5",g:"Хорнада вторая"},
    {f:"glava-6.html",t:"Похищение",n:"Хорнада II · Глава 6",g:"Хорнада вторая"},
    {f:"glava-7.html",t:"В лесу на рассвете",n:"Хорнада III · Глава 7",g:"Хорнада третья"},
    {f:"glava-8.html",t:"Алькальд и капитан",n:"Хорнада III · Глава 8",g:"Хорнада третья"},
    {f:"glava-9.html",t:"Суд короля",n:"Хорнада III · Глава 9",g:"Хорнада третья"},
    {f:"posleslovie.html",t:"Послесловие: судьба драмы",n:"Послесловие",g:"Приложения"},
    {f:"geroi.html",t:"Герои и места",n:"Словарь",g:"Приложения"},
    {f:"ob-izdanii.html",t:"Об издании",n:"Справка",g:"Приложения"}
  ];
  var GL={
    crespo:["Педро Креспо","Богатый крестьянин из Саламеи, вдовец, отец Исабели и Хуана. Гордый, рассудительный, острый на язык; в третьей хорнаде избран алькальдом."],
    isabel:["Исабель","Дочь Педро Креспо, красавица, скромная и благочестивая. Жертва капитана."],
    juan:["Хуан","Сын Креспо, горячий юноша; мечтает о военной службе и уходит с доном Лопе."],
    ines:["Инес","Двоюродная сестра Исабели, её подруга и наперсница."],
    capitan:["Дон Альваро де Атайде","Капитан пехотной роты, дворянин. Высокомерен, считает крестьян людьми без чести."],
    lope:["Дон Лопе де Фигероа","Генерал (маэстре де кампо), прославленный и вспыльчивый старый вояка, мучимый болью в ноге. Историческое лицо."],
    mendo:["Дон Мендо","Обедневший идальго, гордый своей родословной и голодный. Комическая пара к трагическому капитану."],
    nuno:["Нуньо","Слуга дона Мендо, вечно голодный и насмешливый."],
    rebolledo:["Реболледо","Солдат-балагур из роты капитана, мечтает о праве держать игорный стол."],
    chispa:["Ла Чиспа","«Искорка» — подруга Реболледо, маркитантка, бойкая певунья."],
    sargento:["Сержант","Помощник капитана; он подсказывает, что у Креспо есть красавица-дочь."],
    rey:["Король Филипп II","Испанский монарх; в 1580 г. ведёт войска на Португалию и в финале проезжает через Саламею."],
    escribano:["Писарь","Секретарь суда, приносит Креспо весть об избрании алькальдом."],
    zalamea:["Саламея","Саламея-де-ла-Серена — городок в Эстремадуре, на пути армии к португальской границе."],
    alcalde:["Алькальд","Выборный глава городского совета и судья первой инстанции в кастильском селении."],
    jornada:["Хорнада","Испанское название действия (акта) в драме Золотого века. В пьесе их три."],
    garrote:["Гаррота","Казнь удушением с помощью железного ошейника и винта; обычно применялась к простолюдинам."],
    honor:["Честь (honra)","Центральное понятие испанской драмы XVII века: доброе имя семьи, которое можно потерять из-за чужого поступка."],
    portugal:["Португальская кампания","1580 год: после пресечения Ависской династии Филипп II заявил права на португальский трон и ввёл туда войска герцога Альбы."]
  };
  window.GLOSSARY=GL;
  var LS=window.localStorage;
  function get(k,d){try{var v=LS.getItem("zal_"+k);return v===null?d:JSON.parse(v)}catch(e){return d}}
  function set(k,v){try{LS.setItem("zal_"+k,JSON.stringify(v))}catch(e){}}

  var root=document.documentElement;
  root.setAttribute("data-theme",get("theme","light"));
  root.style.setProperty("--fs",get("fs",19)+"px");

  var file=(location.pathname.split("/").pop()||"index.html");
  if(file.indexOf(".html")<0)file="index.html";
  var idx=PAGES.findIndex(function(p){return p.f===file});
  if(idx<0)idx=0;
  var isReading=idx>0;

  function el(tag,attrs,html){var e=document.createElement(tag);for(var k in attrs||{})e.setAttribute(k,attrs[k]);if(html!=null)e.innerHTML=html;return e}

  document.addEventListener("DOMContentLoaded",function(){
    var readSet=get("read",{});
    // progress
    var prog=el("div",{id:"progress"});document.body.prepend(prog);
    // bar
    var bar=el("header",{class:"bar"});
    var theme=get("theme","light");
    bar.innerHTML='<div class="bar-in">'+
      '<button class="btn" id="tocBtn" aria-label="Оглавление">☰ <span class="hide-sm">Оглавление</span></button>'+
      '<a class="brand" href="index.html">Саламейский алькальд<small>'+(PAGES[idx].n||"Кальдерон")+'</small></a>'+
      '<div class="tools">'+
        '<button class="btn" id="fsm" aria-label="Меньше шрифт">A−</button>'+
        '<button class="btn" id="fsp" aria-label="Больше шрифт">A+</button>'+
        '<button class="sw l'+(theme==="light"?" on":"")+'" data-th="light" title="Светлая"></button>'+
        '<button class="sw s'+(theme==="sepia"?" on":"")+'" data-th="sepia" title="Сепия"></button>'+
        '<button class="sw d'+(theme==="dark"?" on":"")+'" data-th="dark" title="Тёмная"></button>'+
        (isReading?'<button class="btn" id="bmBtn" title="Закладка">🔖</button>':'')+
      '</div></div>';
    document.body.insertBefore(bar,prog.nextSibling);

    // toc drawer
    var toc=el("nav",{id:"toc","aria-label":"Оглавление"});
    var h='<h3>Оглавление</h3>',lastG="";
    PAGES.forEach(function(p,i){
      if(p.g!==lastG){h+='<div class="grp">'+p.g+'</div>';lastG=p.g}
      h+='<a href="'+p.f+'" class="'+(i===idx?"cur ":"")+(readSet[p.f]?"read":"")+'">'+(p.n?'<span class="n">'+p.n+'</span>':'')+p.t+'</a>';
    });
    var bm=get("bm",null);
    if(bm){var bp=PAGES.find(function(p){return p.f===bm.f});if(bp)h+='<div class="grp">Закладка</div><a href="'+bm.f+'#y='+bm.y+'">🔖 '+bp.t+'</a>'}
    toc.innerHTML=h;
    var veil=el("div",{id:"veil"});
    document.body.appendChild(toc);document.body.appendChild(veil);
    function openToc(o){toc.classList.toggle("open",o);veil.classList.toggle("open",o)}
    document.getElementById("tocBtn").onclick=function(){openToc(!toc.classList.contains("open"))};
    veil.onclick=function(){openToc(false)};

    // toast
    var toast=el("div",{id:"toast"});document.body.appendChild(toast);
    var tt;function say(m){toast.textContent=m;toast.classList.add("show");clearTimeout(tt);tt=setTimeout(function(){toast.classList.remove("show")},1800)}

    // font
    function fs(d){var v=Math.min(26,Math.max(15,get("fs",19)+d));set("fs",v);root.style.setProperty("--fs",v+"px");say("Размер шрифта: "+v)}
    document.getElementById("fsm").onclick=function(){fs(-1)};
    document.getElementById("fsp").onclick=function(){fs(1)};
    // theme
    bar.querySelectorAll(".sw").forEach(function(b){b.onclick=function(){
      set("theme",b.dataset.th);root.setAttribute("data-theme",b.dataset.th);
      bar.querySelectorAll(".sw").forEach(function(x){x.classList.toggle("on",x===b)});
    }});
    // bookmark
    var bmBtn=document.getElementById("bmBtn");
    if(bmBtn){
      if(bm&&bm.f===file)bmBtn.classList.add("on");
      bmBtn.onclick=function(){
        var cur=get("bm",null);
        if(cur&&cur.f===file){set("bm",null);bmBtn.classList.remove("on");say("Закладка снята")}
        else{set("bm",{f:file,y:Math.round(window.scrollY)});bmBtn.classList.add("on");say("Закладка сохранена")}
      };
    }

    // pager
    var main=document.querySelector("main");
    if(isReading&&main){
      var pg=el("nav",{class:"pager"});var s="";
      var pv=PAGES[idx-1],nx=PAGES[idx+1];
      if(pv)s+='<a href="'+pv.f+'"><small>← Назад</small><span>'+pv.t+'</span></a>';
      if(nx)s+='<a class="nx" href="'+nx.f+'"><small>Далее →</small><span>'+nx.t+'</span></a>';
      pg.innerHTML=s;main.appendChild(pg);
    }

    // restore scroll from hash #y=
    var m=location.hash.match(/y=(\d+)/);
    if(m)setTimeout(function(){window.scrollTo(0,+m[1])},60);

    // scroll handlers
    var lastY=window.scrollY,ticking=false,saveT;
    function onScroll(){
      var y=window.scrollY,hgt=document.documentElement.scrollHeight-innerHeight;
      var pct=hgt>0?Math.min(100,y/hgt*100):0;
      prog.style.width=pct+"%";
      bar.classList.toggle("hide",y>lastY&&y>200&&!toc.classList.contains("open"));
      lastY=y;
      if(isReading){
        clearTimeout(saveT);
        saveT=setTimeout(function(){
          set("last",{f:file,y:Math.round(y),t:PAGES[idx].t,n:PAGES[idx].n||""});
          if(pct>90){var r=get("read",{});if(!r[file]){r[file]=1;set("read",r)}}
        },300);
      }
      ticking=false;
    }
    window.addEventListener("scroll",function(){if(!ticking){requestAnimationFrame(onScroll);ticking=true}},{passive:true});
    onScroll();

    // keyboard
    document.addEventListener("keydown",function(e){
      if(e.target.tagName==="INPUT")return;
      if(e.key==="ArrowRight"&&PAGES[idx+1]&&isReading)location.href=PAGES[idx+1].f;
      if(e.key==="ArrowLeft"&&PAGES[idx-1]&&isReading)location.href=PAGES[idx-1].f;
      if(e.key==="Escape")openToc(false);
    });

    // glossary tooltips
    var tip=el("div",{id:"tip"});document.body.appendChild(tip);
    document.querySelectorAll(".t[data-t]").forEach(function(s){
      var g=GL[s.dataset.t];if(!g)return;
      s.setAttribute("tabindex","0");
      function show(){
        tip.innerHTML="<b>"+g[0]+"</b>"+g[1]+'<div style="margin-top:.4rem"><a href="geroi.html#'+s.dataset.t+'">в словарь →</a></div>';
        tip.style.display="block";
        var r=s.getBoundingClientRect(),w=tip.offsetWidth;
        var left=Math.max(8,Math.min(r.left+scrollX,scrollX+innerWidth-w-8));
        tip.style.left=left+"px";tip.style.top=(r.bottom+scrollY+8)+"px";
      }
      s.addEventListener("mouseenter",show);s.addEventListener("focus",show);
      s.addEventListener("click",function(e){e.stopPropagation();show()});
    });
    document.addEventListener("click",function(e){if(!tip.contains(e.target))tip.style.display="none"});
    tip.addEventListener("mouseleave",function(){tip.style.display="none"});

    // cover: resume + read marks
    var res=document.getElementById("resume");
    var last=get("last",null);
    if(res&&last){res.href=last.f+"#y="+last.y;res.textContent="Продолжить: "+(last.n?last.n+" — ":"")+last.t;res.style.display="inline-block"}
    document.querySelectorAll(".card[href]").forEach(function(c){if(readSet[c.getAttribute("href")])c.classList.add("read")});

    // glossary filter
    var flt=document.getElementById("filter");
    if(flt)flt.addEventListener("input",function(){
      var q=flt.value.toLowerCase().trim();
      document.querySelectorAll(".gl .it").forEach(function(it){it.style.display=it.textContent.toLowerCase().indexOf(q)>-1?"":"none"});
    });
  });
})();
