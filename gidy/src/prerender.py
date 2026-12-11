"""Готовит код блоков T123 для страниц Тильды humhouse.ru/gidy и /gidy/<id>.

Открывает собранные страницы гидов в Chrome (Playwright), берёт уже отрисованную разметку (чек-листы, схемы, первый
вопрос теста — всё, что строит JavaScript), чтобы текст был в HTML страницы и его видели поисковики без JavaScript.
Ссылки между гидами → /gidy/<id>, картинки, стили и скрипты → GitHub Pages. Результат: gidy/tilda/<id>.t123
(расширение не .html, чтобы GitHub Pages не отдавал копии как страницы).
Запуск: python3 gidy/src/prerender.py  (после build.py; нужен playwright с Chrome).
"""
import asyncio, pathlib, re, sys, threading, http.server, functools
sys.path.insert(0, str(pathlib.Path(__file__).parent))
from build import GUIDES, EXTRA, ASSETS

ROOT = pathlib.Path(__file__).parent.parent
OUT = ROOT / 'tilda'
IDS = ['index'] + [g[0] for g in GUIDES + EXTRA]
NAMES = '|'.join(g[0] for g in GUIDES + EXTRA)

def serve():
    h = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(ROOT))
    http.server.SimpleHTTPRequestHandler.log_message = lambda *a: None
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), h)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv

def rewrite(t):
    t = re.sub(r'(?<![\w/.-])(' + NAMES + r')\.html', r'/gidy/\1', t)
    t = re.sub(r'(?<![\w/.-])index\.html', '/gidy', t)
    t = re.sub(r'(?<![\w/.:-])img/', ASSETS + 'img/', t)
    t = re.sub(r'src="(?!https?:|/)([\w-]+\.js(?:\?v=\d+)?)"', 'src="' + ASSETS + r'\1"', t)   # скрипт страницы — с GitHub Pages
    return t

def lazy(t):
    n = [0]
    def f(m):
        n[0] += 1
        tag = m.group(0)
        if n[0] == 1 or 'loading=' in tag:
            return tag
        return tag[:-1] + ' loading="lazy" decoding="async">'
    return re.sub(r'<img\b[^>]*>', f, t)

ONLY = sys.argv[1:]          # можно указать id страниц: python3 prerender.py stoimost-2027 index

async def main():
    from playwright.async_api import async_playwright
    srv = serve()
    base = f'http://127.0.0.1:{srv.server_address[1]}/'
    OUT.mkdir(exist_ok=True)
    async with async_playwright() as p:
        b = await p.chromium.launch(channel='chrome', args=['--no-sandbox'])
        for pid in (ONLY or IDS):
            ctx = await b.new_context(viewport={'width': 1280, 'height': 900})
            pg = await ctx.new_page()
            errs = []
            pg.on('pageerror', lambda e: errs.append(str(e)))
            await pg.goto(base + f'{pid}.html')
            await pg.wait_for_timeout(900)
            app = await pg.evaluate("document.querySelector('.hhg').outerHTML")
            await ctx.close()
            src = (ROOT / f'{pid}.html').read_text()
            script = src.split('<!--page-script-->', 1)[1].split('<!--/page-script-->', 1)[0].strip()
            frag = (f'<link rel="stylesheet" href="{ASSETS}hh.css">\n'
                    + lazy(rewrite(app)) + '\n'
                    + f'<script src="{ASSETS}hh.js"></script>\n'
                    + (f'<script src="{ASSETS}tilda-lead.js"></script>\n' if pid == 'tz' else '')
                    + rewrite(script) + '\n')
            (OUT / f'{pid}.t123').write_text(frag)
            print(pid, len(frag), 'chars', ('ERRORS: ' + '; '.join(errs)) if errs else '')
        await b.close()
    srv.shutdown()

asyncio.run(main())
