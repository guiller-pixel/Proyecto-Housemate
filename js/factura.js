function factura(){
    var d=new Date();
    var nfac=0;
    var nombrec = document.getElementById('nombre_cliente').value;
    var idc = document.getElementById('id_cliente').value;
    var tlfc = document.getElementById('telefonoc');
    var direc = document.getElementById('direccionc');
    var producto;
    var cantidadp = new Number();
    var a = 0;
    var cantidadp;
    var precio =[];
    var i = 0;
    var suma = 0;
    var total = 0;
    var iva;
    var subtotal;
    var pago;
    nfac= Math.floor(Math.random()*99999999999);
    document.write( '<strong> Numero de Factura:</strong>' +nfac+'<br>');
    document.write('<strong> fecha: </strong>'),
    document.write(d.getMonth());
    document.write('/');
    document.write(d.getFullYear());
    document.write(' ');
    document.write(d.getHours());
    document.write(':');
    document.write(d.getMinutes());
    document.write(':');
    document.write(d.getSeconds());
    pago=(prompt('Digite forma de pago.(Tarjeta o efectivo)'));
    document.write('<strong>Forma de pago:</strong>' + pago);
    document.write('<h1>--------- Datos del cliente--------</h1>');
    document.write('<strong> Nombre del cliente: </strong>' +nombrec+ '<br>');
    document.write('<br> <strong> Id del cliente:</strong>' +idc+ '<br>');
    document.write('<br><strong> Direccion del Cliente: </strong>'+direc);
    document.write('<h1>-------- Productos a llevar-------</h1>');
    
    while(i==a){
        producto = prompt('Ingrese producto.');
        cantidadp =prompt('Ingrese cantidad de '+producto+'.');
        precio[i] = parseInt( prompt('Ingrese precio del producto'));
        document.write('<strong> Producto: </strong> '+producto+' <strong> Cantidad: </strong>'+cantidadp+'<strong> Precio: </strong>'+precio[i]+'</strong>');
        a = prompt(' para continuarr la factura ingrese: "0" y para terminar marque cualquier numero.');
        suma = suma+precio[i];
        subtotal = cantidadp*suma;
        iva = subtotal * 0.13;
        total = subtotal+iva;


        document.write('<h2>------------------------------------</h2>');
        document.write('<br><h3>IVA: '+iva+'</h3>');
        document.write('<br><h3>Subtotal:'+subtotal+' </h3>');
        document.write('<h2><br> Total: ' +total+' </h2>');
        document.write('<br><button onclick= "window.print()">Imprimir</button>');


    }
    factura();




    





}