// Contacto: opciones según el servicio, y mensaje de WhatsApp. No envía nada por su cuenta.
const CAMPOS = ["nombre", "materia", "nivel", "fecha", "detalles"];
const radios = [...document.querySelectorAll('[name="servicio"]')];
const grupos = [...document.querySelectorAll(".marcas")];
const grupoActivo = () => grupos.find(g => !g.hidden);
const marcadas = g => [...g.querySelectorAll("input")].filter(c => c.checked);

function elegir(servicio) {
  for (const r of radios) r.checked = r.value === servicio;
  for (const g of grupos) g.hidden = g.dataset.servicio !== servicio;
  const g = grupoActivo();
  $("#especifico").hidden = $("#datos").hidden = !g;
  if (!g) return;
  $("#pregunta").textContent = g.dataset.pregunta;
  $("#fechaTexto").textContent = g.dataset.fecha;
  $("#detalles").placeholder = g.dataset.ayuda;
}
function guardar() {
  recordar("solicitud", {
    servicio: radios.find(r => r.checked)?.value,
    opciones: Object.fromEntries(grupos.map(g => [g.dataset.servicio, marcadas(g).map(c => c.value)])),
    ...Object.fromEntries(CAMPOS.map(id => [id, $("#" + id).value])),
  });
}

// Primero lo que ya había elegido; luego lo que trae el enlace
const antes = recordado("solicitud") || {};
for (const id of CAMPOS) if (antes[id]) $("#" + id).value = antes[id];
for (const g of grupos) for (const c of g.querySelectorAll("input")) c.checked = !!antes.opciones?.[g.dataset.servicio]?.includes(c.value);
elegir(antes.servicio);
const pedido = new URLSearchParams(location.search);
if (radios.some(r => r.value === pedido.get("servicio"))) elegir(pedido.get("servicio"));
if (pedido.has("opcion")) { const c = grupoActivo()?.querySelectorAll("input")[pedido.get("opcion")]; if (c) c.checked = true; }
if (pedido.get("materia")) $("#materia").value = pedido.get("materia");
guardar();
// Se quita del enlace para que, al volver, mande lo último que eligió
if (location.search) try { history.replaceState(null, "", location.pathname); } catch {}

$("#form").addEventListener("input", e => {
  if (e.target.name === "servicio") elegir(e.target.value);
  $("#salida").hidden = true;
  guardar();
});
$("#borrar").onclick = () => {
  $("#form").reset(); elegir(); $("#salida").hidden = true; guardar();
  radios[0].focus();
};
$("#form").addEventListener("submit", e => {
  e.preventDefault();
  const opciones = marcadas(grupoActivo()).map(c => c.value).join(", ");
  const fecha = $("#fecha").value.split("-").reverse().join("/");
  const texto = [
    `Hola, soy ${$("#nombre").value.trim()}. Quiero información sobre una tutoría:`,
    `• Servicio: ${radios.find(r => r.checked).closest("label").textContent.trim()}`,
    opciones && `• Necesito: ${opciones}`,
    `• Materia o tema: ${$("#materia").value.trim()}`,
    `• Nivel: ${$("#nivel").value}`,
    fecha && `• Fecha: ${fecha}`,
    `• Detalles: ${$("#detalles").value.trim()}`,
  ].filter(Boolean).join("\n");
  $("#mensaje").textContent = texto;
  $("#wa").href = waLink(texto);
  $("#copiar").textContent = "Copiar mensaje";
  $("#salida").hidden = false;
  $("#salida").scrollIntoView({ block: "nearest" });
});
$("#copiar").onclick = async () => {
  try { await navigator.clipboard.writeText($("#mensaje").textContent); $("#copiar").textContent = "Copiado"; }
  catch { getSelection().selectAllChildren($("#mensaje")); $("#copiar").textContent = "Texto seleccionado, cópialo"; }
};
