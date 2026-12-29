// Edita con tu número real de WhatsApp (código de país + número, sin + ni espacios)
const WHATSAPP_NUMBER = "18090000000"; // EDITABLE: número real
const PAYMENT_LINK = ""; // EDITABLE: enlace de pago (PayPal, Mercado Pago, etc.). Vacío = se coordina por WhatsApp
function waLink(msg){return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;}
function fechaEstimada(urgencia){const dias=/Urgente/.test(urgencia||"")?1:/Prioritaria/.test(urgencia||"")?2:4;
 const f=new Date();f.setDate(f.getDate()+dias);
 return f.toLocaleDateString("es-DO",{weekday:"long",day:"numeric",month:"long"});}
function disponibilidad(){const h=new Date().getHours();
 return h>=7&&h<23?"Atendiendo ahora: respuesta el mismo día":"Fuera de horario: déjanos tu mensaje y respondemos temprano";}
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const PAGINA = document.body.dataset.pagina || "inicio";
const MENU = [["inicio","index.html","Inicio"],["servicios","servicios.html","Servicios"],["materias","materias.html","Materias"],["cotizador","cotizador.html","Cotizador"],["ejemplos","ejemplos.html","Ejemplos"],["seguimiento","seguimiento.html","Seguimiento"],["confianza","confianza.html","Confianza"],["guias","guias.html","Guías"],["faq","index.html#faq","Preguntas"]];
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
aplicarTema(localStorage.getItem("tu-tema") || (matchMedia("(prefers-color-scheme: light)").matches ? "claro" : "oscuro"));
$("#temaBtn").onclick = () => aplicarTema(document.documentElement.dataset.tema==="claro" ? "oscuro" : "claro");
$$(".reveal").forEach(el=>el.classList.add("visible"));
function pills(el,items,cb){el.innerHTML="";items.forEach((t,i)=>{const b=document.createElement("button");
 b.type="button";b.className="pill c"+(i%4);b.textContent=t;
 b.onclick=()=>{[...el.children].forEach(x=>x.classList.remove("active"));b.classList.add("active");cb(t)};
 el.appendChild(b)});}
function guardarSolicitud(d){const lista=JSON.parse(localStorage.getItem("tu-solicitudes")||"[]");
 const codigo="TU-"+Math.random().toString(36).slice(2,7).toUpperCase();
 lista.push({...d,codigo,estado:"Recibida",creada:new Date().toISOString()});
 localStorage.setItem("tu-solicitudes",JSON.stringify(lista));return codigo;}

// Botón flotante de WhatsApp con mensaje según la página
const WA_MSGS={inicio:"¡Hola! Quiero cotizar un trabajo universitario.",servicios:"¡Hola! Quiero información de un servicio.",
materias:"¡Hola! Necesito ayuda con una materia.",cotizador:"¡Hola! Quiero confirmar mi cotización.",
ejemplos:"¡Hola! Quiero un trabajo parecido a los ejemplos.",confianza:"¡Hola! Quiero un presupuesto sin compromiso.",
guias:"¡Hola! Leí una guía y quiero ayuda con mi trabajo.",solicitud:"¡Hola! Quiero enviar mi asignación para cotizar.",
seguimiento:"¡Hola! Quiero consultar el estado de mi solicitud.",panel:"¡Hola! Necesito ayuda."};
document.body.insertAdjacentHTML("beforeend",
 `<a id="waFlotante" href="${waLink(WA_MSGS[PAGINA]||WA_MSGS.inicio)}" target="_blank" rel="noopener" aria-label="Escribir por WhatsApp">
 <svg viewBox="0 0 32 32" width="30" height="30" fill="#111"><path d="M16 3C9.4 3 4 8.3 4 14.9c0 2.6.8 5 2.4 7L4.6 29l7.3-1.9c1.2.6 2.6 1 4.1 1 6.6 0 12-5.3 12-11.9S22.6 3 16 3zm5.9 16.9c-.2.7-1.4 1.3-2 1.4-.5.1-1.2.2-3.9-.8-3.3-1.3-5.4-4.7-5.6-4.9-.1-.2-1.3-1.8-1.3-3.4s.8-2.4 1.1-2.7c.3-.3.7-.4.9-.4h.7c.2 0 .5-.1.8.6l1.1 2.7c.1.2.2.5 0 .8l-.5.7-.5.6c-.2.2-.3.4-.1.7.2.3.9 1.5 2 2.4 1.4 1.2 2.5 1.6 2.9 1.8.3.2.5.1.7-.1l1-1.2c.2-.3.4-.2.8-.1l2.7 1.3c.3.2.6.3.6.5 0 .1 0 .7-.3 1.4z"/></svg>
 <span>Cotiza por WhatsApp</span></a>`);

/* --- v5 carruseles + subsitios por subdominio --- */
const SUBSITIOS={tareas:{nombre:"Tareas",acento:"#FFE270",servicio:"servicio-tareas.html"},
practicas:{nombre:"Prácticas",acento:"#8BA3FF",servicio:"servicio-practicas.html"},
examenes:{nombre:"Exámenes",acento:"#FF8577",servicio:"servicio-examenes.html"},
tesis:{nombre:"Tesis",acento:"#78F57F",servicio:"servicio-tesis.html"},
monograficos:{nombre:"Monográficos",acento:"#FFE270",servicio:"servicio-monograficos.html"}};
(function(){const sub=location.hostname.split(".")[0];const cfg=SUBSITIOS[sub];
 if(cfg&&location.hostname.includes("tutoriasuniversitarias")){
  document.documentElement.dataset.subsitio=sub;
  document.documentElement.style.setProperty("--acento",cfg.acento);
  const b=document.querySelector(".brand span");if(b)b.innerHTML=`Tutorías <strong>${cfg.nombre}</strong>`;
  document.title=`${cfg.nombre} | Tutorías Universitarias`;
 }})();
function hacerCarrusel(el){
 if(!el||el.dataset.carrusel||el.children.length<3)return;el.dataset.carrusel="1";
 const wrap=document.createElement("div");wrap.className="carrusel";
 el.parentNode.insertBefore(wrap,el);wrap.appendChild(el);
 const nav=document.createElement("div");nav.className="carrusel-nav";
 nav.innerHTML=`<div class="carrusel-puntos"></div>
 <button class="carrusel-btn" aria-label="Anterior">‹</button>
 <button class="carrusel-btn" aria-label="Siguiente">›</button>`;
 wrap.appendChild(nav);
 const puntos=nav.querySelector(".carrusel-puntos");
 const paso=()=> (el.children[0]?.offsetWidth||300)+18;
 [...el.children].forEach((_,i)=>{const d=document.createElement("button");
  d.setAttribute("aria-label","Ir a la tarjeta "+(i+1));
  d.onclick=()=>el.scrollTo({left:i*paso(),behavior:"smooth"});puntos.appendChild(d);});
 const [prev,next]=nav.querySelectorAll(".carrusel-btn");
 prev.onclick=()=>el.scrollBy({left:-paso(),behavior:"smooth"});
 next.onclick=()=>el.scrollBy({left:paso(),behavior:"smooth"});
 const marcar=()=>{const i=Math.round(el.scrollLeft/paso());
  [...puntos.children].forEach((d,k)=>d.classList.toggle("activo",k===i));};
 el.addEventListener("scroll",()=>requestAnimationFrame(marcar),{passive:true});marcar();
}
function initCarruseles(){$$(".grid,.trust").forEach(hacerCarrusel);}
document.addEventListener("DOMContentLoaded",()=>setTimeout(initCarruseles,50));
new MutationObserver(()=>initCarruseles()).observe(document.body,{childList:true,subtree:true});
