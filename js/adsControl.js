var grupoSegmentacion = document.getElementById('segmentationGroup');
var tiempoExposicion = document.getElementById('exposure-time');
var urlText = document.getElementById('urlText');
var position = document.getElementById('display-pos');

var form = document.getElementById('formulario');

function checkErrors() {
    
    if(grupoSegmentacion.value == null || tiempoExposicion.value == null || tiempoExposicion.value == 0 || urlText.value == null || position.value == null){
        var popup = document.getElementById("myPopup");
    popup.classList.toggle("show");
    popup.textContent = "Completa los campos o verificalos !";
    } else {
        location.reload();
    }

}
