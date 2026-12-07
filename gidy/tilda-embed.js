/*
  Гиды Human House на закрытой странице Тильды humhouse.ru/gidy (страница скрыта от поисковиков).
  В блок T123 на странице вставлено только:
    <div id="hhg-root"></div>
    <script src="https://doctortima.github.io/Human-House/gidy/tilda-embed.js"></script>
  Всё остальное — здесь: правки делаем на GitHub, Тильду трогать не нужно.

  Доступ. Ссылку humhouse.ru/gidy#<ключ> человек получает в финале «Письма Деду Морозу» после того, как оставил
  контакты. Этот код проверяет ключ из ссылки, запоминает его в браузере (на следующие визиты хватит просто humhouse.ru/gidy)
  и передаёт гидам во встроенное окно. Без ключа гиды показывают экран-приглашение пройти интерактив.
  Адрес конкретного гида: humhouse.ru/gidy?p=tz#<ключ> (p = uchastok, grunt, kommunikacii, normy, etazhi, tz, smeta,
  otdelka, sleng). Пока человек листает гиды, адрес в строке браузера обновляется — после перезагрузки откроется тот же гид.

  Заявка с ТЗ (гид «ТЗ на проект дома»). Как в «Письме Деду Морозу»: на странице стоит обычная форма Тильды «Имя + Телефон»
  со «Скрытыми полями» и приёмщиками сайта; блок формы скрыт. Гид присылает сюда имя, телефон и ответы — код заполняет форму
  Тильды и отправляет её. Если Тильда не приняла (капча, ошибка, нет ответа) — резервный канал (функция Яндекс Облака
  ded-moroz-lead), и только если не сработал и он — форма Тильды поверх гидов, уже заполненная, и телефон.
*/
(function () {
  var VERSION = '1';
  var BASE = 'https://doctortima.github.io/Human-House/gidy/';
  var PAGES = ['uchastok', 'grunt', 'kommunikacii', 'normy', 'etazhi', 'tz', 'smeta', 'otdelka', 'sleng'];
  function hs(s) { var x = 5381; for (var i = 0; i < s.length; i++) x = ((x << 5) + x + s.charCodeAt(i)) | 0; return x; }
  var KEYH = -78562182;

  // ключ доступа: из ссылки или запомненный раньше
  var key = '', h = (location.hash || '').slice(1);
  try { h = decodeURIComponent(h); } catch (e) {}
  if (h && hs(h) === KEYH) { key = h; try { localStorage.setItem('hh-gifts-key', h); } catch (e) {} }
  else { try { var s0 = localStorage.getItem('hh-gifts-key') || ''; if (hs(s0) === KEYH) key = s0; } catch (e) {} }
  var pg = (location.search.match(/[?&]p=([a-z]+)/) || [])[1] || '';
  if (PAGES.indexOf(pg) < 0) pg = '';

  // тёплый фон гидов (тёмный — если в системе тёмная тема), без белой полосы под «чёлкой» iPhone
  var dark = false; try { dark = window.matchMedia('(prefers-color-scheme: dark)').matches; } catch (e) {}
  var BG = dark ? '#11100D' : '#F7F3EC';
  var m = document.querySelector('meta[name="theme-color"]');
  if (!m) { m = document.createElement('meta'); m.name = 'theme-color'; document.head.appendChild(m); }
  m.content = BG;
  document.documentElement.style.background = BG;

  var root = document.getElementById('hhg-root') || document.body.appendChild(document.createElement('div'));
  var st = document.createElement('style');
  st.textContent = 'html,body,.t-body{background:' + BG + '!important} #hhg-wrap{position:relative;width:100%;height:100vh;height:100dvh;background:' + BG + '} #hhg{display:block;width:100%;height:100%;border:0} /* всплывающее «Спасибо» Тильды не нужно — гид сам пишет «ТЗ отправлено» */ .t-form-success-popup{display:none!important} /* чат Jivo перекрывал кнопки и нижнюю панель гидов */ jdiv,#jivo-iframe-container,.__jivoMobileButton{display:none!important} #hhg-form{position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(20,18,15,.55)} #hhg-form[hidden]{display:none} #hhg-form .hhg-card{position:relative;font:16px/1.45 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif;width:min(440px,100%);max-height:calc(100dvh - 32px);overflow:auto;background:#FFFDF9;color:#14120F;border-radius:18px;padding:22px 22px 8px;box-shadow:0 20px 60px rgba(0,0,0,.3)} #hhg-form .hhg-t{margin:0 0 6px;font-size:20px;font-weight:700} #hhg-form .hhg-x{position:absolute;right:10px;top:8px;width:40px;height:40px;border:0;background:none;color:#14120F;font-size:28px;cursor:pointer} #hhg-form .t-rec{padding:0!important;background:none!important} #hhg-form .t-container,#hhg-form .t-col{width:100%!important;max-width:100%!important;margin:0!important;padding:0!important} #hhg-form .t-submit{background:#BC4F2B!important;color:#fff!important;border-radius:12px!important;width:100%}';
  document.head.appendChild(st);
  var src = BASE + (pg ? pg + '.html' : '') + '?v=' + VERSION + '&t=' + Math.floor(Date.now() / 300000) + (key ? '&k=' + encodeURIComponent(key) : '');
  root.innerHTML = '<div id="hhg-wrap"> <iframe id="hhg" title="Гиды Human House — 9 гидов будущему хозяину дома" allow="clipboard-write; fullscreen" loading="eager"></iframe> </div> <div id="hhg-form" hidden> <div class="hhg-card"> <button type="button" class="hhg-x" aria-label="Закрыть">×</button> <p class="hhg-t">Проверьте и отправьте</p> <p class="hhg-tip" style="margin:0 0 12px;font-size:14px;color:#554D44"></p> <div class="hhg-slot"></div> </div> </div>';
  document.getElementById('hhg').src = src;
  // ссылку с ключом открыли поверх уже открытой страницы (меняется только #…) — гиды открываются заново, уже с ключом
  window.addEventListener('hashchange', function () {
    var h2 = (location.hash || '').slice(1); try { h2 = decodeURIComponent(h2); } catch (e) {}
    if (!h2 || hs(h2) !== KEYH || h2 === key) return;
    key = h2; try { localStorage.setItem('hh-gifts-key', h2); } catch (e) {}
    document.getElementById('hhg').src = BASE + (pg ? pg + '.html' : '') + '?v=' + VERSION + '&t=' + Math.floor(Date.now() / 300000) + '&k=' + encodeURIComponent(key);
  });
})();
(function () {
  var APP = 'https://doctortima.github.io';   // откуда загружаются гиды
  var LEAD_API = 'https://functions.yandexcloud.net/d4e9640od38jmit1hdfe';  // резервный канал заявок (функция ded-moroz-lead)
  var PHONE = '+7 925 066-60-20', PHONE_HREF = 'tel:+79250666020';
  var METRIKA = 94046377;                     // Яндекс Метрика сайта
  var fr = document.getElementById('hhg');
  var box = document.getElementById('hhg-form');
  if (!fr) return;

  function goal(n) { try { if (typeof ym === 'function') ym(METRIKA, 'reachGoal', n); } catch (e) {} }
  function toApp(msg) { try { fr.contentWindow.postMessage(msg, APP); } catch (e) {} }
  function hello() { toApp({ type: 'hhg:hello' }); }
  fr.addEventListener('load', function () { hello(); setTimeout(hello, 700); setTimeout(hello, 2500); });

  // какой гид открыт: адрес в строке браузера, заголовок вкладки, просмотр в Метрике
  var shown = 0, opened = false;
  function onPage(d) {
    var page = String(d.page || ''); if (!/^[a-z]+$/.test(page)) return;
    var title = String(d.title || '').slice(0, 140);
    if (title) document.title = title;
    try { history.replaceState(history.state, '', location.pathname + (page !== 'index' ? '?p=' + page : '') + location.hash); } catch (e) {}
    if (shown++ > 0 || page !== 'index') {
      try { if (typeof ym === 'function') ym(METRIKA, 'hit', location.origin + location.pathname + (page !== 'index' ? '/' + page : ''), { title: title }); } catch (e) {}
    }
    if (!opened) { opened = true; goal(d.locked ? 'gid_locked' : 'gid_open'); }
  }

  // форма Тильды на этой странице (не внутри всплывающих окон)
  function findForm() {
    var all = document.querySelectorAll('form.js-form-proccess');
    for (var i = 0; i < all.length; i++) if (!all[i].closest('.t-popup')) return all[i];
    return null;
  }
  function recOf(f) { var n = f; while (n && n !== document.body) { if (n.id && /^rec\d+/.test(n.id)) return n; n = n.parentNode; } return f; }
  var form0 = null, rec0 = null, home = null, next = null;
  function prepare() {
    form0 = findForm();
    if (!form0) return;
    rec0 = recOf(form0);
    rec0.style.display = 'none';           // блок формы скрыт: заполняется из гида
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', prepare); else prepare();

  function field(form, name, value) {
    var el = form.querySelector('[name="' + name + '"]');
    if (!el) { el = document.createElement('input'); el.type = 'hidden'; el.name = name; el.setAttribute('data-hhg', '1'); form.appendChild(el); }
    el.value = value == null ? '' : String(value);
    return el;
  }
  function fill(form, d) {
    var name = form.querySelector('[name="Name"]');
    // поле «Имя» Тильды обязательно и пропускает только буквы: цифры и значки убираем, пустое — «Без имени»
    var nm = String(d.name || '').replace(/[^\p{L}\s'’.-]/gu, ' ').replace(/\s+/g, ' ').trim().slice(0, 60) || 'Без имени';
    if (name) { name.value = nm; name.dispatchEvent(new Event('input', { bubbles: true })); }
    var digits = String(d.phone || '').replace(/\D/g, '').replace(/^[78]/, '').slice(0, 10);
    var part = digits.length === 10 ? '(' + digits.slice(0, 3) + ') ' + digits.slice(3, 6) + '-' + digits.slice(6, 8) + '-' + digits.slice(8) : '';
    var tel = form.querySelector('[name="tildaspec-phone-part[]"]');
    var iso = form.querySelector('[name="tildaspec-phone-part[]-iso"]');
    var res = form.querySelector('[name="Phone"]');
    if (tel) { tel.value = part; tel.dispatchEvent(new Event('input', { bubbles: true })); tel.dispatchEvent(new Event('change', { bubbles: true })); }
    if (iso && !iso.value) iso.value = 'ru';
    if (res) res.value = '+7 ' + part;
    // поля приходят из гида готовым списком [имя, значение]; в форме Тильды они заведены как «Скрытое поле»
    var f = {};
    (Array.isArray(d.fields) ? d.fields : []).forEach(function (p) {
      if (p && typeof p[0] === 'string' && p[0]) f[p[0].slice(0, 60)] = p[1] == null ? '' : String(p[1]).slice(0, 500);
    });
    Object.keys(f).forEach(function (k) { field(form, k, f[k]); });
  }

  // ---- резервный канал ----
  function leadBody(d, reason) {
    return JSON.stringify({ id: d.__id, name: d.name, phone: d.phone, channel: d.channel, form: d.form, fields: d.fields,
      page: location.origin + location.pathname, reason: reason });
  }
  function backup(d, reason, cb) {
    if (d.__backup) { cb(d.__backup === 'ok'); return; }
    var x = new XMLHttpRequest(), fin = false;
    function end(ok) { if (fin) return; fin = true; if (ok) d.__backup = 'ok'; cb(ok); }
    try {
      x.open('POST', LEAD_API, true);
      x.setRequestHeader('Content-Type', 'text/plain;charset=UTF-8');   // без предварительного запроса CORS
      x.timeout = 15000;
      x.onload = function () { var ok = false; try { ok = JSON.parse(x.responseText).delivered === true; } catch (e) {} end(ok); };
      x.onerror = x.ontimeout = function () { end(false); };
      x.send(leadBody(d, reason));
    } catch (e) { end(false); }
  }
  // человек ушёл со страницы, пока Тильда держала заявку (капча, долгий ответ) — заявка уходит резервом
  window.addEventListener('pagehide', function () {
    var p = pending;
    if (!p || p.manual || p.d.__backup || !navigator.sendBeacon) return;
    if (!document.getElementById('tildaformcaptchabox') && Date.now() - p.t0 < 8000) return;
    try { navigator.sendBeacon(LEAD_API, new Blob([leadBody(p.d, 'ушёл со страницы до отправки')], { type: 'text/plain;charset=UTF-8' })); } catch (e) {}
  });

  // плашка поверх капчи Тильды: «Галочка не появилась? Отправить без неё»
  var helpEl = null;
  function helpCss() {
    if (document.getElementById('hhg-help-css')) return;
    var c = document.createElement('style'); c.id = 'hhg-help-css';
    c.textContent = '#hhg-help{position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:2147483647;margin:0 auto;max-width:440px;background:#FFFDF9;color:#14120F;border:1px solid #E2DBCD;border-radius:16px;padding:16px 16px 14px;box-shadow:0 12px 40px rgba(0,0,0,.2);font:15px/1.4 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif;text-align:left}#hhg-help p{margin:0 0 12px}#hhg-help button{display:block;width:100%;min-height:48px;border:0;border-radius:12px;background:#BC4F2B;color:#fff;font-family:inherit;font-weight:600;font-size:16px;line-height:1.2;cursor:pointer}#hhg-help button[disabled]{opacity:.6}#hhg-help small{display:block;margin-top:10px;color:#554D44;font-size:13px}#hhg-help a{color:#14120F}';
    document.head.appendChild(c);
  }
  function helpShow(p) {
    if (helpEl || pending !== p) return;
    helpCss();
    helpEl = document.createElement('div'); helpEl.id = 'hhg-help';
    helpEl.innerHTML = '<p>Галочка «Я не робот» не появилась? Так бывает с VPN — отправьте ТЗ без неё.</p><button type="button">Отправить без проверки</button><small>Или позвоните: <a href="' + PHONE_HREF + '">' + PHONE + '</a></small>';
    document.body.appendChild(helpEl);
    var b = helpEl.querySelector('button');
    b.onclick = function () {
      if (pending !== p) return;
      b.disabled = true; b.textContent = 'Отправляем…';
      backup(p.d, 'капча не показалась', function (ok) {
        if (ok) { captchaOff(); done(true); return; }
        b.disabled = false; b.textContent = 'Закрыть';
        helpEl.querySelector('p').innerHTML = 'Не получилось отправить. Позвоните нам: <a href="' + PHONE_HREF + '">' + PHONE + '</a> — или выключите VPN и попробуйте ещё раз.';
        b.onclick = function () { captchaOff(); helpOff(); if (pending === p) { clearInterval(p.poll); clearTimeout(p.limit); pending = null; } toApp({ type: 'hhg:lead-result', ok: false }); };
      });
    };
  }
  function helpOff() { if (helpEl) { helpEl.remove(); helpEl = null; } }
  function captchaOff() {
    var c = document.getElementById('tildaformcaptchabox'); if (c) c.remove();
    var i = document.getElementById('js-tildaspec-captcha'); if (i) i.remove();
  }
  // Тильда не приняла заявку: сначала резервный канал, и только если он не сработал — её форма поверх гидов
  function fallback(p, reason) {
    if (pending !== p || p.fb) return;
    p.fb = true;
    backup(p.d, reason, function (ok) {
      if (pending !== p) return;
      if (ok) { captchaOff(); done(true); }
      else { p.fb = false; done(false); }
    });
  }

  var pending = null;
  function done(ok) {
    if (!pending) return;
    var p = pending; pending = null;
    clearInterval(p.poll); clearTimeout(p.limit); clearTimeout(p.helpT);
    helpOff();
    if (ok) { closeBox(); toApp({ type: 'hhg:lead-result', ok: true }); goal('gid_tz_lead'); }
    else if (!p.manual) { captchaOff(); openBox(p.d); }   // ни Тильда, ни резерв не приняли — форма Тильды уже заполненной
    else toApp({ type: 'hhg:lead-result', ok: false });
  }
  window.hhg_onSuccess = function () { done(true); };

  function send(d) {
    if (pending) return;                   // предыдущая заявка ещё отправляется
    d.__id = Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
    if (!form0) prepare();
    var p = { manual: false, d: d, t0: Date.now(), poll: 0, limit: 0, helpT: 0 };
    if (!form0) { console.warn('[hhg] на странице нет формы Тильды'); pending = p; fallback(p, 'нет формы Тильды'); return; }
    fill(form0, d);
    form0.setAttribute('data-success-callback', 'hhg_onSuccess');
    var ok0 = form0.querySelector('.js-successbox'), err0 = form0.querySelector('.js-errorbox-all');
    if (err0) err0.style.display = 'none';
    if (ok0) ok0.style.display = 'none';
    pending = p;
    p.poll = setInterval(function () {
      if (pending !== p) return;
      if (ok0 && ok0.style.display === 'block') done(true);
      else if (err0 && err0.style.display === 'block') fallback(p, 'ошибка формы Тильды');
      else if (document.getElementById('tildaformcaptchabox') && !p.helpT && !helpEl) p.helpT = setTimeout(function () { helpShow(p); }, 4000);
    }, 300);
    // капча: человек может её пройти (ждём до 5 минут, плашка «без проверки» — через 4 с); нет ни ответа, ни капчи 15 с — резерв
    (function arm() {
      if (pending !== p) return;
      p.limit = setTimeout(function () {
        if (pending !== p) return;
        if (document.getElementById('tildaformcaptchabox')) { if (Date.now() - p.t0 < 300000) arm(); else fallback(p, 'капча не пройдена за 5 минут'); }
        else fallback(p, 'Тильда не ответила');
      }, 15000);
    })();
    form0.addEventListener('tildaform:aftersuccess', function () { if (pending === p) done(true); }, { once: true });
    var btn = form0.querySelector('[type="submit"]');
    if (btn) btn.click(); else if (form0.requestSubmit) form0.requestSubmit();
  }

  function openBox() {
    if (!form0 || !box) { toApp({ type: 'hhg:lead-result', ok: false }); return; }
    var tip = box.querySelector('.hhg-tip');
    if (tip) tip.innerHTML = 'Не получилось отправить автоматически — нажмите «Отправить». Или позвоните: <a href="' + PHONE_HREF + '" style="color:#14120F">' + PHONE + '</a>';
    home = rec0.parentNode; next = rec0.nextSibling;
    box.querySelector('.hhg-slot').appendChild(rec0);
    rec0.style.display = '';
    box.hidden = false;
    pending = {
      manual: true,
      poll: setInterval(function () { var s = form0.querySelector('.js-successbox'); if (s && s.style.display === 'block') done(true); }, 300),
      limit: 0
    };
    form0.addEventListener('tildaform:aftersuccess', function () { done(true); }, { once: true });
  }
  function closeBox() {
    if (!box || box.hidden) return;
    box.hidden = true;
    rec0.style.display = 'none';
    if (home) home.insertBefore(rec0, next);
  }
  if (box) box.querySelector('.hhg-x').onclick = function () {
    if (pending) { clearInterval(pending.poll); pending = null; }
    closeBox(); toApp({ type: 'hhg:lead-result', ok: false });
  };

  window.addEventListener('message', function (e) {
    if (e.origin !== APP || e.source !== fr.contentWindow) return;
    var d = e.data || {};
    if (d.type === 'hhg:ready') hello();
    else if (d.type === 'hhg:page') onPage(d);
    else if (d.type === 'hhg:goal' && /^gid_[a-z_]+$/.test(d.name || '')) goal(d.name);
    else if (d.type === 'hhg:lead') send(d.data || {});
  });
})();
