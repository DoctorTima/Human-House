/*
  «Письмо Деду Морозу» на странице Тильды humhouse.ru/ded-moroz.
  В блок T123 на странице вставлено только:
    <div id="hhdm-root"></div>
    <script src="https://doctortima.github.io/Human-House/ded-moroz/tilda-embed.js"><\/script>
  Всё остальное — здесь: правки делаем на GitHub, Тильду трогать не нужно.

  Как устроено (как на «Азбуке»): на странице стоит обычная форма Тильды (блок «Имя + Телефон», скопированный
  с «Азбуки», с теми же приёмщиками: заявки Тильды, AmoCRM, Telegram). Блок формы скрыт. Человек заполняет форму
  в письме, а этот код переносит имя, телефон и ответы в форму Тильды и отправляет её — заявка приходит туда же
  и в том же виде, что остальные заявки сайта, с UTM-метками.
  Резервный канал (v23): если Тильда не приняла заявку — потребовала капчу «Я не робот» (с VPN галочка часто не
  появляется вовсе), показала ошибку или не ответила, — заявка уходит в функцию Яндекс Облака ded-moroz-lead,
  и та присылает её менеджерам в Telegram. Поверх капчи Тильды через 4 секунды появляется плашка
  «Галочка не появилась? Отправить без неё». Если и резервный канал не сработал — как раньше: форма Тильды
  поверх письма, уже заполненная, и телефон для звонка.
*/
(function () {
  var VERSION = '23';
  // верх экрана на iPhone (под «чёлкой») — в цвет ночного неба интерактива, а не белый
  (function () {
    var m = document.querySelector('meta[name="theme-color"]');
    if (!m) { m = document.createElement('meta'); m.name = 'theme-color'; document.head.appendChild(m); }
    m.content = '#070b0e';
    document.documentElement.style.background = '#070b0e';
    // страница с письмом не увеличивается щипком и двойным тапом
    var vp = document.querySelector('meta[name="viewport"]');
    if (!vp) { vp = document.createElement('meta'); vp.name = 'viewport'; document.head.appendChild(vp); }
    vp.content = 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no';
    document.documentElement.style.touchAction = 'manipulation';
    ['gesturestart', 'gesturechange'].forEach(function (ev) { document.addEventListener(ev, function (e) { e.preventDefault(); }, { passive: false }); });
  })();
  var root = document.getElementById('hhdm-root') || document.body.appendChild(document.createElement('div'));
  var st = document.createElement('style');
  st.textContent = 'html,body,.t-body{background:#070b0e!important} #hhdm-wrap{position:relative;width:100%;height:100vh;height:100dvh;background:#070b0e} #hhdm{display:block;width:100%;height:100%;border:0} /* всплывающее «Спасибо» Тильды здесь не нужно — благодарит само письмо */ .t-form-success-popup{display:none!important} /* чат Jivo на этой странице перекрывал кнопки письма */ jdiv,#jivo-iframe-container,.__jivoMobileButton{display:none!important} #hhdm-form{position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(10,16,12,.72)} #hhdm-form[hidden]{display:none} #hhdm-form .hhdm-card{position:relative;width:min(440px,100%);max-height:calc(100dvh - 32px);overflow:auto;background:#1f2e26;color:#F5F1EB;border-radius:18px;padding:22px 22px 8px;box-shadow:0 20px 60px rgba(0,0,0,.5)} #hhdm-form .hhdm-t{margin:0 0 6px;font-size:20px;font-weight:700} #hhdm-form .hhdm-x{position:absolute;right:10px;top:8px;width:40px;height:40px;border:0;background:none;color:#F5F1EB;font-size:28px;cursor:pointer} #hhdm-form .t-rec{padding:0!important;background:none!important} #hhdm-form .t-container,#hhdm-form .t-col{width:100%!important;max-width:100%!important;margin:0!important;padding:0!important} #hhdm-form .t-input-title,#hhdm-form .t-form__errorbox-text{color:#F5F1EB!important} #hhdm-form .t-submit{background:#BC4F2B!important;border-radius:12px!important;width:100%}';
  document.head.appendChild(st);
  root.innerHTML = '<div id="hhdm-wrap"> <iframe id="hhdm" src="https://doctortima.github.io/Human-House/ded-moroz/?v=__V__" title="Письмо Деду Морозу — интерактив Human House" allow="web-share; clipboard-write; fullscreen" loading="eager"></iframe> </div> <div id="hhdm-form" hidden> <div class="hhdm-card"> <button type="button" class="hhdm-x" aria-label="Закрыть">×</button> <p class="hhdm-t">Проверьте и отправьте</p> <p class="hhdm-tip" style="margin:0 0 12px;font-size:14px;color:#cfc8bd"></p> <div class="hhdm-slot"></div> </div> </div>'.replace('__V__', VERSION + '&t=' + Math.floor(Date.now() / 300000));
})();
(function () {
  var APP = 'https://doctortima.github.io';   // откуда загружается интерактив
  var LEAD_API = 'https://functions.yandexcloud.net/d4e9640od38jmit1hdfe';  // резервный канал заявок (функция ded-moroz-lead)
  var PHONE = '+7 925 066-60-20', PHONE_HREF = 'tel:+79250666020';
  var METRIKA = 94046377;                     // Яндекс Метрика сайта
  var fr = document.getElementById('hhdm');
  var box = document.getElementById('hhdm-form');
  if (!fr) return;

  function goal(n) { try { if (typeof ym === 'function') ym(METRIKA, 'reachGoal', n); } catch (e) {} }
  function toApp(msg) { try { fr.contentWindow.postMessage(msg, APP); } catch (e) {} }

  // «привет» интерактиву: только после него он отправляет сюда заявку
  function hello() { toApp({ type: 'hhdm:hello', url: location.origin + location.pathname }); }
  fr.addEventListener('load', function () { hello(); setTimeout(hello, 700); setTimeout(hello, 2500); });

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
    rec0.style.display = 'none';           // блок формы скрыт: заполняется из письма
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', prepare); else prepare();

  function field(form, name, value) {
    var el = form.querySelector('[name="' + name + '"]');
    if (!el) { el = document.createElement('input'); el.type = 'hidden'; el.name = name; el.setAttribute('data-hhdm', '1'); form.appendChild(el); }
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
    // поля приходят из письма готовым списком [имя, значение]; в форме Тильды они заведены как «Скрытое поле»
    var f = {};
    (Array.isArray(d.fields) ? d.fields : []).forEach(function (p) {
      if (p && typeof p[0] === 'string' && p[0]) f[p[0].slice(0, 60)] = p[1] == null ? '' : String(p[1]).slice(0, 500);
    });
    Object.keys(f).forEach(function (k) { field(form, k, f[k]); });
  }

  // ---- резервный канал ----
  function leadBody(d, reason) {
    return JSON.stringify({ id: d.__id, name: d.name, phone: d.phone, channel: d.channel, form: d.form, fields: d.fields,
      page: location.href, reason: reason });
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
    if (document.getElementById('hhdm-help-css')) return;
    var c = document.createElement('style'); c.id = 'hhdm-help-css';
    c.textContent = '#hhdm-help{position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:2147483647;margin:0 auto;max-width:440px;background:#1f2e26;color:#F5F1EB;border-radius:16px;padding:16px 16px 14px;box-shadow:0 12px 40px rgba(0,0,0,.35);font:15px/1.4 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif;text-align:left}#hhdm-help p{margin:0 0 12px}#hhdm-help button{display:block;width:100%;min-height:48px;border:0;border-radius:12px;background:#BC4F2B;color:#fff;font-family:inherit;font-weight:600;font-size:16px;line-height:1.2;cursor:pointer}#hhdm-help button[disabled]{opacity:.6}#hhdm-help small{display:block;margin-top:10px;color:#cfc8bd;font-size:13px}#hhdm-help a{color:#F5F1EB}';
    document.head.appendChild(c);
  }
  function helpShow(p) {
    if (helpEl || pending !== p) return;
    helpCss();
    helpEl = document.createElement('div'); helpEl.id = 'hhdm-help';
    helpEl.innerHTML = '<p>Галочка «Я не робот» не появилась? Так бывает с VPN — отправьте заявку без неё.</p><button type="button">Отправить без проверки</button><small>Или позвоните: <a href="' + PHONE_HREF + '">' + PHONE + '</a></small>';
    document.body.appendChild(helpEl);
    var b = helpEl.querySelector('button');
    b.onclick = function () {
      if (pending !== p) return;
      b.disabled = true; b.textContent = 'Отправляем…';
      backup(p.d, 'капча не показалась', function (ok) {
        if (ok) { captchaOff(); done(true); return; }
        b.disabled = false; b.textContent = 'Закрыть';
        helpEl.querySelector('p').innerHTML = 'Не получилось отправить. Позвоните нам: <a href="' + PHONE_HREF + '">' + PHONE + '</a> — или выключите VPN и попробуйте ещё раз.';
        b.onclick = function () { captchaOff(); helpOff(); if (pending === p) { clearInterval(p.poll); clearTimeout(p.limit); pending = null; } toApp({ type: 'hhdm:lead-result', ok: false }); };
      });
    };
  }
  function helpOff() { if (helpEl) { helpEl.remove(); helpEl = null; } }
  function captchaOff() {
    var c = document.getElementById('tildaformcaptchabox'); if (c) c.remove();
    var i = document.getElementById('js-tildaspec-captcha'); if (i) i.remove();
  }
  // когда Тильда не приняла заявку: сначала резервный канал, и только если он не сработал — её форма поверх письма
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
    if (ok) { closeBox(); toApp({ type: 'hhdm:lead-result', ok: true }); }
    else if (!p.manual) { captchaOff(); openBox(p.d); }   // ни Тильда, ни резерв не приняли — форма Тильды уже заполненной
    else toApp({ type: 'hhdm:lead-result', ok: false });
  }
  window.hhdm_onSuccess = function () { done(true); };

  function send(d) {
    d.__id = Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
    if (!form0) prepare();
    var p = { manual: false, d: d, t0: Date.now(), poll: 0, limit: 0, helpT: 0 };
    if (!form0) { console.warn('[hhdm] на странице нет формы Тильды'); pending = p; fallback(p, 'нет формы Тильды'); return; }
    fill(form0, d);
    form0.setAttribute('data-success-callback', 'hhdm_onSuccess');
    var ok0 = form0.querySelector('.js-successbox'), err0 = form0.querySelector('.js-errorbox-all');
    if (err0) err0.style.display = 'none';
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
    if (!form0 || !box) { toApp({ type: 'hhdm:lead-result', ok: false }); return; }
    var tip = box.querySelector('.hhdm-tip');
    if (tip) tip.innerHTML = 'Не получилось отправить автоматически — нажмите «Отправить». Или позвоните: <a href="' + PHONE_HREF + '" style="color:#F5F1EB">' + PHONE + '</a>';
    home = rec0.parentNode; next = rec0.nextSibling;
    box.querySelector('.hhdm-slot').appendChild(rec0);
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
  if (box) box.querySelector('.hhdm-x').onclick = function () {
    if (pending) { clearInterval(pending.poll); pending = null; }
    closeBox(); toApp({ type: 'hhdm:lead-result', ok: false });
  };

  window.addEventListener('message', function (e) {
    if (e.origin !== APP || e.source !== fr.contentWindow) return;
    var d = e.data || {};
    if (d.type === 'hhdm:goal' && /^dm_[a-z_]+$/.test(d.name || '')) goal(d.name);
    else if (d.type === 'hhdm:lead') send(d.data || {});
  });
})();
