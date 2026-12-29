// Buscador de Preguntas: sin acentos ni mayúsculas, mira la pregunta y la respuesta
const limpio = t => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const preguntas = [...document.querySelectorAll(".faq details")].map(d => [d, limpio(d.textContent)]);
$("#buscar").addEventListener("input", e => {
  const palabras = limpio(e.target.value).split(/\s+/).filter(Boolean);
  let hay = 0;
  for (const [d, texto] of preguntas) { d.hidden = !palabras.every(p => texto.includes(p)); if (!d.hidden) hay++; }
  $("#sinResultados").textContent = hay ? "" : T("No encontramos esa pregunta. Prueba con otra palabra o escríbenos en Contacto.", "We could not find that question. Try another word or write to us from Contact.");
});
