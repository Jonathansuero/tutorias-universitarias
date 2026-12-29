#!/usr/bin/env python3
"""Audita que toda página HTML tenga title, meta description y un solo H1 únicos."""
import pathlib, re, sys, collections
base = pathlib.Path(__file__).resolve().parent.parent
titles, metas, issues = collections.Counter(), collections.Counter(), []
for p in sorted(base.rglob("*.html")):
    s = p.read_text(errors="ignore")
    t = re.search(r"<title[^>]*>(.*?)</title>", s, re.I | re.S)
    m = re.search(r'<meta[^>]+name=["\']description["\'][^>]*content=["\']([^"\']*)', s, re.I)
    h = re.findall(r"<h1\b[^>]*>(.*?)</h1>", s, re.I | re.S)
    if t and t.group(1).strip(): titles[t.group(1).strip()] += 1
    else: issues.append(f"{p.relative_to(base)}: falta title")
    if m and m.group(1).strip(): metas[m.group(1).strip()] += 1
    else: issues.append(f"{p.relative_to(base)}: falta meta description")
    if len(h) != 1: issues.append(f"{p.relative_to(base)}: H1 x{len(h)}")
issues += [f"title duplicado: {x}" for x, c in titles.items() if c > 1]
issues += [f"meta duplicada: {x}" for x, c in metas.items() if c > 1]
print("\n".join(issues) if issues else f"OK: {len(titles)} páginas con title, meta description y H1 únicos")
sys.exit(1 if issues else 0)
