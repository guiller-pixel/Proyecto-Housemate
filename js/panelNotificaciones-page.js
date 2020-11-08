function muestra() {
	document.getElementById("tabla").classList.remove("oculto");
	document.getElementById("campana").classList.add("oculto");
	return false;
	
}

function ocultar() {
	document.getElementById("tabla").classList.add("oculto");
	document.getElementById("campana").classList.remove("oculto");
	return false;
	
}