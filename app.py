#!/usr/bin/env python3
"""Servidor simple de Tutorías Universitarias (solo librería estándar).

Sirve la página con URLs limpias (/servicios, sin .html) y recibe solicitudes
del formulario en POST /api/solicitudes, guardándolas en solicitudes.json.
"""
import json
import os
from datetime import datetime, timezone
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import urlsplit

BASE = os.path.dirname(os.path.abspath(__file__))
ARCHIVO = os.path.join(BASE, "solicitudes.json")


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=BASE, **kwargs)

    def do_GET(self):
        partes = urlsplit(self.path)
        ruta, query = partes.path, ("?" + partes.query if partes.query else "")
        if ruta == "/index.html":
            return self._redir("/" + query)
        if ruta.endswith(".html"):
            return self._redir(ruta[:-5] + query)
        if len(ruta) > 1 and ruta.endswith("/"):
            return self._redir(ruta.rstrip("/") + query)
        if ruta != "/" and "." not in ruta.rsplit("/", 1)[-1]:
            candidato = os.path.join(BASE, ruta.lstrip("/") + ".html")
            if os.path.isfile(candidato):
                self.path = ruta + ".html" + query
        return super().do_GET()

    def _redir(self, destino):
        self.send_response(301)
        self.send_header("Location", destino)
        self.end_headers()

    def do_POST(self):
        if self.path != "/api/solicitudes":
            self.send_error(404)
            return
        try:
            largo = int(self.headers.get("Content-Length", 0))
            datos = json.loads(self.rfile.read(largo) or b"{}")
        except (ValueError, json.JSONDecodeError):
            self._json(400, {"ok": False, "error": "JSON inválido"})
            return
        datos["recibida_en"] = datetime.now(timezone.utc).isoformat()
        solicitudes = []
        if os.path.exists(ARCHIVO):
            with open(ARCHIVO, encoding="utf-8") as f:
                solicitudes = json.load(f)
        solicitudes.append(datos)
        with open(ARCHIVO, "w", encoding="utf-8") as f:
            json.dump(solicitudes, f, ensure_ascii=False, indent=2)
        self._json(201, {"ok": True, "total": len(solicitudes)})

    def _json(self, codigo, obj):
        cuerpo = json.dumps(obj, ensure_ascii=False).encode()
        self.send_response(codigo)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(cuerpo)))
        self.end_headers()
        self.wfile.write(cuerpo)


if __name__ == "__main__":
    puerto = int(os.environ.get("PORT", "8000"))
    print(f"Tutorías Universitarias en http://localhost:{puerto}")
    ThreadingHTTPServer(("", puerto), Handler).serve_forever()
