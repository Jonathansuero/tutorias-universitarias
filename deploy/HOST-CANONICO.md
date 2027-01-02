# Host canónico de Tutorías Universitarias

Host elegido: `https://tutoriasuniversitarias.com` (sin `www`), porque coinciden
sitemap, canonical, hreflang, Open Graph, schema, robots y `llms.txt`.

## Estado observado el 2 de enero de 2027

Antes de este cambio, producción respondía al revés en la capa exterior:

- `https://tutoriasuniversitarias.com/...` → `301` a `https://www.tutoriasuniversitarias.com/...`
- `https://www.tutoriasuniversitarias.com/...` → `200`

La app del repositorio (`nginx.conf`) no redirige entre hosts. No debe añadirse
ahí una redirección `www -> sin www` mientras la capa exterior siga enviando
`sin www -> www`, porque eso recrea el bucle de diciembre de 2026.

## Corrección en una sola capa

En la capa que hoy hace la redirección exterior (proxy/Hostinger/VPS, no en la
app), dejar una sola regla permanente:

- `www.tutoriasuniversitarias.com` → `301` a `tutoriasuniversitarias.com`,
  conservando ruta y query.
- `tutoriasuniversitarias.com` sirve `200` directo, sin redirección previa.
- Ninguna otra capa debe redirigir en sentido contrario.

No cambiar canonical/sitemap a `www` para tapar el problema: el host elegido
para todo el sitio es sin `www`.

## Verificación después de `tutorias actualizar` y del ajuste exterior

Comprobar cabeceras, sin seguir redirecciones, en ambos hosts para `/`, `/en`,
`/en/exam-prep-tutor`, `/servicio-turnitin`, una materia ES y una EN:

1. Sin `www`: `200` directo.
2. Con `www`: un solo `301` a la misma ruta sin `www`.
3. `.html` y barra final: un solo `301` a la URL limpia, sin cadena larga.
4. Cada URL del sitemap: `200`, canonical propio sin `www` y hreflang ES/EN.

Solo después de esa verificación tiene sentido pedir indexación adicional en
Search Console/Bing para las URLs afectadas.
