let verity = 0;
let clickpower = 1;
let upgradeCOST = 100;

 
///////////////////////////
const cookie = document.getElementById("verity");
 const verityTEXT = document.getElementById("verityText");

 cookie.addEventListener("click", function(){
    verity = verity + clickpower;
    verityTEXT.innerHTML = "Veritys: " + verity;
 });


////////////////////////////
 const upgradeButton = document.getElementById("upgradeButton");
const upgradeMenu = document.getElementById("upgradeMenu");

upgradeButton.addEventListener("click", function(){
    if(upgradeMenu.style.display === "none"){
        upgradeMenu.style.display = "block"
    }
     else{
        upgradeMenu.style.display = "none"
         
    }
});



//////////////////
const upgradeClicks = document.getElementById("upgradeClicks");

upgradeClicks.addEventListener("click", function(){
if (verity >= upgradeCOST){
    verity = verity - upgradeCOST;
    clickpower = clickpower +1;
    verityTEXT.innerHTML = "Veritys " + verity;
}

});