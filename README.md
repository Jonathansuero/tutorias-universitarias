# Tutorías Universitarias

Página de [tutoriasuniversitarias.com](https://tutoriasuniversitarias.com). HTML, CSS y JavaScript, sin dependencias.
Se publica igual que TramitaFácil RD: un contenedor detrás de nginx-proxy, que pone el dominio y el HTTPS.

| Archivo | Qué es |
|---|---|
| `index.html` | Textos de la página |
| `css/styles.css` | Colores y diseño |
| `js/app.js` | WhatsApp, materias, quiz y formulario |
| `nginx.conf` | Servidor y redirecciones de las direcciones anteriores |
| `tools/instalar_docker.sh` | Instalador para el VPS |

## Instalar en el VPS (como root)

```
curl -fsSL https://raw.githubusercontent.com/Jonathansuero/tutorias-universitarias/main/tools/instalar_docker.sh | bash -s -- --reemplazar
```

Apaga la web anterior sin borrarla. Después: `tutorias actualizar`, `tutorias revertir`, `tutorias logs`.
