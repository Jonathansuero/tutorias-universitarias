# Tutorías Universitarias

Web de [tutoriasuniversitarias.com](https://tutoriasuniversitarias.com). HTML, CSS y JavaScript, sin dependencias.

| Archivo | Qué es |
|---|---|
| `index.html`, `servicios.html`, `materias.html`, `metodologia.html`, `guias.html`, `preguntas.html`, `solicitud.html` | Las páginas del menú |
| `servicio-*.html`, `materia-*.html`, `guia-*.html` | Una página por servicio, materia y guía |
| `js/comun.js` | Menú, pie, tema claro u oscuro y número de WhatsApp |
| `js/materias.js` | Lista de materias |
| `js/solicitud.js` | Formulario: prepara el mensaje de WhatsApp |
| `css/styles.css` | Colores y diseño |
| `nginx.conf`, `Dockerfile`, `tools/` | Servidor |

Direcciones limpias: `/servicios` muestra `servicios.html`. Lo hace `nginx.conf`, así que para verla en tu computadora usa Docker:

```
docker build -t tutorias . && docker run --rm -p 8000:8000 tutorias
```

## Instalar en el VPS (como root)

```
curl -fsSL https://raw.githubusercontent.com/Jonathansuero/tutorias-universitarias/main/tools/instalar_docker.sh | bash -s -- --reemplazar
```

Después: `tutorias actualizar`, `tutorias revertir`, `tutorias logs`.

Subdominios (tareas, practicas, examenes, tesis, monograficos): ver `deploy/SUBDOMINIOS.md`.
