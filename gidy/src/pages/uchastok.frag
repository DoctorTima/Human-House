<!--meta {"title":"Проверка участка перед покупкой · Human House","search":"Интерактивный чек-лист Human House для проверки земельного участка перед покупкой: рельеф и геология, коммуникации, юридическая чистота, соседние объекты, ориентация по сторонам света. Отметки считают готовность участка, калькулятор уклона и расчёт тени от дома зимой и летом для широты Москвы.","desc":"21 пункт проверки участка до сделки, калькулятор уклона и тень от дома зимой и летом."} -->
<style>
.plan svg{display:block;width:100%;height:auto}
.zb{cursor:pointer}
.zb circle{fill:var(--gold);stroke:#fff;stroke-width:4}
.zb text{font-size:22px;font-weight:800;fill:#fff;text-anchor:middle;dominant-baseline:central}
.zl{font-size:18px;font-weight:700;fill:var(--ink)}
.zs{font-size:16px;font-weight:600;fill:var(--soft)}
.zw{font-size:17px;font-weight:700;fill:#fff}
.hp rect{fill:var(--card)}.hp text{font-size:15px;font-weight:700;fill:var(--ink);text-anchor:middle}
.scrollx{overflow-x:auto;-webkit-overflow-scrolling:touch}
@media (max-width:600px){.scrollx svg{width:860px;max-width:none}}
.sum .big{margin-top:4px}
.calc{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.2fr);gap:clamp(18px,3vw,36px);align-items:center}
@media (max-width:820px){.calc{grid-template-columns:minmax(0,1fr)}}
.ctrl{display:grid;gap:18px}
.ctrl .val{font-weight:800;font-size:18px;font-variant-numeric:tabular-nums}
.ctrl .lr{display:flex;justify-content:space-between;align-items:baseline;gap:10px}
.readout{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.readout div{background:var(--bg);border:1px solid var(--line);border-radius:12px;padding:12px 14px}
.readout b{display:block;font-size:clamp(18px,2.2vw,24px);line-height:1.15;font-weight:800;letter-spacing:-.02em;font-variant-numeric:tabular-nums}
.readout span{font-size:13px;color:var(--mute)}
@media (max-width:420px){.readout{gap:6px}.readout div{padding:10px}.readout b{font-size:17px}}
</style>
<section class="hero"><div class="wrap">
<span class="kicker"><i class="mark"></i>Гид 1 из 9 · чек-лист</span>
<h1>Как проверить участок перед&nbsp;покупкой</h1>
<p class="lead">Перед покупкой участка под строительство дома проверьте пять зон риска: рельеф, коммуникации, документы, соседей и солнце. Отмечайте, что уже проверили, — сводка покажет, сколько осталось до спокойной сделки.</p>
<div class="chips"><span class="chip gold">21 пункт</span><span class="chip">Калькулятор уклона</span><span class="chip">Тень от дома зимой и летом</span></div>
<figure class="hero-pic plan scrollx">
<svg viewBox="0 0 1200 680" role="img" aria-labelledby="pt">
<title id="pt">План участка сверху: улица с сетями на севере, ваш участок 25 на 40 метров с домом и садом на юг, соседние участки, горизонтали уклона и стороны света</title>
<defs><pattern id="gr" width="18" height="18" patternUnits="userSpaceOnUse"><rect width="18" height="18" fill="var(--grass)"/><path d="M4 9l2-4M12 15l2-4" stroke="var(--tree)" stroke-width="1.4" opacity=".22" stroke-linecap="round"/></pattern>
<g id="tr"><circle r="20" fill="var(--tree)"/><circle r="11" cx="-4" cy="-4" fill="var(--tree2)" opacity=".5"/></g>
<g id="trs"><circle r="13" fill="var(--tree)"/><circle r="7" cx="-3" cy="-3" fill="var(--tree2)" opacity=".5"/></g></defs>
<rect width="1200" height="680" fill="url(#gr)"/>
<!-- улица и сети -->
<rect width="1200" height="84" fill="#8E897F"/><path d="M0 42h1200" stroke="#F3EEE6" stroke-width="3" stroke-dasharray="26 22"/>
<text x="20" y="30" class="zw">улица</text><text x="1180" y="72" class="zw" text-anchor="end">вдоль улицы: ЛЭП, газ, вода</text>
<path d="M0 92h1200" stroke="var(--ink)" stroke-width="1.6" opacity=".55"/>
<g fill="#5E5245"><circle cx="230" cy="92" r="7"/><circle cx="600" cy="92" r="7"/><circle cx="970" cy="92" r="7"/></g>
<path d="M0 99h1200" stroke="#D9A92E" stroke-width="3.5" stroke-dasharray="14 8"/><path d="M0 105h1200" stroke="var(--water)" stroke-width="3.5" stroke-dasharray="14 8"/>
<!-- горизонтали: перепад 0,5 м -->
<g fill="none" stroke="var(--tree2)" stroke-width="1.8" opacity=".5" stroke-dasharray="2 5" stroke-linecap="round">
<path d="M150 140 C400 132 800 148 1050 138"/><path d="M150 290 C400 282 800 298 1050 288"/><path d="M150 440 C400 432 800 448 1050 438"/></g>
<g class="hp"><rect x="1062" y="124" width="76" height="28" rx="14"/><text x="1100" y="144">+1,5 м</text><rect x="1062" y="274" width="76" height="28" rx="14"/><text x="1100" y="294">+1,0 м</text><rect x="1062" y="424" width="76" height="28" rx="14"/><text x="1100" y="444">+0,5 м</text><rect x="1062" y="576" width="76" height="28" rx="14"/><text x="1100" y="596">0,0 м</text></g>
<!-- соседний участок слева -->
<rect x="150" y="110" width="300" height="480" fill="none" stroke="var(--fence)" stroke-width="3"/>
<rect x="380" y="110" width="44" height="86" fill="#CFC8BC"/>
<rect x="230" y="170" width="132" height="108" fill="#77716A"/><rect x="230" y="170" width="132" height="54" fill="#5B5650"/>
<text x="296" y="306" class="zl" text-anchor="middle">соседи</text>
<use href="#tr" x="200" y="440"/><use href="#tr" x="330" y="520"/><use href="#trs" x="400" y="420"/>
<!-- соседний участок справа -->
<rect x="750" y="110" width="300" height="480" fill="none" stroke="var(--fence)" stroke-width="3"/>
<rect x="770" y="110" width="44" height="90" fill="#CFC8BC"/>
<rect x="830" y="176" width="140" height="112" fill="#77716A"/><rect x="830" y="176" width="140" height="56" fill="#5B5650"/>
<text x="900" y="316" class="zl" text-anchor="middle">соседи</text>
<use href="#tr" x="1000" y="470"/><use href="#trs" x="820" y="530"/><use href="#tr" x="930" y="400"/>
<!-- ваш участок -->
<rect x="450" y="110" width="300" height="480" fill="var(--card)" fill-opacity=".28" stroke="var(--goldt)" stroke-width="4"/>
<g fill="var(--gold)" stroke="#fff" stroke-width="2"><rect x="444" y="104" width="12" height="12"/><rect x="744" y="104" width="12" height="12"/><rect x="444" y="584" width="12" height="12"/><rect x="744" y="584" width="12" height="12"/></g>
<rect x="592" y="110" width="16" height="60" fill="#DCD5C9"/><rect x="688" y="110" width="44" height="88" fill="#CFC8BC"/>
<rect x="528" y="170" width="144" height="120" fill="#B5643E"/><rect x="528" y="170" width="144" height="60" fill="#8E4A2E"/><rect x="636" y="186" width="14" height="14" fill="#6E3A24"/>
<text x="600" y="268" class="zw" text-anchor="middle" style="font-size:19px">Ваш дом</text>
<rect x="556" y="290" width="88" height="40" fill="#C9A77C"/><path d="M556 300h88M556 310h88M556 320h88" stroke="#A9855A" stroke-width="1.5"/>
<g fill="#A9855A" opacity=".55"><rect x="560" y="460" width="90" height="12" rx="3"/><rect x="560" y="482" width="90" height="12" rx="3"/><rect x="560" y="504" width="90" height="12" rx="3"/></g>
<use href="#tr" x="495" y="420"/><use href="#tr" x="510" y="540"/><use href="#trs" x="690" y="545"/>
<text x="604" y="400" class="zl" text-anchor="middle">сад на юг</text>
<rect x="462" y="122" width="116" height="30" rx="15" fill="var(--card)"/><text x="520" y="143" class="zl" text-anchor="middle" style="font-size:15px">25 × 40 м</text>
<path d="M726 336v124" stroke="var(--ink)" stroke-width="3"/><path d="M726 474l-9-16h18z" fill="var(--ink)"/>
<text x="712" y="380" class="zs" text-anchor="end">вниз</text><text x="712" y="400" class="zs" text-anchor="end">4%</text>
<!-- солнце -->
<g fill="var(--glow)" stroke="var(--goldt)" stroke-width="2"><circle cx="1160" cy="352" r="16"/><circle cx="62" cy="352" r="16"/><circle cx="640" cy="630" r="20"/></g>
<text x="1160" y="390" class="zs" text-anchor="middle">утро</text><text x="1160" y="410" class="zs" text-anchor="middle">восток</text>
<text x="62" y="390" class="zs" text-anchor="middle">вечер</text><text x="62" y="410" class="zs" text-anchor="middle">запад</text>
<text x="672" y="636" class="zl">полдень · юг</text>
<g transform="translate(1150 630)"><circle r="30" fill="var(--card)" stroke="var(--line2)" stroke-width="2"/><path d="M0-22l7 22H-7z" fill="var(--bad)"/><path d="M0 22l7-22H-7z" fill="var(--mute)"/><text x="-48" y="6" class="zl" text-anchor="middle" style="font-size:16px">С ↑</text></g>
<!-- за краем схемы -->
<path d="M20 640h30" stroke="var(--bad)" stroke-width="3"/><path d="M14 640l12-7v14z" fill="var(--bad)"/>
<text x="60" y="646" class="zs" style="fill:var(--ink)">промзоны, свалки, ЛЭП — не ближе 300 м</text>
<!-- зоны -->
<a href="#g-relief" aria-label="Зона 1: рельеф и геология"><g class="zb" transform="translate(726 312)"><circle r="20"/><text>1</text></g></a>
<a href="#g-seti" aria-label="Зона 2: коммуникации"><g class="zb" transform="translate(520 96)"><circle r="20"/><text>2</text></g></a>
<a href="#g-docs" aria-label="Зона 3: юридическая чистота и границы"><g class="zb" transform="translate(750 590)"><circle r="20"/><text>3</text></g></a>
<a href="#g-sosedi" aria-label="Зона 4: соседи и инфраструктура"><g class="zb" transform="translate(296 224)"><circle r="20"/><text>4</text></g></a>
<a href="#g-solnce" aria-label="Зона 5: солнце"><g class="zb" transform="translate(596 630)"><circle r="20"/><text>5</text></g></a>
</svg>
</figure>
<div class="legend"><span><i style="background:var(--gold)"></i>ваш участок 25 × 40 м и межевые знаки</span><span><i style="background:#B5643E"></i>ваш дом 12 × 10 м: 5 м до улицы, 6,5 м до соседей</span><span><i style="background:#77716A"></i>соседние дома</span><span><i style="background:var(--tree2)"></i>горизонтали через 0,5 м: перепад 1,6 м на 40 м — уклон 4%</span></div>
<p class="cap">Пример хорошего участка в масштабе 1 м = 12 px: дорога и сети на севере, дом ближе к улице, сад и терраса на юг. Номера ведут к разделам чек-листа. На телефоне схему можно листать.</p>
</div></section>

<section class="band alt" id="check"><div class="wrap">
<div class="sec-h"><h2>Чек-лист: 21 пункт</h2><p>Отмечайте только то, что проверили сами или по документам. Отметки сохраняются — можно вернуться после поездки на участок.</p></div>
<div class="clw">
<div id="cl"></div>
<aside class="side">
<div class="card sum">
<span class="small">Проверено</span>
<div class="big" id="s-n">0<span style="font-size:.4em;color:var(--mute)"> из 21</span></div>
<div class="meter" id="s-m" style="margin-top:18px"></div>
</div>
<div class="verdict" id="s-v"><div class="vt">Начните с любой зоны</div><p>Сводка обновляется с каждой отметкой.</p></div>
<div class="btns" style="margin-top:0"><button class="btn s ghost" id="s-copy">Скопировать, что осталось</button><button class="btn s ghost" id="s-reset">Сбросить</button></div>
</aside>
</div>
</div></section>
<div class="sumbar" id="bar"><span id="bar-t">Проверено 0 из 21</span><a href="#s-v">Итог</a></div>

<section class="band" id="slope"><div class="wrap">
<div class="sec-h"><h2>Калькулятор уклона</h2><p>Уклон — это перепад высот, делённый на длину. Идеально — не больше 3–5%. Перепад можно прикинуть нивелиром или по топосъёмке.</p></div>
<div class="card calc">
<div class="ctrl">
<div><div class="lr"><label class="lbl" for="sl-l">Длина участка вдоль склона</label><span class="val" id="sl-lv">30 м</span></div><input type="range" id="sl-l" min="10" max="80" step="1" value="30"></div>
<div><div class="lr"><label class="lbl" for="sl-h">Перепад высот</label><span class="val" id="sl-hv">1,2 м</span></div><input type="range" id="sl-h" min="0" max="6" step="0.1" value="1.2"></div>
<div class="readout"><div><b id="sl-p">4,0%</b><span>уклон</span></div><div><b id="sl-d">48 см</b><span>перепад под домом 12 м</span></div><div><b id="sl-a">2,3°</b><span>угол</span></div></div>
<div class="verdict" id="sl-v"><div class="vt"></div><p></p></div>
</div>
<div><svg id="sl-svg" viewBox="0 0 600 300" style="width:100%;height:auto" role="img" aria-label="Профиль участка с домом"></svg><p class="cap">Профиль нарисован с вертикальным увеличением ×5, чтобы уклон было видно.</p></div>
</div>
</div></section>

<section class="band alt" id="sun"><div class="wrap">
<div class="sec-h"><h2>Где будет тень от дома</h2><p>Зимой солнце в Подмосковье поднимается невысоко, и тень от дома тянется на десятки метров. Выберите день и время — схема покажет, какую часть участка накроет тень.</p></div>
<div class="card calc">
<div class="ctrl">
<div><span class="lbl">День</span><div class="seg" id="sn-d" style="margin-top:8px"><button data-v="-23.44" aria-pressed="true">22 декабря</button><button data-v="0" aria-pressed="false">21 марта</button><button data-v="23.44" aria-pressed="false">22 июня</button></div></div>
<div><div class="lr"><label class="lbl" for="sn-t">Время</label><span class="val" id="sn-tv">13:00</span></div><input type="range" id="sn-t" min="5" max="22" step="0.25" value="13"></div>
<div><span class="lbl">Дом</span><div class="seg" id="sn-h" style="margin-top:8px"><button data-v="6" aria-pressed="true">1 этаж</button><button data-v="9" aria-pressed="false">2 этажа</button></div></div>
<div class="readout"><div><b id="sn-alt">11°</b><span>высота солнца</span></div><div><b id="sn-len">31 м</b><span>длина тени</span></div><div><b id="sn-dir">юг</b><span>солнце</span></div></div>
<p class="small">Расчёт для широты Москвы по московскому времени, без рельефа, деревьев и соседних домов. Дом считается коробкой 11 × 9 м высотой по коньку: 6 м — один этаж, 9 м — два; от скатов тень по краям короче.</p>
</div>
<div><svg id="sn-svg" viewBox="0 0 520 560" style="width:100%;height:auto" role="img" aria-label="Участок сверху с тенью от дома"></svg></div>
</div>
</div></section>
<!--script-->
<script>
{
var G=[
 {id:'g-relief',s:'Рельеф',t:'Рельеф и геология',items:[
  {t:'Нет сильного уклона',d:'Идеально — перепад не более 3–5%. Посчитайте в <a href="#slope">калькуляторе ниже</a>.'},
  {t:'Участок не заболочен',d:'Нет застоя воды после дождя.'},
  {t:'Грунт устойчивый',d:'Нет признаков оползней и просадки.'},
  {t:'Проведено геологическое исследование',d:'Состав грунта, уровень грунтовых вод. Что заметить самому до геологии — в <a href="grunt.html">гиде про грунт</a>.'}]},
 {id:'g-seti',s:'Сети',t:'Коммуникации',items:[
  {t:'Электричество',d:'Есть столбы ЛЭП. Узнайте выделенную мощность: 15 кВт — минимум для дома.'},
  {t:'Вода',d:'Центральный водопровод или скважина — проверьте дебет и качество воды.'},
  {t:'Канализация',d:'Центральная или септик — уточните разрешение на установку.'},
  {t:'Газ',d:'Подведён или нужно газгольдерное решение.'},
  {t:'Дороги',d:'Асфальт или гравий. Кто обслуживает — муниципалитет или СНТ.'}]},
 {id:'g-docs',s:'Документы',t:'Юридическая чистота',items:[
  {t:'Категория и ВРИ по выписке ЕГРН',d:'Категория — «земли населённых пунктов», вид разрешённого использования — ИЖС. Нет арестов, залога, сервитутов.'},
  {t:'Границы участка зафиксированы',d:'Нет споров с соседями.'},
  {t:'Продавец — владелец',d:'Все совладельцы согласны на сделку.'},
  {t:'Нет наследственных и судебных историй',d:'Участок не в наследственной массе и не был в долгих судебных спорах.'}]},
 {id:'g-sosedi',s:'Соседи',t:'Соседние объекты и инфраструктура',items:[
  {t:'Рядом нет вредных объектов',d:'Вредных производств, свалок, ЛЭП — не ближе 300 м от участка.'},
  {t:'Удобный подъезд',d:'Хорошие дороги и зимой.'},
  {t:'Изучен генплан района',d:'Рядом не запланированы трассы и промзоны.'},
  {t:'Есть социальная инфраструктура',d:'Магазины, школа, больница поблизости.'}]},
 {id:'g-solnce',s:'Солнце',t:'Ориентация по сторонам света',items:[
  {t:'Участок не в тени',d:'Соседние дома, лес и склон не закрывают солнце.'},
  {t:'Солнечная сторона — для сада и окон',d:'Жилые комнаты и сад — на юг и восток.'},
  {t:'Побывали на участке утром и вечером',d:'Чтобы своими глазами оценить освещённость.'},
  {t:'Проверили солнце в приложении',d:'Например, Sun Surveyor. Или прикиньте <a href="#sun">тень от дома ниже</a>.'}]}
];
G.forEach(function(g){g.out=function(n,t){return n===t?{l:'ok',t:'<b>Зона проверена.</b>'}:null}});
var cl=document.getElementById('cl');
var api=HH.checklist(cl,G,'uchastok-cl',function(st,first){
  document.querySelectorAll('.cl-group').forEach(function(el,i){el.id=G[i].id});
  document.getElementById('s-n').innerHTML=st.n+'<span style="font-size:.4em;color:var(--mute)"> из '+st.total+'</span>';
  document.getElementById('s-m').innerHTML=G.map(function(g,i){var gg=st.groups[i];return '<div class="mrow"><span>'+g.s+'</span><span class="bar"><i style="width:'+(gg.n/gg.total*100)+'%"></i></span><span class="v">'+gg.n+'/'+gg.total+'</span></div>'}).join('');
  var v=document.getElementById('s-v'),left=st.total-st.n,docs=st.groups[2],l,t,p;
  if(st.n===0){l='';t='Начните с любой зоны';p='Сводка обновляется с каждой отметкой.'}
  else if(left===0){l='ok';t='Участок проверен по всем 21 пунктам';p='Следующий шаг — <a href="grunt.html">признаки проблемного грунта</a> и <a href="kommunikacii.html">ТУ на коммуникации</a>.';HH.mark('uchastok','done')}
  else if(docs.n<docs.total){l='bad';t='Документы проверены не до конца';p='Проверено '+st.n+' из 21. Пока не закрыта юридическая чистота, задаток вносить рискованно: по документам осталось '+(docs.total-docs.n)+'.'}
  else {l='warn';t='Осталось '+left+' '+(left%10===1&&left!==11?'пункт':(left%10>=2&&left%10<=4&&(left<12||left>14))?'пункта':'пунктов');p='Документы в порядке. Пройдите остальное до сделки — кнопка ниже скопирует список для поездки на участок.'}
  v.dataset.l=l;v.innerHTML='<div class="vt">'+t+'</div><p>'+p+'</p>';
  document.getElementById('bar-t').innerHTML='Проверено <b>'+st.n+' из 21</b>'+(l==='bad'?' · документы не закрыты':'');
});
document.getElementById('s-reset').onclick=function(){api.reset()};
document.getElementById('s-copy').onclick=function(){
  var out=['Что осталось проверить на участке:'];
  G.forEach(function(g,gi){var rest=[];g.items.forEach(function(it,ii){var i=cl.querySelector('[data-k="'+gi+'-'+ii+'"]');if(!i.checked)rest.push('— '+it.t+'. '+it.d.replace(/<[^>]+>/g,''))});if(rest.length){out.push('');out.push(g.t+':');out=out.concat(rest)}});
  if(out.length===1)out=['Все 21 пункт проверки участка пройдены.'];
  HH.copy(out.join('\n'));
};
var bar=document.getElementById('bar'),chk=document.getElementById('check');
if('IntersectionObserver' in window){new IntersectionObserver(function(e){bar.classList.toggle('on',e[0].isIntersecting)},{threshold:0.05}).observe(chk)}

/* уклон */
var sl=document.getElementById('sl-l'),sh=document.getElementById('sl-h'),svg=document.getElementById('sl-svg');
function f1(x){return x.toFixed(1).replace('.',',')}
function slope(){
  var L=+sl.value,h=+sh.value,p=h/L*100,ang=Math.atan(h/L)*180/Math.PI,d=Math.round(p/100*12*100);
  document.getElementById('sl-lv').textContent=L+' м';document.getElementById('sl-hv').textContent=f1(h)+' м';
  document.getElementById('sl-p').textContent=f1(p)+'%';document.getElementById('sl-d').textContent=d+' см';document.getElementById('sl-a').textContent=f1(ang)+'°';
  var l,t,q;
  if(p<=3){l='ok';t='Ровный участок';q='Уклон в пределах идеала — фундамент и планировка без сюрпризов.'}
  else if(p<=5){l='ok';t='Допустимый уклон';q='В пределах идеала 3–5%. Под домом перепад '+d+' см — проектировщик учтёт его в цоколе.'}
  else if(p<=10){l='warn';t='Уклон больше идеального';q='Обсудите с проектировщиком фундамент и вертикальную планировку участка: под домом перепад уже '+d+' см.'}
  else {l='bad';t='Сильный уклон';q='Фундамент и подготовка участка заметно усложнятся. Закладывайте геологию и расчёт фундамента до покупки.'}
  if(h>1)q+=' Перепад больше 1 м на участке — повод внимательнее проверить <a href="grunt.html">грунт и рельеф</a>.';
  var v=document.getElementById('sl-v');v.dataset.l=l;v.querySelector('.vt').textContent=t;v.querySelector('p').innerHTML=q;
  // профиль ×5
  var W=600,x0=40,x1=560,y0=200,k=5,dy=Math.min(150,(h/L)*(x1-x0)*k);
  var yA=y0-dy/2,yB=y0+dy/2;function gy(x){return yA+(yB-yA)*(x-x0)/(x1-x0)}
  var hx0=230,hx1=370,hy=Math.min(gy(hx0),gy(hx1));
  svg.innerHTML='<rect width="600" height="300" fill="var(--sky1)"/>'+
   '<path d="M0 '+gy(0)+' L'+x0+' '+yA+' L'+x1+' '+yB+' L600 '+gy(600)+' V300 H0Z" fill="var(--soil1)"/>'+
   '<path d="M0 '+gy(0)+' L600 '+gy(600)+'" stroke="var(--grass)" stroke-width="6"/>'+
   '<rect x="'+hx0+'" y="'+(hy-4)+'" width="'+(hx1-hx0)+'" height="'+(Math.max(gy(hx0),gy(hx1))-hy+10)+'" fill="#A39C91"/>'+
   '<path d="M'+hx0+' '+(hy-4)+'V'+(hy-74)+'L'+((hx0+hx1)/2)+' '+(hy-124)+'L'+hx1+' '+(hy-74)+'V'+(hy-4)+'Z" fill="var(--brick)"/>'+
   '<path d="M'+(hx0-10)+' '+(hy-68)+'L'+((hx0+hx1)/2)+' '+(hy-130)+'L'+(hx1+10)+' '+(hy-68)+'" fill="none" stroke="var(--roof)" stroke-width="9" stroke-linejoin="round"/>'+
   '<rect x="'+(hx0+40)+'" y="'+(hy-62)+'" width="60" height="40" fill="var(--glass)" stroke="#2E2C2A" stroke-width="3"/>'+
   '<path d="M'+x0+' '+yA+'H'+x1+'" stroke="var(--ink)" stroke-dasharray="5 5" opacity=".4"/>'+
   '<path d="M'+(x1-6)+' '+yA+'V'+yB+'" stroke="var(--goldt)" stroke-width="3"/>'+
   '<text x="'+(x1-14)+'" y="'+((yA+yB)/2+5)+'" text-anchor="end" style="font-size:16px;font-weight:700;fill:var(--ink)">'+f1(h)+' м</text>'+
   '<text x="'+((x0+x1)/2)+'" y="290" text-anchor="middle" style="font-size:15px;fill:#fff;font-weight:600">'+L+' м</text>';
}
sl.oninput=slope;sh.oninput=slope;slope();

/* солнце и тень */
var dec=-23.44,hgt=6,tm=document.getElementById('sn-t'),ss=document.getElementById('sn-svg');
function segs(id,cb){var s=document.getElementById(id);s.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;s.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});cb(+b.dataset.v)})}
segs('sn-d',function(v){dec=v;sun()});segs('sn-h',function(v){hgt=v;sun()});tm.oninput=sun;
function hull(P){P.sort(function(a,b){return a[0]-b[0]||a[1]-b[1]});function cr(o,a,b){return (a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0])}var lo=[],up=[];P.forEach(function(p){while(lo.length>=2&&cr(lo[lo.length-2],lo[lo.length-1],p)<=0)lo.pop();lo.push(p)});P.slice().reverse().forEach(function(p){while(up.length>=2&&cr(up[up.length-2],up[up.length-1],p)<=0)up.pop();up.push(p)});up.pop();lo.pop();return lo.concat(up)}
var DIRS=['север','северо-восток','восток','юго-восток','юг','юго-запад','запад','северо-запад'];
function sun(){
  var t=+tm.value,hh=Math.floor(t),mm=Math.round((t-hh)*60);
  document.getElementById('sn-tv').textContent=hh+':'+(mm<10?'0':'')+mm;
  var R=Math.PI/180,phi=55.75*R,d=dec*R,H=15*(t-12.5)*R;
  var sa=Math.sin(phi)*Math.sin(d)+Math.cos(phi)*Math.cos(d)*Math.cos(H),alt=Math.asin(sa);
  var ca=(Math.sin(d)-sa*Math.sin(phi))/(Math.cos(alt)*Math.cos(phi));ca=Math.max(-1,Math.min(1,ca));
  var az=Math.acos(ca)/R;if(H>0)az=360-az;
  var altD=alt/R,up=altD>0.5,len=up?hgt/Math.tan(alt):0;
  document.getElementById('sn-alt').textContent=up?Math.round(altD)+'°':'—';
  document.getElementById('sn-len').textContent=up?(len>99?'> 99 м':Math.round(len)+' м'):'—';
  document.getElementById('sn-dir').textContent=up?DIRS[Math.round(az/45)%8]:'—';
  // участок 25×40 м; 1 м = 10 px; север вверху
  var S=10,ox=135,oy=80,PW=25,PD=40,hx=7,hy=12,hw=11,hd=9;
  var c=[[hx,hy],[hx+hw,hy],[hx+hw,hy+hd],[hx,hy+hd]];
  var sh='';
  if(up){var dx=-Math.sin(az*R)*len,dy=Math.cos(az*R)*len;var pts=c.concat(c.map(function(p){return [p[0]+dx,p[1]+dy]}));
    sh='<path clip-path="url(#pc)" d="M'+hull(pts).map(function(p){return (ox+p[0]*S).toFixed(1)+' '+(oy+p[1]*S).toFixed(1)}).join('L')+'Z" fill="#1d2430" opacity=".38"/>'}
  var sx=260+Math.sin(az*R)*230,sy=280-Math.cos(az*R)*250;
  ss.innerHTML='<defs><clipPath id="pc"><rect x="'+ox+'" y="'+oy+'" width="'+PW*S+'" height="'+PD*S+'"/></clipPath></defs>'+
   '<rect width="520" height="560" fill="'+(up?'var(--grass)':'#1C232C')+'"/>'+
   '<rect x="'+ox+'" y="'+oy+'" width="'+PW*S+'" height="'+PD*S+'" fill="none" stroke="var(--fence)" stroke-width="3" stroke-dasharray="10 6"/>'+
   '<text x="'+(ox+PW*S/2)+'" y="'+(oy-14)+'" text-anchor="middle" style="font-size:14px;fill:var(--soft)">улица · север</text>'+
   '<text x="'+(ox+PW*S/2)+'" y="'+(oy+PD*S+26)+'" text-anchor="middle" style="font-size:14px;fill:var(--soft)">сад · юг · 25 × 40 м</text>'+
   sh+
   '<rect x="'+(ox+hx*S)+'" y="'+(oy+hy*S)+'" width="'+hw*S+'" height="'+hd*S+'" fill="var(--wall)" stroke="var(--roof)" stroke-width="3"/>'+
   '<path d="M'+(ox+hx*S)+' '+(oy+(hy+hd/2)*S)+'h'+hw*S+'" stroke="var(--roof)" stroke-width="3"/>'+
   (up?'<circle cx="'+sx.toFixed(1)+'" cy="'+sy.toFixed(1)+'" r="17" fill="var(--glow)" stroke="var(--goldt)" stroke-width="2"/>':'<text x="260" y="40" text-anchor="middle" style="font-size:16px;font-weight:700;fill:#DCE3EA">Солнце за горизонтом</text>');
  if(up&&dec<0&&t>=12&&t<=13.5)HH.mark('uchastok','seen');
}
sun();
}
</script>
