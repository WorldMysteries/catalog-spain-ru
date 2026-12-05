(function(){
var d=document,r=d.documentElement,$=function(s,c){return(c||d).querySelector(s)},ls={get:function(k){try{return localStorage.getItem(k)}catch(e){return null}},set:function(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
function theme(t){r.dataset.theme=t;ls.set('ks-theme',t);d.querySelectorAll('[data-t]').forEach(function(b){b.classList.toggle('on',b.dataset.t===t)})}
d.querySelectorAll('[data-t]').forEach(function(b){b.onclick=function(){theme(b.dataset.t)}});theme(r.dataset.theme);
d.querySelectorAll('[data-fs]').forEach(function(b){b.onclick=function(){var n=Math.min(30,Math.max(15,(parseInt(ls.get('ks-fs'))||20)+(+b.dataset.fs)*2));ls.set('ks-fs',n);r.style.setProperty('--fs',n+'px')}});
var bar=$('#bar');addEventListener('scroll',function(){var h=r.scrollHeight-innerHeight;bar.style.width=(h>0?scrollY/h*100:0)+'%'},{passive:true});
var pg=$('.page');
function saved(){try{return JSON.parse(ls.get('ks-bm'))}catch(e){return null}}
if(pg){
 var file=pg.dataset.page,label=pg.dataset.label,b=$('#bm'),s=saved();
 function mark(){var s=saved();b.classList.toggle('set',!!s&&s.f===file);b.textContent=s&&s.f===file?'Закладка стоит здесь — снять':'Поставить закладку'}
 b.onclick=function(){var s=saved();if(s&&s.f===file){ls.set('ks-bm','null')}else{ls.set('ks-bm',JSON.stringify({f:file,l:label,y:scrollY}))}mark()};mark();
 if(s&&s.f===file&&!location.hash)setTimeout(function(){scrollTo(0,s.y)},50);
 var t;addEventListener('scroll',function(){clearTimeout(t);t=setTimeout(function(){ls.set('ks-pos',JSON.stringify({f:file,l:label,y:scrollY}))},300)},{passive:true});
 addEventListener('keydown',function(e){if(e.target.closest('input,textarea')||e.ctrlKey||e.metaKey||e.altKey)return;var a=$(e.key==='ArrowLeft'?'.pn .p':e.key==='ArrowRight'?'.pn .n':'x');if(a)location.href=a.href});
 d.querySelectorAll('.nref').forEach(function(a){a.addEventListener('click',function(e){var n=d.getElementById(a.getAttribute('href').slice(1));if(!n)return;e.preventDefault();var old=$('.pop');if(old)old.remove();var p=d.createElement('div');p.className='pop';p.innerHTML=n.innerHTML.replace(/<a class="back".*?<\/a>/,'');d.body.appendChild(p);var x=a.getBoundingClientRect();p.style.top=(scrollY+x.bottom+6)+'px';p.style.left=Math.max(8,Math.min(innerWidth-p.offsetWidth-8,x.left+scrollX-20))+'px'})});
 d.addEventListener('click',function(e){if(!e.target.closest('.nref,.pop')){var o=$('.pop');if(o)o.remove()}});
}
var c=$('#cont');if(c){var p;try{p=JSON.parse(ls.get('ks-pos'))}catch(e){}var m=saved();var x=m||p;if(x&&x.f){c.href=x.f;c.hidden=false;c.textContent='Продолжить: '+x.l}}
})();
