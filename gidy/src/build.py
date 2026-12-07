"""Сборка гидов Human House: общая шапка, низ и «следующий гид» вокруг каждой страницы."""
import json, pathlib, re, html

SRC = pathlib.Path(__file__).parent / 'pages'      # исходники страниц (*.frag)
OUT = pathlib.Path(__file__).parent.parent         # готовые страницы — в папке gidy/

# Куда ведёт кнопка на экране без доступа (сейчас — новогодний интерактив; после праздников поменять здесь)
GATE_URL = 'https://humhouse.ru/ded-moroz'
GATE_BTN = 'Пройти интерактив и получить гиды'

GUIDES = [
  ('uchastok', 'Проверка участка перед покупкой', 'Чек-лист · 21 пункт'),
  ('grunt', '5 признаков проблемного грунта', 'Чек-лист · 15 минут на участке'),
  ('kommunikacii', 'Коммуникации: 7 проверок до первой лопаты', 'Чек-лист · 7 разделов'),
  ('normy', 'Как посадить дом на участке', 'Шпаргалка по отступам'),
  ('etazhi', 'Один этаж или два?', 'Разбор на планах и тест'),
  ('tz', 'ТЗ на проект дома: 7 шагов', 'Гайд и конструктор ТЗ'),
  ('smeta', 'Как читать строительную смету', 'Гайд и тренажёр'),
  ('otdelka', '5 стадий готовности дома', 'Памятка по отделке'),
  ('sleng', 'Словарь строительного сленга', 'Карточки и тест'),
]

HEAD = '''<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title}</title>
<meta name="claude:search" content="{search}">
<meta name="description" content="{desc}">
<meta name="theme-color" content="#F7F3EC">
<link rel="icon" href="img/hh-mark.png">
<meta name="robots" content="noindex,nofollow,noarchive">
<link rel="stylesheet" href="hh.css">
<script>
/* Гиды открываются по ссылке-ключу: humhouse.ru/gidy#<ключ> (страница Тильды передаёт ключ сюда как ?k=…)
   или напрямую …/gidy/#<ключ>. Ключ запоминается в браузере; без него показывается экран-приглашение. */
(function(){var ok=false,h=(location.hash||'').slice(1),q=(location.search.match(/[?&]k=([^&#]*)/)||[])[1]||'';
function hs(s){var x=5381;for(var i=0;i<s.length;i++)x=((x<<5)+x+s.charCodeAt(i))|0;return x}
try{q=decodeURIComponent(q)}catch(e){}
try{ok=localStorage.getItem('hh-gifts-access')==='1'}catch(e){}
if(!ok){try{ok=sessionStorage.getItem('hh-gifts-access')==='1'}catch(e){}}
var k=hs(h)===-78562182?h:(hs(q)===-78562182?q:'');
if(k){ok=true;window.HH_KEY=k;try{localStorage.setItem('hh-gifts-access','1')}catch(e){}try{sessionStorage.setItem('hh-gifts-access','1')}catch(e){}}
if(!ok)document.documentElement.className+=' locked';})();
</script>
</head>
<body data-page="{id}">
<header class="top"><div class="top-in">
<a class="brand" href="index.html" aria-label="Human House — все гиды"><i class="mark"></i><span>Human House</span></a>
<nav><a class="hide-s" href="index.html#guides">Все 9 гидов</a><a class="pri" href="https://humhouse.ru">Проекты домов</a></nav>
</div></header>
<section class="gate" aria-label="Гиды Human House открываются по ссылке"><div class="wrap gate-in">
<div>
<span class="kicker">Гиды Human House</span>
<h1>9 гидов будущему хозяину дома</h1>
<p class="lead">Чек-листы, схемы и короткие интерактивы — от проверки участка до ключей. Гиды открываются по ссылке, которую Human House присылает после интерактива.</p>
<div class="btns"><a class="btn gold" href="GATE_URL">GATE_BTN</a></div>
<p class="small" style="margin-top:14px">Уже получили ссылку? Откройте её — на этом устройстве гиды откроются насовсем.</p>
</div>
<div class="gate-list"><img src="img/granat-photo.webp" alt="Одноэтажный дом Гранат от Human House" width="1200" height="900">
<ol>
<li>Проверка участка перед покупкой</li><li>5 признаков проблемного грунта</li><li>Коммуникации: 7 проверок до первой лопаты</li>
<li>Как посадить дом на участке</li><li>Один этаж или два?</li><li>ТЗ на проект дома: 7 шагов</li>
<li>Как читать строительную смету</li><li>5 стадий готовности дома</li><li>Словарь строительного сленга</li>
</ol></div>
</div></section>
<main>
'''

CTA = '''
<style>
.dm{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);gap:clamp(20px,4vw,56px);align-items:center}
.dm-pic{border-radius:var(--rl);overflow:hidden;background:#2A2620}
.dm-pic img{width:100%;height:auto}
.dm-pic figcaption{padding:10px 14px;font-size:14px;color:var(--deepsoft)}
.dm p{color:var(--deepsoft);margin-top:12px;max-width:560px}
.dm .phone{margin-top:18px;font-size:15px;color:var(--deepsoft)}
.dm .phone a{color:var(--deepink);font-weight:600;white-space:nowrap}
@media (max-width:760px){.dm{grid-template-columns:minmax(0,1fr)}}
</style>
<section class="band dark" aria-label="Обсудить дом с Human House"><div class="wrap dm">
<figure class="dm-pic"><img src="img/granat-photo.webp" alt="Одноэтажный дом Гранат от Human House" width="1200" height="900"><figcaption>Гранат, 103,27 м² — один этаж, две спальни и кабинет</figcaption></figure>
<div>
<span class="kicker"><i class="mark"></i>Human House</span>
<h2>Обсудим ваш будущий дом</h2>
<p>Менеджер Human House поможет подобрать проект, посадить дом на ваш участок и разобрать смету. Возьмите в разговор то, что отметили в гидах, — так быстрее дойдём до решения.</p>
<div class="btns"><a class="btn gold" href="https://humhouse.ru">Проекты домов</a><a class="btn ghost" href="tel:+79250666020">Позвонить</a></div>
<p class="phone">Телефон Human House: <a href="tel:+79250666020">+7 925 066-60-20</a></p>
</div></div></section>
'''

FOOT = '''<footer class="foot"><div class="wrap">
<span>© Human House · проектируем и строим каменные дома · <a href="https://humhouse.ru">humhouse.ru</a></span>
<span>Гиды справочные: требования в вашем регионе уточняйте в администрации и у проектировщика.</span>
</div></footer>
<div class="toast" id="toast" role="status" aria-live="polite"></div>
<script src="hh.js"></script>
'''

ARROW = '<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>'

def next_block(pid):
    ids = [g[0] for g in GUIDES]
    i = ids.index(pid)
    if i + 1 < len(GUIDES):
        nid, nt, nk = GUIDES[i + 1]
        lab = f'Следующий гид · {i + 2} из 9'
        href = f'{nid}.html'
    else:
        nt, nk, lab, href = 'Все 9 гидов на одной странице', '', 'Вы дошли до конца', 'index.html#guides'
    return f'''<section class="band" aria-label="Следующий гид"><div class="wrap">
<a class="next" href="{href}"><span><small>{lab}</small><b>{nt}</b></span><span class="arr">{ARROW}</span></a>
</div></section>
'''

def build(name):
    raw = (SRC / f'{name}.frag').read_text()
    m = re.match(r'<!--meta\s*(\{.*?\})\s*-->\s*', raw, re.S)
    meta = json.loads(m.group(1))
    body = raw[m.end():]
    script = ''
    if '<!--script-->' in body:
        body, script = body.split('<!--script-->', 1)
    out = HEAD.replace('GATE_URL', GATE_URL).replace('GATE_BTN', GATE_BTN).replace('{id}', name).replace('{title}', html.escape(meta['title'])).replace('{search}', html.escape(meta['search'])).replace('{desc}', html.escape(meta['desc']))
    out += body.strip() + '\n</main>\n'
    out += '<div class="after">'
    if name != 'index':
        out += next_block(name)
    out += CTA + '</div>\n' + FOOT + script.strip() + '\n</body>\n</html>\n'
    (OUT / f'{name}.html').write_text(out)
    return len(out)

if __name__ == '__main__':
    for f in sorted(SRC.glob('*.frag')):
        print(f.stem, build(f.stem))
