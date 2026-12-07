<!--meta {"title":"5 признаков проблемного грунта · Human House","search":"Интерактивный чек-лист Human House: пять признаков проблемного грунта, которые можно заметить до геологических изысканий — растения, вода, опыт соседей, рельеф и история, тактильный тест. Разрез участка меняется по отметкам: поднимаются грунтовые воды, появляются лужи, трещины у соседей, глина и промерзание. Итог подсказывает срочность геологии.","desc":"15-минутная ревизия участка до геологии: отметьте признаки — разрез участка покажет риски."} -->
<style>
.soil svg{display:block;width:100%;height:auto;border-radius:var(--rl)}
.opt{opacity:0;transition:opacity .45s}
.opt.on{opacity:1}
#gw{transition:transform .6s cubic-bezier(.2,0,0,1)}
.sl{font-size:20px;font-weight:600;fill:#fff}
.sld{font-size:20px;font-weight:700;fill:var(--ink)}
.grunt{grid-template-columns:minmax(0,1fr) minmax(0,1.05fr)}
@media (max-width:900px){.grunt{grid-template-columns:minmax(0,1fr)}}
.scale{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-top:4px}
.scale div{border-radius:10px;padding:10px 12px;background:var(--bg);border:1px solid var(--line);font-size:14px;line-height:1.35;color:var(--mute);transition:background .3s,color .3s,border-color .3s}
.scale b{display:block;font-size:15px;color:var(--ink)}
.scale div.on[data-l=ok]{background:var(--okbg);border-color:var(--ok);color:var(--ink)}
.scale div.on[data-l=warn]{background:var(--warnbg);border-color:var(--warn);color:var(--ink)}
.scale div.on[data-l=bad]{background:var(--badbg);border-color:var(--bad);color:var(--ink)}
@media (max-width:900px){.grunt .side{order:-1}}
</style>
<section class="hero"><div class="wrap">
<span class="kicker"><i class="mark"></i>Гид 2 из 9 · чек-лист</span>
<h1>5 признаков проблемного грунта на&nbsp;участке, которые видно до&nbsp;стройки</h1>
<p class="lead">Прежде чем заказывать дорогостоящую геологию, проведите 15-минутную ревизию участка. Наблюдения не заменят заключения инженера, но покажут «красные флаги» и сэкономят время на переговорах с геологами.</p>
<div class="chips"><span class="chip gold">14 признаков</span><span class="chip">Разрез участка меняется по отметкам</span><span class="chip">Список для геолога</span></div>
</div></section>

<section class="band alt" id="check"><div class="wrap">
<div class="sec-h"><h2>Осмотрите участок и окрестности</h2><p>Отмечайте пункты, которые совпадают с вашей ситуацией. Чем больше галочек — тем срочнее нужны профессиональные изыскания.</p></div>
<div class="clw grunt">
<div id="cl"></div>
<aside class="side">
<figure class="soil card" style="padding:0;overflow:hidden">
<div class="mscroll"><svg viewBox="0 0 800 520" role="img" aria-label="Разрез участка: грунт, вода и признаки, которые вы отметили">
<defs>
<linearGradient id="sk2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--sky1)"/><stop offset="1" stop-color="var(--sky2)"/></linearGradient>
<pattern id="cl2" width="36" height="18" patternUnits="userSpaceOnUse"><rect width="36" height="18" fill="var(--soil3)"/><path d="M4 6h10M20 13h11" stroke="var(--soil2)" stroke-width="2" stroke-linecap="round" opacity=".35"/></pattern>
<pattern id="sd2" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="var(--soil2)"/><circle cx="4" cy="4" r="1.2" fill="var(--soil3)" opacity=".6"/><circle cx="10" cy="10" r="1" fill="var(--soil3)" opacity=".5"/></pattern>
<pattern id="brk2" width="20" height="10" patternUnits="userSpaceOnUse"><rect width="20" height="10" fill="var(--brick)"/><path d="M0 9.5h20M10 0v5M0 5h20M5 5v5M15 5v5" stroke="var(--brick2)" stroke-width="1" opacity=".55"/></pattern>
<clipPath id="ground"><rect y="220" width="800" height="300"/></clipPath>
</defs>
<rect width="800" height="230" fill="url(#sk2)"/>
<!-- низина: склоны по краям -->
<g class="opt" data-k="3-0"><path d="M0 120 C80 130 150 190 200 222 H0Z M800 110 C720 125 650 190 600 222 H800Z" fill="var(--grass)"/>
<path d="M60 150l60 40M740 145l-60 40" stroke="var(--water)" stroke-width="3" stroke-dasharray="6 6"/><path d="M128 196l-14-2 6-10zM672 191l14-2-6-10z" fill="var(--water)"/></g>
<g class="opt" data-k="3-1"><path d="M790 110v112" stroke="var(--ink)" stroke-width="2"/><path d="M782 110h16M782 222h16" stroke="var(--ink)" stroke-width="2"/><rect x="694" y="40" width="90" height="32" rx="16" fill="var(--card)"/><text x="739" y="63" text-anchor="middle" class="sld">&gt; 1 м</text></g>
<!-- слои -->
<rect y="220" width="800" height="32" fill="var(--soil1)"/>
<rect y="252" width="800" height="86" fill="url(#cl2)" id="clay"/>
<rect y="338" width="800" height="92" fill="url(#sd2)"/>
<rect y="430" width="800" height="90" fill="var(--soil4)"/>
<rect y="214" width="800" height="10" fill="var(--grass)"/>
<g class="opt" data-k="3-2"><path d="M230 262 C300 250 480 250 560 266 C520 300 290 302 230 262Z" fill="#2E261C" opacity=".85"/><text x="400" y="288" text-anchor="middle" class="sl">бывшее болото</text></g>
<text x="784" y="278" text-anchor="end" class="sl opt" data-k="4-x">глина</text>
<!-- грунтовые воды -->
<g clip-path="url(#ground)"><g id="gw"><rect y="440" width="800" height="400" fill="var(--water)" opacity=".38"/><path d="M0 440q25-6 50 0t50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0" fill="none" stroke="var(--water)" stroke-width="4"/><text x="784" y="468" text-anchor="end" class="sl">грунтовые воды</text></g></g>
<!-- промерзание и пучение -->
<g class="opt" data-k="4-x"><path d="M0 318H800" stroke="#BFE0F2" stroke-width="3" stroke-dasharray="12 8"/><text x="784" y="312" text-anchor="end" class="sl">глубина промерзания</text></g>
<!-- будущий дом -->
<g id="house">
<rect x="300" y="222" width="14" height="124" id="f1" fill="#A39C91"/><rect x="486" y="222" width="14" height="124" id="f2" fill="#A39C91"/><rect x="300" y="214" width="200" height="12" fill="#A39C91"/>
<path d="M310 214V130L400 70L490 130V214" fill="none" stroke="var(--ink)" stroke-width="3" stroke-dasharray="9 7" opacity=".55"/>
<text x="400" y="170" text-anchor="middle" class="sld" style="opacity:.6">ваш дом</text>
</g>
<!-- растения -->
<g class="opt" data-k="0-0"><g stroke="#6B7B3A" stroke-width="3" stroke-linecap="round"><path d="M142 218V160M156 218V150M170 218V166M184 218V156M198 218V170"/></g><g fill="#7A4F2A"><rect x="152" y="150" width="8" height="22" rx="4"/><rect x="180" y="156" width="8" height="20" rx="4"/></g></g>
<g class="opt" data-k="0-1"><rect x="636" y="120" width="12" height="100" fill="#6B4A2E"/><ellipse cx="642" cy="108" rx="54" ry="44" fill="var(--tree)"/><path d="M600 120q-6 36 0 70M622 128q-4 36 0 66M662 128q4 36 0 66M684 120q6 36 0 70" fill="none" stroke="var(--tree)" stroke-width="7" stroke-linecap="round"/></g>
<g class="opt" data-k="0-2"><g fill="#5C7A3A"><ellipse cx="612" cy="217" rx="26" ry="5"/><ellipse cx="676" cy="217" rx="18" ry="4"/></g><g fill="#D8C7A6" stroke="#8A7556" stroke-width="1.5"><path d="M594 214a7 7 0 0 1 14 0z"/><path d="M616 212a7 7 0 0 1 14 0z"/><path d="M660 214a7 7 0 0 1 14 0z"/><path d="M682 212a7 7 0 0 1 14 0z"/></g></g>
<!-- вода -->
<g class="opt" data-k="1-0"><ellipse cx="252" cy="218" rx="40" ry="7" fill="var(--water)"/><ellipse cx="420" cy="219" rx="30" ry="5" fill="var(--water)"/></g>
<g class="opt" data-k="1-1"><path d="M700 214 C730 214 760 214 800 214 V262 C760 262 740 250 712 230Z" fill="var(--water)"/><text x="790" y="244" text-anchor="end" class="sl">пруд</text></g>
<g class="opt" data-k="1-2"><rect x="530" y="186" width="34" height="30" fill="#8E8A83"/><path d="M524 186l23-18 23 18" fill="none" stroke="var(--roof)" stroke-width="5"/><rect x="536" y="224" width="22" height="236" fill="#5E5850" opacity=".85"/><rect id="wellw" x="538" y="440" width="18" height="20" fill="var(--water)"/><text x="547" y="158" text-anchor="middle" class="sld" style="font-size:17px">колодец</text></g>
<!-- соседи -->
<g class="opt" data-k="2-0"><path d="M0 214V140L60 96L120 140V214Z" fill="url(#brk2)"/><path d="M-6 146L60 90L126 146" fill="none" stroke="var(--roof)" stroke-width="8"/><path d="M78 150l-8 14 10 8-10 14 8 12" fill="none" stroke="var(--bad)" stroke-width="3.5" stroke-linejoin="round"/></g>
<g class="opt" data-k="2-1"><g fill="#7C776F"><rect x="10" y="222" width="8" height="150"/><rect x="56" y="222" width="8" height="150"/><rect x="102" y="222" width="8" height="150"/></g></g>
<g class="opt" data-k="2-2"><path d="M128 64h120a10 10 0 0 1 10 10v26a10 10 0 0 1-10 10h-90l-18 16v-16h-12a10 10 0 0 1-10-10V74a10 10 0 0 1 10-10z" fill="var(--card)" stroke="var(--line2)" stroke-width="2"/><text x="188" y="93" text-anchor="middle" class="sld">«Вода близко»</text></g>
<!-- комок глины -->

</svg></div><p class="mhint">Схему можно листать пальцем →</p>
<div class="legend" style="padding:0 16px 14px"><span><i style="background:var(--soil1)"></i>почвенный слой</span><span><i style="background:var(--soil3)"></i>суглинок или глина</span><span><i style="background:var(--soil2)"></i>песок</span><span><i style="background:var(--water)"></i>грунтовые воды</span><span><i style="background:#A39C91"></i>фундамент вашего дома — ниже глубины промерзания</span></div>
</figure>
<div class="card" style="padding:18px 20px">
<div style="display:flex;align-items:baseline;justify-content:space-between;gap:10px"><span class="small">Галочек</span><span class="big" id="s-n" style="font-size:44px">0</span></div>
<div class="scale" id="scale"><div data-l="ok" data-r="0"><b>0–1</b>скорее благополучный</div><div data-l="warn" data-r="1"><b>2–3</b>есть чёткие риски</div><div data-l="bad" data-r="2"><b>4 и больше</b>участок сложный</div></div>
</div>
<div class="verdict" id="s-v"></div>
<div class="btns" style="margin-top:0"><button class="btn s ghost" id="s-copy">Скопировать для геолога</button><button class="btn s ghost" id="s-reset">Сбросить</button></div>
</aside>
</div>
</div></section>
<div class="sumbar" id="bar"><span id="bar-t">Галочек: 0</span><a href="#s-v">Итог</a></div>

<section class="band"><div class="wrap g2">
<div class="tip"><span class="ic"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h12M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span><div><h3>Ваш следующий шаг</h3><p style="margin-top:6px;color:var(--soft)">Покажите отмеченное геологу при заказе изысканий — он сразу сфокусируется на ваших рисках. Кнопка «Скопировать для геолога» соберёт список.</p></div></div>
<div class="tip" style="background:var(--card);border-color:var(--line)"><span class="ic" style="background:var(--line)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 7v6M12 17h.01" fill="none" stroke="var(--ink)" stroke-width="2.6" stroke-linecap="round"/></svg></span><div><h3>Это предварительный ориентир</h3><p style="margin-top:6px;color:var(--soft)">Окончательное решение о типе фундамента принимает проектировщик на основе отчёта по инженерно-геологическим изысканиям.</p></div></div>
</div></section>
<!--script-->
<script>
{
var G=[
 {t:'«Растительные детективы»: что растёт на участке?',items:[
  {t:'Буйные заросли крапивы, осоки, камыша, рогоза',d:'Классические маркеры высокого уровня грунтовых вод и заболоченности.'},
  {t:'Крупные старые ольха, ива, верба',d:'Деревья-«водохлёбы» тоже указывают на близость воды.'},
  {t:'Частые грибные круги или обильный мох',d:'Признаки повышенной влажности почвы.'}],
  out:function(n){return n>=2?{l:'bad',t:'<b>2 и более галочки:</b> высокая вероятность, что участок подтопляем, — нужен дренаж и особый фундамент.'}:null}},
 {t:'«Водные улики»: куда и как уходит вода?',items:[
  {t:'После дождя или весной долго стоят лужи',d:'Больше суток.'},
  {t:'Рядом естественный водоём или глубокий овраг',d:'Пруд, озеро, река, болото.'},
  {t:'В колодцах рядом вода стоит высоко',d:'Действующие колодцы в радиусе 100–200 м, вода меньше чем в 2–3 м от поверхности.'}],
  out:function(n){return n>=1?{l:'warn',t:'<b>Любая галочка</b> — сигнал обязательно проверить сезонный уровень грунтовых вод.'}:null}},
 {t:'«Соседский опыт»: самый ценный источник',items:[
  {t:'У соседей видны проблемы',d:'Трещины в цоколях или стенах, затопленные подвалы, перекошенные заборы.'},
  {t:'Соседи повсеместно делают сваи или плиту',d:'А не дешёвые ленточные фундаменты. На это стоит обратить внимание.'},
  {t:'Соседи говорят: «плохой, пучинистый грунт» или «вода близко»',d:'Расспросите их — это бесплатно.'}],
  out:function(n){return n>=1?{l:'bad',t:'<b>1 и более галочек</b> — самый серьёзный сигнал. Геология обязательна. Ошибки соседей — ваш лучший учебник.'}:null}},
 {t:'«Рельеф и история»: что видно невооружённым глазом?',items:[
  {t:'Участок в низине, яме или у подножия склона',d:'Сюда будет скатываться вся вода с окрестностей.'},
  {t:'Перепад высот больше 1 метра',d:'Сильный уклон на участке или рядом.'},
  {t:'Раньше здесь было болото, карьер, свалка или русло реки',d:'Можно узнать у старожилов или в архивах.'}],
  out:function(n){return n>=1?{l:'warn',t:'<b>Любая галочка</b> — риск неравномерной просадки фундамента. Нужен расчёт и, возможно, усиленный дренаж.'}:null}},
 {t:'«Тактильный тест»: потрогайте землю',items:[
  {t:'Весной или после дождя почва мажется как пластилин',d:'К лопате липнет комьями — это глина, склонная к сильному морозному пучению.'},
  {t:'Сжатый влажный комок не рассыпается',d:'Признак глинистого, проблемного грунта. Песок — рассыплется.'}],
  out:function(n){return n>=1?{l:'warn',t:'<b>Высокая пучинистость.</b> Фундамент — ниже глубины промерзания, обратная засыпка непучинистым материалом (песок, щебень).'}:null}}
];
var RAISE={'0-0':14,'0-1':12,'0-2':8,'1-0':22,'1-1':22,'1-2':30,'2-2':12,'3-0':22,'3-2':14};
var RES=[
 {l:'ok',t:'Участок, скорее всего, благополучный',p:'Но для полной уверенности и точного расчёта фундамента геологию заказать стоит.'},
 {l:'warn',t:'Есть чёткие риски',p:'Геологические изыскания обязательны. Сообщите геологам о своих наблюдениях.'},
 {l:'bad',t:'Участок сложный',p:'Строительство потребует специальных решений: дренаж, сваи, плита. Экономить на геологии здесь — значит гарантированно перестраивать фундамент.'}
];
var cl=document.getElementById('cl'),last=null;
var api=HH.checklist(cl,G,'grunt-cl',function(st){
  var n=st.n,r=n<=1?0:n<=3?1:2,R=RES[r];
  document.querySelectorAll('.opt[data-k]').forEach(function(o){var k=o.dataset.k;o.classList.toggle('on',k==='4-x'?!!(st.on['4-0']||st.on['4-1']):!!st.on[k])});
  var up=0;Object.keys(st.on).forEach(function(k){up+=RAISE[k]||0});up=Math.min(up,100);
  document.getElementById('gw').setAttribute('transform','translate(0 '+(-up)+')');
  document.getElementById('wellw').setAttribute('y',440-up);document.getElementById('wellw').setAttribute('height',20+up);
  var fc=n===0?'#A39C91':r===0?'#A39C91':r===1?'#D19A3A':'#C1502E';
  ['f1','f2'].forEach(function(id){document.getElementById(id).setAttribute('fill',fc)});
  document.getElementById('s-n').textContent=n;
  document.querySelectorAll('#scale div').forEach(function(d){d.classList.toggle('on',n>0&&+d.dataset.r===r||n===0&&false)});
  var v=document.getElementById('s-v');
  if(n===0){v.dataset.l='';v.innerHTML='<div class="vt">Пока ни одного признака</div><p>Отмечайте то, что видите на участке и вокруг. Разрез над списком меняется вместе с отметками.</p>'}
  else{v.dataset.l=R.l;v.innerHTML='<div class="vt">'+R.t+'</div><p>'+R.p+'</p>'}
  document.getElementById('bar-t').innerHTML='Галочек: <b>'+n+'</b>'+(n?' · '+R.t.toLowerCase():'');
  if(n>0)HH.mark('grunt','done');
});
document.getElementById('s-reset').onclick=function(){api.reset()};
document.getElementById('s-copy').onclick=function(){
  var out=['Наблюдения по участку (ревизия грунта до геологии):'],n=0;
  G.forEach(function(g,gi){g.items.forEach(function(it,ii){if(cl.querySelector('[data-k="'+gi+'-'+ii+'"]').checked){out.push('— '+it.t+'. '+it.d);n++}})});
  if(!n)out.push('— признаков проблемного грунта не замечено.');
  var r=n<=1?0:n<=3?1:2;out.push('');out.push('Итог: '+n+' галоч. — '+RES[r].t.toLowerCase()+'.');
  HH.copy(out.join('\n'));
};
var bar=document.getElementById('bar'),chk=document.getElementById('check');
if('IntersectionObserver' in window){new IntersectionObserver(function(e){bar.classList.toggle('on',e[0].isIntersecting)},{threshold:0.05}).observe(chk)}
}
</script>
