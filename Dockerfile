# Tutorías Universitarias en un contenedor (para el servidor con Docker + nginx-proxy)
FROM nginx:stable-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY *.html robots.txt sitemap.xml llms.txt 7f43503b03295537e38902a25c30d4d8.txt /usr/share/nginx/html/
COPY en /usr/share/nginx/html/en
COPY css /usr/share/nginx/html/css
COPY js /usr/share/nginx/html/js
COPY assets /usr/share/nginx/html/assets
EXPOSE 8000
HEALTHCHECK --interval=30s --timeout=5s CMD wget -qO- http://127.0.0.1:8000/api/salud || exit 1
