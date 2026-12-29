// Común a todas las páginas: menú, pie, tema y botón de WhatsApp.
// Si cambias el número, cámbialo también en solicitud.html.
const WHATSAPP_NUMBER = "18492701295";
const waLink = msg => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
const $ = s => document.querySelector(s);
const PAGINA = document.body.dataset.pagina;
const RAIZ = PAGINA ? "" : "/"; // la página 404 puede mostrarse en cualquier dirección
const MENU = [["inicio", "index.html", "Inicio"], ["servicios", "servicios.html", "Servicios"], ["materias", "materias.html", "Materias"], ["metodologia", "metodologia.html", "Metodología"], ["guias", "guias.html", "Guías"], ["preguntas", "preguntas.html", "Preguntas"], ["contacto", "solicitud.html", "Contacto"]];
const enlaces = MENU.map(([id, href, t]) => `<a href="${RAIZ}${href}"${id === PAGINA ? ' class="activo" aria-current="page"' : ""}>${t}</a>`).join("");

document.body.insertAdjacentHTML("afterbegin", `
<header class="navbar">
<a class="brand" href="${RAIZ}index.html"><img src="${RAIZ}assets/logo.svg" width="48" height="48" alt=""><span>Tutorías <strong class="y">Universitarias</strong></span></a>
<nav id="navLinks" aria-label="Principal">${enlaces}</nav>
<div class="nav-acciones">
<button id="temaBtn" class="btn mini outline-b" type="button"></button>
<a class="btn mini outline-y" href="${RAIZ}solicitud.html">Solicitar</a>
<button id="menuToggle" type="button" aria-label="Abrir menú" aria-expanded="false" aria-controls="navLinks"><i></i><i></i><i></i></button></div>
</header>`);
$("footer").innerHTML = `<img src="${RAIZ}assets/logo.svg" width="56" height="56" alt="">
<div><strong class="pie-nombre">Tutorías Universitarias<span class="r">.</span></strong>
<p><span class="y">Tareas</span> · <span class="b">Prácticas</span> · <span class="g">Exámenes</span> · <span class="r">Tesis</span> · <span class="y">Monográficos</span> — apoyo en todo tipo de trabajo universitario.</p>
<p class="pie-links">${enlaces}<a href="${RAIZ}confianza.html">Compromisos</a></p></div>`;
document.body.insertAdjacentHTML("beforeend", `<a id="waFlotante" href="${waLink("¡Hola! Quiero información sobre una tutoría.")}" target="_blank" rel="noopener" aria-label="Escribir por WhatsApp">
<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#111" stroke-width="2.200" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l1.300-4A8 8 0 1 1 8.500 19z"/></svg><span>WhatsApp</span></a>`);

$("#menuToggle").onclick = () => $("#menuToggle").setAttribute("aria-expanded", $("#navLinks").classList.toggle("active"));

let guardado = null;
try { guardado = localStorage.getItem("tu-tema"); } catch {}
function aplicarTema(t) {
  document.documentElement.dataset.tema = t;
  $("#temaBtn").textContent = t === "claro" ? "Oscuro" : "Claro";
  $("#temaBtn").setAttribute("aria-label", t === "claro" ? "Cambiar a tema oscuro" : "Cambiar a tema claro");
}
aplicarTema(guardado === "claro" ? "claro" : "oscuro");
$("#temaBtn").onclick = () => {
  const t = document.documentElement.dataset.tema === "claro" ? "oscuro" : "claro";
  aplicarTema(t);
  try { localStorage.setItem("tu-tema", t); } catch {}
};

function pills(el, items, cb) {
  el.replaceChildren(...items.map((t, i) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "pill c" + (i % 4); b.textContent = t;
    b.onclick = () => { for (const x of el.children) x.classList.toggle("active", x === b); cb(t); };
    return b;
  }));
}
