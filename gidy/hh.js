/* Общие функции гидов Human House: прогресс, чек-листы, тесты, копирование. */
(function(){
var KEY='hh-gifts-v1';
function load(){try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return {}}}
function save(s){try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}}
var CHECK='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3.2 3L13 4.5" fill="none" stroke="#16130F" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}

var HH=window.HH={
  st:load(),
  esc:esc,
  get:function(k,d){var v=HH.st[k];return v===undefined?d:v},
  set:function(k,v){HH.st[k]=v;save(HH.st)},
  mark:function(id,what){var m=HH.st[what]||{};m[id]=1;HH.st[what]=m;save(HH.st)},
  is:function(id,what){return !!(HH.st[what]||{})[id]},
  toast:function(msg){var t=document.getElementById('toast');if(!t)return;t.textContent=msg;t.classList.add('on');clearTimeout(t._h);t._h=setTimeout(function(){t.classList.remove('on')},2200)},
  copy:function(text){
    function fallback(){var ta=document.createElement('textarea');ta.value=text;ta.setAttribute('readonly','');ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();var ok=false;try{ok=document.execCommand('copy')}catch(e){}document.body.removeChild(ta);HH.toast(ok?'Скопировано':'Выделите текст и скопируйте вручную')}
    try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(function(){HH.toast('Скопировано')},fallback);return}}catch(e){}
    fallback();
  },
  /* Чек-лист: groups = [{t, items:[{t,d}], out:function(n,total){return {l,t}}}] */
  checklist:function(el,groups,key,onChange){
    var saved=HH.get(key,[]);var on={};saved.forEach(function(k){on[k]=1});
    el.innerHTML=groups.map(function(g,gi){
      return '<div class="cl-group" id="'+key+'-g'+gi+'"><div class="cl-head"><span class="num s">'+(gi+1)+'</span><h3>'+g.t+'</h3><span class="cl-count" data-c="'+gi+'"></span></div>'+
      g.items.map(function(it,ii){var id=gi+'-'+ii;return '<label class="ck"><input type="checkbox" data-k="'+id+'"'+(on[id]?' checked':'')+'><span class="box">'+CHECK+'</span><span><span class="t">'+it.t+'</span>'+(it.d?'<span class="d">'+it.d+'</span>':'')+'</span></label>'}).join('')+
      '<div class="cl-out" data-o="'+gi+'" hidden></div></div>';
    }).join('');
    function update(first){
      var st={groups:[],n:0,total:0,on:{}};
      el.querySelectorAll('input[data-k]').forEach(function(i){if(i.checked)st.on[i.dataset.k]=1});
      groups.forEach(function(g,gi){var n=0;g.items.forEach(function(_,ii){if(st.on[gi+'-'+ii])n++});st.groups.push({n:n,total:g.items.length});st.n+=n;st.total+=g.items.length;
        el.querySelector('[data-c="'+gi+'"]').textContent=n+' из '+g.items.length;
        var o=el.querySelector('[data-o="'+gi+'"]');var r=g.out?g.out(n,g.items.length):null;
        if(r&&r.t){o.hidden=false;o.dataset.l=r.l||'';o.innerHTML=r.t}else{o.hidden=true}
      });
      HH.set(key,Object.keys(st.on));
      if(onChange)onChange(st,first);
    }
    el.addEventListener('change',function(e){if(e.target.matches('input[data-k]'))update(false)});
    update(true);
    return {reset:function(){el.querySelectorAll('input[data-k]').forEach(function(i){i.checked=false});update(false)}};
  },
  /* Тест: qs = [{q, o:[...], a:index, why}] ; один вопрос за раз */
  quiz:function(el,qs,opts){
    opts=opts||{};var i=0,score=0,answered=false;
    function render(){
      if(i>=qs.length){
        var r=opts.result?opts.result(score,qs.length):{t:score+' из '+qs.length};
        el.innerHTML='<div class="qz-end"><div class="big">'+score+'<span style="font-size:.45em;color:var(--mute)"> из '+qs.length+'</span></div><p class="qz-rt">'+r.t+'</p><div class="btns"><button class="btn ghost" data-a="again">Пройти ещё раз</button>'+(opts.endBtn||'')+'</div></div>';
        if(opts.onEnd)opts.onEnd(score,qs.length);return;
      }
      var q=qs[i];answered=false;
      el.innerHTML='<div class="qz-top"><span class="qz-n">Вопрос '+(i+1)+' из '+qs.length+'</span><span class="qz-dots">'+qs.map(function(_,k){return '<i class="'+(k<i?'d':k===i?'c':'')+'"></i>'}).join('')+'</span></div>'+
        '<p class="qz-q">'+q.q+'</p><div class="qz-o">'+q.o.map(function(o,k){return '<button data-k="'+k+'">'+o+'</button>'}).join('')+'</div><div class="qz-why" hidden></div>';
    }
    el.addEventListener('click',function(e){
      var b=e.target.closest('button');if(!b)return;
      if(b.dataset.a==='again'){i=0;score=0;render();return}
      if(b.dataset.a==='next'){i++;render();return}
      if(b.dataset.k===undefined||answered)return;
      answered=true;var q=qs[i],k=+b.dataset.k;if(k===q.a)score++;
      el.querySelectorAll('.qz-o button').forEach(function(x){var kk=+x.dataset.k;x.disabled=true;if(kk===q.a)x.className='ok';else if(kk===k)x.className='no'});
      var w=el.querySelector('.qz-why');w.hidden=false;w.innerHTML='<b>'+(k===q.a?'Верно.':'Не совсем.')+'</b> '+q.why+'<div class="btns" style="margin-top:14px"><button class="btn s" data-a="next">'+(i+1<qs.length?'Дальше':'Итог')+'</button></div>';
    });
    render();
  }
};

/* отметка «гид открыт» */
var page=document.body.getAttribute('data-page');
if(page&&page!=='index')HH.mark(page,'seen');

/* новогодняя акция пропадает сама после 31 декабря */
document.querySelectorAll('[data-until]').forEach(function(el){if(Date.now()>=Date.parse(el.dataset.until))el.hidden=true});
/* если браузер не хранит данные, ключ доступа передаётся по ссылкам между гидами (…/tz.html?k=…) */
var nostore=false;try{localStorage.setItem('hh-t','1');localStorage.removeItem('hh-t')}catch(e){nostore=true}
if(window.HH_KEY&&nostore){document.querySelectorAll('a[href]').forEach(function(a){var h=a.getAttribute('href'),m=h.match(/^([a-z]+\.html)(#.*)?$/);if(m)a.setAttribute('href',m[1]+'?k='+encodeURIComponent(window.HH_KEY)+(m[2]||''))})}

/* Гиды на странице Тильды humhouse.ru/gidy открываются во встроенном окне (iframe).
   Ссылки на сайт и телефон открываются во всём окне; страница Тильды отправляет заявку с ТЗ своей формой. */
var inFrame=false;try{inFrame=window.self!==window.top}catch(e){inFrame=true}
HH.parent=null;HH.inFrame=inFrame;
HH.lead=function(data,cb){if(!HH.parent)return false;HH._leadCb=cb;try{window.parent.postMessage({type:'hhg:lead',data:data},HH.parent)}catch(e){HH._leadCb=null;return false}return true};
HH.goal=function(n){if(HH.parent)try{window.parent.postMessage({type:'hhg:goal',name:n},HH.parent)}catch(e){}};
if(inFrame){
  document.documentElement.classList.add('inframe');
  document.querySelectorAll('a[href]').forEach(function(a){if(/^(https?:|tel:|mailto:)/.test(a.getAttribute('href'))&&a.target!=='_blank')a.target='_top'});
  var PARENT=/^https:\/\/(www\.)?humhouse\.ru$|^https?:\/\/project7239362\.tilda\.ws$/;
  window.addEventListener('message',function(e){
    if(e.source!==window.parent||!PARENT.test(e.origin))return;
    var d=e.data||{};
    if(d.type==='hhg:hello'){
      var first=!HH.parent;HH.parent=e.origin;
      if(first)try{window.parent.postMessage({type:'hhg:page',page:page||'index',title:document.title,locked:/(^| )locked( |$)/.test(document.documentElement.className)},e.origin)}catch(x){}
    }else if(d.type==='hhg:lead-result'&&HH._leadCb){var cb=HH._leadCb;HH._leadCb=null;cb(!!d.ok)}
  });
  try{window.parent.postMessage({type:'hhg:ready'},'*')}catch(e){}
}

/* кнопки копирования: data-copy="#id" */
document.addEventListener('click',function(e){var b=e.target.closest('[data-copy]');if(!b)return;var t=document.querySelector(b.dataset.copy);if(t)HH.copy(t.innerText.trim())});
})();
