# Subdominios — Tutorías Universitarias

Cada subdominio sirve el mismo sitio (misma estructura e identidad del logo);
`js/comun.js` detecta el subdominio y cambia nombre y color de acento:

| Subdominio | Acento |
|---|---|
| tareas.tutoriasuniversitarias.com | amarillo |
| practicas.tutoriasuniversitarias.com | azul |
| examenes.tutoriasuniversitarias.com | rojo |
| tesis.tutoriasuniversitarias.com | verde |
| monograficos.tutoriasuniversitarias.com | amarillo |

## DNS que debe crear Jonathan en Hostinger
Registros tipo **A** para `tareas`, `practicas`, `examenes`, `tesis` y
`monograficos`, todos apuntando a la misma IP del VPS que el dominio principal
(o un registro comodín `*` tipo A a esa IP).

## Activación en el VPS
1. `tutorias actualizar`
2. Incluir `deploy/subdominios.nginx.conf` en la config de nginx del contenedor/servidor.
3. Emitir SSL para los subdominios (certbot) y recargar nginx.
