function blockSpecialChar(e){
var k;
document.all ? k = e.keyCode : k = e.which;
return ((k > 64 && k < 91) || (k > 96 && k < 123) || k == 8 || k == 32 || (k >= 48 && k <= 57));
}


function Numeros(string){
    var out = '';
    var filtro = '1234567890';
    for (var i=0; i<string.length; i++)
    if (filtro.indexOf(string.charAt(i)) != -1)
    out += string.charAt(i);
    return out;
} 