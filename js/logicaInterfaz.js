document.querySelector('#btnRegistrar').addEventListener('click', obtenerDatosRegistro);
document.querySelector('#btnBuscarProductoPorNombre').addEventListener('click', obtenerDatosBusquedaProducto);

imprimirListaproductos();
mostrarproductomayorcantidad();

/*--------- Formulario-1---------*/
function obtenerDatosRegistro(){
  var sNombre = '';
  var ncantidad = 0;
  var scategoría = '';
  var nEncontrado = -1;
  sNombre = document.querySelector('#txtNombre').value;
  ncantidad = Number(document.querySelector('#txtcantidad').value);
  scategoría = document.querySelector('input[type=radio]:checked').value;

  nEncontrado = encontrarproducto(sNombre);
  if(nEncontrado == -1){
    registrarNombreproducto(sNombre);
    registrarcantidadproducto(ncantidad);
    registrarcategoríaproducto(scategoría);
    imprimirListaproductos();
    mostrarcantidadMayor();
  }

}

/*----------- Final---------------*/

/*---------- Lista productos---------------*/
function imprimirListaproductos(){

  // Se obtiene la lista de alumnos llamando a la funcion obtenerListaAlumnos de la logica de negocios
  var aproductos = obtenerListaNombreproductos();
  var acantidades = obtenerListacantidades();
  var acategorías = obtenerListacategorías();

  var tbody = document.querySelector('#tblproductos tbody');
  tbody.innerHTML ='';
  for(var i = 0; i < aproductos.length;i++){
    var fila = tbody.insertRow(i);

    var celdaNombre = fila.insertCell();
    celdaNombre.innerHTML = aproductos[i];

    var celdacantidad = fila.insertCell();
    celdacantidad.innerHTML = acantidades[i];

    var celdacategoría = fila.insertCell();
    celdacategoría.innerHTML = acategorías[i];
  }

}
/*----------- Final---------------*/

/*----------- Buscar Producto---------------*/

function obtenerDatosBusquedaProducto(){
  var sNombre = '';
  var nPosicionEncontrado = -1;
  sNombre = document.querySelector('#txtNombreBusqueda').value;

  nPosicionEncontrado = encontrarproducto(sNombre);
  document.querySelector('#txtMensajeEncontrado').value = nPosicionEncontrado;
}
/*----------- Final---------------*/


/*----------- Buscar Cantidad Mayor---------------*/
function mostrarproductomayorcantidad(){
  var nmayorcantidad = encontrarproductomayorcantidad();
  document.querySelector('#txtproductoMayor').value = 'producto mayor cantidad es: ' + nmayorcantidad;
}
/*----------- Final---------------*/
