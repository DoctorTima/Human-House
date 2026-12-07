<!--meta {"title":"Словарь строительного сленга · Human House","search":"Словарь строительного сленга Human House: коробка, пирог, тёплая керамика, чаша, болгарка, по шнурке и по маякам, внатяжку, шабашники, White Box. Карточки переворачиваются, интерактивная схема «пирога» стены по слоям и тест «переведите с прорабского».","desc":"Коробка, пирог, маяки, внатяжку — говорим с прорабом на одном языке. Карточки, схема и тест."} -->
<style>
.fc{perspective:1000px;min-height:250px}
.fc button{all:unset;box-sizing:border-box;display:block;width:100%;height:100%;min-height:250px;cursor:pointer;position:relative;transform-style:preserve-3d;transition:transform .55s cubic-bezier(.2,0,0,1);border-radius:var(--rl)}
.fc button:focus-visible{outline:2px solid var(--gold);outline-offset:3px}
.fc button[aria-pressed=true]{transform:rotateY(180deg)}
.fc .f,.fc .b{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;border-radius:var(--rl);padding:22px;display:flex;flex-direction:column;border:1px solid var(--line)}
.fc .f{background:var(--card)}
.fc .b{background:#1E1B16;color:#F3EEE6;transform:rotateY(180deg);border-color:transparent;overflow:auto}
.fc .f svg{width:64px;height:64px;margin-bottom:auto}
.fc .f b{font-size:26px;font-weight:800;letter-spacing:-.01em;line-height:1.1;margin-top:16px}
.fc .f small{margin-top:8px;color:var(--mute)}
.fc .b b{font-size:18px;color:#EBA584}
.fc .b p{margin-top:8px;font-size:15px;line-height:1.45;color:#D9D1C5}
.fc .b q{display:block;margin-top:auto;padding:10px 12px;border-radius:10px;background:rgba(243,238,230,.08);font-weight:500;font-size:15px;line-height:1.4;color:#F3EEE6;quotes:"«" "»"}
.ico2 .l{fill:none;stroke:var(--ink);stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
.ico2 .a{fill:none;stroke:var(--gold);stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
.ico2 .af{fill:var(--gold)}
.pie{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:clamp(18px,3vw,36px);align-items:center}
@media (max-width:820px){.pie{grid-template-columns:minmax(0,1fr)}}
.pie svg{width:100%;height:auto;display:block}
.ly{cursor:pointer;transition:opacity .2s}
.ly:focus{outline:none}
.pie svg.sel .ly{opacity:.35}.pie svg.sel .ly.on{opacity:1}
.pl2{display:grid;gap:8px}
.pl2 button{display:grid;grid-template-columns:18px minmax(0,1fr);gap:12px;align-items:start;text-align:left;padding:12px 14px;border-radius:12px;border:1px solid var(--line2);background:var(--card);cursor:pointer;font-size:15px;line-height:1.4}
.pl2 button i{width:18px;height:18px;border-radius:4px;margin-top:2px}
.pl2 button b{display:block;font-size:16px}
.pl2 button[aria-pressed=true]{border-color:var(--gold);background:var(--goldbg)}
.pl2 button span{color:var(--soft)}
</style>
<section class="hero"><div class="wrap">
<span class="kicker">Гид 9 из 9 · словарь</span>
<h1>Словарь строительного сленга: говорим с&nbsp;прорабом на&nbsp;одном языке</h1>
<p class="lead">Девять слов, которые вы точно услышите на стройке. Нажмите на карточку — она перевернётся и покажет значение и пример из жизни.</p>
</div></section>

<section class="band" style="padding-top:0"><div class="wrap g3" id="cards"></div></section>

<section class="band alt" id="pie"><div class="wrap">
<div class="sec-h"><h2>«Пирог» стены по слоям</h2><p>Пирог — многослойная конструкция из разных материалов: стены, пола, кровли. Например, пирог стены: керамический блок + утеплитель + вентзазор + облицовочный кирпич. Нажмите на слой.</p></div>
<div class="card pie">
<div class="mscroll"><svg viewBox="0 0 640 380" id="pie-svg" role="img" aria-label="Разрез стены: изнутри наружу керамический блок, утеплитель, вентзазор, облицовочный кирпич">
<defs>
<pattern id="cer" width="28" height="22" patternUnits="userSpaceOnUse"><rect width="28" height="22" fill="#C98A64"/><g fill="#A86C49"><rect x="3" y="4" width="4" height="14" rx="1"/><rect x="10" y="4" width="4" height="14" rx="1"/><rect x="17" y="4" width="4" height="14" rx="1"/><rect x="24" y="4" width="3" height="14" rx="1"/></g></pattern>
<pattern id="wool" width="20" height="20" patternUnits="userSpaceOnUse"><rect width="20" height="20" fill="#E9D79A"/><path d="M0 10q5-8 10 0t10 0" fill="none" stroke="#CDB872" stroke-width="2"/></pattern>
<pattern id="brk4" width="40" height="20" patternUnits="userSpaceOnUse"><rect width="40" height="20" fill="#B5643E"/><path d="M0 19h40M20 0v10M0 10h40M10 10v10M30 10v10" stroke="#8E4A2E" stroke-width="2"/></pattern>
</defs>
<rect width="640" height="380" fill="var(--card)"/>
<text x="40" y="34" style="font-size:16px;font-weight:700;fill:var(--soft)">внутри дома</text>
<text x="600" y="34" text-anchor="end" style="font-size:16px;font-weight:700;fill:var(--soft)">улица</text>
<rect x="40" y="56" width="14" height="270" fill="#EDE7DC" stroke="var(--line2)"/>
<g class="ly" data-k="0" tabindex="0"><rect x="54" y="56" width="250" height="270" fill="url(#cer)"/></g>
<g class="ly" data-k="1" tabindex="0"><rect x="304" y="56" width="120" height="270" fill="url(#wool)"/></g>
<g class="ly" data-k="2" tabindex="0"><rect x="424" y="56" width="40" height="270" fill="#DCE8EE"/><path d="M444 300v-220" stroke="#7FB2CF" stroke-width="3" stroke-dasharray="8 6"/><path d="M444 76l-7 12h14z" fill="#7FB2CF"/></g>
<g class="ly" data-k="3" tabindex="0"><rect x="464" y="56" width="120" height="270" fill="url(#brk4)"/></g>
<g style="font-size:15px;font-weight:700;fill:var(--ink)" text-anchor="middle">
<text x="179" y="352">керамический блок</text><text x="364" y="352">утеплитель</text><text x="444" y="372">вентзазор</text><text x="524" y="352">облицовка</text></g>
<path d="M444 330v26" stroke="var(--ink)" stroke-width="1.5"/>
</svg></div><p class="mhint">Схему можно листать пальцем →</p>
<div class="pl2" id="pl2"></div>
</div>
<p class="cap">Схема без масштаба: толщина слоёв зависит от проекта.</p>
</div></section>

<section class="band"><div class="wrap g2" style="align-items:start">
<div>
<div class="sec-h"><h2>Переведите с прорабского</h2><p>9 фраз со стройки. Что на самом деле имеет в виду прораб?</p></div>
<div class="card qz" id="qz"></div>
</div>
<div class="tip" style="display:block;margin-top:clamp(0px,6vw,92px)"><h3>Коробка или White Box?</h3><p style="margin-top:8px;color:var(--soft)">Это не только сленг, но и стадии готовности дома — от них зависит, что войдёт в смету. Чем они отличаются и что входит в каждую — в <a href="otdelka.html">гиде 8</a>.</p></div>
</div></section>
<!--script-->
<script>
{
var W=[
 {t:'Коробка',d:'Остов дома: фундамент, стены, перекрытия и крыша без отделки, окон, дверей и коммуникаций.',e:'Строим коробку до зимы, а отделку оставим на весну.',i:'<path class="l" d="M8 56V28L32 10l24 18v28z"/><path class="a" d="M8 56h48"/>'},
 {t:'Пирог',d:'Многослойная конструкция из разных материалов — стены, пола, кровли. Например, пирог стены: керамический блок + утеплитель + вентзазор + облицовочный кирпич.',e:'Давайте сделаем пирог пола по уму, чтобы не топтаться по бетону.',i:'<rect class="l" x="8" y="12" width="48" height="40" rx="2"/><path class="a" d="M8 24h48M8 34h48M8 44h48"/>'},
 {t:'Тёплая керамика',d:'Крупноформатный поризованный керамический блок.',e:'Вы хотите стены из газобетона или из тёплой керамики?',i:'<rect class="l" x="8" y="16" width="48" height="32" rx="2"/><path class="a" d="M16 22v20M24 22v20M32 22v20M40 22v20M48 22v20"/>'},
 {t:'Чаша',d:'Углубление-колодец в фундаменте или плите для технологического оборудования, например насоса.',e:'Не забудьте про чашу под скважинный насос в плите.',i:'<path class="l" d="M4 24h18v18h20V24h18"/><path class="l" d="M4 36h12M48 36h12"/><rect class="af" x="27" y="30" width="10" height="10" rx="2"/>'},
 {t:'Болгарка',d:'Углошлифовальная машина.',e:'Режьте арматуру болгаркой, а не автогеном.',i:'<circle class="a" cx="20" cy="36" r="13"/><path class="l" d="M28 30h26a4 4 0 0 1 0 8H28"/><circle class="l" cx="20" cy="36" r="3"/>'},
 {t:'По шнурке, по маякам',d:'Сделать идеально ровно. «Шнурка» — разметочный шнур, «маяки» — направляющие для штукатурки.',e:'Клади плитку строго по маякам, чтобы потом не переделывать.',i:'<path class="l" d="M8 50V18M56 50V18"/><path class="a" d="M8 26h48"/><path class="l" d="M20 50V34M32 50V34M44 50V34"/>'},
 {t:'Внатяжку',d:'Сделать что-то с минимальным запасом, почти впритык. Часто с негативным оттенком.',e:'Эту проводку они сделали внатяжку, лучше бы с запасом.',i:'<circle class="l" cx="10" cy="32" r="5"/><circle class="l" cx="54" cy="32" r="5"/><path class="a" d="M15 32h34"/><path class="l" d="M28 24l4 8-4 8M36 24l-4 8 4 8"/>'},
 {t:'Шабашники',d:'Разовые рабочие или бригады без официального договора, часто низкой квалификации.',e:'Мы с шабашниками не работаем.',i:'<path class="l" d="M10 40a22 22 0 0 1 44 0z"/><path class="l" d="M6 40h52"/><path class="a" d="M24 52l16-6M24 46l16 6"/>'},
 {t:'Вайт бокс (White Box)',d:'Стандартный базовый уровень отделки: дом готов к финальной индивидуальной доработке под конкретного владельца.',e:'Считаем «коробку» или «вайт бокс»?',i:'<path class="l" d="M10 22l22-10 22 10v26L32 58 10 48z"/><path class="l" d="M10 22l22 10 22-10M32 32v26"/>'}
];
document.getElementById('cards').innerHTML=W.map(function(w,k){return '<div class="fc"><button aria-pressed="false" aria-label="'+w.t+': перевернуть карточку"><span class="f"><svg class="ico2" viewBox="0 0 64 64" aria-hidden="true">'+w.i+'</svg><b>«'+w.t+'»</b><small>Нажмите, чтобы узнать значение</small></span><span class="b"><b>«'+w.t+'»</b><p>'+w.d+'</p><q>'+w.e+'</q></span></button></div>'}).join('');
var seen={};
document.getElementById('cards').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);var k=[].indexOf.call(this.querySelectorAll('.fc button'),b);seen[k]=1;if(Object.keys(seen).length===9)HH.mark('sleng','seen')});
var L=[['#C98A64','Керамический блок','Несущий слой стены — та самая «тёплая керамика».'],['#E9D79A','Утеплитель','Слой, который сохраняет тепло в доме.'],['#DCE8EE','Вентзазор','Воздушный зазор между утеплителем и облицовкой: по нему уходит влага.'],['#B5643E','Облицовочный кирпич','Внешний слой: защищает стену и формирует фасад.']];
var pl=document.getElementById('pl2'),ps=document.getElementById('pie-svg');
pl.innerHTML=L.map(function(l,k){return '<button data-k="'+k+'" aria-pressed="false"><i style="background:'+l[0]+'"></i><span><b>'+(k+1)+'. '+l[1]+'</b>'+l[2]+'</span></button>'}).join('');
function pick(k){ps.classList.add('sel');ps.querySelectorAll('.ly').forEach(function(g){g.classList.toggle('on',g.dataset.k==k)});pl.querySelectorAll('button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.k==k)})}
pl.addEventListener('click',function(e){var b=e.target.closest('button');if(b)pick(b.dataset.k)});
ps.addEventListener('click',function(e){var g=e.target.closest('.ly');if(g)pick(g.dataset.k)});
ps.addEventListener('keydown',function(e){var g=e.target.closest('.ly');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();pick(g.dataset.k)}});
HH.quiz(document.getElementById('qz'),[
 {q:'«Строим коробку до зимы, а отделку оставим на весну». Что построят до зимы?',o:['Фундамент, стены, перекрытия и крышу — без отделки, окон и коммуникаций','Дом под ключ','Временную бытовку'],a:0,why:'Коробка — остов дома без отделки, окон, дверей и коммуникаций.'},
 {q:'«Давайте сделаем пирог пола по уму». О чём речь?',o:['О празднике после заливки','О многослойной конструкции пола из разных материалов','О деревянном настиле'],a:1,why:'Пирог — многослойная конструкция: стены, пола или кровли.'},
 {q:'«Вы хотите стены из газобетона или из тёплой керамики?» Что такое тёплая керамика?',o:['Керамическая плитка с подогревом','Кирпич с тёплым полом','Крупноформатный поризованный керамический блок'],a:2,why:'Тёплая керамика — крупноформатный поризованный керамический блок.'},
 {q:'«Не забудьте про чашу под скважинный насос в плите». Что такое чаша?',o:['Углубление в фундаменте или плите для оборудования','Ёмкость для воды на чердаке','Декоративная клумба'],a:0,why:'Чаша — углубление-колодец в фундаменте или плите для оборудования, например насоса.'},
 {q:'«Режьте арматуру болгаркой, а не автогеном». Чем резать?',o:['Ножовкой по металлу','Углошлифовальной машиной','Газовой горелкой'],a:1,why:'Болгарка — углошлифовальная машина. Автоген — как раз газовая резка.'},
 {q:'«Клади плитку строго по маякам». Как класть?',o:['Как можно быстрее','Ориентируясь на свет','Идеально ровно, по направляющим'],a:2,why:'«По маякам», «по шнурке» — идеально ровно: по направляющим или разметочному шнуру.'},
 {q:'«Эту проводку они сделали внатяжку». Это хорошо?',o:['Нет: впритык, почти без запаса','Да: очень надёжно','Да: с большим запасом'],a:0,why:'Внатяжку — с минимальным запасом, почти впритык. Обычно это претензия.'},
 {q:'«Мы с шабашниками не работаем». С кем не работают?',o:['С поставщиками материалов','С разовыми бригадами без официального договора','С ночной сменой'],a:1,why:'Шабашники — разовые рабочие без договора, часто низкой квалификации.'},
 {q:'«Считаем коробку или вайт бокс?» Что такое вайт бокс?',o:['Белый фасад дома','Коробка с белыми окнами','Базовая отделка: дом готов к финальной доработке'],a:2,why:'White Box — базовый уровень отделки, дом готов к индивидуальной доработке.'}
],{result:function(s,n){return s===n?'Вы говорите с прорабом на одном языке.':s>=6?'Почти свободно! Переверните карточки со словами, где ошиблись.':'Переверните карточки выше — и пройдите ещё раз.'},onEnd:function(){HH.mark('sleng','done')}});
}
</script>
