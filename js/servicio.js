// Página de un servicio: marcar y quitar opciones, escribir libremente y continuar a Contacto.
const formulario = $("#pedido");
const casillas = [...formulario.querySelectorAll("[type=checkbox]")];
const elegidas = () => casillas.filter(c => c.checked);
const contar = () => {
  const n = elegidas().length;
  $("#cuenta").textContent = n ? `${n} ${n === 1 ? T("opción marcada", "option selected") : T("opciones marcadas", "options selected")}` : T("También puedes continuar sin marcar nada.", "You can also continue without selecting anything.");
  $("#quitarOpciones").hidden = !n;
};
contar();
formulario.addEventListener("input", contar);
$("#quitarOpciones").onclick = () => { for (const c of casillas) c.checked = false; contar(); casillas[0].focus(); };
formulario.addEventListener("submit", e => {
  e.preventDefault();
  medir("servicio_continuar", { servicio: formulario.dataset.servicio });
  // El texto no va en la dirección, por privacidad; Contacto lo lee una vez y lo borra
  try { sessionStorage.setItem("tu-libre", $("#libre").value); } catch {}
  location.href = ruta("solicitud?servicio=" + formulario.dataset.servicio + elegidas().map(c => "&opcion=" + c.value).join(""));
});
