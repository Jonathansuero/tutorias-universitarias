$("#cServicio").innerHTML=SERVICIOS.map(s=>`<option value="${s.id}">${s.t}</option>`).join("");
const pre=new URLSearchParams(location.search).get("servicio");
if(SERVICIOS.some(s=>s.id===pre))$("#cServicio").value=pre;
function fmt(n){return "RD$"+Math.round(n).toLocaleString("es-DO");}
function calc(){const s=SERVICIOS.find(x=>x.id===$("#cServicio").value);
 const cant=+$("#cCantidad").value;$("#cCantidadVal").textContent=cant;
 $("#cUnidad").textContent=`Cantidad (${s.unidad}s)`;
 let total=s.base*cant*+$("#cNivel").value*+$("#cUrgencia").value;
 if($("#cApa").checked)total*=1.15; if($("#cDiapos").checked)total+=500;
 $("#cPrecio").textContent=fmt(total);
 const urg=$("#cUrgencia").selectedOptions[0].textContent;
 $("#cResumen").textContent=`${s.t} · ${cant} ${s.unidad}(s) · ${$("#cNivel").selectedOptions[0].textContent} · ${urg}`;
 $("#cSolicitar").href=`solicitud.html?servicio=${s.id}&estimado=${encodeURIComponent(fmt(total))}`;
 $("#cFecha").textContent="Fecha estimada de entrega: "+fechaEstimada(urg)+".";
 return {s,cant,total:fmt(total),urg};}
["cServicio","cCantidad","cNivel","cUrgencia","cApa","cDiapos"].forEach(id=>$("#"+id).oninput=calc);calc();
$("#cWhats").onclick=()=>{const c=calc();
 const msg=`¡Hola! Cotización en Tutorías Universitarias:\n• Servicio: ${c.s.t}\n• Cantidad: ${c.cant} ${c.s.unidad}(s)\n• Urgencia: ${c.urg}\n• Estimado: ${c.total}`;
 window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,"_blank");};

$("#cDisp").textContent=disponibilidad();
if(PAYMENT_LINK){const p=$("#cPago");p.hidden=false;p.href=PAYMENT_LINK;}
