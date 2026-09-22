let verity = 0;
let clickpower = 1;
let upgradeCOST = 100;

 
///////////////////////////
const cookie = document.getElementById("verity");
 const verityTEXT = document.getElementById("verityText");

 cookie.addEventListener("click", function(){
    verity = verity + clickpower;
    verityTEXT.innerHTML = "Veritys: " + verity;

    cookie.classList.remove("clickeffect");
    void cookie.offsetWidth;
    cookie.classList.add("clickeffect");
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

    upgradeCOST = Math.floor(upgradeCOST * 3);
    verityTEXT.innerHTML = "Veritys " + verity;
    upgradeClicks.innerHTML = "Upgrade Clicks - " + upgradeCOST + " | +1"
}

});

const autoClick = document.getElementById("autoClick")

let autoClickCost = 100;
let autoclickerPOWER = 0;

autoClick.addEventListener("click", function(){
    if(verity >= autoClickCost){
        verity = verity - autoClickCost;

        autoclickerPOWER= autoclickerPOWER +1;
        autoClickCost = Math.floor(autoClickCost * 1.15);

        verityTEXT.innerHTML = "Veritys:" + verity;
        autoClick.innerHTML = "Auto Clicker - " + autoClickCost + " | +" + autoclickerPOWER+ "ps"
        }
});

setInterval(function(){
    verity = verity + autoclickerPOWER;
    verityTEXT.innerHTML = "Veritys: " + verity;
}, 1000);
