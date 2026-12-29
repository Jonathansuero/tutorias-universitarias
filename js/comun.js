// Común a todas las páginas: tema, carrusel y botón de WhatsApp. El menú y el pie están en cada HTML,
// para que los lean también los buscadores que no ejecutan JavaScript.
// Google Analytics 4 (G-CDF3H3D8Q1) en todas las páginas + eventos clave
window.dataLayer = window.dataLayer || [];
function gtag(){ dataLayer.push(arguments); }
gtag("js", new Date());
gtag("config", "G-CDF3H3D8Q1");
const gaScript = document.createElement("script");
gaScript.async = true;
gaScript.src = "https://www.googletagmanager.com/gtag/js?id=G-CDF3H3D8Q1";
document.head.appendChild(gaScript);
// Eventos: solo dicen qué se tocó y dónde. Nunca llevan el nombre, el mensaje ni nada que la persona escriba.
const medir = (evento, datos = {}) => gtag("event", evento, { page_path: location.pathname, idioma: document.documentElement.lang, ...datos });
document.addEventListener("click", e => {
  const a = e.target.closest("a[href]");
  if (!a) return;
  const lugar = a.closest("#flotantes") ? "boton flotante" : a.closest("#tutor") ? "chat" : a.closest("footer") ? "pie" : a.closest("#salida") ? "formulario" : "contenido";
  if (/api\.whatsapp\.com|wa\.me/.test(a.href)) medir("whatsapp_click", { lugar });
  else if (a.href.startsWith("mailto:")) medir("email_click", { lugar });
  else if (a.href.includes("instagram.com")) medir("instagram_click", { lugar });
  else if (a.matches(".idioma, .idioma-menu")) medir("cambio_idioma", { destino: a.hreflang });
});

// Si cambias el número, cámbialo también en los HTML.
const WHATSAPP_NUMBER = "18492701295";
// Dirección larga a propósito: wa.me puede dañar los emojis al redirigir
const waLink = msg => `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(msg)}`;
// Para mensajes con datos de la persona: la dirección visible va sin el texto, porque Analytics guarda los enlaces de salida
const waPrivado = (a, msg) => {
  a.href = `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}`;
  a.onclick = e => { e.preventDefault(); open(waLink(msg), "_blank", "noopener"); };
};
// Idioma: las páginas en inglés están en /en y las crea tools/ingles.py, que lee esta lista
const EN = document.documentElement.lang === "en", T = (es, en) => EN ? en : es;
const RUTAS_EN = {
  "": "en", "nosotros": "en/about", "servicios": "en/services", "metodologia": "en/how-it-works", "confianza": "en/our-commitments", "preguntas": "en/faq", "solicitud": "en/contact",
  "servicio-tareas": "en/homework-tutor", "servicio-practicas": "en/lab-report-tutor", "servicio-examenes": "en/exam-prep-tutor", "servicio-tesis": "en/thesis-tutor", "servicio-monograficos": "en/research-paper-tutor", "servicio-ensayos": "en/essay-and-apa-tutor", "servicio-turnitin": "en/turnitin-check",
  "guias": "en/guides", "guia-normas-apa-7": "en/apa-7-guide", "guia-como-hacer-un-monografico": "en/how-to-write-a-research-paper", "guia-como-plantear-una-tesis": "en/how-to-plan-a-thesis",
  "materia-matematicas": "en/math-tutor", "materia-calculo": "en/calculus-tutor", "materia-estadistica": "en/statistics-tutor", "materia-fisica": "en/physics-tutor", "materia-quimica": "en/chemistry-tutor", "materia-biologia": "en/biology-tutor", "materia-informatica": "en/programming-tutor", "materia-contabilidad": "en/accounting-tutor", "materia-economia": "en/economics-tutor", "materia-administracion": "en/business-tutor", "materia-derecho": "en/law-tutor", "materia-psicologia": "en/psychology-tutor", "materia-educacion": "en/education-tutor", "materia-ingles": "en/english-tutor"
};
// Direcciones limpias, sin .html: ruta("solicitud?servicio=tesis")
const enlace = p => "/" + p;
const ruta = p => { const [, base, resto] = p.match(/^([^?#]*)(.*)$/); return enlace(EN ? RUTAS_EN[base] : base) + resto; };
const $ = s => document.querySelector(s);
const PAGINA = document.body.dataset.pagina;

// Nada queda guardado: al volver a una página o recargarla, todo empieza vacío
addEventListener("pageshow", e => { if (e.persisted) location.reload(); });

document.body.insertAdjacentHTML("beforeend", `<div id="flotantes"><a id="waFlotante" href="${waLink(T("¡Hola! Quiero información sobre una tutoría.", "Hi! I would like information about tutoring."))}" target="_blank" rel="noopener" aria-label="${T("Escribir por WhatsApp", "Message us on WhatsApp")}">
<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l1.300-4A8 8 0 1 1 8.500 19z"/></svg><span>WhatsApp</span></a></div>`);

// Volver: regresa a la página anterior tal como estaba; si no hay anterior, usa el enlace
for (const a of document.querySelectorAll("[data-volver]")) a.onclick = e => {
  let interna = false;
  try { interna = new URL(document.referrer).origin === location.origin; } catch {}
  if (interna && history.length > 1) { e.preventDefault(); history.back(); }
};

// Desde un servicio o materia, Contacto ya lo lleva elegido
if (document.body.dataset.pedido) $("#irContacto").href = ruta("solicitud?" + document.body.dataset.pedido);

// Barra de avance con los colores del logo
document.body.insertAdjacentHTML("beforeend", '<div id="avance" aria-hidden="true"></div>');
const avanzar = () => { const e = document.documentElement, t = e.scrollHeight - innerHeight; $("#avance").style.transform = `scaleX(${t > 0 ? scrollY / t : 0})`; };
addEventListener("scroll", avanzar, { passive: true });
addEventListener("resize", avanzar);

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
  const tb=$("#temaBtn span"); if(tb) tb.textContent = t === "claro" ? T("Cambiar a tema oscuro", "Switch to dark theme") : T("Cambiar a tema claro", "Switch to light theme");
}
aplicarTema(guardado || (matchMedia("(prefers-color-scheme: light)").matches ? "claro" : "oscuro"));
$("#temaBtn").onclick = () => {
  const t = document.documentElement.dataset.tema === "claro" ? "oscuro" : "claro";
  aplicarTema(t);
  try { localStorage.setItem("tu-tema", t); } catch {}
};

// Carrusel táctil (el CSS lo usa solo en celular y tableta)
for (const el of document.querySelectorAll(".carrusel")) {
  const nav = document.createElement("div");
  nav.className = "carrusel-nav";
  nav.innerHTML = `<div class="carrusel-puntos" aria-hidden="true">${"<i></i>".repeat(el.children.length)}</div>
<button class="icono" type="button" aria-label="${T("Anterior", "Previous")}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>
<button class="icono" type="button" aria-label="${T("Siguiente", "Next")}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>`;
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
