/*
  «Письмо Деду Морозу» на странице Тильды humhouse.ru/ded-moroz.
  В блок T123 на странице вставлено только:
    <div id="hhdm-root"></div>
    <script>(function(){var s=document.createElement('script');s.src='https://doctortima.github.io/Human-House/ded-moroz/tilda-embed.js?t='+Math.floor(Date.now()/300000);document.getElementById('hhdm-root').parentNode.appendChild(s)})();<\/script>
  (метка времени меняется раз в 5 минут — исправления доходят до людей без ожидания кеша GitHub Pages)
  Всё остальное — здесь: правки делаем на GitHub, Тильду трогать не нужно.

  Как устроено (как на «Азбуке»): на странице стоит обычная форма Тильды (блок «Имя + Телефон», скопированный
  с «Азбуки», с теми же приёмщиками: заявки Тильды, AmoCRM, Telegram). Блок формы скрыт. Человек заполняет форму
  в письме, а этот код переносит имя, телефон и ответы в форму Тильды и отправляет её — заявка приходит туда же
  и в том же виде, что остальные заявки сайта, с UTM-метками. Если Тильда не примет отправку, её форма появится
  поверх письма уже заполненной — человек нажмёт «Отправить» сам.
*/
(function () {
  var VERSION = '22';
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
  root.innerHTML = '<div id="hhdm-wrap"> <iframe id="hhdm" src="https://doctortima.github.io/Human-House/ded-moroz/?v=__V__" title="Письмо Деду Морозу — интерактив Human House" allow="web-share; clipboard-write; fullscreen" loading="eager"></iframe> </div> <div id="hhdm-form" hidden> <div class="hhdm-card"> <button type="button" class="hhdm-x" aria-label="Закрыть">×</button> <p class="hhdm-t">Проверьте и отправьте</p> <div class="hhdm-slot"></div> </div> </div>'.replace('__V__', VERSION);
})();
(function () {
  var APP = 'https://doctortima.github.io';   // откуда загружается интерактив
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

  var pending = null;
  function done(ok) {
    if (!pending) return;
    var p = pending; pending = null;
    clearInterval(p.poll); clearTimeout(p.limit);
    if (ok) { closeBox(); toApp({ type: 'hhdm:lead-result', ok: true }); }
    else if (!p.manual) openBox();          // Тильда не приняла — показываем её форму уже заполненной
    else toApp({ type: 'hhdm:lead-result', ok: false });
  }
  window.hhdm_onSuccess = function () { done(true); };

  function send(d) {
    if (!form0) prepare();
    if (!form0) { console.warn('[hhdm] на странице нет формы Тильды'); toApp({ type: 'hhdm:lead-result', ok: false }); return; }
    fill(form0, d);
    form0.setAttribute('data-success-callback', 'hhdm_onSuccess');
    var ok0 = form0.querySelector('.js-successbox'), err0 = form0.querySelector('.js-errorbox-all');
    if (err0) err0.style.display = 'none';
    pending = {
      manual: false,
      poll: setInterval(function () {
        if (ok0 && ok0.style.display === 'block') done(true);
        else if (err0 && err0.style.display === 'block') done(false);
      }, 300),
      limit: 0
    };
    // если Тильда показала капчу, ждём, пока человек её пройдёт (до 5 минут), и не открываем запасную форму
    var t0 = Date.now();
    (function arm() {
      if (!pending) return;
      pending.limit = setTimeout(function () {
        if (!pending) return;
        if (document.getElementById('tildaformcaptchabox') && Date.now() - t0 < 300000) arm(); else done(false);
      }, 12000);
    })();
    form0.addEventListener('tildaform:aftersuccess', function () { done(true); }, { once: true });
    var btn = form0.querySelector('[type="submit"]');
    if (btn) btn.click(); else if (form0.requestSubmit) form0.requestSubmit();
  }

  function openBox() {
    if (!form0 || !box) { toApp({ type: 'hhdm:lead-result', ok: false }); return; }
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
