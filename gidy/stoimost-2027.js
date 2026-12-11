/* Калькулятор «Сколько стоит каменный дом в 2027 году» (гиды Human House). Исходник страницы: src/pages/stoimost-2027.frag */
{
/* Проекты Human House с humhouse.ru: название, площадь м², цена тёплого контура млн ₽, адрес, этажей */
var P=[['Опал',81.5,6.2,'opal',1],['Гранат',103.27,8,'granat',1],['Агат',123.3,9.4,'agat',1],['Топорково 135',135.1,10.8,'toporkovo',1],['Оникс',139.4,10.2,'onyx',1],['Сердолик',140.1,10.1,'serdolik',1],['Танзанит',151.93,11.76,'tanzanit',1],['Яшма',152.5,9.55,'yashma',2],['BrickHouse',166,11.76,'brickhouse',2],['Авалон',167.8,10.8,'avalon',2],['Топаз',179,12.1,'topaz',2],['Аквамарин',193.5,13.1,'aquamarine',1],['Изумруд',193.9,13.96,'izumrud',1],['Алмаз',195.92,13.3,'almaz',1],['Сапфир',223.2,14.3,'sapfir',2],['Кварц',231.3,15.1,'quartz',2],['Рубин',255.6,17.9,'rubin',1],['Пандора',262.1,19.3,'pandora',2],['Малахит',269.4,18.8,'malahit',1],['Аметист',271.2,18.57,'ametist',1],['Терра',271.7,17,'terra',2],['Турмалин',340.5,21.3,'turmalin',2],['Лазурит',351.7,28.4,'lazurit',2]];
/* линия цен Human House (метод наименьших квадратов по проектам, без Лазурита): млн ₽ = a + b × площадь */
var FIT={1:[1.418,0.0637],2:[0.771,0.0623]};
/* доли этапов в тёплом контуре: фундамент, стены и перекрытия, кровля, окна и дверь */
var SH={1:[.27,.37,.29,.07],2:[.19,.52,.22,.07]};
var CN=['Фундамент','Стены и перекрытия','Кровля','Окна и входная дверь'];
var CL=[.35,.45,.35,.25]; /* доля работ (оценка) */
/* этапы с вариантами: цена за м² дома (фасад — за м² фасада), минимум, доля работ, цвет */
var S=[
 {id:'fac',t:'Фасад',c:'var(--c2)',L:.5,o:[['Без фасада',0],['Штукатурка',3000],['Фиброцемент',5500],['Клинкер',6000],['Кирпич',6500]],fac:1},
 {id:'eng',t:'Инженерия',c:'var(--c3)',L:.4,o:[['Нет',0],['Базовая',9000,1e6],['Комфорт',14000,1.5e6],['Премиум',20000,2.2e6]]},
 {id:'wb',t:'Черновая отделка (White Box)',c:'var(--c4)',L:.55,o:[['Нет',0],['Да',12000]]},
 {id:'fin',t:'Чистовая отделка',c:'var(--c5)',L:.5,o:[['Нет',0],['Эконом',18000],['Комфорт',35000],['Премиум',60000]]},
 {id:'int',t:'Интерьер',c:'var(--c6)',L:.15,o:[['Нет',0],['Базовый',12000],['Комфорт',25000],['Премиум',50000]]}
];
var NET=[['Электричество 15 кВт',169000],['Газ (соцгазификация)',250000],['Скважина',250000],['Септик',150000]],NL=.4;
var PRE=[{fac:0,eng:0,wb:0,fin:0,int:0},{fac:1,eng:2,wb:1,fin:0,int:0},{fac:1,eng:2,wb:1,fin:2,int:0},{fac:1,eng:2,wb:1,fin:2,int:2}];
var SCN=[{m:4.6,w:7.5,t:'Материалы +4,6% (инфляция по опросу Банка России), работы +7,5% (рост зарплат).'},{m:7.4,w:10.4,t:'Если 2027 год повторит 2026-й: материалы +7,4%, работы +10,4%.'}];
var UNTIL=Date.parse('2026-12-31T21:00:00Z');
function promo(){return Date.now()<UNTIL}
var st=HH.get('cena27',null);
if(!st||typeof st!=='object'||!st.v)st={v:1,m:'p',p:6,a:150,f:1,fac:1,eng:2,wb:1,fin:2,int:0,net:[1,1,1,1],s:0};
function save(){HH.set('cena27',st)}
function nb(x){return String(x).replace('.',',')}
function mln(r,d){var v=r/1e6;return v.toLocaleString('ru-RU',{minimumFractionDigits:d==null?2:d,maximumFractionDigits:d==null?2:d})}
function money(r){if(r<1e6)return Math.round(r/1000).toLocaleString('ru-RU')+' тыс. ₽';return mln(r)+' млн ₽'}
function g(L){var s=SCN[st.s];return (1-L)*s.m+L*s.w}
function house(){
  if(st.m==='p'){var p=P[st.p];return {name:p[0],a:p[1],f:p[4],c:p[2]*1e6,slug:p[3],proj:true}}
  var f=FIT[st.f];return {name:'Свой дом',a:st.a,f:st.f,c:(f[0]+f[1]*st.a)*1e6,proj:false}
}
function facA(h){var F=h.a/h.f,Pm=4.3*Math.sqrt(F),H=h.f*3.1+.6;return Math.round(Pm*H*.82+.12*F)}
function calc(){
  var h=house(),rows=[],sh=SH[h.f];
  CN.forEach(function(n,i){var v=h.c*sh[i];rows.push({t:n,grp:'c',c:'var(--c1)',v:v,L:CL[i]})});
  var fa=facA(h);
  S.forEach(function(s){var o=s.o[st[s.id]],v=0;if(o[1]){v=s.fac?o[1]*fa:Math.max(o[1]*h.a,o[2]||0)}rows.push({t:s.t,id:s.id,c:s.c,v:v,L:s.L,opt:o[0]})});
  var nv=0;NET.forEach(function(n,i){if(st.net[i])nv+=n[1]});rows.push({t:'Подключения',id:'net',c:'var(--c7)',v:nv,L:NL});
  var t26=0,t27=0;rows.forEach(function(r){r.g=g(r.L);r.v27=r.v*(1+r.g/100);t26+=r.v;t27+=r.v27});
  return {h:h,rows:rows,t26:t26,t27:t27,fa:fa}
}
/* ---------- разметка ---------- */
var sel=document.getElementById('proj');
sel.innerHTML=P.map(function(p,i){return '<option value="'+i+'">'+p[0]+' · '+nb(p[1])+' м² · '+(p[4]===2?'2 этажа':'1 этаж')+' · '+nb(p[2])+' млн ₽</option>'}).join('');
var rowsEl=document.getElementById('rows');
rowsEl.innerHTML=S.map(function(s,k){return '<div class="srow" data-st="'+s.id+'"><div class="sh"><i class="dot" style="background:'+s.c+'"></i><b>'+s.t+'</b><span class="sv" data-v="'+s.id+'"></span></div><div class="seg sm" role="group" aria-label="'+s.t+'">'+s.o.map(function(o,i){return '<button data-s="'+s.id+'" data-i="'+i+'">'+o[0]+'</button>'}).join('')+'</div><p class="sd" data-d="'+s.id+'"></p></div>'}).join('')+
 '<div class="srow" data-st="net"><div class="sh"><i class="dot" style="background:var(--c7)"></i><b>Подключения на участке</b><span class="sv" data-v="net"></span></div><div class="ch" role="group" aria-label="Подключения">'+NET.map(function(n,i){return '<button data-n="'+i+'">'+n[0]+'</button>'}).join('')+'</div><p class="sd">Ориентиры 2026 года: электричество по ставке за кВт в Московской области, газ по программе соцгазификации, скважина и септик — «от».</p></div>';
function D(s){var o=S.filter(function(x){return x.id===s})[0];return o}
function render(){
  var r=calc(),h=r.h;
  /* дом */
  document.querySelectorAll('#mode button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.m===st.m)});
  document.getElementById('m-p').hidden=st.m!=='p';document.getElementById('m-o').hidden=st.m!=='o';
  sel.value=st.p;
  var p=P[st.p];
  document.getElementById('pinfo').innerHTML='Тёплый контур на humhouse.ru — <b>'+nb(p[2])+' млн ₽</b>, '+Math.round(p[2]*1e3/p[1])+' тыс. ₽/м². <a href="https://humhouse.ru/'+p[3]+'" rel="noopener">Открыть проект</a>';
  document.getElementById('area').value=st.a;document.getElementById('area-v').textContent=st.a;
  document.querySelectorAll('#fl button').forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.f===st.f)});
  var nr=P.map(function(q,i){return [Math.abs(q[1]-st.a)+(q[4]===st.f?0:40),i]}).sort(function(a,b){return a[0]-b[0]}).slice(0,3);
  document.getElementById('near').innerHTML=nr.map(function(x){var q=P[x[1]];return '<a href="https://humhouse.ru/'+q[3]+'" rel="noopener">'+q[0]+' · '+nb(q[1])+' м² · '+nb(q[2])+' млн</a>'}).join('');
  /* пресеты */
  var pi=-1;PRE.forEach(function(pr,i){if(pr.fac===(st.fac?1:0)&&pr.eng===st.eng&&pr.wb===st.wb&&pr.fin===st.fin&&pr.int===st.int)pi=i});
  if(pi<0)PRE.forEach(function(pr,i){var ok=(!!pr.fac===!!st.fac)&&(!!pr.eng===!!st.eng)&&pr.wb===st.wb&&(!!pr.fin===!!st.fin)&&(!!pr.int===!!st.int);if(ok)pi=i});
  document.querySelectorAll('#pre button').forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.p===pi)});
  /* тёплый контур */
  var cs=0;document.getElementById('c-sub').innerHTML=r.rows.filter(function(x){return x.grp==='c'}).map(function(x){cs+=x.v;return '<span>'+x.t+'</span><span>'+money(x.v)+'</span>'}).join('');
  document.getElementById('c-sum').textContent=money(cs);
  /* этапы */
  r.rows.forEach(function(x){if(!x.id)return;var e=document.querySelector('[data-v="'+x.id+'"]');e.textContent=x.v?money(x.v):'0 ₽';e.classList.toggle('z',!x.v)});
  document.querySelectorAll('#rows [data-s]').forEach(function(b){b.setAttribute('aria-pressed',st[b.dataset.s]===+b.dataset.i)});
  document.querySelectorAll('#rows [data-n]').forEach(function(b){b.setAttribute('aria-pressed',!!st.net[+b.dataset.n])});
  var fo=D('fac').o[st.fac],eo=D('eng').o[st.eng];
  document.querySelector('[data-d="fac"]').innerHTML=st.fac?'≈'+r.fa+' м² фасада × '+fo[1].toLocaleString('ru-RU')+' ₽'+(st.fac===4?'. Кирпичу нужна опора на фундаменте — уточните у менеджера.':''):'Фасад можно отделать позже, но надолго оставлять кладку без защиты не стоит.';
  document.querySelector('[data-d="eng"]').innerHTML=st.eng?eo[1].toLocaleString('ru-RU')+' ₽/м², не меньше '+mln(eo[2],1)+' млн ₽ — котельная и вводы стоят денег и в маленьком доме':'Без сетей дом — тёплый контур.';
  document.querySelector('[data-d="wb"]').innerHTML=st.wb?'Штукатурка, стяжка, разводка под отделку — 12 000 ₽/м²':'Без черновой отделки чистовую не начать.';
  document.querySelector('[data-d="fin"]').innerHTML=st.fin?D('fin').o[st.fin][1].toLocaleString('ru-RU')+' ₽/м² с работой и материалами':'Под чистовую: стены и полы готовы, отделку выбираете сами.';
  document.querySelector('[data-d="int"]').innerHTML=st.int?D('int').o[st.int][1].toLocaleString('ru-RU')+' ₽/м²: мебель, кухня, техника, свет':'Мебель и техника — отдельно.';
  /* итог */
  document.getElementById('t27').textContent=mln(r.t27,1);
  var d=r.t27-r.t26;
  document.getElementById('cmp').innerHTML='По ценам 2026 года — <b>'+mln(r.t26)+' млн ₽</b>, в 2027-м <span class="up">+'+money(d)+'</span> ('+(d/r.t26*100).toLocaleString('ru-RU',{maximumFractionDigits:1})+'%). Это '+Math.round(r.t27/h.a/1000)+' тыс. ₽ за м² дома '+nb(h.a)+' м².';
  var grp=[['Тёплый контур','var(--c1)',0,0]];r.rows.forEach(function(x){if(x.grp==='c'){grp[0][2]+=x.v;grp[0][3]+=x.v27}else grp.push([x.t==='Черновая отделка (White Box)'?'Черновая отделка':x.t,x.c,x.v,x.v27])});
  document.getElementById('stack').innerHTML=grp.filter(function(x){return x[3]>0}).map(function(x){return '<i style="width:'+(x[3]/r.t27*100)+'%;background:'+x[1]+'" title="'+x[0]+'"></i>'}).join('');
  document.getElementById('lg').innerHTML=grp.filter(function(x){return x[3]>0}).map(function(x){return '<div><i class="dot" style="background:'+x[1]+'"></i><span style="text-align:left;white-space:normal">'+x[0]+'</span><span class="g6">'+mln(x[2])+'</span><span><b>'+mln(x[3])+'</b></span></div>'}).join('')+'<div style="font-size:13px;color:var(--mute)"><i></i><span style="text-align:left">млн ₽</span><span class="g6">2026</span><span>2027</span></div>';
  document.querySelectorAll('#scn button,#scn2 button').forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.s===st.s)});
  document.getElementById('scn-t').textContent=SCN[st.s].t;
  var pn=document.getElementById('pnote');
  pn.innerHTML=promo()?'<div class="pnote"><b>До 31 декабря — скидка до 800 000 ₽</b> на строительство дома по любому проекту Human House. Условия уточняйте у менеджера: <a href="tel:+79250666020">+7 925 066-60-20</a></div>':'';
  var pl=document.getElementById('plink');pl.href=h.proj?'https://humhouse.ru/'+h.slug:'https://humhouse.ru';pl.textContent=h.proj?'Проект '+h.name:'Проекты Human House';
  document.getElementById('sb-v').textContent=mln(r.t27,1)+' млн ₽';
  /* таблица роста */
  var gr=[['Фундамент',CL[0]],['Стены и перекрытия',CL[1]],['Кровля',CL[2]],['Окна и дверь',CL[3]]].concat(S.map(function(s){return [s.t,s.L]})).concat([['Подключения',NL]]);
  document.querySelector('#gt tbody').innerHTML=gr.map(function(x){return '<tr><td>'+x[0]+'</td><td>'+Math.round(x[1]*100)+'%</td><td><b>+'+g(x[1]).toLocaleString('ru-RU',{minimumFractionDigits:1,maximumFractionDigits:1})+'%</b></td></tr>'}).join('')+'<tr><td><b>Ваш дом целиком</b></td><td></td><td><b>+'+(d/r.t26*100).toLocaleString('ru-RU',{maximumFractionDigits:1})+'%</b></td></tr>';
  chartSel(h);
  window._r=r;
}
/* ---------- график: цена метра по проектам ---------- */
var CW=640,CH=360,M={l:52,r:16,t:16,b:44},X0=60,X1=370,Y0=58,Y1=84;
function cx(a){return M.l+(a-X0)/(X1-X0)*(CW-M.l-M.r)}
function cy(v){return CH-M.b-(v-Y0)/(Y1-Y0)*(CH-M.t-M.b)}
function chart(){
  var s='<svg viewBox="0 0 '+CW+' '+CH+'" role="img" aria-labelledby="sc-tt"><title id="sc-tt">Цена тёплого контура за м² у 23 проектов Human House в зависимости от площади</title>';
  for(var v=60;v<=84;v+=4)s+='<line class="gr" x1="'+M.l+'" x2="'+(CW-M.r)+'" y1="'+cy(v)+'" y2="'+cy(v)+'"/><text x="'+(M.l-8)+'" y="'+(cy(v)+4)+'" text-anchor="end">'+v+'</text>';
  for(var a=100;a<=350;a+=50)s+='<text x="'+cx(a)+'" y="'+(CH-M.b+20)+'" text-anchor="middle">'+a+'</text>';
  s+='<text x="'+(CW-M.r)+'" y="'+(CH-6)+'" text-anchor="end">площадь, м²</text><text x="'+M.l+'" y="'+(M.t-2)+'" text-anchor="start" dy="-2">тыс. ₽/м²</text>';
  [1,2].forEach(function(f){var d='',fi=FIT[f],first=true;for(var a=(f===1?80:150);a<=(f===1?275:345);a+=5){var y=(fi[0]+fi[1]*a)/a*1000;d+=(first?'M':'L')+cx(a).toFixed(1)+' '+cy(y).toFixed(1);first=false}
    s+='<path d="'+d+'" fill="none" stroke="'+(f===1?'var(--c1)':'var(--c3)')+'" stroke-width="2" stroke-dasharray="5 5" opacity=".7"/>'});
  P.forEach(function(p,i){var x=cx(p[1]),y=cy(p[2]*1000/p[1]);
    s+='<g class="pt" data-i="'+i+'" tabindex="0" role="button" aria-label="'+p[0]+', '+nb(p[1])+' м², '+Math.round(p[2]*1000/p[1])+' тыс. ₽ за м²">'+(p[4]===1?'<circle cx="'+x+'" cy="'+y+'" r="7" fill="var(--c1)" stroke="var(--card)" stroke-width="2"/>':'<rect x="'+(x-6.5)+'" y="'+(y-6.5)+'" width="13" height="13" rx="2" fill="var(--c3)" stroke="var(--card)" stroke-width="2"/>')+'</g>'});
  s+='<g id="sc-lb"></g></svg>';
  document.getElementById('sc').innerHTML=s;
}
function chartSel(h){
  document.querySelectorAll('#sc .pt').forEach(function(e){e.classList.toggle('sel',h.proj&&+e.dataset.i===st.p)});
  var lb=document.getElementById('sc-lb');if(!lb)return;
  var v=h.c/h.a/1000,x=cx(h.a),y=cy(v);
  lb.innerHTML=h.proj?'<text class="tl" x="'+x+'" y="'+(y-13)+'" text-anchor="middle">'+h.name+'</text>':'<circle cx="'+x+'" cy="'+y+'" r="9" fill="none" stroke="var(--ink)" stroke-width="2.5"/><text class="tl" x="'+x+'" y="'+(y-15)+'" text-anchor="middle">ваш дом</text>';
}
function tip(i){var p=P[i];document.getElementById('sc-tip').innerHTML='<b>'+p[0]+'</b> · '+nb(p[1])+' м² · '+(p[4]===2?'2 этажа':'1 этаж')+' · '+nb(p[2])+' млн ₽ · <b>'+Math.round(p[2]*1000/p[1])+' тыс. ₽/м²</b>'}
chart();
var sc=document.getElementById('sc');
sc.addEventListener('mouseover',function(e){var t=e.target.closest('.pt');if(t)tip(+t.dataset.i)});
function pick(t){st.m='p';st.p=+t.dataset.i;save();render();tip(st.p);HH.toast(P[st.p][0]+' — в калькуляторе')}
sc.addEventListener('click',function(e){var t=e.target.closest('.pt');if(t)pick(t)});
sc.addEventListener('keydown',function(e){var t=e.target.closest('.pt');if(t&&(e.key==='Enter'||e.key===' ')){e.preventDefault();pick(t)}});
/* ---------- события ---------- */
document.getElementById('mode').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;st.m=b.dataset.m;if(st.m==='o'){var p=P[st.p];st.a=Math.round(p[1]/5)*5;st.f=p[4]}save();render()});
sel.addEventListener('change',function(){st.p=+sel.value;save();render()});
document.getElementById('area').addEventListener('input',function(e){st.a=+e.target.value;if(st.f===2&&st.a<120)st.a=120;save();render()});
document.getElementById('fl').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;st.f=+b.dataset.f;if(st.f===2&&st.a<120)st.a=120;save();render()});
document.getElementById('pre').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var pr=PRE[+b.dataset.p];['fac','eng','wb','fin','int'].forEach(function(k){st[k]=pr[k]});save();render()});
rowsEl.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
  if(b.dataset.n!==undefined){var n=+b.dataset.n;st.net[n]=st.net[n]?0:1;save();render();return}
  var k=b.dataset.s,i=+b.dataset.i,msg='';st[k]=i;
  if(k==='fin'&&i){if(!st.wb){st.wb=1;msg='Чистовая идёт по черновой — включили White Box'}if(!st.eng){st.eng=1;msg='Под чистовую нужны сети — включили базовую инженерию'}}
  if(k==='int'&&i&&!st.fin){st.fin=2;st.wb=1;if(!st.eng)st.eng=1;msg='Мебель ставят в готовый дом — включили чистовую отделку'}
  if(k==='wb'&&!i&&st.fin){st.fin=0;st.int=0;msg='Без черновой нет чистовой — убрали чистовую и интерьер'}
  if(k==='eng'&&!i&&st.fin){st.fin=0;st.int=0;msg='Без сетей нет чистовой — убрали чистовую и интерьер'}
  if(k==='fin'&&!i&&st.int){st.int=0;msg='Без чистовой нет интерьера — убрали интерьер'}
  save();render();if(msg)HH.toast(msg)});
function scn(e){var b=e.target.closest('button');if(!b)return;st.s=+b.dataset.s;save();render()}
document.getElementById('scn').addEventListener('click',scn);document.getElementById('scn2').addEventListener('click',scn);
document.getElementById('copy').addEventListener('click',function(){var r=window._r,h=r.h;
  var L=['Расчёт стоимости дома — Human House',(h.proj?'Проект '+h.name+', ':'Свой дом, ')+nb(h.a)+' м², '+(h.f===2?'2 этажа':'1 этаж'),''];
  r.rows.forEach(function(x){if(x.v)L.push(x.t+(x.opt?' ('+x.opt.toLowerCase()+')':'')+': '+money(x.v)+' → 2027: '+money(x.v27))});
  L.push('','Итого по ценам 2026 года: '+mln(r.t26)+' млн ₽','Прогноз на 2027 год ('+(st.s?'как в 2026 году':'базовый')+'): '+mln(r.t27)+' млн ₽');
  if(promo())L.push('','До 31 декабря — скидка Human House до 800 000 ₽ на строительство дома по любому проекту.');
  L.push('','Расчёт ориентировочный. Калькулятор: '+(/humhouse\.ru$/.test(location.hostname)?'https://humhouse.ru/gidy/stoimost-2027':location.href.split('#')[0]));
  HH.copy(L.join('\n'));HH.goal('gid_price_copy')});
/* мобильная плашка с итогом — когда итог не на экране */
var sb=document.getElementById('sumbar'),sumEl=document.getElementById('sum'),calcEl=document.getElementById('calc');
if('IntersectionObserver' in window){var vis={sum:false,calc:false};var io=new IntersectionObserver(function(es){es.forEach(function(e){vis[e.target.id]=e.isIntersecting});sb.classList.toggle('on',vis.calc&&!vis.sum)},{threshold:0});io.observe(sumEl);io.observe(calcEl)}
render();
}
