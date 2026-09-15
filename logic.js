let knapp = document.querySelector("button")
let inmäntesfält = document.querySelector("input")
let lista = document.querySelector("ul")

knapp.addEventListener("click", function(){
    let li = document.createElement("li")
    li.innerHTML=inmäntesfält.value
    lista.appendChild(li)
})
