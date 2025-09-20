import Cl_cliente from './Cl_cliente.js';
import Cl_colegio from './Cl_colegio.js';
 let cliente1 = new Cl_cliente("111","Pedro","Julio","Primaria");
 let cliente2 = new Cl_cliente("222","Ana","Septiembre","Bachillerato");
 let cliente3 = new Cl_cliente("333","Luis","Julio","Bachillerato");
 let cliente4 = new Cl_cliente("444","Rita","Septiembre","Primaria");
 let cliente5 = new Cl_cliente("555","Juan","Julio","Primaria");
 let servicio = new Cl_colegio()
 servicio.procesarCliente(cliente1);
 servicio.procesarCliente(cliente2);
 servicio.procesarCliente(cliente3);
 servicio.procesarCliente(cliente4);
 servicio.procesarCliente(cliente5);
 let salida = document.getElementById("salida");
 let mostrarCliente= (cliente) => {
  return `
  <tr>
  <td>${cliente.cedula}</td>
  <td>${cliente.nombre}</td>
  <td>${cliente.mes}</td>
  <td>${cliente.nivel}</td>
  <td>${cliente.costo()}$</td>
  <td>${cliente.descuento()}$</td>
  <td>${cliente.materialIngel()}$</td>
  <td>${cliente.montoTotal()}$</td>

  </tr>
  `
 }
 salida.innerHTML= `
 <table>
<tr>
<h2>El colegio </h2> 
<th> cedula</th>
<th> nombre</th> 
<th> mes </th>
<th> nivel a cursar</th>
<th> precio de la inscripción</th>
<th> descuento </th>
<th> material del curso ingel </th>
<th> Monto total </th>
</tr>
${mostrarCliente(cliente1)} 
${mostrarCliente(cliente2)} 
${mostrarCliente(cliente3)}
${mostrarCliente(cliente4)} 
${mostrarCliente(cliente5)} 
</table>
<p>
<br>porcentaje de representante que realizaron inscripciónes el mes de Julio :${servicio.porcInsMesJulio()}%
<br> monto final en caja:${servicio.montoFinalCaja()}$
 `
 