// Chat del Tutor. Responde con textos escritos aquí; no se conecta a ningún servicio ni envía lo que la persona escribe.
// En inglés usa las respuestas de js/chat-en.js, que se carga antes.
// Cada tema: palabras que lo activan (sin acentos, en minúscula), respuesta y enlaces [texto, página].
const HABLAR = ["Escribir por WhatsApp", "wa"], PEDIR = ["Ir a Contacto", "solicitud"];
const CHAT = window.CHAT_EN || {}; // vacío en español
const TEMAS = CHAT.temas || [
  ["saludo", "hola|buenas|buenos dias|saludos|que tal", "¡Hola! 👋 Pregúntame por los servicios, el precio, cómo trabajamos o qué debes enviar.", []],
  ["gracias", "gracias|perfecto|excelente|adios|hasta luego", "¡Con gusto! 🙌 Cuando quieras empezar, pide tu tutoría en Contacto.", [PEDIR]],
  ["servicios", "servicio|servicios|que hacen|que ofrecen|en que ayudan|me ayudan|ayuda|necesito ayuda", "📚 Damos tutorías para tareas, prácticas, exámenes, tesis, monográficos y ensayos, y hacemos revisión con Turnitin. ¿Cuál es tu caso?", [["Ver los servicios", "servicios"]]],
  ["nosotros", "quienes son|quien eres|quienes somos|nosotros|sobre ustedes|que es tutorias universitarias|de que trata|emprendimiento|empresa|otro pais|que pais|que paises|extranjero|fuera del pais|internacional|mundial", "👥 Somos una empresa dominicana de tutorías en línea y atendemos a universitarios de todo el mundo. Te ayudamos a entender lo que te tiene trabado y a seguir por tu cuenta.", [["Conocer más", "nosotros"]]],
  ["precio", "precio|precios|cuanto cuesta|cuanto vale|cuanto cobran|costo|cuesta|cobran|tarifa|cotizacion|cotizar|presupuesto|caro|barato", "💵 El precio depende del servicio, la materia y la fecha. La revisión con Turnitin cuesta US$24.99 por documento. Los demás te los decimos por WhatsApp antes de empezar, y tú decides si seguimos.", [["Pedir mi presupuesto", "solicitud"]]],
  ["turnitin", "turnitin|similitud|plagio|antiplagio|porcentaje|coincidencias|originalidad|uso de ia|detector de ia|deteccion de ia|bajar el plagio|disminuir el plagio|humanizar", "🔎 La revisión con Turnitin cuesta US$24.99 por documento. Te enseñamos el informe de similitud de tu documento, te explicamos las coincidencias y te ayudamos a citar bien. Si salió con plagio o partes hechas con IA, consúltalo por WhatsApp: te ayudamos a reescribirlas tú, con tus propias palabras.", [["Revisión con Turnitin", "servicio-turnitin"], HABLAR]],
  ["pago", "como pago|pagar|pago|pagos|transferencia|tarjeta de credito|paypal|deposito|reembolso", "💳 La forma de pago se acuerda por WhatsApp junto con el precio. En esta página no se paga nada.", [HABLAR]],
  ["proceso", "como trabajan|como funciona|proceso|metodologia|pasos|como es la tutoria|como son las clases|sesion", "🧭 Son cuatro pasos: nos cuentas, acordamos precio y horario, trabajamos juntos y repasamos antes de tu fecha.", [["Ver la metodología", "metodologia"]]],
  ["pedir", "como pido|como solicito|solicitar|como empiezo|empezar|reservar|agendar|cita|inscribirme|registrarme", "✍️ En Contacto eliges el servicio, marcas lo que necesitas y sale un mensaje listo para enviarnos por WhatsApp.", [PEDIR]],
  ["enviar", "que debo enviar|que envio|que mando|que necesito enviar|adjuntar|documentos|archivos|fotos|que debo traer|requisitos", "📎 Envía las instrucciones, la fecha y lo que ya tengas hecho. Cada servicio tiene su propia lista. Los archivos se adjuntan en WhatsApp.", [["Ver los servicios", "servicios"]]],
  ["fecha", "cuanto tiempo|con cuanto tiempo|anticipacion|urgente|para manana|para hoy|rapido|cuando pueden|dias antes", "⏰ Mientras antes nos escribas, más tiempo hay para practicar. Si tu fecha está cerca, escríbenos y te decimos qué alcanza a verse.", [HABLAR]],
  ["horario", "horario|horarios|a que hora|que dias|fin de semana|domingo|sabado|disponible|disponibilidad|virtual|presencial|zoom|meet|en linea|online|ubicacion|donde estan|direccion", "🗓️ El horario y la forma de vernos se acuerdan por WhatsApp según tu caso.", [HABLAR]],
  ["compromiso", "me hacen|me haces|hacerme|haganme|hagan mi|hacen mi|hacen la tarea|hacen tareas|hacen examenes|hacer mi tarea|hacer mi examen|resuelven|resuelvan|me lo hacen|hecho por ustedes|comprar|trabajo hecho|durante el examen|en el examen|copiar", "🤝 El trabajo lo haces tú y nosotros te acompañamos: explicamos, revisamos lo que escribes y te preparamos antes del examen. No entregamos trabajos hechos ni ayudamos durante una evaluación.", [["Ver los compromisos", "confianza"]]],
  ["nota", "garantizan|garantia|aprobar|pasar la materia|buena nota|nota|calificacion", "📈 No prometemos una nota, porque depende de ti y de tu institución. Sí te ayudamos a llegar mejor preparado.", [["Ver los compromisos", "confianza"]]],
  ["datos", "confidencial|confidencialidad|privacidad|privado|mis datos|seguro|anonimo", "🔒 Tus archivos se usan solo para tu tutoría y no se comparten con otros estudiantes. Lo que escribes en este chat no se envía a nadie.", [["Ver los compromisos", "confianza"]]],
  ["tareas", "tarea|tareas|asignacion|asignaciones|cuestionario|foro|ejercicio|ejercicios", "📝 Te explicamos la tarea, la resuelves tú y revisamos juntos tu procedimiento.", [["Tareas y asignaciones", "servicio-tareas"]]],
  ["practicas", "practica|practicas|laboratorio|informe|codigo", "🧪 Revisamos contigo el método, los cálculos, las tablas y tu informe.", [["Prácticas y laboratorios", "servicio-practicas"]]],
  ["examenes", "examen|examenes|parcial|parciales|final|finales|prueba|simulacro|estudiar", "🎯 Preparamos tu examen antes de la fecha, con repaso, plan de estudio y simulacros.", [["Exámenes y evaluaciones", "servicio-examenes"]]],
  ["tesis", "tesis|trabajo de grado|anteproyecto|marco teorico|jurado|defensa|asesor", "🎓 Tú investigas y escribes. Nosotros te orientamos en cada capítulo y ensayamos la defensa.", [["Tesis y trabajos de grado", "servicio-tesis"], ["Guía para plantear una tesis", "guia-como-plantear-una-tesis"]]],
  ["monograficos", "monografico|monograficos|monografia|proyecto final|proyecto|plan de negocio|estudio de caso", "📘 Te ayudamos a delimitar el tema, armar el índice y organizar tus avances.", [["Monográficos y proyectos", "servicio-monograficos"], ["Guía para hacer un monográfico", "guia-como-hacer-un-monografico"]]],
  ["ensayos", "ensayo|ensayos|articulo|redaccion|apa|ieee|vancouver|citas|referencias|bibliografia|normas", "🖋️ Comentamos tu argumento y tu redacción, y corregimos contigo las citas y el formato.", [["Ensayos y normas APA", "servicio-ensayos"], ["Guía de normas APA 7", "guia-normas-apa-7"]]],
  ["materias", "materia|materias|asignatura|que materias|carrera|carreras", "📖 Vemos ciencias, tecnología, humanidades, negocios y leyes. Escríbeme el nombre de tu materia y te digo.", [["Ver las materias", "servicios#materias"]]],
  ["guias", "guia|guias|gratis|gratuito|gratuita|aprender solo", "📗 Hay tres guías gratuitas: normas APA 7, cómo hacer un monográfico y cómo plantear una tesis.", [["Ver las guías", "guias"]]],
  ["correo", "correo|email|mail|gmail|correo electronico", "✉️ Nuestro correo es soporte.tutoriasuniversitarias@gmail.com.", [["Escribir un correo", "mailto:soporte.tutoriasuniversitarias@gmail.com"]]],
  ["instagram", "instagram|redes|redes sociales|insta", "📸 Estamos en Instagram como @tutorias_universitarias.", [["Abrir Instagram", "https://www.instagram.com/tutorias_universitarias"]]],
  ["persona", "persona|humano|hablar con alguien|asesor humano|tutor real|eres un robot|robot|bot|inteligencia artificial|telefono|numero|whatsapp|contacto", "🙋 Yo soy un asistente automático. Para hablar con una persona, escríbenos por WhatsApp.", [HABLAR]],
];
const ASIGNATURAS = CHAT.asignaturas || ["Matemáticas", "Cálculo", "Estadística", "Física", "Química", "Biología", "Ciencias Naturales", "Programación", "Bases de Datos", "Ingeniería", "Lengua Española", "Historia", "Inglés", "Psicología", "Educación", "Derecho", "Administración", "Contabilidad", "Mercadeo", "Economía"];
const RAPIDAS = CHAT.rapidas || ["¿Qué servicios hay?", "¿Cuánto cuesta?", "¿Cómo trabajan?", "¿Qué debo enviar?", "Hablar con una persona"];
const plano = t => " " + t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim() + " ";

function responder(pregunta) {
  const p = plano(pregunta);
  // Saludo y "ayuda" pesan menos, porque acompañan a casi cualquier pregunta.
  // Gana el tema con más letras coincidentes: "cuánto cuesta una tesis" es precio, no tesis
  let mejor = null, puntos = 0;
  for (const t of TEMAS) {
    const n = t[1].split("|").filter(k => p.includes(` ${k} `)).reduce((s, k) => s + k.length, 0) * (["saludo", "servicios"].includes(t[0]) ? .1 : 1);
    if (n > puntos) [mejor, puntos] = [t, n];
  }
  const materia = ASIGNATURAS.find(m => p.includes(plano(m)));
  if (materia && (!mejor || ["saludo", "servicios", "materias", "tareas", "practicas", "examenes"].includes(mejor[0])))
    return [T(`📖 Sí, damos tutorías de ${materia}. Dinos qué tema estás viendo y para cuándo lo necesitas.`, `📖 Yes, we tutor ${materia}. Tell us which topic you are on and when you need it.`), [[T("Pedir tutoría de ", "Request tutoring: ") + materia, "solicitud?materia=" + encodeURIComponent(materia)]], "materia"];
  if (mejor) return [mejor[2], mejor[3], mejor[0]];
  return [T("🤔 Esa respuesta no la tengo. Una persona puede contestarte por WhatsApp; el botón ya lleva tu pregunta escrita.", "🤔 I don't have that answer. A person can reply on WhatsApp; the button already includes your question."), [[T("Enviar mi pregunta", "Send my question"), "wa:" + pregunta]]];
}

$("#flotantes").insertAdjacentHTML("afterbegin", `<button id="tutorBtn" type="button" aria-expanded="false" aria-controls="tutor" aria-label="${T("Abrir el chat del Tutor", "Open the Tutor chat")}">
<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M2 9l10-5 10 5-10 5zM6 11.500V16c3 3 9 3 12 0v-4.500M22 9v6"/></svg><span>Tutor</span><i aria-hidden="true"></i></button>`);
document.body.insertAdjacentHTML("beforeend", `<section id="tutor" role="dialog" aria-labelledby="tutorNombre" tabindex="-1" hidden>
<header><span class="icon b-bg"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 9l10-5 10 5-10 5zM6 11.500V16c3 3 9 3 12 0v-4.500"/></svg></span><div><strong id="tutorNombre">Tutor</strong><p><i aria-hidden="true"></i>${T("En línea · Automático", "Online · Automatic")}</p></div>
<button class="icono" type="button" id="tutorCerrar" aria-label="${T("Cerrar el chat", "Close the chat")}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></header>
<div id="tutorChat" role="log" aria-live="polite" tabindex="0" aria-label="${T("Conversación", "Conversation")}"></div>
<form id="tutorForm"><input id="tutorTexto" aria-label="${T("Tu pregunta", "Your question")}" placeholder="${T("Escribe tu pregunta", "Type your question")}" autocomplete="off" maxlength="300" enterkeyhint="send"><button class="icono" type="submit" aria-label="${T("Enviar", "Send")}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg></button></form>
</section>`);

const chat = $("#tutorChat"), panel = $("#tutor");
const crear = (tag, clase, texto) => { const e = document.createElement(tag); e.className = clase; e.textContent = texto; return e; };
function burbuja(quien, texto, enlaces = []) {
  const b = crear("div", "burbuja " + quien, "");
  b.append(crear("p", "", texto));
  for (const [t, d] of enlaces) {
    const a = crear("a", "", t), wa = d.startsWith("wa");
    if (wa && d.length > 3) waPrivado(a, T("👋 ¡Hola! Tengo esta pregunta: ", "👋 Hi! I have this question: ") + d.slice(3));
    else a.href = wa ? waLink(T("👋 ¡Hola! Quiero información sobre una tutoría.", "👋 Hi! I would like information about tutoring.")) : /^(https|mailto):/.test(d) ? d : ruta(d);
    if (wa || d.startsWith("https:")) { a.target = "_blank"; a.rel = "noopener"; }
    b.append(a);
  }
  chat.append(b);
  return b;
}
function rapidas() {
  chat.querySelector(".rapidas")?.remove();
  const caja = crear("div", "rapidas", "");
  for (const r of RAPIDAS) { const b = crear("button", "", r); b.type = "button"; b.onclick = () => preguntar(r); caja.append(b); }
  chat.append(caja);
}
function preguntar(texto) {
  const [respuesta, enlaces, tema = "sin respuesta"] = responder(texto);
  medir("tutor_pregunta", { tema }); // solo el tema, nunca lo que escribió
  const mia = burbuja("yo", texto);
  burbuja("tutor", respuesta, enlaces);
  rapidas();
  chat.scrollTop = mia.offsetTop - 12;
  if (document.activeElement === document.body) $("#tutorTexto").focus({ preventScroll: true });
}
burbuja("tutor", T("¡Hola! 👋 Soy el Tutor, un asistente automático. Te informo sobre las tutorías; si quieres hablar con una persona, te paso a WhatsApp.", "Hi! 👋 I am the Tutor, an automatic assistant. I can tell you about our tutoring; if you want to talk to a person, I will take you to WhatsApp."));
rapidas();

function abrirChat(si) {
  if (si) medir("tutor_abierto");
  panel.hidden = !si;
  $("#tutorBtn").setAttribute("aria-expanded", si);
  document.body.classList.toggle("chat-abierto", si);
  if (si) panel.focus({ preventScroll: true }); else $("#tutorBtn").focus();
}
$("#tutorBtn").onclick = () => abrirChat(panel.hidden);
$("#tutorCerrar").onclick = () => abrirChat(false);
panel.addEventListener("keydown", e => { if (e.key === "Escape") abrirChat(false); });
$("#tutorForm").addEventListener("submit", e => {
  e.preventDefault();
  const t = $("#tutorTexto").value.trim();
  if (t) { $("#tutorTexto").value = ""; preguntar(t); }
});
