var usuario = document.getElementById('usuario');
var categoria = document.getElementById('categoria');
var responsale = document.getElementById('responsable');
var error = document.getElementById('error');
error.style.color = 'red';
var form = document.getElementById('formulario');
form.addEventListener('submit', function(event) {
	event.preventDefault();
	  var mensajesError = [];
	if(usuario.value == null || usuario.value == '') {
		mensajesError.push('Ingrese el nombre del usuario');
	}
	if(categoria.value == null || categoria.value == '') {
		mensajesError.push('Ingrese la categoría');
	}
	if(responsale.value == null || responsale.value == '') {
		mensajesError.push('Ingrese el nombre del responsable');
	}else {
		console.log("Formulario llenado");
		usuario.value = null;
		categoria.value = null;
		responsale.value = null;
	}
	
	error.innerHTML = mensajesError.join(", ")
});