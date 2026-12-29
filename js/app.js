// Inicio: servicios, materias, FAQ y quiz
$("#serviciosGrid").innerHTML=SERVICIOS.map(s=>`<article data-id="${s.id}" class="reveal"><div class="icon ${s.cls}">${s.icon}</div><h3>${s.t}</h3><p>${s.d}</p><ul>${s.items.map(x=>`<li>${x}</li>`).join("")}</ul><p><strong class="g">Ver detalle →</strong></p></article>`).join("");
$$("#serviciosGrid article").forEach(c=>c.onclick=()=>location.href="servicios.html?servicio="+c.dataset.id);
pills($("#materiasPills"),MATERIAS.slice(0,12).map(m=>m[0]).concat("Ver todas →"),
 t=>location.href=t.startsWith("Ver")?"materias.html":"solicitud.html?materia="+encodeURIComponent(t));
$("#faqList").innerHTML=FAQ.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join("");
const QUIZ=[["¿Cuánto es 15% de 200?",["20","30","45"],1,"15% de 200 = 30."],
["¿Cuál es la derivada de x²?",["x","2x","x²/2"],1,"La derivada de x² es 2x."],
["¿Capital de República Dominicana?",["Santiago","Santo Domingo","La Romana"],1,"La capital es Santo Domingo."]];
let qi=0,score=0,respondida=false;
function quiz(){const[q,opts]=QUIZ[qi];respondida=false;$("#quizQ").textContent=`${qi+1}/${QUIZ.length}. ${q}`;$("#quizMsg").textContent="";
 pills($("#quizOpts"),opts,t=>{if(respondida)return;respondida=true;const ok=opts.indexOf(t)===QUIZ[qi][2];if(ok)score++;
 $("#quizMsg").textContent=(ok?"¡Correcto! ":"Incorrecto. ")+QUIZ[qi][3];
 $("#quizScore").textContent=`Puntaje: ${score}/${QUIZ.length}`;});}
$("#quizNext").onclick=()=>{qi=(qi+1)%QUIZ.length;if(qi===0)score=0;quiz()};quiz();
