let Frieden= document.querySelector("#PorfilFrieden");
let Leo= document.querySelector("#PorfilLeo");
let FALL= document.querySelector("#PorfilFALL");
let Coisabafe= document.querySelector("#PorfilCoisabafe");
let sourcePersonnage = document.querySelector("#sourcePersonnage");
let nomPersonnage = document.querySelector("#nomPersonnage");

Frieden.addEventListener("click",(event)=>{
    event.preventDefault();
    changerPersonnage(Frieden);
});
FALL.addEventListener("click",(event)=>{
    event.preventDefault();
    changerPersonnage(FALL);
});
Leo.addEventListener("click",(event)=>{
    event.preventDefault();
    changerPersonnage(Leo);
});
Coisabafe.addEventListener("click",(event)=>{
    event.preventDefault();
    changerPersonnage(Coisabafe);
});

function changerPersonnage(Personnage){
    sourcePersonnage.src = Personnage.src;
    nomPersonnage.textContent = Personnage.alt;
}