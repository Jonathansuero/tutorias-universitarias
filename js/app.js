// Edita con tu número real de WhatsApp (código de país + número, sin + ni espacios)
const WHATSAPP_NUMBER = "18090000000";
const $ = s => document.querySelector(s);
$("#year").textContent = new Date().getFullYear();
$("#menuToggle").onclick = () => $("#navLinks").classList.toggle("active");
document.querySelectorAll("#navLinks a").forEach(a => a.onclick = () => $("#navLinks").classList.remove("active"));

const SERVICIOS = [
["Tareas y Asignaciones","+","y-bg","Desarrollo claro y ordenado de cuestionarios, guías de estudio, investigaciones cortas, foros académicos y ejercicios teóricos o numéricos.",["Formato profesional listo para subir","Explicaciones paso a paso","Cumplimiento de rúbricas"]],
["Prácticas y Laboratorios","%","b-bg","Resolución técnica de prácticas guiadas, informes de laboratorio, problemas de cálculo, física, química, contabilidad, estadística y programación.",["Cálculos verificados y estructurados","Gráficos, tablas y análisis de resultados","Código comentado cuando aplica"]],
["Exámenes y Evaluaciones","=","r-bg","Acompañamiento y apoyo oportuno en parciales, finales, pruebas cortas y evaluaciones en línea o presenciales según tu calendario académico.",["Preparación previa y repaso guiado","Respuestas claras bajo tiempo límite","Discreción y confidencialidad total"]],
["Tesis y Trabajos de Grado","×","g-bg","Asesoría integral por capítulos o completa: anteproyecto, planteamiento, marco teórico, metodología, análisis de datos y conclusiones.",["Acompañamiento en correcciones de jurado","Diseño de instrumentos y tabulación","Diapositivas para defensa oral"]],
["Monográficos y Proyectos Finales","+","y-bg","Estructuración completa de monográficos, estudios de caso, planes de negocio y proyectos integradores de fin de carrera o asignatura.",["Redacción académica coherente","Revisión de estilo y estructura","Entregas parciales organizadas"]],
["Ensayos / Normas APA & Metodología","%","b-bg","Redacción, corrección y formateo estricto de ensayos argumentativos, artículos y documentos bajo normas académicas internacionales.",["Normas APA 7, IEEE y Vancouver","Citas y referencias bibliográficas reales","Mejora de redacción y cohesión"]]];
let servicio = SERVICIOS[0][0];
$("#serviciosGrid").innerHTML = SERVICIOS.map(([t,icon,cls,d,items],i)=>`
<article data-i="${i}" class="${i===0?"active":""}"><div class="icon ${cls}">${icon}</div><h3>${t}</h3><p>${d}</p>
<ul>${items.map(x=>`<li>${x}</li>`).join("")}</ul></article>`).join("");
$("#fServicio").innerHTML = SERVICIOS.map(s=>`<option>${s[0]}</option>`).join("");
document.querySelectorAll("#serviciosGrid article").forEach(card=>card.onclick=()=>{
 document.querySelectorAll("#serviciosGrid article").forEach(c=>c.classList.remove("active"));
 card.classList.add("active"); servicio = SERVICIOS[+card.dataset.i][0]; $("#fServicio").value = servicio;
 document.querySelector("#solicitud").scrollIntoView({behavior:"smooth"});});

const MATERIAS=["Matemáticas","Lengua Española","Ciencias Naturales","Física","Química","Biología","Historia","Inglés","Programación","Derecho","Administración","Contabilidad","Psicología","Educación","Ingeniería","Mercadeo","Estadística","Otra materia"];
function pills(el,items,cb){el.innerHTML="";items.forEach((t,i)=>{const b=document.createElement("button");
 b.type="button";b.className="pill c"+(i%4);b.textContent=t;
 b.onclick=()=>{[...el.children].forEach(x=>x.classList.remove("active"));b.classList.add("active");cb(t)};
 el.appendChild(b)});}
pills($("#materiasPills"),MATERIAS,t=>{$("#fMateria").value=t==="Otra materia"?"":t;$("#fMateria").focus()});

const FAQ=[
["¿Cómo pido ayuda con mi trabajo universitario?","Completa el formulario de solicitud o envíalo por WhatsApp con tu asignación, materia y fecha de entrega. Confirmamos disponibilidad, presupuesto y tiempo."],
["¿Qué información debo enviar?","Las instrucciones o rúbrica, archivos o capturas, formato requerido y tu fecha límite."],
["¿Con cuánta anticipación debo pedir?","Mientras antes mejor, pero también atendemos solicitudes prioritarias y urgentes según disponibilidad."],
["¿También realizan tesis y monográficos?","Sí: anteproyecto, capítulos, metodología, análisis de datos, correcciones y defensa."],
["¿Solo ayudan con matemáticas?","No. Trabajamos ciencias, humanidades, derecho, negocios, ingeniería, programación y más."],
["¿La ayuda incluye explicación o solo la respuesta?","Incluye explicación paso a paso para que entiendas tu trabajo, además de la entrega lista."]];
$("#faqList").innerHTML = FAQ.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join("");

const QUIZ=[["¿Cuánto es 15% de 200?",["20","30","45"],1,"15% de 200 = 30."],
["¿Cuál es la derivada de x²?",["x","2x","x²/2"],1,"La derivada de x² es 2x."],
["¿Capital de República Dominicana?",["Santiago","Santo Domingo","La Romana"],1,"La capital es Santo Domingo."],
["¿H2O es la fórmula de...?",["Sal","Agua","Oxígeno"],1,"H2O es agua."],
["¿Cuánto es 7 × 8?",["54","56","64"],1,"7 × 8 = 56."],
["¿Qué significa CPU?",["Unidad central de procesamiento","Memoria RAM","Disco duro"],0,"CPU: unidad central de procesamiento."]];
let qi=0,score=0;
function quiz(){const[q,opts]=QUIZ[qi];$("#quizQ").textContent=`${qi+1}/${QUIZ.length}. ${q}`;$("#quizMsg").textContent="";
 pills($("#quizOpts"),opts,t=>{const ok=opts.indexOf(t)===QUIZ[qi][2];if(ok)score++;
 $("#quizMsg").textContent=(ok?"¡Correcto! ":"Incorrecto. ")+QUIZ[qi][3];
 $("#quizScore").textContent=`Puntaje: ${score}`;});}
$("#quizNext").onclick=()=>{qi=(qi+1)%QUIZ.length;if(qi===0)score=0;quiz()};quiz();

function datosForm(){const d=Object.fromEntries(new FormData($("#form")));d.servicio=$("#fServicio").value;return d;}
$("#form").addEventListener("submit",async e=>{e.preventDefault();
 try{const r=await fetch("/api/solicitudes",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(datosForm())});
  if(!r.ok)throw 0;$("#formMsg").textContent="¡Solicitud recibida! Te contactaremos pronto.";e.target.reset();}
 catch{$("#formMsg").textContent="No se pudo guardar en el servidor. Usa el botón de WhatsApp para enviarla.";}});
$("#btnWhats").onclick=()=>{const d=datosForm();
 const msg=["¡Hola! Me gustaría solicitar información en Tutorías Universitarias:",
 `• Servicio: ${d.servicio}`,`• Materia: ${d.materia}`,`• Nivel: ${d.nivel}`,
 `• Urgencia: ${d.urgencia}`,d.fecha?`• Fecha de entrega: ${d.fecha}`:"",
 `• Detalles: ${d.descripcion}`].filter(Boolean).join("\n");
 window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,"_blank");};
