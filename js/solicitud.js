// Contacto: opciones según el servicio, y mensaje de WhatsApp. No envía nada por su cuenta.
const radios = [...document.querySelectorAll('[name="servicio"]')];
const grupos = [...document.querySelectorAll(".marcas")];
const grupoActivo = () => grupos.find(g => !g.hidden);
let mensaje = "";
const marcadas = g => [...g.querySelectorAll("input")].filter(c => c.checked);

let elegido;

function elegir(servicio) {
  if (servicio !== elegido) for (const g of grupos) for (const c of g.querySelectorAll("input")) c.checked = false;
  elegido = servicio;
  $("#quitarServicio").hidden = !servicio;
  for (const r of radios) r.checked = r.value === servicio;
  for (const g of grupos) g.hidden = g.dataset.servicio !== servicio;
  const g = grupoActivo();
  for (const id of ["especifico", "espacio", "datos"]) $("#" + id).hidden = !g;
  verQuitar();
  if (!g) return;
  $("#pregunta").textContent = g.dataset.pregunta;
  $("#fechaTexto").textContent = g.dataset.fecha;
  $("#detalles").placeholder = g.dataset.ayuda;
}
function verQuitar() { $("#quitarOpciones").hidden = !grupoActivo() || !marcadas(grupoActivo()).length; }

// La fecha se escribe y se muestra siempre como día/mes/año; el calendario solo ayuda a llenarla
const aLatina = iso => iso.split("-").reverse().join("/");
function revisarFecha() {
  const v = $("#fecha").value, [d, m, a] = v.split("/").map(Number), f = new Date(a, m - 1, d);
  const existe = /^\d{2}\/\d{2}\/\d{4}$/.test(v) && f.getMonth() === m - 1 && f.getDate() === d;
  $("#fecha").setCustomValidity(!v || existe ? (v && f < new Date().setHours(0, 0, 0, 0) ? T("Esa fecha ya pasó.", "That date has already passed.") : "") : T("Escribe la fecha como día/mes/año, por ejemplo 31/12/2026.", "Write the date as day/month/year, for example 31/12/2026."));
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

// Empieza vacío; solo trae lo que la persona acaba de elegir en la página del servicio o de la materia
const pedido = new URLSearchParams(location.search);
elegir(radios.find(r => r.value === pedido.get("servicio"))?.value);
for (const n of pedido.getAll("opcion")) { const c = grupoActivo()?.querySelectorAll("input")[n]; if (c) c.checked = true; }
$("#materia").value = pedido.get("materia") || "";
// El texto libre pasa una sola vez y se borra al leerlo
try { $("#detalles").value = sessionStorage.getItem("tu-libre") || ""; sessionStorage.clear(); } catch {}
verQuitar();
// Sin esto, al recargar volvería a aparecer lo que trae el enlace
if (location.search) try { history.replaceState(null, "", location.pathname); } catch {}

$("#form").addEventListener("input", e => {
  if (e.target.name === "servicio") elegir(e.target.value);
  verQuitar();
  $("#salida").hidden = true;
});
// Tocar otra vez el servicio elegido lo quita
for (const r of radios) r.addEventListener("click", () => {
  if (r.dataset.antes) { elegir(); $("#salida").hidden = true; }
  for (const x of radios) x.dataset.antes = x.checked ? "1" : "";
});
$("#quitarServicio").onclick = () => { radios.find(r => r.checked)?.click(); radios[0].focus(); };
$("#quitarOpciones").onclick = () => {
  for (const c of marcadas(grupoActivo())) c.checked = false;
  $("#salida").hidden = true; verQuitar(); grupoActivo().querySelector("input").focus();
};
$("#borrar").onclick = () => {
  $("#form").reset(); elegir(); revisarFecha(); $("#salida").hidden = true;
  for (const x of radios) x.dataset.antes = "";
  radios[0].focus();
};
for (const x of radios) x.dataset.antes = x.checked ? "1" : "";
$("#form").addEventListener("submit", e => {
  e.preventDefault();
  // [emoji, título, contenido]; en WhatsApp los asteriscos ponen el título en negrita
  const filas = [
    ["📚", T("Servicio", "Service"), radios.find(r => r.checked).closest("label").textContent.trim()],
    ["✅", T("Necesito", "I need"), marcadas(grupoActivo()).map(c => "\n   • " + c.value).join("")],
    ["📖", T("Materia o tema", "Subject or topic"), $("#materia").value.trim()],
    ["🎓", T("Nivel", "Level"), $("#nivel").value],
    ["📅", T("Fecha", "Date (day/month/year)"), $("#fecha").value],
    ["💬", T("Con mis palabras", "In my own words"), $("#detalles").value.trim()],
    ["🌐", "Language", T("", "English")],
  ].filter(f => f[2]);
  const saludo = T(`👋 ¡Hola! Soy ${$("#nombre").value.trim()} y quiero información sobre una tutoría.`, `👋 Hi! I am ${$("#nombre").value.trim()} and I would like information about tutoring.`);
  const texto = saludo + "\n\n" + filas.map(([e, t, c]) => `${e} *${t}:*${c[0] === "\n" ? "" : " "}${c}`).join("\n");
  $("#mensaje").replaceChildren(saludo + "\n", ...filas.flatMap(([e, t, c]) => {
    const b = document.createElement("b"); b.textContent = t + ":";
    return [`\n${e} `, b, (c[0] === "\n" ? "" : " ") + c];
  }));
  mensaje = texto;
  waPrivado($("#wa"), texto);
  medir("mensaje_preparado", { servicio: elegido });
  $("#copiar").textContent = T("Copiar mensaje", "Copy message");
  $("#salida").hidden = false;
  $("#salida").scrollIntoView({ block: "nearest" });
});
// Contacto real: la persona abre WhatsApp con su mensaje, o lo copia
$("#wa").addEventListener("click", () => medir("generate_lead", { servicio: elegido, metodo: "whatsapp" }));
$("#copiar").onclick = async () => {
  medir("generate_lead", { servicio: elegido, metodo: "copiar" });
  try { await navigator.clipboard.writeText(mensaje); $("#copiar").textContent = T("Copiado", "Copied"); }
  catch { getSelection().selectAllChildren($("#mensaje")); $("#copiar").textContent = T("Texto seleccionado, cópialo", "Text selected, copy it"); }
};
$("#hablar").href = waLink(T("👋 ¡Hola! Quiero información sobre una tutoría.", "👋 Hi! I would like information about tutoring."));
