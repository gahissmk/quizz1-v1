/*
//role : afficher les question
// parametre: les questions
// return: rien

// mon tableau de questions
let questions = [
  "qui est le roi des animaux ?", 
  "quel est l'animal qui court le plus vite ?"
];

//role : afficher les reponses
// parametre: les reponses
// return: rien

//mon tableau de réponses
let reponses = [
  "lion",
  "guepard"
];

let questionReponse = prompt("Qui est le roi des animaux ?");
let questionReponse1 = prompt("quel est l'animal qui court le plus vite ?");

if (questionReponse === "le lion")
   
{
  alert("Bravo, bonne reponse !");
}
else if (questionReponse !== "lion")
{ alert("Dommage, mauvaise reponse !");}

console.log("fin");

if (questionReponse1 === "guepard")
{
    alert("Bravo, bonne reponse !");
}
else if (questionReponse1 !== "guepard")
{ alert("loupé");}

console.log("fin");

*/

// tech 2

//Mes questions stocker
let questions = ["qui est le roi des animaux ? 1/2", "quel est l'animal qui court le plus vite ? 2/2"];
//Mes reponses stocker
let reponses = ["lion","guepard"];

// boucle pour parcourir les questions et reponses
for (let i = 0; i < questions.length; i++) {
    let reponseUtilisateur = prompt(questions[i]);

    if (reponseUtilisateur === reponses[i]) {
        alert("Bravo ! +1 point");
    } else {
        alert("Loupé ! 0 point");
    }

}