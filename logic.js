let verity = 0;
 const cookie = document.getElementById("verity");
 const verityTEXT = document.getElementById("verityText");

 cookie.addEventListener("click", function(){
    verity = verity + 1;
    verityTEXT.innerHTML = "Veritys: " + verity;
 });

 