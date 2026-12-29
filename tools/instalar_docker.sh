#!/usr/bin/env bash
# ---------------------------------------------------------------------------
# Instala Tutorías Universitarias en el VPS que ya usa Docker con nginx-proxy + acme-companion,
# igual que TramitaFácil RD. No toca las otras aplicaciones.
#
# Uso (como root):
#   curl -fsSL https://raw.githubusercontent.com/Jonathansuero/tutorias-universitarias/main/tools/instalar_docker.sh | bash -s -- --reemplazar
#
# Sin --reemplazar, se detiene si otra web ya usa el dominio.
# Con --reemplazar, apaga la web anterior SIN borrarla. Para volver a ella: tutorias revertir
# ---------------------------------------------------------------------------
set -euo pipefail
DOMINIO=tutoriasuniversitarias.com
REPO=https://github.com/Jonathansuero/tutorias-universitarias.git
APP=/opt/tutorias-universitarias
CONF=/etc/tutorias-docker.conf
NOMBRE=tutorias-universitarias
REEMPLAZAR=no; [ "${1:-}" = "--reemplazar" ] && REEMPLAZAR=si
paso() { printf '\n\033[1;34m==> %s\033[0m\n' "$1"; }

[ "$(id -u)" -eq 0 ] || { echo "Ejecuta como root."; exit 1; }
command -v docker >/dev/null || { echo "Este servidor no tiene Docker."; exit 1; }

paso "1/4 Buscando nginx-proxy y la web actual"
PROXY="$(docker ps --format '{{.Names}} {{.Image}}' | awk '$2 ~ /nginx-proxy/ {print $1; exit}')"
[ -n "$PROXY" ] || { echo "No encontré un contenedor nginx-proxy funcionando."; exit 1; }
RED="$(docker inspect "$PROXY" -f '{{range $k, $v := .NetworkSettings.Networks}}{{$k}} {{end}}' | awk '{print $1}')"
echo "nginx-proxy: $PROXY  ·  red: $RED"
VIEJOS=""
for n in $(docker ps --format '{{.Names}}'); do
  [ "$n" != "$NOMBRE" ] || continue
  HOSTS="$(docker inspect "$n" -f '{{range .Config.Env}}{{println .}}{{end}}' | sed -n 's/^VIRTUAL_HOST=//p' | tr -d ' ' | tr 'A-Z' 'a-z' | sed 's/\.,/,/g;s/\.$//')"
  OTROS=""; ES=no
  for h in ${HOSTS//,/ }; do
    case "$h" in "$DOMINIO"|"www.$DOMINIO") ES=si ;; *) OTROS="$OTROS $h" ;; esac
  done
  [ "$ES" = si ] || continue
  [ -z "$OTROS" ] || { echo "OJO: $n también atiende:$OTROS. No sigo para no apagar esas páginas."; exit 1; }
  VIEJOS="$VIEJOS $n"
done
VIEJOS="${VIEJOS# }"
if [ -n "$VIEJOS" ]; then
  echo "Web actual de $DOMINIO: $VIEJOS"
  # Si la nueva ya existe, un duplicado atendiendo el dominio causa bucle www/sin www:
  # se apaga solo (sin borrarlo). La primera vez sí exige --reemplazar.
  if docker ps -a --format '{{.Names}}' | grep -qx "$NOMBRE"; then REEMPLAZAR=si; fi
  [ "$REEMPLAZAR" = si ] || { echo "Para cambiarla por la nueva, repite el comando con --reemplazar"; exit 1; }
elif ! docker ps --format '{{.Names}}' | grep -qx "$NOMBRE"; then
  CFG="$(docker exec "$PROXY" nginx -T 2>/dev/null || true)"
  if grep -qE "server_name[^;]*[[:space:]](www\.)?${DOMINIO//./\\.}[;[:space:]]" <<<"$CFG"; then
    echo "nginx-proxy ya atiende $DOMINIO, pero no encontré qué contenedor. No cambio nada."; exit 1
  fi
fi

paso "2/4 Descargando la página desde GitHub"
command -v git >/dev/null || { apt-get update -y && apt-get install -y git; }
if [ -d "$APP/.git" ]; then git -C "$APP" pull --ff-only; else git clone "$REPO" "$APP"; fi

paso "3/4 Construyendo y probando la página nueva"
docker build -q -t tutorias-universitarias:latest "$APP" >/dev/null
docker rm -f "$NOMBRE-prueba" >/dev/null 2>&1 || true
docker run -d --name "$NOMBRE-prueba" tutorias-universitarias:latest >/dev/null
BIEN=no
for _ in $(seq 1 15); do
  if docker exec "$NOMBRE-prueba" wget -qO- --header="Host: $DOMINIO" http://127.0.0.1:8000/ 2>/dev/null | grep -q 'Tutorías Universitarias' \
     && docker exec "$NOMBRE-prueba" wget -qO- --header="Host: www.$DOMINIO" http://127.0.0.1:8000/ 2>/dev/null | grep -q 'Tutorías Universitarias'; then BIEN=si; break; fi
  sleep 1
done
docker rm -f "$NOMBRE-prueba" >/dev/null 2>&1 || true
[ "$BIEN" = si ] || { echo "La página nueva no respondió. La web actual sigue igual."; exit 1; }

# Conserva el nombre de la web anterior aunque el instalador se repita
ANTERIOR="$VIEJOS"
if [ -z "$ANTERIOR" ] && [ -f "$CONF" ]; then ANTERIOR="$(. "$CONF"; echo "${ANTERIOR:-}")"; fi
cat > "$CONF" <<EOF
APP="$APP"
NOMBRE="$NOMBRE"
RED="$RED"
DOMINIO="$DOMINIO"
ANTERIOR="$ANTERIOR"
EOF

cat > /usr/local/bin/tutorias <<'EOF'
#!/usr/bin/env bash
set -euo pipefail
. /etc/tutorias-docker.conf
arrancar() {
  docker rm -f "$NOMBRE" >/dev/null 2>&1 || true
  docker run -d --name "$NOMBRE" --restart unless-stopped --network "$RED" \
    -e VIRTUAL_HOST="$DOMINIO,www.$DOMINIO" -e VIRTUAL_PORT=8000 \
    -e LETSENCRYPT_HOST="$DOMINIO,www.$DOMINIO" \
    tutorias-universitarias:latest >/dev/null
}
case "${1:-ayuda}" in
  arrancar|reiniciar) arrancar && echo "Página reiniciada." ;;
  actualizar) git -C "$APP" pull --ff-only && exec bash "$APP/tools/instalar_docker.sh" ;;
  revertir)
    [ -n "$ANTERIOR" ] || { echo "No hay una web anterior guardada."; exit 1; }
    docker rm -f "$NOMBRE" >/dev/null 2>&1 || true
    for n in $ANTERIOR; do docker update --restart unless-stopped "$n" >/dev/null; docker start "$n" >/dev/null; done
    echo "Volvió la web anterior: $ANTERIOR" ;;
  logs) docker logs --tail 80 "$NOMBRE" ;;
  *) cat <<AYUDA
Comandos de Tutorías Universitarias:
  tutorias actualizar    Traer los últimos cambios de GitHub
  tutorias revertir      Volver a la web anterior
  tutorias logs | reiniciar
AYUDA
  ;;
esac
EOF
chmod +x /usr/local/bin/tutorias

paso "4/4 Encendiendo la página nueva"
for n in $VIEJOS; do docker update --restart no "$n" >/dev/null; docker stop "$n" >/dev/null; done
if ! tutorias arrancar; then
  if [ -n "$VIEJOS" ]; then echo "No arrancó. Vuelvo a la web anterior."; tutorias revertir; fi
  exit 1
fi
printf '\n\033[1;32m✓ Listo: https://%s\033[0m\n' "$DOMINIO"
[ -z "$ANTERIOR" ] || echo "  La web anterior está apagada, no borrada. Para volver a ella: tutorias revertir"
echo "  Ayuda: tutorias ayuda"
