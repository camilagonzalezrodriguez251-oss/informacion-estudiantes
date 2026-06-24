let estudiantes=[];

function registrar(){

let documento=document.getElementById("documento").value.trim();

let nombre=document.getElementById("nombre").value.trim();

let programa=document.getElementById("programa").value.trim();

let nota1=parseFloat(document.getElementById("nota1").value);

let nota2=parseFloat(document.getElementById("nota2").value);

let nota3=parseFloat(document.getElementById("nota3").value);

if(documento==""||nombre==""||programa==""){

alert("Todos los campos son obligatorios");

return;

}

if(isNaN(nota1)||isNaN(nota2)||isNaN(nota3)){

alert("Ingrese las tres notas");

return;

}

if(nota1<0||nota1>5||

nota2<0||nota2>5||

nota3<0||nota3>5){

alert("Las notas deben estar entre 0 y 5");

return;

}

for(let e of estudiantes){

if(e.documento==documento){

alert("Documento repetido");

return;

}

}

let promedio=((nota1+nota2+nota3)/3).toFixed(2);

let estado=promedio>=3?"Aprobado":"Reprobado";

estudiantes.push({

documento,

nombre,

programa,

nota1,

nota2,

nota3,

promedio,

estado

});

mostrar();

limpiar();

}

function mostrar(){

let tabla=document.getElementById("tabla");

tabla.innerHTML="";

for(let e of estudiantes){

tabla.innerHTML+=`

<tr>

<td>${e.documento}</td>

<td>${e.nombre}</td>

<td>${e.programa}</td>

<td>${e.promedio}</td>

<td>${e.estado}</td>

</tr>

`;

}

}

function buscar(){

let doc=document.getElementById("buscarDocumento").value;

for(let e of estudiantes){

if(e.documento==doc){

document.getElementById("documento").value=e.documento;

document.getElementById("nombre").value=e.nombre;

document.getElementById("programa").value=e.programa;

document.getElementById("nota1").value=e.nota1;

document.getElementById("nota2").value=e.nota2;

document.getElementById("nota3").value=e.nota3;

document.getElementById("documento").disabled=true;

return;

}

}

alert("No encontrado");

}

function editar(){

let doc=document.getElementById("documento").value;

for(let e of estudiantes){

if(e.documento==doc){

e.nombre=document.getElementById("nombre").value;

e.programa=document.getElementById("programa").value;

e.nota1=parseFloat(document.getElementById("nota1").value);

e.nota2=parseFloat(document.getElementById("nota2").value);

e.nota3=parseFloat(document.getElementById("nota3").value);

e.promedio=((e.nota1+e.nota2+e.nota3)/3).toFixed(2);

e.estado=e.promedio>=3?"Aprobado":"Reprobado";

mostrar();

limpiar();

document.getElementById("documento").disabled=false;

alert("Registro actualizado");

return;

}

}

}

function eliminar(){

let doc=document.getElementById("buscarDocumento").value;

for(let i=0;i<estudiantes.length;i++){

if(estudiantes[i].documento==doc){

estudiantes.splice(i,1);

mostrar();

limpiar();

document.getElementById("documento").disabled=false;

alert("Registro eliminado");

return;

}

}

alert("No encontrado");

}

function limpiar(){

document.getElementById("documento").value="";

document.getElementById("nombre").value="";

document.getElementById("programa").value="";

document.getElementById("nota1").value="";

document.getElementById("nota2").value="";

document.getElementById("nota3").value="";

document.getElementById("documento").disabled=false;

}