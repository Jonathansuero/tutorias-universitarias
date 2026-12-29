const AREAS=["Todas",...new Set(MATERIAS.map(m=>m[1]))];let area="Todas";
function render(){const q=$("#buscarMateria").value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
 const lista=MATERIAS.filter(([m,a])=>(area==="Todas"||a===area)&&m.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").includes(q));
 pills($("#materiasPills"),lista.map(m=>m[0]),t=>location.href="solicitud.html?materia="+encodeURIComponent(t));
 $("#materiasMsg").textContent=lista.length?`${lista.length} materia(s). Toca una para solicitarla.`:"No encontramos esa materia: escríbela directo en la solicitud.";}
pills($("#filtrosArea"),AREAS,t=>{area=t;render()});
$("#filtrosArea").children[0].classList.add("active");
$("#buscarMateria").oninput=render;render();
