function obtenerListaNombreproductos(){
  var aListaNombreproductos = JSON.parse(localStorage.getItem('aNombresLS'));
  if(aListaNombreproductos == null){
    aListaNombreproductos = ['tomate','lechuga','Arroz','papas','culantro','cebolla'];
  }

  return aListaNombreproductos;
}


function obtenerListacantidades(){
  var aListacantidades = JSON.parse(localStorage.getItem('acantidadesLS'));
  if(aListacantidades == null){
    aListacantidades  = [23,23,40,19,25,23];
  }
  return aListacantidades;
}


function obtenerListacategorías(){
  var aListacategorías = JSON.parse(localStorage.getItem('acategoríasLS'));
  if(aListacategorías == null){
    aListacategorías  = ['verdura','verdura','abarrote','verdura','verdura','verdura'];
  }
  return aListacategorías;
}


function registrarNombreproductos(psNombre){
  var aListaNombreproductos = obtenerListaNombreproductos();
  aListaNombreproductos.push(psNombre);
  localStorage.setItem('aNombresLS', JSON.stringify(aListaNombreproductos));
}

function registrarcantidadproductos(pncantidad){
  var aListacantidades =  obtenerListacantidades();
  aListacantidades.push(pncantidad);
  localStorage.setItem('acantidadesLS', JSON.stringify(aListacantidades));
}

function registrarcategoríaproducto(pscategoría){
  var aListacategorías =  obtenerListacategorías();
  aListacategorías.push(pscategoría);
  localStorage.setItem('acategoriasLS', JSON.stringify(aListacant));
}

function encontrarProducto(psNombre){
  var nPosicion = 1;
  var aNombres = obtenerListaNombreproductos(); // funcion que devuelve la lista de aListaNombreproductos

  for(var i = 0; i < aNombres.length; i++){
    if(psNombre == aNombres[i]){
      nPosicion = i;
    }
  }
  return nPosicion;
}

function encontrarproductocantidadmayor(){
  var acantidades = obtenerListacantidades();
  var ncantidadMayor = 0;

  for(var i = 0; i < acantidades.length; i++){
    if(acantidades[i] > ncantidadMayor){
      ncantidadMayor = aListacategorías[i]
    }
  }
  return ncategoríasMayor;
}
