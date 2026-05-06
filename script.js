// role : demander a l'utilisateur un choix entre P / F / C
// parametre :
// return : reponse de l'utilisateur en P / F / C



// ecrire son choix entre P / F / C

function poserQuestion(){
    let reponseUtilisateur = prompt("Pierre, Feuille ou Ciseau ?")
    return reponseUtilisateur
}
console.log(poserQuestion())


//l'ordinateur choisit aléatoirement

// role : l'ordinateur choisit aléatoirement
// parametre : 
// return :chox de l'ordi



function choixRandom(max){
    return Math.floor(Math.random() * 3)
}
console.log(choixRandom(0,1,2))

// comparaison des deux choix entre l'ordi et l'utilisateur
//parametres: ce qu'a tapé l'utilisateur, et du choix de l'rdi

function comparer(choixJoueur,choixOrdinateur){
    if (ChoixJoueur === choixOrdinateur){
        return "égaliter"
    } else if (choixJoueur === "pierre" && choixOrdinateur === "ciseau"){
        return "Win"
    } else if (choixJoueur === "feuille" && choixOrdinateur === "pierre"){
        return "Win"
    } else if (choixJoueur === "ciseau" && choixOrdinateur === "feuille"){
        return "Win"
    } else {
        return "perdu"
    }
}


// fin de la manche et avec resultat

function afficherResultat(choixJoueur, choixOrdinateur, resultat){

if (resultat = "Gagné") {
alert ("tu as gagné")
} else if (resultat = "perdu"){
    alert("tu as perdu")
} else {
    alert("égaliter")
}
}

let resultat = comparer
