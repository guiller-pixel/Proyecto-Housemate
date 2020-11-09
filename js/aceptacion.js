function validacion (id) {
    var elem= document.getElementById(id);
    if (elem.checkValidity ())
       elem.style.bordercolor="blue";
    else
       elem.style.bordercolor ="red";


}
function enviado () 
{
    var nombreValido= document.getElementById('nombre').checkValidity;
    var emailValido= document.getElementById('email'). checkValidity;
    if (nombreValido && emailValido)
    alert("La Información fue enviada exitosamente...");
    else
    alert("Por favor revise sus campos")

}