"""Сборка гидов Human House: общая шапка, низ и «следующий гид» вокруг каждой страницы."""
import json, pathlib, re, html

SRC = pathlib.Path(__file__).parent / 'pages'      # исходники страниц (*.frag)
OUT = pathlib.Path(__file__).parent.parent         # готовые страницы — в папке gidy/

SITE = 'https://humhouse.ru'
PAGE_URL = SITE + '/gidy'                               # страницы гидов на сайте: /gidy и /gidy/<id>
ASSETS = 'https://doctortima.github.io/Human-House/gidy/'  # стили, скрипты и картинки гидов (GitHub Pages)
PUBLISHED = '2026-12-07'
MODIFIED = '2026-12-07'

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
# отдельные материалы вне серии из 9 гидов: свои страницы /gidy/<id>, после них — гид «Смета»
EXTRA = [
  ('stoimost-2027', 'Сколько стоит каменный дом в 2027 году', 'Калькулятор по этапам'),
]

# SEO: заголовок вкладки и поисковой выдачи, описание (до ~160 знаков), название в «хлебных крошках».
# Эти же значения вписываются в настройки страниц на Тильде (Настройки → SEO и Соцсети).
SEO = {
  'index': ('Гиды по строительству дома: 9 чек-листов и памяток — Human House',
            'Бесплатные гиды для тех, кто строит частный дом: проверка участка, грунт, коммуникации, отступы, один или два этажа, ТЗ на проект, смета, отделка и сленг.',
            'Гиды'),
  'uchastok': ('Как проверить участок перед покупкой: чек-лист из 21 пункта — Human House',
            'Что проверить при покупке участка под дом: рельеф и грунт, коммуникации, документы, соседей и стороны света. Чек-лист, калькулятор уклона и тень от дома.',
            'Проверка участка'),
  'grunt': ('Проблемный грунт на участке: 5 признаков до геологии — Human House',
            'Как понять, что грунт на участке проблемный, ещё до геологических изысканий: растения, вода, опыт соседей, рельеф и история, тактильный тест.',
            'Проблемный грунт'),
  'kommunikacii': ('Коммуникации на участке: что проверить до строительства дома — Human House',
            'Электричество, вода, канализация, газ, связь, чужие сети под землёй и документы: 24 проверки коммуникаций участка до стройки со схемой.',
            'Коммуникации'),
  'normy': ('Отступы от границ участка при строительстве дома — Human House',
            'Нормы размещения дома на участке: 5 м до улицы, 3 м до границы с соседом, пожарные расстояния между домами, баня и хозпостройки. Планировщик с проверкой.',
            'Отступы и нормы'),
  'etazhi': ('Одноэтажный или двухэтажный дом: плюсы, минусы и тест — Human House',
            'Один этаж или два: плюсы и минусы на планировках Гранат и BrickHouse, сколько места дом займёт на участке, и тест из 7 вопросов для вашей семьи.',
            'Один или два этажа'),
  'tz': ('ТЗ на проект дома: как составить за 7 шагов — Human House',
            'Как составить техническое задание на проект частного дома: бюджет и сроки, этажность, инженерия, зонирование, комнаты, стиль и документы. Конструктор ТЗ.',
            'ТЗ на проект'),
  'smeta': ('Как читать смету на строительство дома: красные флаги — Human House',
            'Как проверить смету на строительство дома: итог и структура, разбор строки, 4 красных флага, тренажёр с учебной сметой и вопросы перед подписанием.',
            'Смета'),
  'otdelka': ('Стадии готовности дома: коробка, White Box, под ключ — Human House',
            'Чем отличаются коробка, White Box, отделка под чистовую, под ключ и под тапочки: что входит в каждую стадию готовности дома и чего в ней нет.',
            'Стадии отделки'),
  'stoimost-2027': ('Сколько стоит каменный дом в 2027 году: калькулятор по этапам — Human House',
            'Калькулятор стоимости каменного дома по этапам: фундамент, коробка, тёплый контур, фасад, инженерия, отделка, интерьер. Цены Human House и прогноз на 2027 год.',
            'Цена дома в 2027'),
  'sleng': ('Строительный сленг: словарь прораба с примерами — Human House',
            'Что значат «коробка», «пирог», «тёплая керамика», «по маякам», «внатяжку», «шабашники» и White Box. Карточки с примерами, схема пирога стены и тест.',
            'Строительный сленг'),
}

def url_of(name):
    return PAGE_URL if name == 'index' else f'{PAGE_URL}/{name}'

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
<!-- копия на GitHub не индексируется: поисковикам — страницы на humhouse.ru (canonical) -->
<meta name="robots" content="noindex,follow">
<link rel="canonical" href="{canonical}">
<meta property="og:type" content="article">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:url" content="{canonical}">
<meta property="og:image" content="{og}">
<link rel="stylesheet" href="hh.css">
</head>
<body data-page="{id}">
<div class="hhg" data-page="{id}">
<header class="top"><div class="top-in">
<a class="brand" href="index.html" aria-label="Human House — все гиды"><i class="mark"></i><span>Human House</span></a>
<nav><a class="hide-s" href="index.html#guides">Все 9 гидов</a><a class="pri" href="https://humhouse.ru">Проекты домов</a></nav>
</div></header>
{crumbs}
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
<nav class="foot-g" aria-label="Все гиды Human House"><a href="index.html">Все гиды</a>{guide_links}</nav>
<span>© Human House · проектируем и строим каменные дома · <a href="https://humhouse.ru">humhouse.ru</a></span>
<span>Гиды справочные: требования в вашем регионе уточняйте в администрации и у проектировщика.</span>
</div></footer>
<div class="toast" id="toast" role="status" aria-live="polite"></div>
{jsonld}
</div>
<script src="hh.js"></script>
'''

ARROW = '<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>'

def next_block(pid):
    ids = [g[0] for g in GUIDES]
    if pid not in ids:
        i = ids.index('smeta') - 1          # после калькулятора — «Как читать смету»
    else:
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

def crumbs(name):
    t = SEO[name][2]
    if name == 'index':
        inner = '<a href="https://humhouse.ru">Human House</a><i aria-hidden="true">›</i><span aria-current="page">Гиды</span>'
    else:
        inner = f'<a href="https://humhouse.ru">Human House</a><i aria-hidden="true">›</i><a href="index.html">Гиды</a><i aria-hidden="true">›</i><span aria-current="page">{html.escape(t)}</span>'
    return f'<nav class="crumbs" aria-label="Навигация"><div class="wrap">{inner}</div></nav>'

def jsonld(name, h1):
    title, desc, crumb = SEO[name]
    url = url_of(name)
    org = {'@type': 'Organization', 'name': 'Human House', 'url': SITE + '/', 'logo': {'@type': 'ImageObject', 'url': ASSETS + 'img/hh-logo.png'}}
    bc = [{'@type': 'ListItem', 'position': 1, 'name': 'Human House', 'item': SITE + '/'},
          {'@type': 'ListItem', 'position': 2, 'name': 'Гиды', 'item': PAGE_URL}]
    if name != 'index':
        bc.append({'@type': 'ListItem', 'position': 3, 'name': crumb, 'item': url})
    graph = [{'@type': 'BreadcrumbList', 'itemListElement': bc}]
    if name == 'index':
        graph.append({'@type': 'CollectionPage', 'name': h1, 'description': desc, 'url': url, 'inLanguage': 'ru',
                      'publisher': org, 'image': ASSETS + 'og/index.jpg',
                      'mainEntity': {'@type': 'ItemList', 'itemListElement': [
                          {'@type': 'ListItem', 'position': i + 1, 'name': SEO[g][0].split(' — ')[0], 'url': url_of(g)} for i, (g, _, _) in enumerate(GUIDES)]}})
    else:
        graph.append({'@type': 'Article', 'headline': h1[:110], 'description': desc, 'url': url, 'mainEntityOfPage': url,
                      'image': [ASSETS + f'og/{name}.jpg'], 'inLanguage': 'ru', 'datePublished': PUBLISHED, 'dateModified': MODIFIED,
                      'author': {'@type': 'Organization', 'name': 'Human House', 'url': SITE + '/'}, 'publisher': org,
                      'isPartOf': {'@type': 'CollectionPage', 'name': 'Гиды Human House', 'url': PAGE_URL}})
    data = json.dumps({'@context': 'https://schema.org', '@graph': graph}, ensure_ascii=False)
    return '<script type="application/ld+json">' + data.replace('</', '<\\/') + '</script>'

def build(name):
    raw = (SRC / f'{name}.frag').read_text()
    m = re.match(r'<!--meta\s*(\{.*?\})\s*-->\s*', raw, re.S)
    meta = json.loads(m.group(1))
    body = raw[m.end():]
    script = ''
    if '<!--script-->' in body:
        body, script = body.split('<!--script-->', 1)
    title, desc, _ = SEO[name]
    h1 = re.sub(r'<[^>]+>', '', re.search(r'<h1[^>]*>(.*?)</h1>', body, re.S).group(1)).replace('&nbsp;', ' ').strip()
    links = ''.join(f'<a href="{g}.html">{html.escape(SEO[g][2])}</a>' for g, _, _ in GUIDES + EXTRA)
    out = (HEAD.replace('{id}', name).replace('{title}', html.escape(title)).replace('{search}', html.escape(meta['search']))
           .replace('{desc}', html.escape(desc)).replace('{canonical}', url_of(name)).replace('{og}', ASSETS + f'og/{name}.jpg')
           .replace('{crumbs}', crumbs(name)))
    out += body.strip() + '\n</main>\n'
    out += '<div class="after">'
    if name != 'index':
        out += next_block(name)
    out += CTA + '</div>\n' + FOOT.replace('{guide_links}', links).replace('{jsonld}', jsonld(name, h1))
    out += '<!--page-script-->\n' + script.strip() + '\n<!--/page-script-->\n</body>\n</html>\n'
    (OUT / f'{name}.html').write_text(out)
    return len(out)

if __name__ == '__main__':
    for f in sorted(SRC.glob('*.frag')):
        print(f.stem, build(f.stem))
