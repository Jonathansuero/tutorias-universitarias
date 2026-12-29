# Tutorías Universitarias — versión final fusionada

Página interactiva (HTML, CSS, JS y Python) de expertos en tareas, prácticas,
exámenes, tesis, monográficos y todo tipo de trabajo universitario.

## Cómo correrla

```bash
python app.py
```

Abre http://localhost:8000 — solo usa la librería estándar de Python, sin instalar nada.
El formulario guarda las solicitudes en `solicitudes.json` (POST /api/solicitudes).

También puedes abrir `index.html` directo en el navegador; en ese caso usa el
botón de WhatsApp para enviar la solicitud.

## Antes de publicar

Edita `WHATSAPP_NUMBER` en `js/app.js` con tu número real
(código de país + número, sin + ni espacios).

## Estructura

- `index.html` — hero, confianza, servicios, materias, metodología, quiz, FAQ, solicitud y footer
- `css/styles.css` — fondo negro, colores amarillo/azul/verde/rojo del logo, pastillas con borde de color
- `js/app.js` — servicios, materias, quiz, FAQ, formulario y envío por WhatsApp
- `app.py` — servidor Python (librería estándar) + API de solicitudes
- `assets/logo.svg` / `assets/logo-original.jpg` — logo
