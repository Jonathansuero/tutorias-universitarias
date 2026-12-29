# Tutorías Universitarias

Web de [tutoriasuniversitarias.com](https://tutoriasuniversitarias.com). HTML, CSS y JavaScript, sin dependencias.

| Archivo | Qué es |
|---|---|
| `index.html`, `nosotros.html`, `servicios.html`, `metodologia.html`, `confianza.html`, `preguntas.html`, `solicitud.html` | Las páginas del menú (`solicitud` es Contacto) |
| `servicio-*.html` | Una página por servicio; sus opciones pasan a Contacto ya marcadas |
| `materia-*.html`, `guias.html`, `guia-*.html` | Se llega desde el final de cada página |
| `js/comun.js` | Botón Volver, tema, carrusel y botón de WhatsApp (menú y pie están en cada HTML) |
| `js/servicio.js` | Opciones y espacio libre de cada servicio; pasan a Contacto |
| `js/chat.js` | Chat del Tutor: respuestas escritas de antemano, sin conexión a ningún servicio |
| `js/solicitud.js` | Contacto: opciones por servicio y mensaje de WhatsApp |
| `css/styles.css` | Colores y diseño |
| `nginx.conf`, `Dockerfile`, `tools/` | Servidor |

Las opciones de cada servicio están en dos sitios: `servicio-*.html` y `solicitud.html`. El número en `?opcion=` es su orden, desde 0, así que cámbialas en los dos.

Nada queda guardado: al volver o recargar, los formularios y el chat empiezan vacíos. Solo el texto libre pasa de la página del servicio a Contacto por `sessionStorage`, y se borra al leerlo.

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

## Versión en inglés

`en.html` y la carpeta `en/` se crean solas a partir de las páginas en español. No las edites a mano: cambia la página en español, añade la traducción en `tools/ingles.json` y ejecuta `python3 tools/ingles.py`. Las respuestas del chat en inglés están en `js/chat-en.js`.
