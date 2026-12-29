// Prepara el mensaje de WhatsApp. No guarda ni envía nada por su cuenta.
const pedido = new URLSearchParams(location.search);
if ([...$("#tipo").options].some(o => o.value === pedido.get("servicio"))) $("#tipo").value = pedido.get("servicio");
if (pedido.get("materia")) $("#materia").value = pedido.get("materia");

$("#form").addEventListener("submit", e => {
  e.preventDefault();
  const fecha = $("#fecha").value.split("-").reverse().join("/");
  const texto = [
    `Hola, soy ${$("#nombre").value.trim()}. Quiero información sobre una tutoría:`,
    `• Ayuda con: ${$("#tipo").selectedOptions[0].textContent}`,
    `• Materia o tema: ${$("#materia").value.trim()}`,
    `• Nivel: ${$("#nivel").value}`,
    fecha && `• Fecha: ${fecha}`,
    `• Detalles: ${$("#detalles").value.trim()}`,
  ].filter(Boolean).join("\n");
  $("#mensaje").textContent = texto;
  $("#wa").href = waLink(texto);
  $("#copiar").textContent = "Copiar mensaje";
  $("#salida").hidden = false;
});
$("#copiar").onclick = async () => {
  try { await navigator.clipboard.writeText($("#mensaje").textContent); $("#copiar").textContent = "Copiado"; }
  catch { getSelection().selectAllChildren($("#mensaje")); $("#copiar").textContent = "Texto seleccionado, cópialo"; }
};
