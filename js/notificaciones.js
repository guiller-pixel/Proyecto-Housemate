function muestra() {
	document.getElementById("tabla").classList.remove("oculto");
	document.getElementById("notificaciones").classList.add("oculto");
	return false;
	
}

function ocultar() {
	document.getElementById("tabla").classList.add("oculto");
	document.getElementById("notificaciones").classList.remove("oculto");
	return false;
	
}