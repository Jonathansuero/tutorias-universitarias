
const ESTADOS=["Recibida","En revisión","En desarrollo","Entregada"];
const cargar=()=>JSON.parse(localStorage.getItem("tu-solicitudes")||"[]");
const guardar=l=>localStorage.setItem("tu-solicitudes",JSON.stringify(l));
function esc(s){return String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]))}
function render(){const l=cargar();
 $("#panelStats").innerHTML=[["Total",l.length],...ESTADOS.slice(0,3).map(e=>[e,l.filter(x=>x.estado===e).length])]
  .map(([t,n],i)=>`<article><strong class="${"y b g r".split(" ")[i]}">${n}</strong>${t}</article>`).join("");
 $("#panelBody").innerHTML=l.length?l.slice().reverse().map(s=>`<tr><td><strong>${esc(s.codigo)}</strong></td>
 <td>${esc(s.nombre)}<br><small>${esc(s.contacto)}</small></td><td>${esc(s.servicio)}<br><small>${esc(s.materia)} · ${esc(s.urgencia||"")}</small></td>
 <td>${esc(s.fecha||"—")}</td><td>${esc((s.archivos||[]).join(", ")||"—")}</td>
 <td><select data-cod="${esc(s.codigo)}">${ESTADOS.map(e=>`<option ${e===s.estado?"selected":""}>${e}</option>`).join("")}</select></td>
 <td><button class="btn mini outline-y" data-del="${esc(s.codigo)}" type="button">Eliminar</button></td></tr>`).join("")
 :'<tr><td colspan="7">Aún no hay solicitudes en este dispositivo.</td></tr>';
 $$("#panelBody select").forEach(sel=>sel.onchange=()=>{const l2=cargar();
   const s=l2.find(x=>x.codigo===sel.dataset.cod); if(s)s.estado=sel.value; guardar(l2); render();
   $("#panelMsg").textContent="Estado actualizado: "+sel.dataset.cod+" → "+sel.value;});
 $$("[data-del]").forEach(b=>b.onclick=()=>{guardar(cargar().filter(x=>x.codigo!==b.dataset.del));render();});}
function descargar(nombre,texto,tipo){const a=document.createElement("a");
 a.href=URL.createObjectURL(new Blob([texto],{type:tipo}));a.download=nombre;a.click();}
$("#expJson").onclick=()=>descargar("solicitudes.json",JSON.stringify(cargar(),null,2),"application/json");
$("#expCsv").onclick=()=>{const l=cargar();const cols=["codigo","nombre","contacto","servicio","materia","nivel","urgencia","fecha","estimado","estado"];
 descargar("solicitudes.csv",[cols.join(","),...l.map(s=>cols.map(c=>`"${String(s[c]??"").replace(/"/g,'""')}"`).join(","))].join("\n"),"text/csv");};
render();
