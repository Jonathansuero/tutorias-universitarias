$("#ejemplosGrid").innerHTML=EJEMPLOS.map(([t,s,d,cls,icon])=>{const serv=SERVICIOS.find(x=>x.t===s);
 return `<article class="reveal" data-serv="${serv?serv.id:""}"><div class="icon ${cls}">${icon}</div><h3>${t}</h3><p class="eyebrow y">${s.toUpperCase()}</p><p>${d}</p><p><strong class="g">Quiero algo así →</strong></p></article>`}).join("");
$$("#ejemplosGrid article").forEach(c=>c.onclick=()=>location.href="solicitud.html?servicio="+c.dataset.serv);
const QUIZ=[["¿Cuánto es 15% de 200?",["20","30","45"],1,"15% de 200 = 30."],
["¿Cuál es la derivada de x²?",["x","2x","x²/2"],1,"La derivada de x² es 2x."],
["¿Capital de República Dominicana?",["Santiago","Santo Domingo","La Romana"],1,"La capital es Santo Domingo."],
["¿H2O es la fórmula de...?",["Sal","Agua","Oxígeno"],1,"H2O es agua."],
["¿Cuánto es 7 × 8?",["54","56","64"],1,"7 × 8 = 56."],
["¿Qué significa CPU?",["Unidad central de procesamiento","Memoria RAM","Disco duro"],0,"CPU: unidad central de procesamiento."]];
let qi=0,score=0,respondida=false;
function quiz(){const[q,opts]=QUIZ[qi];respondida=false;$("#quizQ").textContent=`${qi+1}/${QUIZ.length}. ${q}`;$("#quizMsg").textContent="";
 pills($("#quizOpts"),opts,t=>{if(respondida)return;respondida=true;const ok=opts.indexOf(t)===QUIZ[qi][2];if(ok)score++;
 $("#quizMsg").textContent=(ok?"¡Correcto! ":"Incorrecto. ")+QUIZ[qi][3];
 $("#quizScore").textContent=`Puntaje: ${score}/${QUIZ.length}`;});}
$("#quizNext").onclick=()=>{qi=(qi+1)%QUIZ.length;if(qi===0)score=0;quiz()};quiz();
