#!/usr/bin/env python3
"""Crea la versión en inglés del sitio (en.html y en/) a partir de las páginas en español.

Uso, en la raíz del proyecto:  python3 tools/ingles.py
Las traducciones están en tools/ingles.json ("texto en español": "texto en inglés").
Si cambias un texto en español, el programa se detiene y dice cuáles faltan por traducir.
También pone en todas las páginas el botón de idioma, las etiquetas hreflang y el sitemap.
"""
import glob, html, json, os, re, sys
from urllib.parse import quote, unquote
U = 'https://tutoriasuniversitarias.com/'
D = json.load(open('tools/ingles.json'))
RUTAS = json.loads(re.search(r'const RUTAS_EN = (\{.*?\});', open('js/comun.js').read(), re.S)[1])
# Palabras que cambian según la página
CASOS = {('index', 'En'): 'At', ('preguntas', 'tesis'): 'thesis'}
SALUDO = quote('👋 ¡Hola! Quiero información sobre una tutoría.'), quote('👋 Hi! I would like information about tutoring.')
faltan = {}

def tr(t, f):
    c = t.strip()
    if not re.search('[A-Za-záéíóúñ]{2}', c) or c.startswith(('http', 'width=')) or re.fullmatch('[0-9A-F]{32}', c): return t
    v = CASOS.get((f, c)) or D.get(c)
    if v is None: faltan[c] = f; return t
    return t.replace(c, v)

def direccion(h):
    w = re.fullmatch(r'(https://api\.whatsapp\.com/.*text=)(.+)', h)
    if w: return w[1] + quote(D[unquote(w[2])])
    m = re.fullmatch(r'/([a-z0-9-]*)([?#].*)?', h)
    if not m or m[1] not in RUTAS: return h
    return '/' + RUTAS[m[1]] + re.sub(r'(materia=)([^&]+)', lambda k: k[1] + D[k[2]], m[2] or '')

def datos(x, f):
    if isinstance(x, dict): return {k: ({'es-DO': 'en'}.get(v, v) if k == 'inLanguage' else v if k in ('@id', '@type', 'email', 'telephone') else datos(v, f)) for k, v in x.items()}
    if isinstance(x, list): return [datos(v, f) for v in x]
    if not isinstance(x, str): return x
    if x.startswith(U): return U + (RUTAS[x[len(U):]] if x[len(U):] in RUTAS else x[len(U):].replace('compartir.png', 'compartir-en.png'))
    if x.startswith('http') or len(x) < 3: return x
    if '<' not in x and x in RESP: return RESP[x]
    return html.unescape(tr(html.escape(x, quote=False), f))

def boton(s, f, en):
    """Quita el botón y las etiquetas de idioma anteriores y pone los de esta página."""
    s = re.sub(r'<a class="idioma-menu".*?</a>|<a class="idioma".*?</a>\n|<link rel="alternate" hreflang=.*?>\n', '', s)
    otra, cod, txt, voz = ('/' + f if f != 'index' else '/', 'es', 'Español', 'Ver esta página en español') if en else ('/' + RUTAS.get('' if f == 'index' else f, 'en'), 'en', 'English', 'View this page in English')
    a = lambda c, t: f'<a class="{c}" href="{otra}" hreflang="{cod}" lang="{cod}" aria-label="{voz}">{t}</a>'
    s = re.sub(r'\n?<button id="temaBtn"', lambda m: a('idioma-menu', txt) + '\n<button id="temaBtn"', s, count=1)
    s = re.sub(r'(<a class="btn[^"]*" id="irContacto")', lambda m: a('idioma', cod.upper()) + '\n' + m[1], s, count=1)
    if f != '404':
        b = '' if f == 'index' else f
        alt = ''.join(f'<link rel="alternate" hreflang="{l}" href="{U}{p}">\n' for l, p in (('es', b), ('en', RUTAS[b]), ('x-default', b)))
        s = re.sub(r'(<link rel="canonical"[^>]*>\n)', lambda m: m[1] + alt, s, count=1)
    return s

def ingles(s, f):
    trozos = re.split(r'(<script.*?</script>|<svg.*?</svg>|<[^>]+>)', s, flags=re.S)
    for i, t in enumerate(trozos):
        if t.startswith('<script type="application/ld+json">'):
            trozos[i] = '<script type="application/ld+json">' + json.dumps(datos(json.loads(t[35:-9]), f), ensure_ascii=False).replace('</', '<\\/') + '</script>'
        elif t.startswith(('<script', '<svg')): pass
        elif t.startswith('<'):
            t = re.sub(r'((?:aria-label|alt|placeholder|content|data-pregunta|data-fecha|data-ayuda|data-texto)=")([^"]+)"', lambda m: m[1] + tr(m[2], f) + '"', t)
            if t.startswith(('<option', '<input type="checkbox"')): t = re.sub(r'(value=")([^"]*[^\d"][^"]*)"', lambda m: m[1] + tr(m[2], f) + '"', t)
            t = re.sub(r'(data-pedido="materia=)([^"]+)', lambda m: m[1] + D[m[2]], t)
            trozos[i] = re.sub(r'(href=")([^"]+)"', lambda m: m[1] + direccion(m[2]) + '"', t)
        else: trozos[i] = tr(t, f)
    s = ''.join(trozos).replace('<html lang="es">', '<html lang="en">').replace(*SALUDO).replace('assets/compartir.png', 'assets/compartir-en.png')
    b = '' if f == 'index' else f
    for k in ('rel="canonical" href', 'property="og:url" content'): s = s.replace(f'{k}="{U}{b}"', f'{k}="{U}{RUTAS[b]}"')
    return re.sub(r'(<script src="/js/chat)(\.js[^"]*")', r'\1-en\2></script>\n\1\2', s)

RESP = {}
paginas = sorted(f[:-5] for f in glob.glob('*.html') if f != 'en.html')
os.makedirs('en', exist_ok=True)
for f in paginas:
    es = boton(open(f + '.html').read(), f, False); open(f + '.html', 'w').write(es)
    if f == '404': continue
    sin = re.sub(r'<a class="idioma-menu".*?</a>|<a class="idioma".*?</a>\n', '', es)
    if f == 'preguntas':  # las respuestas de los datos estructurados salen del texto visible
        for r in re.findall(r'</summary><p>(.*?)</p>', sin): RESP[html.unescape(re.sub('<[^>]+>', '', r)).strip()] = html.unescape(re.sub('<[^>]+>', '', ingles(r, f))).strip()
    en = ingles(sin, f)
    alt = re.findall(r'<link rel="alternate" hreflang=.*?>\n', es)
    open(RUTAS['' if f == 'index' else f] + '.html', 'w').write(boton(en, f, True))
if faltan:
    print('Faltan por traducir en tools/ingles.json:'); [print(f'  [{f}] {t}') for t, f in faltan.items()]; sys.exit(1)
viejo = dict(re.findall(r'<loc>(.*?)</loc><lastmod>(.*?)</lastmod>', open('sitemap.xml').read()))
hoy = max(viejo.values())
urls = [U + p for f in ['index', 'nosotros', 'servicios'] + [p for p in paginas if p not in ('index', 'nosotros', 'servicios', '404')] for p in [('' if f == 'index' else f)]]
urls += [U + RUTAS[u[len(U):]] for u in urls]
open('sitemap.xml', 'w').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + ''.join(f'<url><loc>{u}</loc><lastmod>{viejo.get(u, hoy)}</lastmod></url>\n' for u in urls) + '</urlset>\n')
print(len(paginas) - 1, 'páginas en inglés')
