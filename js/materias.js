const MATERIAS = [
["Matemáticas","Ciencias"],["Cálculo","Ciencias"],["Estadística","Ciencias"],["Física","Ciencias"],
["Química","Ciencias"],["Biología","Ciencias"],["Ciencias Naturales","Ciencias"],["Programación","Tecnología"],
["Bases de Datos","Tecnología"],["Ingeniería","Tecnología"],["Lengua Española","Humanidades"],["Historia","Humanidades"],
["Inglés","Humanidades"],["Psicología","Humanidades"],["Educación","Humanidades"],["Derecho","Negocios y Leyes"],
["Administración","Negocios y Leyes"],["Contabilidad","Negocios y Leyes"],["Mercadeo","Negocios y Leyes"],["Economía","Negocios y Leyes"]];
const AREAS=["Todas",...new Set(MATERIAS.map(m=>m[1]))];let area="Todas";
function render(){const q=$("#buscarMateria").value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
 const lista=MATERIAS.filter(([m,a])=>(area==="Todas"||a===area)&&m.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").includes(q));
 pills($("#materiasPills"),lista.map(m=>m[0]),t=>location.href=ruta("solicitud?materia="+encodeURIComponent(t)));
 $("#materiasMsg").textContent=lista.length?`${lista.length} ${lista.length===1?"materia":"materias"}. Toca una para solicitarla.`:"No encontramos esa materia: escríbela en la solicitud.";}
pills($("#filtrosArea"),AREAS,t=>{area=t;render()});
$("#filtrosArea").children[0].classList.add("active");
$("#buscarMateria").oninput=render;render();
