<!--meta {"title":"9 гидов будущему хозяину дома · Human House","search":"Библиотека из девяти интерактивных гидов Human House для тех, кто собирается строить дом: проверка участка, грунт, коммуникации, нормы отступов, один или два этажа, ТЗ на проект, смета, стадии отделки и строительный сленг. Иллюстрация участка в разрезе с номерами гидов, карточки гидов и прогресс чтения.","desc":"Чек-листы, схемы и короткие интерактивы Human House: от проверки участка до ключей от дома."} -->
<style>
.hub-hero{padding:clamp(28px,5vw,60px) 0 0}
.hub-top{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,.8fr);gap:clamp(16px,4vw,48px);align-items:end}
.hub-top .lead{margin-top:16px}
.hub-prog{background:var(--card);border:1px solid var(--line);border-radius:var(--rl);padding:18px 20px}
.hub-prog .bar{height:10px;border-radius:99px;background:var(--line);overflow:hidden;margin:10px 0 8px}
.hub-prog .bar i{display:block;height:100%;width:0;background:var(--gold);border-radius:99px;transition:width .5s}
.hub-prog b{font-size:28px;font-weight:800;letter-spacing:-.02em}
@media (max-width:760px){.hub-top{grid-template-columns:minmax(0,1fr)}}
.scene{margin-top:clamp(22px,3vw,34px);border-radius:var(--rl);overflow:hidden;border:1px solid var(--line);background:var(--sky1)}
.scene svg{display:block;width:100%;height:auto}
@media (max-width:600px){.scene{overflow-x:auto;-webkit-overflow-scrolling:touch}.scene svg{width:820px;max-width:none}.hub-prog{padding:14px 16px}}
.pin{cursor:pointer}
.pin .pc{fill:var(--gold);stroke:#fff;stroke-width:4}
.pin text{font-size:21px;font-weight:800;fill:#fff;text-anchor:middle;dominant-baseline:central}
.pin .pr{fill:none;stroke:var(--gold);stroke-width:3;opacity:0;transform-origin:center;transform-box:fill-box;animation:ping 2.6s ease-out infinite}
.pin:hover .pc,.pin:focus .pc{fill:#E2BE6E}
@keyframes ping{0%{opacity:.7;transform:scale(1)}80%,100%{opacity:0;transform:scale(1.9)}}
.slab{font-size:15px;font-weight:600;fill:var(--ink);opacity:.72}
.sc-hint{display:none;width:100%;color:var(--soft)}@media (max-width:600px){.sc-hint{display:block}}
.scene-cap{display:flex;flex-wrap:wrap;gap:6px 18px;font-size:14px;color:var(--mute);margin-top:12px}
</style>
<section class="hub-hero"><div class="wrap">
<div class="hub-top">
<div>
<span class="kicker">Гиды Human House</span>
<h1>9 гидов по строительству дома: от участка до ключей</h1>
<p class="lead">Бесплатные чек-листы, схемы, расчёты и короткие интерактивы для тех, кто строит частный дом: от проверки участка до ключей. Читайте по порядку или сразу открывайте нужный — номера на картинке ведут к гидам.</p>
</div>
<div class="hub-prog" aria-live="polite">
<span class="small">Вы открыли</span>
<div><b id="pg-n">0</b> <span class="small">из 9 гидов</span></div>
<div class="bar"><i id="pg-bar"></i></div>
<span class="small" id="pg-t">Отметки и ответы сохраняются в этом браузере.</span>
</div>
</div>
<figure class="scene">
<svg viewBox="0 0 1200 600" role="img" aria-labelledby="sc-t">
<title id="sc-t">Участок в разрезе: дом, грунт, коммуникации и отступы. Номера — гиды.</title>
<defs>
<linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--sky1)"/><stop offset="1" stop-color="var(--sky2)"/></linearGradient>
<pattern id="brk" width="24" height="12" patternUnits="userSpaceOnUse"><rect width="24" height="12" fill="var(--brick)"/><path d="M0 11.5h24M12 0v6M0 6h24M6 6v6M18 6v6" stroke="var(--brick2)" stroke-width="1.2" opacity=".55"/></pattern>
<pattern id="clay" width="40" height="20" patternUnits="userSpaceOnUse"><rect width="40" height="20" fill="var(--soil3)"/><path d="M4 6h10M22 14h12" stroke="var(--soil2)" stroke-width="2" stroke-linecap="round" opacity=".35"/></pattern>
<pattern id="sand" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="var(--soil2)"/><circle cx="4" cy="5" r="1.3" fill="var(--soil3)" opacity=".6"/><circle cx="12" cy="12" r="1.1" fill="var(--soil3)" opacity=".5"/></pattern>
</defs>
<rect width="1200" height="380" fill="url(#sk)"/>
<circle cx="1010" cy="92" r="34" fill="var(--glow)" opacity=".9"/>
<g fill="var(--tree2)" opacity=".35">
<path d="M0 372l30-70 30 70zM40 372l36-92 36 92zM640 372l28-62 28 62zM900 372l34-84 34 84zM1150 372l26-60 26 60z"/>
</g>

<!-- грунт в разрезе -->
<rect y="374" width="1200" height="34" fill="var(--soil1)"/>
<rect y="408" width="1200" height="64" fill="url(#clay)"/>
<rect y="472" width="1200" height="70" fill="url(#sand)"/>
<rect y="542" width="1200" height="58" fill="var(--soil4)"/>
<path d="M0 516q30-6 60 0t60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0" fill="none" stroke="var(--water)" stroke-width="3" stroke-dasharray="10 7"/>
<text x="1188" y="506" class="slab" text-anchor="end" style="fill:#fff;opacity:.85">грунтовые воды</text>
<rect y="366" width="1200" height="10" fill="var(--grass)"/>

<!-- вода и газ -->
<path d="M760 396 C860 400 1000 418 1200 418" fill="none" stroke="var(--water)" stroke-width="7" stroke-linecap="round"/>
<path d="M850 386 C960 390 1060 398 1200 398" fill="none" stroke="#E0B341" stroke-width="6" stroke-linecap="round"/>
<text x="1188" y="444" class="slab" text-anchor="end" style="fill:#fff;opacity:.85">вода · газ</text>
<!-- фундамент -->
<rect x="390" y="370" width="482" height="24" fill="#A39C91"/>
<!-- забор и столбики границы -->
<g fill="var(--fence)"><rect x="84" y="318" width="10" height="56"/><rect x="1124" y="318" width="10" height="56"/><rect x="40" y="332" width="100" height="6"/><rect x="40" y="352" width="100" height="6"/><rect x="1080" y="332" width="100" height="6"/><rect x="1080" y="352" width="100" height="6"/><rect x="40" y="318" width="8" height="56"/><rect x="132" y="318" width="8" height="56"/><rect x="1172" y="318" width="8" height="56"/></g>
<!-- размер до границы -->
<g stroke="var(--ink)" stroke-width="2" opacity=".55"><path d="M89 140v170M400 140v80" stroke-dasharray="5 5"/><path d="M95 160h299"/><path d="M95 160l10-6v12zM394 160l-10-6v12z" fill="var(--ink)" stroke="none"/></g>
<rect x="200" y="146" width="90" height="28" rx="14" fill="var(--card)"/><text x="245" y="166" text-anchor="middle" style="font-size:16px;font-weight:700;fill:var(--ink)">3+ м</text>
<!-- ель -->
<g transform="translate(160 0)">
<rect x="-6" y="346" width="12" height="28" fill="#6B4A2E"/>
<path d="M0 238l-34 52h16l-26 36h18l-30 30h112l-30-30h18l-26-36h16z" fill="var(--tree)"/>

</g>
<!-- щит «паспорт объекта» -->
<rect x="326" y="322" width="7" height="50" fill="#6B5D4D"/>
<rect x="280" y="276" width="100" height="58" rx="4" fill="var(--card)" stroke="var(--line2)" stroke-width="2"/>
<g stroke="var(--goldt)" stroke-width="2" fill="none" opacity=".8"><rect x="292" y="288" width="40" height="34"/><path d="M312 288v20h20M342 292h28M342 302h22M342 312h26"/></g>
<!-- дом: главный объём -->
<path d="M408 372V242L520 152L632 242V372Z" fill="url(#brk)"/>
<rect x="408" y="238" width="224" height="9" fill="#C98A64"/>
<rect x="452" y="262" width="136" height="88" rx="2" fill="var(--glass)" stroke="#2E2C2A" stroke-width="5"/>
<path d="M497 262v88M543 262v88" stroke="#2E2C2A" stroke-width="4"/>
<rect x="500" y="184" width="40" height="40" rx="2" fill="var(--glass)" stroke="#2E2C2A" stroke-width="4"/>
<rect x="586" y="164" width="22" height="44" fill="url(#brk)"/><rect x="582" y="160" width="30" height="6" fill="#94502F"/>
<path d="M392 250L520 144L648 250" fill="none" stroke="var(--roof)" stroke-width="14" stroke-linejoin="round"/>

<!-- переход -->
<rect x="632" y="296" width="70" height="76" fill="var(--glass)" stroke="#2E2C2A" stroke-width="4"/>
<rect x="626" y="286" width="82" height="12" fill="var(--roof)"/>
<!-- флигель -->
<path d="M702 372V262L786 194L870 262V372Z" fill="url(#brk)"/>
<rect x="702" y="258" width="168" height="8" fill="#C98A64"/>
<rect x="728" y="284" width="26" height="62" fill="var(--glass)" stroke="#2E2C2A" stroke-width="4"/>
<rect x="818" y="284" width="26" height="62" fill="var(--glass)" stroke="#2E2C2A" stroke-width="4"/>
<path d="M690 270L786 188L882 270" fill="none" stroke="var(--roof)" stroke-width="12" stroke-linejoin="round"/>


<!-- столб и провод -->
<rect x="1078" y="176" width="10" height="198" fill="#6B5D4D"/><rect x="1056" y="186" width="54" height="7" fill="#6B5D4D"/>
<path d="M1062 190 C990 250 920 250 868 262" fill="none" stroke="var(--ink)" stroke-width="2" opacity=".6"/>
<!-- поддон с блоками -->
<rect x="884" y="362" width="76" height="10" fill="#8B6A48"/>
<g fill="#E4DCCF" stroke="#B8AE9F" stroke-width="2"><rect x="888" y="340" width="34" height="22"/><rect x="922" y="340" width="34" height="22"/><rect x="905" y="318" width="34" height="22"/></g>
<!-- реплика -->
<path d="M917 250h146a12 12 0 0 1 12 12v24a12 12 0 0 1-12 12h-100l-14 16v-16h-32a12 12 0 0 1-12-12v-24a12 12 0 0 1 12-12z" fill="var(--card)" stroke="var(--line2)" stroke-width="2"/>
<text x="990" y="280" text-anchor="middle" style="font-size:15px;font-weight:700;fill:var(--ink)">«Коробку — до зимы!»</text>
<!-- номера гидов -->
<a href="uchastok.html" aria-label="1. Проверка участка"><g class="pin" transform="translate(89 290)"><circle class="pr" r="20"/><circle class="pc" r="20"/><text>1</text></g></a>
<a href="grunt.html" aria-label="2. Признаки проблемного грунта"><g class="pin" transform="translate(560 470)"><circle class="pr" r="20"/><circle class="pc" r="20"/><text>2</text></g></a>
<a href="kommunikacii.html" aria-label="3. Коммуникации"><g class="pin" transform="translate(1083 152)"><circle class="pr" r="20"/><circle class="pc" r="20"/><text>3</text></g></a>
<a href="normy.html" aria-label="4. Нормы размещения дома"><g class="pin" transform="translate(150 120)"><circle class="pr" r="20"/><circle class="pc" r="20"/><text>4</text></g></a>
<a href="etazhi.html" aria-label="5. Один этаж или два"><g class="pin" transform="translate(520 112)"><circle class="pr" r="20"/><circle class="pc" r="20"/><text>5</text></g></a>
<a href="tz.html" aria-label="6. ТЗ на проект дома"><g class="pin" transform="translate(380 276)"><circle class="pr" r="20"/><circle class="pc" r="20"/><text>6</text></g></a>
<a href="smeta.html" aria-label="7. Как читать смету"><g class="pin" transform="translate(922 312)"><circle class="pr" r="20"/><circle class="pc" r="20"/><text>7</text></g></a>
<a href="otdelka.html" aria-label="8. Стадии отделки"><g class="pin" transform="translate(588 306)"><circle class="pr" r="20"/><circle class="pc" r="20"/><text>8</text></g></a>
<a href="sleng.html" aria-label="9. Строительный сленг"><g class="pin" transform="translate(905 228)"><circle class="pr" r="20"/><circle class="pc" r="20"/><text>9</text></g></a>
</svg>
</figure>
<p class="scene-cap"><span class="sc-hint">Картинку можно листать пальцем.</span><span>1 — участок</span><span>2 — грунт</span><span>3 — коммуникации</span><span>4 — отступы</span><span>5 — этажи</span><span>6 — ТЗ</span><span>7 — смета</span><span>8 — отделка</span><span>9 — сленг</span></p>
</div></section>

<style>
.stage{margin-top:clamp(28px,4vw,48px)}
.stage-h{display:flex;align-items:baseline;gap:12px;flex-wrap:wrap;margin-bottom:14px}
.stage-h h2{font-size:clamp(22px,2.8vw,28px)}
.stage-h span{color:var(--mute);font-size:15px}
.gc{display:flex;flex-direction:column;gap:10px;text-decoration:none;color:var(--ink);background:var(--card);border:1px solid var(--line);border-radius:var(--rl);padding:22px;transition:border-color .15s,transform .15s,box-shadow .15s;position:relative}
.gc:hover{border-color:var(--gold);transform:translateY(-3px);box-shadow:var(--shadow)}
.gc .gtop{display:flex;align-items:center;justify-content:space-between;gap:10px}
.gc svg{width:64px;height:64px;flex:none}
.gc .k{font-size:14px;font-weight:600;color:var(--goldt)}
.gc b{font-size:21px;font-weight:800;line-height:1.18;letter-spacing:-.01em}
.gc p{font-size:15px;color:var(--soft);line-height:1.5}
.gc .st{margin-top:auto;padding-top:6px;font-size:14px;font-weight:600;color:var(--mute)}
.gc .st[data-s=seen]{color:var(--goldt)}
.gc .st[data-s=done]{color:var(--ok)}
.ico .l{fill:none;stroke:var(--ink);stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
.ico .g{fill:var(--gold)}
.ico .gs{fill:none;stroke:var(--gold);stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
</style>
<section class="band" id="guides"><div class="wrap">
<div class="sec-h"><h2>Путь от участка до новоселья</h2><p>Гиды идут в том порядке, в каком возникают вопросы: сначала земля и сети, потом проект, потом договор и стройка.</p></div>
<a class="next" href="stoimost-2027.html" style="margin-bottom:clamp(20px,3vw,32px)"><span><small>Новое · калькулятор по этапам</small><b>Сколько стоит каменный дом в 2027 году</b><span class="small" style="display:block;margin-top:6px">Фундамент, коробка, фасад, инженерия, отделка и интерьер — по ценам Human House и прогнозу на 2027 год.</span></span><span class="arr"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span></a>

<div class="stage"><div class="stage-h"><h2>До покупки участка</h2><span>гиды 1–3</span></div>
<div class="g3">
<a class="gc" href="uchastok.html" data-id="uchastok"><div class="gtop"><span class="num">1</span><svg class="ico" viewBox="0 0 64 64" aria-hidden="true"><path class="l" d="M8 50l14-30h34L42 50z"/><path class="l" d="M30 44V16"/><path class="g" d="M30 16l14 5-14 5z"/></svg></div><span class="k">Чек-лист · 21 пункт</span><b>Проверка участка перед покупкой</b><p>Рельеф, сети, документы, соседи и солнце. Плюс калькулятор уклона и тени от дома зимой и летом.</p><span class="st">Не открыт</span></a>
<a class="gc" href="grunt.html" data-id="grunt"><div class="gtop"><span class="num">2</span><svg class="ico" viewBox="0 0 64 64" aria-hidden="true"><path class="l" d="M6 22h52M6 34h52M6 46h52"/><path class="gs" d="M6 40q6-4 12 0t12 0 12 0 12 0"/><path class="l" d="M18 22v-10M14 14l4-4 4 4M40 22l-4-10M44 22l2-12"/></svg></div><span class="k">Чек-лист · 15 минут</span><b>5 признаков проблемного грунта</b><p>Что заметить до геологии. Разрез участка оживает от ваших отметок и подсказывает срочность изысканий.</p><span class="st">Не открыт</span></a>
<a class="gc" href="kommunikacii.html" data-id="kommunikacii"><div class="gtop"><span class="num">3</span><svg class="ico" viewBox="0 0 64 64" aria-hidden="true"><path class="l" d="M14 56V8M6 14h16M8 14l6 8 6-8"/><path class="gs" d="M22 14c12 10 24 12 36 12"/><path class="l" d="M30 46h28M30 54h28"/></svg></div><span class="k">Чек-лист · 7 разделов</span><b>Коммуникации: 7 проверок до первой лопаты</b><p>Свет, вода, канализация, газ, связь, чужие сети и документы. Схема участка показывает, что уже закрыто.</p><span class="st">Не открыт</span></a>
</div></div>

<div class="stage"><div class="stage-h"><h2>Проект дома</h2><span>гиды 4–6</span></div>
<div class="g3">
<a class="gc" href="normy.html" data-id="normy"><div class="gtop"><span class="num">4</span><svg class="ico" viewBox="0 0 64 64" aria-hidden="true"><rect class="l" x="8" y="8" width="48" height="48" rx="2"/><rect class="gs" x="22" y="22" width="20" height="18"/><path class="l" d="M8 50h14M42 31h14" stroke-dasharray="3 4"/></svg></div><span class="k">Шпаргалка · планировщик</span><b>Как посадить дом на участке</b><p>Отступы от улицы, соседей и бани. Двигайте дом по участку — схема сразу покажет нарушения.</p><span class="st">Не открыт</span></a>
<a class="gc" href="etazhi.html" data-id="etazhi"><div class="gtop"><span class="num">5</span><svg class="ico" viewBox="0 0 64 64" aria-hidden="true"><path class="l" d="M4 54V38l12-10 12 10v16z"/><path class="gs" d="M36 54V26l12-12 12 12v28zM36 40h24"/></svg></div><span class="k">Разбор · тест</span><b>Один этаж или два?</b><p>Плюсы и минусы на планах Human House и тест из 7 вопросов: какой дом ближе вашей семье.</p><span class="st">Не открыт</span></a>
<a class="gc" href="tz.html" data-id="tz"><div class="gtop"><span class="num">6</span><svg class="ico" viewBox="0 0 64 64" aria-hidden="true"><rect class="l" x="10" y="6" width="44" height="52" rx="3"/><path class="l" d="M18 18h28M18 26h22M18 34h26"/><path class="gs" d="M18 46l5 5 10-10"/></svg></div><span class="k">Гайд · конструктор</span><b>ТЗ на проект дома: 7 шагов</b><p>От бюджета до документов. Отвечайте по ходу чтения — в конце получите готовое ТЗ для архитектора.</p><span class="st">Не открыт</span></a>
</div></div>

<div class="stage"><div class="stage-h"><h2>Смета и стройка</h2><span>гиды 7–9</span></div>
<div class="g3">
<a class="gc" href="smeta.html" data-id="smeta"><div class="gtop"><span class="num">7</span><svg class="ico" viewBox="0 0 64 64" aria-hidden="true"><path class="l" d="M14 6h28l10 10v42H14z"/><path class="l" d="M22 24h22M22 32h22M22 40h12"/><path class="g" d="M38 44h12v10H38z"/></svg></div><span class="k">Гайд · тренажёр</span><b>Как читать строительную смету</b><p>Анатомия строки, 4 красных флага и вопросы перед подписанием. Найдите ошибки в учебной смете.</p><span class="st">Не открыт</span></a>
<a class="gc" href="otdelka.html" data-id="otdelka"><div class="gtop"><span class="num">8</span><svg class="ico" viewBox="0 0 64 64" aria-hidden="true"><path class="l" d="M8 56V26L32 8l24 18v30z"/><path class="gs" d="M20 56V38h24v18"/><path class="l" d="M20 46h24"/></svg></div><span class="k">Памятка · 5 стадий</span><b>5 стадий готовности дома</b><p>Коробка, White Box, под чистовую, под ключ, под тапочки. Дом в разрезе достраивается по стадиям.</p><span class="st">Не открыт</span></a>
<a class="gc" href="sleng.html" data-id="sleng"><div class="gtop"><span class="num">9</span><svg class="ico" viewBox="0 0 64 64" aria-hidden="true"><path class="l" d="M8 12h40a6 6 0 0 1 6 6v18a6 6 0 0 1-6 6H24l-10 10V42H8a6 6 0 0 1-6-6V18a6 6 0 0 1 6-6z"/><path class="gs" d="M14 24h28M14 32h18"/></svg></div><span class="k">Словарь · карточки</span><b>Словарь строительного сленга</b><p>Коробка, пирог, маяки, внатяжку. Переворачивайте карточки и проверьте себя в тесте «с прорабского».</p><span class="st">Не открыт</span></a>
</div></div>
</div></section>
<!--script-->
<script>
{
  var seen=HH.st.seen||{},done=HH.st.done||{},n=0;
  document.querySelectorAll('.gc').forEach(function(a){
    var id=a.dataset.id,st=a.querySelector('.st');
    if(done[id]){st.textContent='Пройден';st.dataset.s='done';n++}
    else if(seen[id]){st.textContent='Открыт';st.dataset.s='seen';n++}
  });
  var sc=document.querySelector('.scene');if(sc&&sc.scrollWidth>sc.clientWidth)sc.scrollLeft=(sc.scrollWidth-sc.clientWidth)/2;
  document.getElementById('pg-n').textContent=n;
  document.getElementById('pg-bar').style.width=(n/9*100)+'%';
  if(n===9)document.getElementById('pg-t').textContent='Вы открыли все гиды. Сохраните страницу в закладки — пригодится на встрече с прорабом.';
}
</script>
