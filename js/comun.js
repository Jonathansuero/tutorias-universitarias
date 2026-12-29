// Común a todas las páginas: menú, pie, tema, carrusel y botón de WhatsApp.
// Si cambias el número, cámbialo también en solicitud.html.
const WHATSAPP_NUMBER = "18492701295";
const waLink = msg => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
const ruta = p => "/" + p; // direcciones limpias, sin .html
const $ = s => document.querySelector(s);
const PAGINA = document.body.dataset.pagina;
const MENU = [["inicio", "", "Inicio"], ["servicios", "servicios", "Servicios"], ["metodologia", "metodologia", "Metodología"], ["confianza", "confianza", "Compromisos"], ["preguntas", "preguntas", "Preguntas"]];
const SERVICIOS_PIE = [["servicio-tareas", "Tareas", "y"], ["servicio-practicas", "Prácticas", "b"], ["servicio-examenes", "Exámenes", "g"], ["servicio-tesis", "Tesis", "r"], ["servicio-monograficos", "Monográficos", "y"], ["servicio-ensayos", "Ensayos y APA", "b"]];
const PIE = [
  ["Materias", [["materia-matematicas", "Matemáticas"], ["materia-estadistica", "Estadística"], ["materia-contabilidad", "Contabilidad"], ["materia-derecho", "Derecho"], ["materias", "Ver todas"]]],
  ["Guías gratuitas", [["guia-normas-apa-7", "Normas APA 7"], ["guia-como-hacer-un-monografico", "Hacer un monográfico"], ["guia-como-plantear-una-tesis", "Plantear una tesis"], ["guias", "Ver todas"]]],
];

// Lo que la persona eligió se guarda solo en esta pestaña y se borra al cerrarla
const recordar = (clave, valor) => { try { sessionStorage.setItem("tu-" + clave, JSON.stringify(valor)); } catch {} };
const recordado = clave => { try { return JSON.parse(sessionStorage.getItem("tu-" + clave)); } catch { return null; } };

document.body.insertAdjacentHTML("afterbegin", `
<header class="navbar">
<a class="brand" href="${ruta("")}"><img src="/assets/logo.svg" width="46" height="46" alt=""><span>Tutorías <strong>Universitarias</strong></span></a>
<nav id="navLinks" aria-label="Principal">${MENU.map(([id, p, t]) => `<a href="${ruta(p)}"${id === PAGINA ? ' class="activo" aria-current="page"' : ""}>${t}</a>`).join("")}
<button id="temaBtn" type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.500"/><path d="M12 3.500v17A8.500 8.500 0 0 0 12 3.500z" fill="currentColor"/></svg><span></span></button></nav>
<a class="btn${PAGINA === "contacto" ? " lleno" : ""}" id="irContacto" href="${ruta("solicitud")}"${PAGINA === "contacto" ? ' aria-current="page"' : ""}>Contacto</a>
<button id="menuToggle" class="icono" type="button" aria-label="Menú" aria-expanded="false" aria-controls="navLinks"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="l" d="M4 7h16M4 12h16M4 17h16"/><path class="x" d="M6 6l12 12M18 6L6 18"/></svg></button>
</header>`);
const aqui = p => location.pathname.endsWith(ruta(p)) ? ' aria-current="page"' : "";
$("footer").innerHTML = `
<div class="pie-listas">${PIE.map(([t, xs]) => `<div><h2>${t}</h2><ul>${xs.map(([p, n]) => `<li><a href="${ruta(p)}"${aqui(p)}>${n}</a></li>`).join("")}</ul></div>`).join("")}
<div><h2>Contacto</h2><ul><li><a href="${waLink("¡Hola! Quiero información sobre una tutoría.")}">WhatsApp: <span class="tel">+1 849 270 1295</span></a></li><li><a href="${ruta("solicitud")}"${aqui("solicitud")}>Solicitar una tutoría</a></li></ul></div></div>
<div class="pie-marca"><img src="/assets/logo.svg" width="68" height="68" alt=""><div><p class="nombre">Tutorías Universitarias<span class="r">.</span></p>
<p class="pie-servicios">${SERVICIOS_PIE.map(([p, n, c]) => `<a class="${c}" href="${ruta(p)}"${aqui(p)}>${n}</a>`).join(" · ")} — todo tipo de trabajo universitario.</p>
<p>© 2026 Tutorías Universitarias</p></div></div>`;
document.body.insertAdjacentHTML("beforeend", `<a id="waFlotante" href="${waLink("¡Hola! Quiero información sobre una tutoría.")}" target="_blank" rel="noopener" aria-label="Escribir por WhatsApp">
<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l1.300-4A8 8 0 1 1 8.500 19z"/></svg><span>WhatsApp</span></a>`);

// Volver: regresa a la página anterior tal como estaba; si no hay anterior, usa el enlace
for (const a of document.querySelectorAll("[data-volver]")) a.onclick = e => {
  let interna = false;
  try { interna = new URL(document.referrer).origin === location.origin; } catch {}
  if (interna && history.length > 1) { e.preventDefault(); history.back(); }
};

// Desde un servicio o materia, Contacto ya lo lleva elegido, salvo que la persona eligiera otro antes
$("#irContacto").onclick = () => {
  const p = document.body.dataset.pedido, antes = recordado("solicitud") || {};
  $("#irContacto").href = ruta("solicitud" + (p && !antes[p.split("=")[0]] ? "?" + p : ""));
};

// Menú en celular y tableta: se cierra con Escape o al tocar fuera
const abrirMenu = si => { $("#navLinks").classList.toggle("active", si); $("#menuToggle").setAttribute("aria-expanded", si); };
$("#menuToggle").onclick = () => abrirMenu(!$("#navLinks").classList.contains("active"));
document.addEventListener("click", e => { if (!e.target.closest(".navbar")) abrirMenu(false); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && $("#navLinks").classList.contains("active")) { abrirMenu(false); $("#menuToggle").focus(); } });

// Tema: el del sistema, hasta que la persona elige otro
let guardado = null;
try { guardado = localStorage.getItem("tu-tema"); } catch {}
function aplicarTema(t) {
  document.documentElement.dataset.tema = t;
  $("#temaBtn span").textContent = t === "claro" ? "Cambiar a tema oscuro" : "Cambiar a tema claro";
}
aplicarTema(guardado || (matchMedia("(prefers-color-scheme: light)").matches ? "claro" : "oscuro"));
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

// Carrusel táctil (el CSS lo usa solo en celular y tableta)
for (const el of document.querySelectorAll(".carrusel")) {
  const nav = document.createElement("div");
  nav.className = "carrusel-nav";
  nav.innerHTML = `<div class="carrusel-puntos" aria-hidden="true">${"<i></i>".repeat(el.children.length)}</div>
<button class="icono" type="button" aria-label="Anterior"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>
<button class="icono" type="button" aria-label="Siguiente"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>`;
  el.after(nav);
  const [antes, sigue] = nav.querySelectorAll("button"), puntos = nav.querySelectorAll("i");
  const paso = () => el.children[1].offsetLeft - el.children[0].offsetLeft;
  const marcar = () => {
    const fin = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    const n = fin ? puntos.length - 1 : Math.round(el.scrollLeft / (paso() || 1));
    puntos.forEach((p, i) => p.classList.toggle("activo", i === n));
  };
  antes.onclick = () => el.scrollBy({ left: -paso(), behavior: "smooth" });
  sigue.onclick = () => el.scrollBy({ left: paso(), behavior: "smooth" });
  el.addEventListener("scroll", () => requestAnimationFrame(marcar), { passive: true });
  marcar();
}

// Subdominios: mismo sitio, con el nombre y el color del servicio (ver deploy/SUBDOMINIOS.md)
const SUBSITIOS = { tareas: ["Tareas", "y"], practicas: ["Prácticas", "b"], examenes: ["Exámenes", "r"], tesis: ["Tesis", "g"], monograficos: ["Monográficos", "y"] };
const sub = location.hostname.split(".")[0];
if (SUBSITIOS[sub] && location.hostname.endsWith("tutoriasuniversitarias.com")) {
  const [nombre, color] = SUBSITIOS[sub];
  document.documentElement.style.setProperty("--marca", `var(--${color})`);
  $(".brand strong").textContent = nombre;
  if (PAGINA === "inicio") document.title = `${nombre} | Tutorías Universitarias`;
}
