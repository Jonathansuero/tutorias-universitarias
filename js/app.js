// Número de WhatsApp con código de país, solo dígitos.
// Si lo cambias, cámbialo también en los dos enlaces wa.me de index.html.
const WHATSAPP = '18492701295';

const MATERIAS = ['Matemáticas', 'Cálculo', 'Estadística', 'Física', 'Química', 'Biología', 'Ciencias Naturales', 'Programación', 'Ingeniería', 'Contabilidad', 'Administración', 'Mercadeo', 'Derecho', 'Psicología', 'Educación', 'Historia', 'Lengua Española', 'Inglés', 'Otra materia'];

const QUIZ = [
  ['¿Cuánto es el 15% de 200?', ['20', '30', '45'], 1, '15% de 200 = 0.15 × 200 = 30.'],
  ['¿Cuál es la derivada de x²?', ['x', '2x', 'x²/2'], 1, 'Baja el exponente como factor y réstale uno: 2x.'],
  ['¿Cuál es la capital de República Dominicana?', ['Santiago', 'Santo Domingo', 'La Romana'], 1, 'La capital es Santo Domingo.'],
  ['¿De qué sustancia es la fórmula H₂O?', ['Sal', 'Agua', 'Oxígeno'], 1, 'Dos átomos de hidrógeno y uno de oxígeno forman agua.'],
  ['¿Cuánto es 7 × 8?', ['54', '56', '64'], 1, '7 × 8 = 7 × 7 + 7 = 56.'],
  ['¿Qué significa CPU?', ['Unidad central de procesamiento', 'Memoria RAM', 'Disco duro'], 0, 'Viene del inglés central processing unit.'],
];

const $ = id => document.getElementById(id);
const COLORES = ['y', 'b', 'g', 'r'];

function pastilla(texto, i, alTocar) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'pill ' + COLORES[i % 4];
  b.textContent = texto;
  b.addEventListener('click', () => alTocar(b));
  return b;
}

// Menú del celular
const cerrarMenu = abierto => {
  $('menu').classList.toggle('abierto', abierto);
  $('abrir').setAttribute('aria-expanded', abierto);
};
$('abrir').addEventListener('click', () => cerrarMenu(!$('menu').classList.contains('abierto')));
$('menu').addEventListener('click', e => e.target.closest('a') && cerrarMenu(false));

// Materias: la elegida pasa al formulario
MATERIAS.forEach((m, i) => {
  const b = pastilla(m, i, () => {
    const campo = $('materia');
    campo.value = m === 'Otra materia' ? '' : m;
    campo.dispatchEvent(new Event('input', { bubbles: true }));
    if (m === 'Otra materia') { marcar(m); campo.focus(); }
  });
  b.setAttribute('aria-pressed', 'false');
  $('pastillas').append(b);
});
function marcar(valor) {
  for (const b of $('pastillas').children) b.setAttribute('aria-pressed', b.textContent === valor);
}
$('materia').addEventListener('input', () => marcar($('materia').value));

// Quiz
let actual = 0, puntos = 0;
function pintarQuiz() {
  const [pregunta, opciones, correcta, porque] = QUIZ[actual];
  $('q-texto').textContent = `${actual + 1} de ${QUIZ.length}. ${pregunta}`;
  $('q-aviso').textContent = '';
  $('q-puntos').textContent = `Aciertos: ${puntos}`;
  $('q-sig').textContent = actual === QUIZ.length - 1 ? 'Empezar de nuevo' : 'Siguiente';
  const botones = opciones.map((o, i) => pastilla(o, i, () => {
    if (i === correcta) puntos++;
    botones.forEach((b, j) => { b.disabled = true; b.classList.add(j === correcta ? 'ok' : 'no'); });
    $('q-aviso').textContent = (i === correcta ? '¡Correcto! ' : 'No es esa. ') + porque;
    $('q-puntos').textContent = `Aciertos: ${puntos}`;
  }));
  $('q-opciones').replaceChildren(...botones);
}
$('q-sig').addEventListener('click', () => {
  actual = (actual + 1) % QUIZ.length;
  if (!actual) puntos = 0;
  pintarQuiz();
});
pintarQuiz();

// Solicitud
$('form').addEventListener('submit', e => {
  e.preventDefault();
  const fecha = $('fecha').value.split('-').reverse().join('/');
  const texto = [
    `Hola, soy ${$('nombre').value.trim()}. Quiero información sobre una tutoría:`,
    `• Ayuda con: ${$('tipo').value}`,
    `• Materia o tema: ${$('materia').value.trim()}`,
    `• Nivel: ${$('nivel').value}`,
    fecha && `• Fecha: ${fecha}`,
    `• Detalles: ${$('detalles').value.trim()}`,
  ].filter(Boolean).join('\n');
  $('mensaje').textContent = texto;
  $('estado').textContent = WHATSAPP ? 'Tu mensaje está listo. Falta enviarlo:' : 'Tu mensaje está listo, pero no se ha enviado: falta conectar el WhatsApp.';
  $('wa').hidden = !WHATSAPP;
  if (WHATSAPP) $('wa').href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;
  $('copiar').textContent = 'Copiar mensaje';
  $('salida').hidden = false;
});
$('copiar').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText($('mensaje').textContent); $('copiar').textContent = 'Copiado'; }
  catch { getSelection().selectAllChildren($('mensaje')); $('copiar').textContent = 'Texto seleccionado, cópialo'; }
});
