var nombreDelCoordinador = document.getElementById('nombreDelCoordinador');
var responsabilidad = document.getElementById('responsabilidad');
var error = document.getElementById('error');
error.style.color = 'red';
var form = document.getElementById('formulario');
form.addEventListener('submit', function(event) {
	event.preventDefault();
		var mensajesError = [];
	if(nombreDelCoordinador.value == null || nombreDelCoordinador.value == '') {
		mensajesError.push('Ingrese el nombre del coordinador'); 
	}
	if(responsabilidad.value == null || responsabilidad.value == '') {
		mensajesError.push('Ingrese la respuesta del campo 2'); 
	}
	if(pendiente.value == null || pendiente.value == '') {
		mensajesError.push('Ingrese la respuesta del campo 5'); 
	}
	if(calificacion.value == null || calificacion.value == '') {
		mensajesError.push('Ingrese la respuesta del campo 6'); 
	}else {
		console.log("Formulario llenado");
		nombreDelCoordinador.value = null;
		responsabilidad.value = null;
		pendiente.value = null;
		calificacion.value = null;
	}
	
	error.innerHTML = mensajesError.join(', ');
});
