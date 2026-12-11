"""Картинки для соцсетей и поиска (1200×630) для каждой страницы гидов: gidy/og/<id>.jpg."""
import asyncio, pathlib, sys, base64, html
sys.path.insert(0, str(pathlib.Path(__file__).parent))
from build import GUIDES, EXTRA
ROOT = pathlib.Path(__file__).parent.parent
TITLES = {'index': ('Гиды Human House', '9 гидов по строительству дома', 'Чек-листы, схемы и интерактивы: от участка до ключей')}
for i, (g, t, k) in enumerate(GUIDES):
    TITLES[g] = (f'Гид {i + 1} из 9 · {k}', t, '')
TITLES['stoimost-2027'] = ('Калькулятор · цены Human House', 'Сколько стоит каменный дом в 2027 году', 'Фундамент, коробка, фасад, инженерия, отделка, интерьер — и прогноз на 2027 год')
SUB = {'uchastok': 'Рельеф, сети, документы, соседи и солнце', 'grunt': 'Что видно до геологических изысканий',
       'kommunikacii': 'Свет, вода, канализация, газ, связь, документы', 'normy': 'Отступы от улицы, соседей и бани',
       'etazhi': 'Плюсы и минусы на планировках и тест', 'tz': 'Бюджет, этажность, зоны, комнаты, стиль, документы',
       'smeta': 'Итог, разбор строки, красные флаги и вопросы', 'otdelka': 'Коробка, White Box, под чистовую, под ключ',
       'sleng': 'Говорим с прорабом на одном языке'}
def b64(p): return 'data:image/webp;base64,' + base64.b64encode((ROOT / p).read_bytes()).decode()
FONT = 'data:font/woff2;base64,' + base64.b64encode((ROOT / 'fonts/golos-text-cyrillic-500-normal.woff2').read_bytes()).decode()
FONT4 = 'data:font/woff2;base64,' + base64.b64encode((ROOT / 'fonts/golos-text-cyrillic-400-normal.woff2').read_bytes()).decode()
PHOTO = b64('img/granat-photo.webp')
MARK = 'data:image/png;base64,' + base64.b64encode((ROOT / 'img/hh-mark.png').read_bytes()).decode()
def page(pid):
    k, t, s = TITLES[pid]
    s = s or SUB.get(pid, '')
    return f'''<!DOCTYPE html><html><head><meta charset="utf-8"><style>
@font-face{{font-family:G;src:url({FONT4}) format('woff2');font-weight:400}}
@font-face{{font-family:G;src:url({FONT}) format('woff2');font-weight:500 900}}
html,body{{margin:0;width:1200px;height:630px;background:#F7F3EC;font-family:G,sans-serif;color:#14120F}}
.w{{display:grid;grid-template-columns:600px 1fr;height:630px;align-items:center;padding:0 0 0 64px;box-sizing:border-box}}
.b{{display:flex;align-items:center;gap:12px;font-weight:800;font-size:26px;margin-bottom:46px}}
.m{{width:44px;height:38px;background:#14120F;-webkit-mask:url({MARK}) center/contain no-repeat}}
.k{{color:#A9482A;font-weight:700;font-size:24px;margin-bottom:16px}}
h1{{margin:0;text-wrap:balance;font-size:{56 if len(t) < 34 else 48}px;line-height:1.08;font-weight:800;letter-spacing:-.01em}}
p{{margin:22px 0 0;text-wrap:pretty;font-size:25px;line-height:1.35;color:#554D44;max-width:520px}}
.ph{{justify-self:end;margin-right:48px;width:480px;border-radius:22px;overflow:hidden;box-shadow:0 18px 40px rgba(20,18,15,.18)}}
.ph img{{display:block;width:480px;height:360px}}
.bar{{position:absolute;left:0;right:0;bottom:0;height:10px;background:#BC4F2B}}
</style></head><body><div class="w"><div><div class="b"><i class="m"></i>Human House</div><div class="k">{html.escape(k)}</div><h1>{html.escape(t)}</h1><p>{html.escape(s)}</p></div>
<div class="ph"><img src="{PHOTO}" alt=""></div></div><div class="bar"></div></body></html>'''
async def main():
    from playwright.async_api import async_playwright
    async with async_playwright() as p:
        b = await p.chromium.launch(channel='chrome', args=['--no-sandbox'])
        pg = await b.new_page(viewport={'width': 1200, 'height': 630})
        for pid in (sys.argv[1:] or TITLES):
            await pg.set_content(page(pid)); await pg.wait_for_timeout(200)
            await pg.screenshot(path=str(ROOT / 'og' / f'{pid}.jpg'), type='jpeg', quality=86)
            print(pid)
        await b.close()
asyncio.run(main())
