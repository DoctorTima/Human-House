<!--meta {"title":"Коммуникации на участке · Human House","search":"Интерактивный чек-лист Human House «Коммуникации на участке: 7 пунктов проверки до первой лопаты»: электричество, водоснабжение, канализация, газ, связь, скрытые коммуникации и документы. Схема участка сверху подсвечивает закрытые разделы, показывает расстояния для септика, итоговый контрольный вопрос про ТУ.","desc":"Свет, вода, канализация, газ, связь, чужие сети и документы — 24 проверки со схемой участка."} -->
<style>
.net svg{display:block;width:100%;height:auto}
.nd .c{fill:var(--gold);stroke:#fff;stroke-width:4;transition:fill .3s}
.nd text{font-size:20px;font-weight:800;fill:#fff;text-anchor:middle;dominant-baseline:central}
.nd.ok .c{fill:#5E9C72}
.nd.ok text{fill:#fff}
.ln{transition:opacity .4s}
.ln.off{opacity:1}
.nl{font-size:19px;font-weight:700;fill:var(--ink)}
.nw{font-size:18px;font-weight:600;fill:#fff}
.dim{font-size:18px;font-weight:700;fill:var(--ink)}
.kom{grid-template-columns:minmax(0,1fr) minmax(0,1.05fr)}
@media (max-width:900px){.kom{grid-template-columns:minmax(0,1fr)}}
.ctrlq{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:clamp(18px,3vw,36px);align-items:center}
@media (max-width:820px){.ctrlq{grid-template-columns:minmax(0,1fr)}}
@media (max-width:900px){.kom .side{order:-1}}
</style>
<section class="hero"><div class="wrap">
<span class="kicker"><i class="mark"></i>Гид 3 из 9 · чек-лист</span>
<h1>Коммуникации на участке: 7 проверок до первой лопаты</h1>
<p class="lead">Свет, вода, канализация, газ, связь, чужие сети под землёй и документы. Пока нет письменных технических условий, проект дома строится на догадках — разберём, что проверить заранее.</p>
<div class="chips"><span class="chip gold">24 проверки</span><span class="chip">Схема участка подсвечивает закрытые разделы</span><span class="chip">Расстояния для септика</span></div>
</div></section>

<section class="band alt" id="check"><div class="wrap">
<div class="clw kom">
<div id="cl"></div>
<aside class="side">
<figure class="net card" style="padding:0;overflow:hidden">
<div class="mscroll"><svg viewBox="0 0 800 600" role="img" aria-label="Участок сверху: сети от улицы к дому, септик, скважина, связь и документы">
<defs><pattern id="gr3" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="var(--grass)"/><path d="M4 8l2-4" stroke="var(--tree)" stroke-width="1.3" opacity=".25" stroke-linecap="round"/></pattern></defs>
<rect width="800" height="600" fill="url(#gr3)"/>
<rect width="800" height="70" fill="#8E897F"/><path d="M0 35h800" stroke="#F3EEE6" stroke-width="3" stroke-dasharray="22 18"/>
<text x="16" y="26" class="nw">улица: сети вдоль дороги, если они есть</text>
<!-- магистрали -->
<path class="ln" data-g="1" d="M0 78h800" stroke="var(--water)" stroke-width="6"/>
<path class="ln" data-g="3" d="M0 88h800" stroke="#E0B341" stroke-width="6"/>
<path class="ln" data-g="2" d="M0 98h800" stroke="#8B6A48" stroke-width="5" stroke-dasharray="12 6"/>
<path class="ln" data-g="4" d="M0 106h800" stroke="#4E9A8E" stroke-width="3"/>
<!-- участок -->
<rect x="120" y="130" width="560" height="410" fill="none" stroke="var(--fence)" stroke-width="4" stroke-dasharray="12 7"/>
<!-- дом -->
<rect x="310" y="240" width="210" height="130" fill="var(--wall)" stroke="var(--roof)" stroke-width="3"/><path d="M310 305h210" stroke="var(--roof)" stroke-width="3"/>
<text x="415" y="292" text-anchor="middle" class="nl">дом</text>
<!-- 1 свет -->
<g class="ln" data-g="0"><circle cx="440" cy="120" r="9" fill="#5E5245"/><path d="M440 120 L470 240" stroke="var(--ink)" stroke-width="2.5" stroke-dasharray="6 5"/><rect x="474" y="216" width="18" height="22" rx="3" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/></g>
<rect x="236" y="142" width="190" height="32" rx="16" fill="var(--card)"/><text x="331" y="165" text-anchor="middle" class="nl">≤ 25 м до столба</text>
<!-- 2 вода -->
<g class="ln" data-g="1"><path d="M360 78V240" stroke="var(--water)" stroke-width="5"/><circle cx="650" cy="500" r="14" fill="var(--water)" stroke="#fff" stroke-width="3"/><path d="M640 488 L520 370" stroke="var(--water)" stroke-width="4" stroke-dasharray="7 6"/></g>
<text x="640" y="532" text-anchor="end" class="nl">скважина</text>
<!-- 3 канализация -->
<g class="ln" data-g="2"><rect x="160" y="150" width="56" height="40" rx="10" fill="#8E8A83"/><path d="M310 262 L216 182" stroke="#8B6A48" stroke-width="5"/></g>
<text x="188" y="122" text-anchor="middle" class="nl" style="font-size:17px">септик</text>
<g stroke="var(--ink)" stroke-width="1.6" opacity=".7"><path d="M124 182h34"/><path d="M216 190 L310 240" stroke-dasharray="4 4"/><path d="M216 190 L638 492" stroke-dasharray="4 4"/></g>
<rect x="124" y="198" width="64" height="30" rx="15" fill="var(--card)"/><text x="156" y="219" text-anchor="middle" class="dim">2+ м</text>
<rect x="232" y="214" width="64" height="30" rx="15" fill="var(--card)"/><text x="264" y="235" text-anchor="middle" class="dim">5+ м</text>
<rect x="396" y="408" width="96" height="30" rx="15" fill="var(--card)"/><text x="444" y="429" text-anchor="middle" class="dim">25–50 м</text>
<!-- 4 газ -->
<g class="ln" data-g="3"><path d="M520 88V200 H500 V240" fill="none" stroke="#E0B341" stroke-width="5"/><rect x="508" y="186" width="24" height="18" rx="3" fill="#E0B341"/></g>
<!-- 5 связь -->
<g class="ln" data-g="4"><path d="M740 210 L760 140 L780 210Z" fill="none" stroke="var(--ink)" stroke-width="3"/><path d="M760 140v-10" stroke="var(--ink)" stroke-width="3"/><path d="M742 118a26 26 0 0 1 36 0M734 108a38 38 0 0 1 52 0" fill="none" stroke="#4E9A8E" stroke-width="3"/>
<path d="M640 106 V250 H520" fill="none" stroke="#4E9A8E" stroke-width="3" stroke-dasharray="3 5"/></g>
<!-- 6 скрытое -->
<g class="ln" data-g="5"><path d="M120 430 C260 410 300 520 420 540" stroke="var(--bad)" stroke-width="4" stroke-dasharray="10 7" fill="none"/>
<path d="M120 560 H800" stroke="var(--water)" stroke-width="10" opacity=".6"/><path d="M300 560h30M560 560h30" stroke="#fff" stroke-width="2"/><path d="M330 560l-8-5v10zM590 560l-8-5v10z" fill="#fff"/></g>
<text x="210" y="470" class="nl">чужой кабель?</text><text x="790" y="590" text-anchor="end" class="nl">ливнёвка, канава</text>
<!-- 7 документы -->
<g class="ln" data-g="6"><path d="M26 480h34l8 8h44v62H26z" fill="var(--gold)"/><rect x="36" y="500" width="66" height="40" fill="var(--card)"/><path d="M44 512h50M44 522h40M44 532h46" stroke="var(--line2)" stroke-width="2"/></g>
<!-- номера -->
<g class="nd" data-n="0" transform="translate(410 120)"><circle class="c" r="19"/><text>1</text></g>
<g class="nd" data-n="1" transform="translate(360 204)"><circle class="c" r="19"/><text>2</text></g>
<g class="nd" data-n="2" transform="translate(138 146)"><circle class="c" r="19"/><text>3</text></g>
<g class="nd" data-n="3" transform="translate(560 150)"><circle class="c" r="19"/><text>4</text></g>
<g class="nd" data-n="4" transform="translate(722 170)"><circle class="c" r="19"/><text>5</text></g>
<g class="nd" data-n="5" transform="translate(160 410)"><circle class="c" r="19"/><text>6</text></g>
<g class="nd" data-n="6" transform="translate(112 470)"><circle class="c" r="19"/><text>7</text></g>
</svg></div><p class="mhint">Схему можно листать пальцем →</p>
<figcaption class="small" style="padding:10px 16px 14px">Схема показывает оба пути: подключение к сетям в улице и автономные — скважину и септик. Расстояния для септика — по чек-листу: от дома 5 м, от скважины 25–50 м, от границы 2 м; масштаб 1 м ≈ 20 px. Номера загораются зелёным, когда раздел закрыт.</figcaption>
</figure>
<div class="card" style="padding:18px 20px">
<div style="display:flex;align-items:baseline;justify-content:space-between;gap:10px"><span class="small">Закрыто разделов</span><span class="big" id="s-n" style="font-size:44px">0<span style="font-size:.45em;color:var(--mute)"> из 7</span></span></div>
<div class="meter" id="s-m" style="margin-top:12px"></div>
</div>
</aside>
</div>
</div></section>
<div class="sumbar" id="bar"><span id="bar-t">Закрыто 0 из 7 разделов</span><a href="#final">Итог</a></div>

<section class="band" id="final"><div class="wrap">
<div class="g2" style="align-items:start">
<div class="tip"><span class="ic"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 3L5 14h6l-1 7 8-11h-6z" fill="currentColor"/></svg></span><div><h3>Лайфхак: начните со света</h3><p style="margin-top:6px;color:var(--soft)">Даже если вы планируете газ, стройка идёт на электричестве: инструмент, освещение, бытовка. Решите этот вопрос в первую очередь.</p></div></div>
<div class="card ctrlq" style="grid-template-columns:minmax(0,1fr)">
<div><span class="kicker" style="margin-bottom:8px">Итоговый контрольный вопрос</span>
<h3 style="font-size:22px">У вас на руках письменные ТУ и смета на подключение по всем нужным коммуникациям?</h3>
<div class="seg" id="q" style="margin-top:16px"><button data-v="1" aria-pressed="false">Да, по всем</button><button data-v="0" aria-pressed="false">Нет или не по всем</button></div></div>
<div class="verdict" id="q-v" hidden></div>
</div>
</div>
</div></section>
<!--script-->
<script>
{
var G=[
 {s:'Свет',t:'Электричество — самое важное для начала стройки',items:[
  {t:'Столб и подключение',d:'Столб ЛЭП на границе участка или не дальше 25 м? Иначе нужна дополнительная опора.'},
  {t:'Выделенная мощность',d:'Сколько выделено фактически? 15 кВт — стандарт, но для каменного дома с электроотоплением, сауной, бассейном может не хватить.'},
  {t:'Технические условия (ТУ) получены',d:'Официальный документ сетевой компании: точка подключения и требования.'},
  {t:'Состояние сети',d:'Столбы и провода новые или ветхие? Бывают ли частые отключения? Спросите у соседей.'}]},
 {s:'Вода',t:'Водоснабжение',items:[
  {t:'Центральный водопровод',d:'Проходит ли магистраль по улице? Можно ли подключиться технически и юридически?'},
  {t:'Скважина или колодец — план Б',d:'Если центральной воды нет.'},
  {t:'Глубина и дебет скважины',d:'Разведочное бурение покажет глубину воды и литры в час. Дебет должен покрывать пиковый расход: душ, стиральная машина, полив.'},
  {t:'Качество воды',d:'Лабораторный анализ: вода может быть технической и требовать сложной очистки.'},
  {t:'Водоподготовка в бюджете',d:'Система фильтров — особенно для скважины.'}]},
 {s:'Канализация',t:'Канализация и водоотведение',items:[
  {t:'Центральная канализация',d:'Есть ли? Если да — где колодец для подключения?'},
  {t:'Тип грунта и уровень грунтовых вод',d:'Можно ли септик с полями фильтрации или нужна станция биологической очистки (аэрационная установка)? Подсказки — в <a href="grunt.html">гиде про грунт</a>.'},
  {t:'Место для септика или станции',d:'С учётом расстояний: от дома 5 м, от скважины или колодца 25–50 м, от границы участка 2 м.'},
  {t:'Подъезд для ассенизатора',d:'Без него откачка станет проблемой.'}]},
 {s:'Газ',t:'Газоснабжение',items:[
  {t:'Магистральный газ',d:'Проходит ли газовая труба по улице — главный вопрос.'},
  {t:'ТУ на газ',d:'Получите в газовой службе. Процедура может быть долгой — начните заранее.'},
  {t:'Посчитана альтернатива',d:'Если газа нет — сразу бюджет на электрокотёл, тепловой насос или газгольдер. Это радикально меняет расчёты.'}]},
 {s:'Связь',t:'Связь и интернет',items:[
  {t:'Мобильная связь',d:'Уровень сигнала всех основных операторов на участке. Возможно, понадобится усилитель (репитер).'},
  {t:'Проводной интернет',d:'Какие провайдеры работают в посёлке — спросите в администрации или у соседей. Оптоволокно — идеальный вариант.'},
  {t:'Резерв',d:'Бюджет на спутниковый интернет, если проводного нет, а удалённая работа критична.'}]},
 {s:'Скрытое',t:'Скрытые коммуникации',items:[
  {t:'Чужие кабели и трубы на участке',d:'Закажите схему расположения подземных коммуникаций — её можно запросить у администрации.'},
  {t:'Дренажные канавы и ливнёвка',d:'Куда уходит вода с участка и с дороги? Не окажется ли фундамент на пути потока?'}]},
 {s:'Документы',t:'Документы и согласования',items:[
  {t:'Градостроительный план (ГПЗУ)',d:'В нём указаны красные линии и зоны размещения коммуникаций.'},
  {t:'Разрешение на врезку',d:'По каждому ресурсу — свет, вода, газ — отдельное разрешение от балансодержателя сетей. Без него легально не подключиться.'},
  {t:'Договоры на техприсоединение',d:'Готовы ли типовые договоры? Изучите их стоимость.'}]}
];
G.forEach(function(g){g.out=function(n,t){return n===t?{l:'ok',t:'<b>Раздел закрыт.</b>'}:null}});
var cl=document.getElementById('cl');
HH.checklist(cl,G,'kom-cl',function(st){
  var done=0;
  st.groups.forEach(function(gg,i){var ok=gg.n===gg.total;if(ok)done++;
    var nd=document.querySelector('.nd[data-n="'+i+'"]');nd.classList.toggle('ok',ok);nd.querySelector('text').textContent=ok?'✓':(i+1);
    document.querySelectorAll('.ln[data-g="'+i+'"]').forEach(function(l){l.classList.toggle('off',gg.n===0)});
  });
  document.getElementById('s-n').innerHTML=done+'<span style="font-size:.45em;color:var(--mute)"> из 7</span>';
  document.getElementById('s-m').innerHTML=G.map(function(g,i){var gg=st.groups[i];return '<div class="mrow"><span>'+g.s+'</span><span class="bar"><i style="width:'+(gg.n/gg.total*100)+'%"></i></span><span class="v">'+gg.n+'/'+gg.total+'</span></div>'}).join('');
  document.getElementById('bar-t').innerHTML='Закрыто <b>'+done+' из 7</b> разделов · '+st.n+' из '+st.total+' проверок';
  if(done===7)HH.mark('kommunikacii','done');
});
var q=document.getElementById('q'),qv=document.getElementById('q-v');
function ans(v){q.querySelectorAll('button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.v===String(v))});qv.hidden=false;
  if(v===1){qv.dataset.l='ok';qv.innerHTML='<div class="vt">Вы герой</div><p>Можно приступать к проектированию дома с точным знанием вводных данных. Следующий шаг — <a href="normy.html">посадить дом на участке</a>.</p>';HH.mark('kommunikacii','done')}
  else{qv.dataset.l='bad';qv.innerHTML='<div class="vt">Приоритет №1 — документы</div><p>Не проект дома, а сбор ТУ и смет на подключение. Иначе стройка встанет на моменте, когда нужно подводить сети.</p>'}
  HH.set('kom-q',v);}
q.addEventListener('click',function(e){var b=e.target.closest('button');if(b)ans(+b.dataset.v)});
var sv=HH.get('kom-q',null);if(sv!==null)ans(sv);
var bar=document.getElementById('bar'),chk=document.getElementById('check');
if('IntersectionObserver' in window){new IntersectionObserver(function(e){bar.classList.toggle('on',e[0].isIntersecting)},{threshold:0.05}).observe(chk)}
}
</script>
