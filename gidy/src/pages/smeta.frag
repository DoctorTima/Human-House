<!--meta {"title":"Как читать строительную смету · Human House","search":"Гайд Human House «Как читать строительную смету»: найти итог и структуру, разобрать строку сметы по столбцам, четыре красных флага с примерами «плохо» и «хорошо», тренажёр с учебной сметой, где нужно найти ошибки, и список вопросов перед подписанием, который можно скопировать.","desc":"Анатомия строки, 4 красных флага и вопросы перед подписанием. Найдите ошибки в учебной смете."} -->
<style>
.doc{background:#fff;color:#16130F;border-radius:var(--rl);box-shadow:var(--shadow);padding:clamp(16px,2.4vw,28px);border:1px solid var(--line)}
.doc .dh{display:flex;justify-content:space-between;gap:12px;align-items:center;border-bottom:2px solid #16130F;padding-bottom:10px}
.doc .dh b{font-size:18px}
.doc .dh .mark{background:#14120F}
.ln-row{display:grid;grid-template-columns:3em minmax(0,3.2fr) 4.5em 5em 7em 8em;gap:0;margin-top:14px;border:1px solid #D6CDBE;border-radius:12px;overflow:hidden}
.ln-row button{all:unset;box-sizing:border-box;cursor:pointer;padding:10px 10px;border-right:1px solid #E7E0D4;display:grid;gap:4px;align-content:start;transition:background .15s}
.ln-row button:last-child{border-right:0}
.ln-row button:hover,.ln-row button[aria-pressed=true]{background:#F6E3D8}
.ln-row button:focus-visible{outline:2px solid #BC4F2B;outline-offset:-2px}
.ln-row .h{font-size:12px;font-weight:700;color:#A9482A}
.ln-row .v{font-size:15px;font-weight:600;font-variant-numeric:tabular-nums}
.ln-row .num-c{text-align:right}
@media (max-width:760px){.ln-row{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}.ln-row button{border-bottom:1px solid #E7E0D4}.ln-row button:nth-child(2){grid-column:1/-1;order:-1}}
.expl{margin-top:12px;padding:14px 16px;border-radius:12px;background:#F6E3D8;color:#16130F;font-size:16px;min-height:72px}
.stages{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}
.flag{display:grid;gap:10px}
.flag h3{display:flex;gap:10px;align-items:center}
.flag h3 svg{flex:none}
.sm{width:100%;border-collapse:collapse;font-size:15px;background:#fff;color:#16130F}
.sm th{text-align:left;font-size:13px;color:#A9482A;padding:10px;border-bottom:2px solid #16130F;white-space:nowrap}
.sm td{padding:10px;border-bottom:1px solid #E7E0D4;vertical-align:top}
.sm td.n{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}
.sm tr.sec td{font-weight:700;background:#F6F1E7}
.sm tr.it{cursor:pointer;transition:background .15s}
.sm tr.it:hover{background:#FBF6EC}
.sm tr.it.pick{background:#FBE6DE}
.sm tr.it.pick td:first-child{box-shadow:inset 4px 0 0 #A9391D}
.sm tr.res-ok{background:#E5F0E8}
.sm tr.res-hit{background:#FBE6DE}
.sm tr.res-miss{background:#FBF0DA}
.sm .why{display:block;font-size:13px;margin-top:4px;color:#554D44}
.smwrap{border-radius:var(--rl);overflow:hidden;border:1px solid var(--line);background:#fff}
.tot td{font-weight:800;border-bottom:0}
</style>
<section class="hero"><div class="wrap">
<span class="kicker"><i class="mark"></i>Гид 7 из 9 · гайд и тренажёр</span>
<h1>Как читать смету на&nbsp;строительство дома</h1>
<p class="lead">Смету на строительство дома читают в четыре шага: найти итог, разобрать строку, поймать красные флаги и задать правильные вопросы до подписи. В конце — учебная смета, в которой нужно найти ошибки.</p>
<div class="chips"><span class="chip gold">4 шага</span><span class="chip">Анатомия строки</span><span class="chip">Тренажёр «найди ошибку»</span></div>
</div></section>
<div class="tocbar"><div class="wrap"><nav class="toc" aria-label="Шаги"><a href="#st1">1. Итог и структура</a><a href="#st2">2. Строка сметы</a><a href="#st3">3. Красные флаги</a><a href="#train">Тренажёр</a><a href="#st4">4. Вопросы</a></nav></div></div>

<section class="band" id="st1"><div class="wrap g2" style="align-items:center">
<div>
<div class="row"><span class="num">1</span><div><h2>Находим главное: итог и структура</h2></div></div>
<p style="margin-top:14px">Откройте документ и не вчитывайтесь в цифры. Сначала найдите одну итоговую цифру — это стоимость, которую вам озвучили.</p>
<p>Посмотрите на структуру: выделены ли отдельно материалы и работы, насколько логично выстроена смета.</p>
</div>
<div class="doc" aria-label="Схема сметы: разделы и итог">
<div class="dh"><b>Смета на строительство</b><i class="mark"></i></div>
<svg viewBox="0 0 520 260" style="width:100%;height:auto;margin-top:12px" role="img" aria-label="Разделы «Работы» и «Материалы» и обведённая итоговая сумма внизу">
<g font-family="Golos Text, sans-serif">
<rect x="0" y="0" width="520" height="34" rx="6" fill="#F6F1E7"/><text x="12" y="23" font-size="16" font-weight="700" fill="#16130F">Раздел 1. Работы</text>
<g fill="#E7E0D4"><rect x="12" y="46" width="300" height="10" rx="5"/><rect x="12" y="66" width="260" height="10" rx="5"/><rect x="12" y="86" width="280" height="10" rx="5"/></g>
<g fill="#D6CDBE"><rect x="420" y="46" width="88" height="10" rx="5"/><rect x="420" y="66" width="88" height="10" rx="5"/><rect x="420" y="86" width="88" height="10" rx="5"/></g>
<rect x="0" y="110" width="520" height="34" rx="6" fill="#F6F1E7"/><text x="12" y="133" font-size="16" font-weight="700" fill="#16130F">Раздел 2. Материалы</text>
<g fill="#E7E0D4"><rect x="12" y="156" width="290" height="10" rx="5"/><rect x="12" y="176" width="240" height="10" rx="5"/></g>
<g fill="#D6CDBE"><rect x="420" y="156" width="88" height="10" rx="5"/><rect x="420" y="176" width="88" height="10" rx="5"/></g>
<path d="M0 204h520" stroke="#16130F" stroke-width="2"/>
<text x="12" y="238" font-size="18" font-weight="800" fill="#16130F">Итого</text>
<ellipse cx="440" cy="232" rx="78" ry="24" fill="none" stroke="#BC4F2B" stroke-width="4"/>
<rect x="388" y="224" width="104" height="14" rx="7" fill="#16130F"/>
</g></svg>
</div>
</div></section>

<section class="band alt" id="st2"><div class="wrap">
<div class="row"><span class="num">2</span><div><h2>Разбираем строчку сметы</h2></div></div>
<p style="margin-top:14px;max-width:760px;color:var(--soft)">Каждая строка — отдельная работа или материал. Нажмите на любую ячейку, чтобы узнать, что в ней проверять.</p>
<div class="doc" style="margin-top:18px">
<div class="ln-row" id="ln">
<button data-k="0"><span class="h">№ п/п</span><span class="v">14</span></button>
<button data-k="1" aria-pressed="true"><span class="h">Наименование работ и материалов</span><span class="v">Кирпич керамический полнотелый М-150, 250×120×65 мм</span></button>
<button data-k="2"><span class="h">Ед. изм.</span><span class="v">шт</span></button>
<button data-k="3"><span class="h">Кол-во</span><span class="v num-c">12 000</span></button>
<button data-k="4"><span class="h">Цена за ед.</span><span class="v num-c">32 ₽</span></button>
<button data-k="5"><span class="h">Общая стоимость</span><span class="v num-c">384 000 ₽</span></button>
</div>
<div class="expl" id="expl" aria-live="polite"></div>
<p style="font-size:13px;color:#7E7468;margin-top:10px">Учебный пример, цены условные.</p>
</div>
<div style="margin-top:22px">
<h3>Пробегитесь по столбцу «Наименование»: видны ли все ключевые этапы?</h3>
<div class="ch stages" id="stg" role="group" aria-label="Ключевые этапы"></div>
<p class="small" id="stg-t" style="margin-top:10px">Отмечайте этапы, которые нашли в своей смете.</p>
</div>
</div></section>

<section class="band" id="st3"><div class="wrap">
<div class="row"><span class="num">3</span><div><h2>Ищем красные флаги</h2></div></div>
<div class="g2" style="margin-top:22px">
<div class="card flag"><h3><svg width="22" height="26" viewBox="0 0 22 26" aria-hidden="true"><path d="M3 2v22" stroke="var(--ink)" stroke-width="2.4" stroke-linecap="round"/><path d="M4 3h14l-3 5 3 5H4z" fill="var(--bad)"/></svg>Непонятные обобщения</h3>
<div class="bg2"><div class="bad-box"><b>Плохо:</b> «Устройство коробки дома — 1 500 000 руб.»</div><div class="good-box"><b>Хорошо:</b> развёрнутый перечень всех работ по этапам.</div></div>
<p style="color:var(--soft)">Просите детализацию до понятного уровня.</p></div>
<div class="card flag"><h3><svg width="22" height="26" viewBox="0 0 22 26" aria-hidden="true"><path d="M3 2v22" stroke="var(--ink)" stroke-width="2.4" stroke-linecap="round"/><path d="M4 3h14l-3 5 3 5H4z" fill="var(--bad)"/></svg>Неполная комплектация — самый частый</h3>
<div class="bg2"><div class="bad-box"><b>Пример:</b> в смете есть «Монтаж входной двери», а самой двери в материалах нет.</div><div class="good-box"><b>Проверка:</b> на каждую работу есть все нужные материалы.</div></div>
<p style="color:var(--soft)">Если чего-то нет — спрашивайте: это включено в смету или докупается отдельно?</p></div>
<div class="card flag"><h3><svg width="22" height="26" viewBox="0 0 22 26" aria-hidden="true"><path d="M3 2v22" stroke="var(--ink)" stroke-width="2.4" stroke-linecap="round"/><path d="M4 3h14l-3 5 3 5H4z" fill="var(--bad)"/></svg>Материалы без марки и производителя</h3>
<div class="bg2"><div class="bad-box"><b>Плохо:</b> «Утеплитель — 30 м³».</div><div class="good-box"><b>Хорошо:</b> «Утеплитель BASWOOL Фасад 80, 1000×600×100 мм, 30 м³».</div></div>
<p style="color:var(--soft)">Требуйте указать конкретные марки и производителей.</p></div>
<div class="card flag"><h3><svg width="22" height="26" viewBox="0 0 22 26" aria-hidden="true"><path d="M3 2v22" stroke="var(--ink)" stroke-width="2.4" stroke-linecap="round"/><path d="M4 3h14l-3 5 3 5H4z" fill="var(--bad)"/></svg>Нет транспортных и накладных расходов</h3>
<div class="bg2"><div class="bad-box"><b>Сюрприз:</b> «А доставка — это отдельно».</div><div class="good-box"><b>Где искать:</b> отдельный пункт в конце раздела «Работы» или «Материалы» — транспортировка, разгрузка.</div></div>
<p style="color:var(--soft)">Расходы должны быть выделены строкой или включены в стоимость работ и материалов.</p></div>
</div>
</div></section>

<section class="band alt" id="train"><div class="wrap">
<div class="sec-h"><h2>Тренажёр: найдите красные флаги</h2><p>В учебной смете спрятаны три ошибки из списка выше. Нажмите на подозрительные строки и проверьте себя. Цены условные.</p></div>
<div class="smwrap"><div class="scroll"><table class="sm" id="sm"><thead><tr><th>№</th><th>Наименование</th><th>Ед.</th><th style="text-align:right">Кол-во</th><th style="text-align:right">Цена</th><th style="text-align:right">Сумма</th></tr></thead><tbody></tbody></table></div></div>
<div class="btns"><button class="btn" id="sm-check">Проверить</button><button class="btn ghost" id="sm-reset">Заново</button><span class="small" id="sm-n" style="align-self:center">Отмечено: 0</span></div>
<div class="verdict" id="sm-v" hidden style="margin-top:16px"></div>
<div class="card" id="sm-q" hidden style="margin-top:16px"><h3>И последний флаг: чего в этой смете нет совсем?</h3><div class="seg" style="margin-top:12px"><button data-v="0">Кровли</button><button data-v="1">Доставки и разгрузки</button><button data-v="2">Фундамента</button></div><p id="sm-qa" style="margin-top:12px" hidden></p></div>
</div></section>

<section class="band" id="st4"><div class="wrap narrow">
<div class="row"><span class="num">4</span><div><h2>Составляем свой список вопросов</h2></div></div>
<p style="margin-top:14px;color:var(--soft)">Перед подписанием сметы задайте эти вопросы. Кнопка скопирует список — удобно взять на встречу.</p>
<ol class="qlist" id="ql" style="margin-top:16px">
<li>По этой смете я получу дом «под ключ»? Что НЕ входит?</li>
<li>Все ли материалы указаны с конкретными брендами? Могу я выбрать аналог?</li>
<li>Что будет, если какой-то материал подорожает? Кто несёт риски?</li>
<li>Как учитываются изменения? Должен быть порядок: письменное дополнительное соглашение (ДС) к договору с точной стоимостью изменений.</li>
<li>Какой порядок и график платежей?</li>
</ol>
<div class="btns"><button class="btn gold" data-copy="#ql">Скопировать вопросы</button></div>
<p class="small" style="margin-top:14px">Что значит «под ключ» и чем он отличается от White Box — в <a href="otdelka.html">гиде 8</a>.</p>
</div></section>
<!--script-->
<script>
{
var EX=['Порядковый номер строки.','Самое важное поле. Должно быть конкретно: не «кирпич», а «Кирпич керамический полнотелый М-150, 250×120×65 мм».','Единица измерения: штуки, метры, кубометры, квадратные метры.','Количество — объём работы или материала.','Стоимость одной единицы работы или материала.','Общая стоимость = Кол-во × Цена за ед. Здесь: 12 000 × 32 ₽ = 384 000 ₽.'];
var ln=document.getElementById('ln'),ex=document.getElementById('expl');
function show(k){ln.querySelectorAll('button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.k==k)});ex.innerHTML='<b>'+ln.querySelector('[data-k="'+k+'"] .h').textContent+'.</b> '+EX[k]}
ln.addEventListener('click',function(e){var b=e.target.closest('button');if(b)show(b.dataset.k)});show(1);
var STG=['фундамент','стены','перекрытия','кровля','окна'],got=HH.get('smeta-stg',[]);
var sg=document.getElementById('stg');
function stg(){sg.innerHTML=STG.map(function(s){return '<button aria-pressed="'+(got.indexOf(s)>=0)+'">'+s+'</button>'}).join('');var n=got.length;document.getElementById('stg-t').textContent=n===5?'Все ключевые этапы на месте — переходите к красным флагам.':'Найдено '+n+' из 5. Чего нет — спросите, почему этого нет в смете.'}
sg.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var v=b.textContent,k=got.indexOf(v);if(k>=0)got.splice(k,1);else got.push(v);HH.set('smeta-stg',got);stg()});stg();
var R=[
 ['sec','Раздел 1. Работы'],
 [1,'Устройство монолитной плиты фундамента толщиной 200 мм','м²',120,4500,0],
 [2,'Кладка наружных стен из керамического блока 380 мм','м³',54,6000,0],
 [3,'Устройство коробки дома','компл.',1,1500000,1,'Непонятное обобщение: за одной строкой могут скрываться десятки работ. Просите развёрнутый перечень по этапам.'],
 [4,'Монтаж металлочерепицы','м²',180,650,0],
 [5,'Монтаж входной двери','шт',1,12000,1,'Неполная комплектация: монтаж есть, а самой двери в материалах нет. Спросите, входит ли она в смету.'],
 ['sec','Раздел 2. Материалы'],
 [6,'Блок керамический поризованный 12,35 НФ, М-100, 380×250×219 мм','м³',54,15500,0],
 [7,'Утеплитель','м³',30,4800,1,'Материал без марки и производителя: непонятно, что именно привезут. Требуйте конкретную марку.'],
 [8,'Металлочерепица Grand Line Монтеррей 0,5 мм, RAL 7024','м²',180,1100,0],
 [9,'Бетон В25 (М350), П4, F150','м³',24,7800,0]
];
function rub(x){return x.toLocaleString('ru-RU').replace(/ /g,' ')}
var tb=document.querySelector('#sm tbody'),pick={},checked=false,tot=0;
R.forEach(function(r){if(r[0]!=='sec')tot+=r[3]*r[4]});
function table(){tb.innerHTML=R.map(function(r,i){if(r[0]==='sec')return '<tr class="sec"><td colspan="6">'+r[1]+'</td></tr>';
  var cls='it'+(pick[i]?' pick':'');var why='';
  if(checked){cls=r[5]?(pick[i]?'res-hit':'res-miss'):(pick[i]?'res-ok':'');if(r[5])why='<span class="why">'+(pick[i]?'Нашли. ':'Пропустили. ')+r[6]+'</span>';else if(pick[i])why='<span class="why">Здесь всё в порядке: работа или материал описаны конкретно.</span>'}
  return '<tr class="'+cls+'" data-i="'+i+'" tabindex="0"><td>'+r[0]+'</td><td>'+r[1]+why+'</td><td>'+r[2]+'</td><td class="n">'+rub(r[3])+'</td><td class="n">'+rub(r[4])+' ₽</td><td class="n">'+rub(r[3]*r[4])+' ₽</td></tr>'}).join('')+
  '<tr class="tot"><td></td><td>Итого по смете</td><td></td><td></td><td></td><td class="n">'+rub(tot)+' ₽</td></tr>';
  document.getElementById('sm-n').textContent='Отмечено: '+Object.keys(pick).length}
function toggle(tr){if(checked||!tr||!tr.dataset.i)return;var i=+tr.dataset.i;if(pick[i])delete pick[i];else pick[i]=1;table()}
tb.addEventListener('click',function(e){toggle(e.target.closest('tr[data-i]'))});
tb.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();toggle(e.target.closest('tr[data-i]'))}});
document.getElementById('sm-check').onclick=function(){checked=true;table();var hit=0,fp=0;R.forEach(function(r,i){if(r[5]&&pick[i])hit++;if(!r[5]&&pick[i])fp++});
  var v=document.getElementById('sm-v');v.hidden=false;v.dataset.l=hit===3&&!fp?'ok':hit>=2?'warn':'bad';
  v.innerHTML='<div class="vt">Найдено '+hit+' из 3'+(fp?' · лишних отметок: '+fp:'')+'</div><p>'+(hit===3?'Отличный глаз. Остался ещё один флаг — ниже.':'Подсвеченные строки объясняют, что не так. Остался ещё один флаг — ниже.')+'</p>';
  document.getElementById('sm-q').hidden=false};
document.getElementById('sm-reset').onclick=function(){pick={};checked=false;table();document.getElementById('sm-v').hidden=true;document.getElementById('sm-q').hidden=true;document.getElementById('sm-qa').hidden=true;document.querySelectorAll('#sm-q button').forEach(function(b){b.setAttribute('aria-pressed','false')})};
document.querySelector('#sm-q .seg').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;this.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});var a=document.getElementById('sm-qa');a.hidden=false;
  a.innerHTML=b.dataset.v==='1'?'<b style="color:var(--ok)">Верно.</b> Нет ни транспортировки, ни разгрузки. Уточните, включены ли они в цены — иначе «а доставка — это отдельно».':'<b style="color:var(--bad)">Не совсем.</b> Фундамент и кровля в смете есть. Нет транспортировки и разгрузки — уточните, включены ли они в цены.';HH.mark('smeta','done')});
table();
}
</script>
