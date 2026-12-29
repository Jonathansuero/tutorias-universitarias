// Contacto: opciones según el servicio, y mensaje de WhatsApp. No envía nada por su cuenta.
const CAMPOS = ["nombre", "materia", "nivel", "fecha", "detalles"];
const radios = [...document.querySelectorAll('[name="servicio"]')];
const grupos = [...document.querySelectorAll(".marcas")];
const grupoActivo = () => grupos.find(g => !g.hidden);
let mensaje = "";
const marcadas = g => [...g.querySelectorAll("input")].filter(c => c.checked);

function elegir(servicio) {
  for (const r of radios) r.checked = r.value === servicio;
  for (const g of grupos) g.hidden = g.dataset.servicio !== servicio;
  const g = grupoActivo();
  for (const id of ["especifico", "espacio", "datos"]) $("#" + id).hidden = !g;
  if (!g) return;
  $("#pregunta").textContent = g.dataset.pregunta;
  $("#fechaTexto").textContent = g.dataset.fecha;
  $("#detalles").placeholder = g.dataset.ayuda;
}

// La fecha se escribe y se muestra siempre como día/mes/año; el calendario solo ayuda a llenarla
const aLatina = iso => iso.split("-").reverse().join("/");
function revisarFecha() {
  const v = $("#fecha").value, [d, m, a] = v.split("/").map(Number), f = new Date(a, m - 1, d);
  const existe = /^\d{2}\/\d{2}\/\d{4}$/.test(v) && f.getMonth() === m - 1 && f.getDate() === d;
  $("#fecha").setCustomValidity(!v || existe ? (v && f < new Date().setHours(0, 0, 0, 0) ? "Esa fecha ya pasó." : "") : "Escribe la fecha como día/mes/año, por ejemplo 31/12/2026.");
  $("#calendario").value = existe ? v.split("/").reverse().join("-") : "";
}
$("#fecha").addEventListener("input", e => {
  const n = e.target.value.replace(/\D/g, "").slice(0, 8);
  // Si escribe 5/3/2027 se completan los ceros; al borrar no se toca
  if (!e.inputType?.startsWith("delete")) {
    const partes = e.target.value.split("/");
    if (partes.length > 1 && partes.slice(0, -1).some(x => x.length === 1)) e.target.value = partes.map((x, i) => i < 2 && i < partes.length - 1 ? x.padStart(2, "0") : x).join("/");
    else e.target.value = [n.slice(0, 2), n.slice(2, 4), n.slice(4)].filter(Boolean).join("/") + (/\/$/.test(e.target.value) && n.length < 5 ? "/" : "");
  }
  revisarFecha();
});
$("#calendario").addEventListener("input", e => { $("#fecha").value = aLatina(e.target.value); revisarFecha(); });
$("#calendario").onclick = e => { try { e.target.showPicker(); } catch {} };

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
revisarFecha();
const pedido = new URLSearchParams(location.search);
if (radios.some(r => r.value === pedido.get("servicio"))) elegir(pedido.get("servicio"));
for (const n of pedido.getAll("opcion")) { const c = grupoActivo()?.querySelectorAll("input")[n]; if (c) c.checked = true; }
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
  $("#form").reset(); elegir(); revisarFecha(); $("#salida").hidden = true; guardar();
  radios[0].focus();
};
$("#form").addEventListener("submit", e => {
  e.preventDefault();
  // [emoji, título, contenido]; en WhatsApp los asteriscos ponen el título en negrita
  const filas = [
    ["📚", "Servicio", radios.find(r => r.checked).closest("label").textContent.trim()],
    ["✅", "Necesito", marcadas(grupoActivo()).map(c => "\n   • " + c.value).join("")],
    ["📖", "Materia o tema", $("#materia").value.trim()],
    ["🎓", "Nivel", $("#nivel").value],
    ["📅", "Fecha", $("#fecha").value],
    ["💬", "Con mis palabras", $("#detalles").value.trim()],
  ].filter(f => f[2]);
  const saludo = `👋 ¡Hola! Soy ${$("#nombre").value.trim()} y quiero información sobre una tutoría.`;
  const texto = saludo + "\n\n" + filas.map(([e, t, c]) => `${e} *${t}:*${c[0] === "\n" ? "" : " "}${c}`).join("\n");
  $("#mensaje").replaceChildren(saludo + "\n", ...filas.flatMap(([e, t, c]) => {
    const b = document.createElement("b"); b.textContent = t + ":";
    return [`\n${e} `, b, (c[0] === "\n" ? "" : " ") + c];
  }));
  mensaje = texto;
  $("#wa").href = waLink(texto);
  $("#copiar").textContent = "Copiar mensaje";
  $("#salida").hidden = false;
  $("#salida").scrollIntoView({ block: "nearest" });
});
$("#copiar").onclick = async () => {
  try { await navigator.clipboard.writeText(mensaje); $("#copiar").textContent = "Copiado"; }
  catch { getSelection().selectAllChildren($("#mensaje")); $("#copiar").textContent = "Texto seleccionado, cópialo"; }
};
// Si el navegador muestra la página tal como quedó, se recarga para leer lo elegido en la página del servicio
addEventListener("pageshow", e => { if (e.persisted) location.reload(); });
