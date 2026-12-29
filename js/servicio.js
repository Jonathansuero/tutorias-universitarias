// Página de un servicio: marcar varias opciones, escribir libremente y continuar a Contacto.
// Usa los mismos datos guardados que Contacto, así que lo marcado aquí aparece marcado allá.
const formulario = $("#pedido"), servicio = formulario.dataset.servicio;
const casillas = [...formulario.querySelectorAll("[type=checkbox]")];
const elegidas = () => casillas.filter(c => c.checked);
const contar = () => {
  const n = elegidas().length;
  $("#cuenta").textContent = n ? `${n} ${n === 1 ? "opción marcada" : "opciones marcadas"}` : "También puedes continuar sin marcar nada.";
};
const previo = recordado("solicitud") || {};
for (const c of casillas) c.checked = !!previo.opciones?.[servicio]?.includes(c.dataset.texto);
$("#libre").value = previo.detalles || "";
contar();
function guardarPedido(extra) {
  const s = recordado("solicitud") || {};
  recordar("solicitud", { ...s, opciones: { ...s.opciones, [servicio]: elegidas().map(c => c.dataset.texto) }, detalles: $("#libre").value, ...extra });
}
formulario.addEventListener("input", () => { contar(); guardarPedido(); });
formulario.addEventListener("submit", e => {
  e.preventDefault();
  guardarPedido({ servicio });
  location.href = ruta("solicitud?servicio=" + servicio + elegidas().map(c => "&opcion=" + c.value).join(""));
});
// Al volver con el botón del navegador, muestra lo último que quedó elegido en Contacto
addEventListener("pageshow", e => { if (e.persisted) location.reload(); });
