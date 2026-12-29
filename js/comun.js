// Edita con tu número real de WhatsApp (código de país + número, sin + ni espacios)
const WHATSAPP_NUMBER = "18090000000";
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const PAGINA = document.body.dataset.pagina || "inicio";
const MENU = [["inicio","index.html","Inicio"],["servicios","servicios.html","Servicios"],["materias","materias.html","Materias"],["cotizador","cotizador.html","Cotizador"],["ejemplos","ejemplos.html","Ejemplos"],["seguimiento","seguimiento.html","Seguimiento"],["faq","index.html#faq","Preguntas"]];
document.body.insertAdjacentHTML("afterbegin", `
<header class="navbar">
<a class="brand" href="index.html"><img src="assets/logo.svg" width="48" height="48" alt="Logo Tutorías Universitarias"><span>Tutorías <strong class="y">Universitarias</strong></span></a>
<nav id="navLinks">${MENU.map(([id,href,t])=>`<a href="${href}" class="${id===PAGINA?"activo":""}">${t}</a>`).join("")}</nav>
<div class="nav-acciones">
<button id="temaBtn" class="btn mini outline-b" type="button" aria-label="Cambiar tema">☀ Claro</button>
<a class="btn mini outline-y" href="solicitud.html">Solicitar</a>
<button id="menuToggle" aria-label="Abrir menú">☰</button></div>
</header>`);
const pie = document.querySelector("footer");
if (pie) pie.innerHTML = `<img src="assets/logo.svg" width="56" alt="">
<div><h3>Tutorías Universitarias<span class="r">.</span></h3>
<p><span class="y">Tareas</span> · <span class="b">Prácticas</span> · <span class="g">Exámenes</span> · <span class="r">Tesis</span> · <span class="y">Monográficos</span> — todo tipo de trabajo universitario.</p>
<p class="pie-links">${MENU.map(([,h,t])=>`<a href="${h}">${t}</a>`).join(" · ")} · <a href="solicitud.html">Solicitud</a></p>
<p>© ${new Date().getFullYear()} Tutorías Universitarias</p></div>`;
$("#menuToggle").onclick = () => $("#navLinks").classList.toggle("active");
function aplicarTema(t){document.documentElement.dataset.tema=t;localStorage.setItem("tu-tema",t);
 $("#temaBtn").textContent = t==="claro" ? "🌙 Oscuro" : "☀ Claro";}
aplicarTema(localStorage.getItem("tu-tema") || "oscuro");
$("#temaBtn").onclick = () => aplicarTema(document.documentElement.dataset.tema==="claro" ? "oscuro" : "claro");
const io = new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");io.unobserve(e.target)}}),{threshold:.08});
$$(".reveal").forEach(el=>io.observe(el));
function pills(el,items,cb){el.innerHTML="";items.forEach((t,i)=>{const b=document.createElement("button");
 b.type="button";b.className="pill c"+(i%4);b.textContent=t;
 b.onclick=()=>{[...el.children].forEach(x=>x.classList.remove("active"));b.classList.add("active");cb(t)};
 el.appendChild(b)});}
function guardarSolicitud(d){const lista=JSON.parse(localStorage.getItem("tu-solicitudes")||"[]");
 const codigo="TU-"+Math.random().toString(36).slice(2,7).toUpperCase();
 lista.push({...d,codigo,estado:"Recibida",creada:new Date().toISOString()});
 localStorage.setItem("tu-solicitudes",JSON.stringify(lista));return codigo;}
