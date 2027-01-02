#!/usr/bin/env python3
"""Verifica GEO/SEO técnico: sitemap, canonical, hreflang, schema, FAQ y enlaces."""
import html
import json
import pathlib
import re
import sys
import xml.etree.ElementTree as ET
from urllib.parse import unquote, urlparse

BASE = pathlib.Path(__file__).resolve().parent.parent
HOST = "https://tutoriasuniversitarias.com"
issues = []


def clean(value):
    return re.sub(r"\s+([.,;:!?])", r"\1", html.unescape(re.sub(r"\s+", " ", re.sub("<[^>]+>", " ", value))).strip())


def file_for_url(url):
    path = urlparse(url).path.strip("/")
    if not path:
        return BASE / "index.html"
    return BASE / (path + ".html")


def file_for_href(href, current):
    parsed = urlparse(href)
    if parsed.scheme or href.startswith(("mailto:", "tel:", "#")):
        return None
    path = unquote(parsed.path)
    if not path.startswith("/"):
        return (current.parent / path).resolve()
    path = path.strip("/")
    if not path:
        return BASE / "index.html"
    candidate = BASE / path
    if candidate.suffix:
        return candidate
    return BASE / (path + ".html")


sitemap = ET.parse(BASE / "sitemap.xml").getroot()
ns = {"sm": "http://www.sitemaps.org/schemas/sitemap/0.9"}
urls = [node.text for node in sitemap.findall("sm:url/sm:loc", ns)]
if len(urls) != 64:
    issues.append(f"sitemap: {len(urls)} URLs, se esperaban 64")
if len(urls) != len(set(urls)):
    issues.append("sitemap: URLs duplicadas")

pages = {}
for url in urls:
    if not url.startswith(HOST + "/") and url != HOST + "/":
        issues.append(f"sitemap fuera del host canónico: {url}")
    path = file_for_url(url)
    if not path.exists():
        issues.append(f"sitemap sin archivo: {url} -> {path.relative_to(BASE)}")
        continue
    pages[url] = (path, path.read_text(errors="ignore"))

for url, (path, source) in pages.items():
    rel = path.relative_to(BASE)
    canonical = re.findall(r'<link rel="canonical" href="([^"]+)">', source)
    if canonical != [url]:
        issues.append(f"{rel}: canonical {canonical}, esperado {url}")
    alternates = dict(re.findall(r'<link rel="alternate" hreflang="([^"]+)" href="([^"]+)">', source))
    if set(alternates) != {"es", "en", "x-default"}:
        issues.append(f"{rel}: hreflang {sorted(alternates)}")
    else:
        if alternates["x-default"] != alternates["es"]:
            issues.append(f"{rel}: x-default no apunta a ES")
        expected_self = alternates["en"] if "/en" in urlparse(url).path else alternates["es"]
        if url == HOST + "/en":
            expected_self = alternates["en"]
        if expected_self != url:
            issues.append(f"{rel}: hreflang propio {expected_self}, esperado {url}")
        for lang in ("es", "en"):
            other = alternates[lang]
            if other not in pages:
                issues.append(f"{rel}: hreflang {lang} fuera del sitemap: {other}")
            else:
                back = dict(re.findall(r'<link rel="alternate" hreflang="([^"]+)" href="([^"]+)">', pages[other][1]))
                if back.get("es") != alternates["es"] or back.get("en") != alternates["en"]:
                    issues.append(f"{rel}: hreflang no recíproco con {other}")
    lang = re.search(r'<html lang="([^"]+)">', source)
    expected_lang = "en" if url == HOST + "/en" or "/en/" in url else "es"
    if not lang or lang.group(1) != expected_lang:
        issues.append(f"{rel}: lang {lang.group(1) if lang else None}, esperado {expected_lang}")
    if "www.tutoriasuniversitarias.com" in source:
        issues.append(f"{rel}: referencia absoluta con www")

    schemas = re.findall(r'<script type="application/ld\+json">(.*?)</script>', source, re.S)
    if len(schemas) != 1:
        issues.append(f"{rel}: bloques JSON-LD x{len(schemas)}")
        continue
    try:
        graph = json.loads(schemas[0]).get("@graph", [])
    except json.JSONDecodeError as error:
        issues.append(f"{rel}: JSON-LD inválido: {error}")
        continue
    org = next((n for n in graph if isinstance(n, dict) and n.get("@id") == HOST + "/#organizacion"), None)
    if not org:
        issues.append(f"{rel}: falta organización en schema")
    else:
        if org.get("knowsLanguage") != ["es", "en"]:
            issues.append(f"{rel}: knowsLanguage no es [es, en]")
        contact = org.get("contactPoint", {})
        if contact.get("availableLanguage") != ["es", "en"]:
            issues.append(f"{rel}: contactPoint.availableLanguage no es [es, en]")
        if org.get("email") != "soporte.tutoriasuniversitarias@gmail.com":
            issues.append(f"{rel}: email de organización inesperado")
        if org.get("telephone") != "+1-849-270-1295":
            issues.append(f"{rel}: teléfono de organización inesperado")
    faq_schema = next((n for n in graph if isinstance(n, dict) and n.get("@type") == "FAQPage"), None)
    if faq_schema:
        schema_qa = [(q.get("name"), q.get("acceptedAnswer", {}).get("text")) for q in faq_schema.get("mainEntity", [])]
        visible_qa = [(clean(q), clean(a)) for q, a in re.findall(r"<details><summary>(.*?)</summary><p>(.*?)</p></details>", source, re.S)]
        # La página general puede tener FAQ visible adicional; el schema debe coincidir con un subconjunto exacto.
        for qa in schema_qa:
            if qa not in visible_qa:
                issues.append(f"{rel}: FAQ schema no visible o distinta: {qa[0]}")

    for href in re.findall(r'href="([^"]+)"', source):
        target = file_for_href(html.unescape(href), path)
        if target is None:
            continue
        if not target.exists():
            issues.append(f"{rel}: enlace interno roto {href}")
            continue
        fragment = urlparse(html.unescape(href)).fragment
        if fragment and target.suffix == ".html":
            target_source = target.read_text(errors="ignore")
            if f'id="{fragment}"' not in target_source:
                issues.append(f"{rel}: ancla inexistente {href}")

# Respuesta directa y FAQ en servicios, materias, guías e índices clave.
required_direct = [HOST + "/", HOST + "/en", HOST + "/servicios", HOST + "/en/services",
                   HOST + "/guias", HOST + "/en/guides"]
required_direct += [u for u in urls if "/servicio-" in u or "/materia-" in u or "/guia-" in u]
required_direct += [u for u in urls if re.search(r"/en/(homework|lab-report|exam-prep|thesis|research-paper|essay-and-apa|turnitin-check)", u)]
required_direct += [u for u in urls if re.search(r"/en/[a-z-]+-tutor$", u)]
for url in sorted(set(required_direct)):
    if url in pages and "respuesta-directa" not in pages[url][1] and "servicio-turnitin" not in url and "turnitin-check" not in url:
        issues.append(f"{pages[url][0].relative_to(BASE)}: falta respuesta directa")

llms = (BASE / "llms.txt").read_text()
for url in urls:
    path = urlparse(url).path
    if any(part in path for part in ("servicio-", "materia-", "guia-", "-tutor", "turnitin-check", "apa-7-guide", "how-to-")):
        if url not in llms:
            issues.append(f"llms.txt: falta {url}")
for needle in ("US$24.99", "+1 (849) 270-1295", "soporte.tutoriasuniversitarias@gmail.com"):
    if needle not in llms:
        issues.append(f"llms.txt: falta {needle}")
if "www.tutoriasuniversitarias.com" in llms:
    issues.append("llms.txt: referencia con www")

robots = (BASE / "robots.txt").read_text()
if f"Sitemap: {HOST}/sitemap.xml" not in robots:
    issues.append("robots.txt: sitemap no apunta al host canónico")

print("\n".join(issues) if issues else f"OK GEO: {len(urls)} URLs, canonical/hreflang/schema/FAQ/enlaces/llms coherentes")
sys.exit(1 if issues else 0)
