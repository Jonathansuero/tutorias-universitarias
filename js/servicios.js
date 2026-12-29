$("#serviciosGrid").innerHTML=SERVICIOS.map((s,i)=>`<article data-i="${i}" class="reveal"><div class="icon ${s.cls}">${s.icon}</div><h3>${s.t}</h3><p>${s.d}</p><ul>${s.items.map(x=>`<li>${x}</li>`).join("")}</ul><p><strong class="g">Ver detalle →</strong></p></article>`).join("");
function detalle(i){const s=SERVICIOS[i];const d=$("#detalleServicio");d.hidden=false;
 d.innerHTML=`<div class="icon ${s.cls}">${s.icon}</div><h3>${s.t}</h3><p>${s.detalle}</p>
 <h4>Qué recibes</h4><ul>${s.entregables.map(x=>`<li>${x}</li>`).join("")}</ul>
 <div class="row"><a class="btn solid-g" href="solicitud.html?servicio=${s.id}">Solicitar este servicio</a>
 <a class="btn outline-b" href="cotizador.html?servicio=${s.id}">Cotizarlo</a></div>`;
 d.scrollIntoView({behavior:"smooth"});}
$$("#serviciosGrid article").forEach(c=>c.onclick=()=>detalle(+c.dataset.i));
const pre=new URLSearchParams(location.search).get("servicio");
const idx=SERVICIOS.findIndex(s=>s.id===pre); if(idx>=0) detalle(idx);
