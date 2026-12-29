function lista(){return JSON.parse(localStorage.getItem("tu-solicitudes")||"[]");}
function tarjeta(s){const pasos=["Recibida","En revisión","En desarrollo","Entregada"];
 const i=Math.max(0,pasos.indexOf(s.estado));
 return `<article class="card"><h3>${s.codigo} · ${s.servicio}</h3>
 <p>${s.materia} · ${s.nivel} · ${s.urgencia}${s.fecha?" · Entrega: "+s.fecha:""}</p>
 <div class="progreso">${pasos.map((p,j)=>`<span class="${j<=i?"hecho":""}">${p}</span>`).join("")}</div>
 <p class="sub">Estado actual: <strong class="g">${s.estado}</strong>. Te contactaremos por ${s.contacto}.</p></article>`;}
function render(){const l=lista();
 $("#misSolicitudes").innerHTML=l.length?l.slice().reverse().map(tarjeta).join(""):'<p class="sub">Aún no tienes solicitudes en este dispositivo. <a href="solicitud.html">Crea la primera →</a></p>';}
$("#btnBuscar").onclick=()=>{const cod=$("#codigo").value.trim().toUpperCase();
 const s=lista().find(x=>x.codigo===cod);
 $("#resultadoSeg").innerHTML=s?tarjeta(s):'<p class="sub">No encontramos ese código en este dispositivo. Verifica el código o escríbenos por WhatsApp.</p>';};
render();
