
$("#fServicio").innerHTML=SERVICIOS.map(s=>`<option value="${s.t}">${s.t}</option>`).join("");
const q=new URLSearchParams(location.search);
const serv=SERVICIOS.find(s=>s.id===q.get("servicio")); if(serv)$("#fServicio").value=serv.t;
if(q.get("materia"))$("#fMateria").value=q.get("materia");
if(q.get("estimado"))$("#fEstimado").value=q.get("estimado");
const fecha=$('input[name="fecha"]');fecha.min=new Date().toISOString().slice(0,10);
$("#disp").textContent=disponibilidad();
function updFecha(){$("#fechaEst").textContent="Disponibilidad estimada: podemos entregar hacia el "+fechaEstimada($("#fUrgencia").value)+" según alcance. Confirmamos al revisar tu asignación.";}
$("#fUrgencia").onchange=updFecha;updFecha();
let paso=0;const sets=$$("fieldset");
function ir(n){paso=Math.max(0,Math.min(2,n));sets.forEach((s,i)=>s.classList.toggle("activo",i===paso));
 $$("#pasosForm span").forEach((s,i)=>s.classList.toggle("activo",i===paso));
 if(paso===2){const d=datos();$("#resumenFinal").textContent=
  `Resumen: ${d.servicio} · ${d.materia} · ${d.urgencia}${d.fecha?" · Entrega: "+d.fecha:""}${archivos.length?" · Archivos: "+archivos.join(", "):""}`;}}
function pasoValido(){const campos=[...sets[paso].querySelectorAll("[required]")];
 for(const c of campos){if(!c.checkValidity()){c.reportValidity();return false;}}return true;}
$$("[data-next]").forEach(b=>b.onclick=()=>{if(pasoValido())ir(paso+1);});
$$("[data-prev]").forEach(b=>b.onclick=()=>ir(paso-1));
// Archivos: validación tipo/tamaño, quedan en el resumen
let archivos=[];const EXT=["pdf","doc","docx","xls","xlsx","ppt","pptx","jpg","jpeg","png","zip"];
$("#fArchivos").onchange=e=>{archivos=[];const errores=[];
 for(const f of [...e.target.files].slice(0,5)){
  const ext=f.name.split(".").pop().toLowerCase();
  if(!EXT.includes(ext))errores.push(f.name+": tipo no permitido");
  else if(f.size>10*1024*1024)errores.push(f.name+": supera 10 MB");
  else archivos.push(f.name+" ("+(f.size/1024).toFixed(0)+" KB)");}
 if(e.target.files.length>5)errores.push("Máximo 5 archivos.");
 $("#listaArchivos").innerHTML=archivos.map(a=>`<li>✓ ${a}</li>`).join("");
 $("#archMsg").textContent=errores.join(" · ");};
if(PAYMENT_LINK){const bp=$("#btnPago");bp.hidden=false;bp.href=PAYMENT_LINK;}
function datos(){const d=Object.fromEntries(new FormData($("#form")));d.archivos=archivos;return d;}
function validar(){const f=$("#form");
 if(!f.checkValidity()){ir([0,1,2].find(i=>[...sets[i].querySelectorAll("[required]")].some(c=>!c.checkValidity()))??2);
  f.reportValidity();$("#formMsg").textContent="Revisa los campos marcados antes de enviar.";return false;}
 return true;}
$("#form").addEventListener("submit",async e=>{e.preventDefault();if(!validar())return;
 const d=datos();const codigo=guardarSolicitud(d);
 try{await fetch("/api/solicitudes",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...d,codigo})});}catch{}
 $("#formMsg").innerHTML=`¡Solicitud recibida! Tu código de seguimiento es <strong class="g">${codigo}</strong>. Consúltalo en <a href="seguimiento.html">Seguimiento</a> y envíanos tus archivos por WhatsApp para confirmar.`;
 e.target.reset();archivos=[];$("#listaArchivos").innerHTML="";ir(0);});
$("#btnWhats").onclick=()=>{if(!validar())return;const d=datos();const codigo=guardarSolicitud(d);
 const msg=["¡Hola! Solicitud en Tutorías Universitarias:",`• Código: ${codigo}`,`• Nombre: ${d.nombre}`,
 `• Servicio: ${d.servicio}`,`• Materia: ${d.materia}`,`• Nivel: ${d.nivel}`,`• Urgencia: ${d.urgencia}`,
 d.fecha?`• Fecha de entrega: ${d.fecha}`:"",d.estimado?`• Estimado: ${d.estimado}`:"",
 archivos.length?`• Archivos a enviar: ${archivos.join(", ")}`:"",
 `• Detalles: ${d.descripcion}`].filter(Boolean).join("\n");
 window.open(waLink(msg),"_blank");};
