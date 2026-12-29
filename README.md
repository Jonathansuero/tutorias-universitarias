# Tutorías Universitarias

Página interactiva (HTML, CSS, JS y Python): expertos en tareas, prácticas,
exámenes, tesis, monográficos y todo tipo de trabajo universitario.

## Correr local
```bash
python app.py   # http://localhost:8000
```

## Configurar antes de publicar (js/comun.js)
- `WHATSAPP_NUMBER`: número real (código de país + número, sin + ni espacios).
- `PAYMENT_LINK`: enlace de pago en línea (opcional; vacío = se coordina por WhatsApp).
- Precios base del cotizador: `base` en `js/datos.js`.

## Páginas
Inicio, Servicios, Materias, Cotizador, Ejemplos, Solicitud (3 pasos + archivos),
Seguimiento, Confianza, Guías (APA 7, monográfico, tesis), Panel local de
solicitudes, páginas SEO por servicio (`/servicio-*`) y materia fuerte
(`/materia-*`), `sitemap.xml` y `robots.txt`.

## Publicar en el VPS
```bash
tutorias actualizar
```


## Responsive, carruseles y subdominios
Diseño responsive con carruseles táctiles (botones y puntos), contraste automático claro/oscuro según el sistema y estructura preparada para subdominios. Ver `deploy/SUBDOMINIOS.md`.

## URLs limpias
Todas las rutas sin `.html`: `/servicios`, `/materias`, `/cotizador`, `/ejemplos`, `/seguimiento`, `/confianza`, `/guias`, `/preguntas`. Nginx y `app.py` redirigen `.html` a la ruta limpia.
