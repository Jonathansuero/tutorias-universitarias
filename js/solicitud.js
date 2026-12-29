$("#fServicio").innerHTML=SERVICIOS.map(s=>`<option value="${s.t}">${s.t}</option>`).join("");
const q=new URLSearchParams(location.search);
const serv=SERVICIOS.find(s=>s.id===q.get("servicio")); if(serv)$("#fServicio").value=serv.t;
if(q.get("materia"))$("#fMateria").value=q.get("materia");
if(q.get("estimado"))$("#fEstimado").value=q.get("estimado");
const fecha=$('input[name="fecha"]');fecha.min=new Date().toISOString().slice(0,10);
function datos(){return Object.fromEntries(new FormData($("#form")));}
function validar(){const f=$("#form");
 if(!f.checkValidity()){f.reportValidity();$("#formMsg").textContent="Revisa los campos marcados antes de enviar.";return false;}
 return true;}
$("#form").addEventListener("submit",async e=>{e.preventDefault();if(!validar())return;
 const d=datos();const codigo=guardarSolicitud(d);
 try{await fetch("/api/solicitudes",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...d,codigo})});}catch{}
 $("#formMsg").innerHTML=`¡Solicitud recibida! Tu código de seguimiento es <strong class="g">${codigo}</strong>. Consúltalo en <a href="seguimiento.html">Seguimiento</a>.`;
 e.target.reset();});
$("#btnWhats").onclick=()=>{if(!validar())return;const d=datos();const codigo=guardarSolicitud(d);
 const msg=["¡Hola! Solicitud en Tutorías Universitarias:",`• Código: ${codigo}`,`• Nombre: ${d.nombre}`,
 `• Servicio: ${d.servicio}`,`• Materia: ${d.materia}`,`• Nivel: ${d.nivel}`,`• Urgencia: ${d.urgencia}`,
 d.fecha?`• Fecha de entrega: ${d.fecha}`:"",d.estimado?`• Estimado: ${d.estimado}`:"",
 `• Detalles: ${d.descripcion}`].filter(Boolean).join("\n");
 window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,"_blank");};
