function computeCost(){
    var code = document.getElementById("code").value;
    var a = code; // item code
    
    var itemName = document.getElementById("Name").value;
    var b = itemName; // item name
    
    var cost = document.getElementById("cost").value;
    var c = cost; // calculate cost
    
    var quantity = document.getElementById("quantity").value;
    var d = quantity; // calculate quantity of items
    
    var subtotal = document.getElementById("subtotal").value;
    var e = c * d; // multiplying cost by quantity = subtotal
    
    var tax = document.getElementById("tax").value;
    var f = e * .13; // multiplying subtotal by tax(.7) = amount of tax owed
    
    var total = document.getElementById("total").value;
    var g = f + e; //adding tax to subtotal = total value
    
    document.getElementByID("yo").value = total;  
}

function clear()
    {
    document.getElementById("a","b","c","d", "e", "f", "g").reset();
 } 

 $(function(){
        var textContent = $("textarea").val();
        var textRow = "";
        $("input[type=submit]").click(function(){
        $("input[type=text]").each(function(){
        textRow = textRow+$(this).val()+"t";
        });
        textContent = textContent + "n" + textRow;
        textRow = "";
        $("textarea").val(textContent);
        
        });
     });

function id(id){return document.getElementById(id);}
        var val1 = 0;
        var val2 = 0;
        function val(){
        val1 = parseInt(id("t1").value);
        val2 = parseInt(id("t2").value);
        id("total").innerHTML = ((val1 > 0 && val2 > 0))? val1 * val2 : 0;
}

 


