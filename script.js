//Fonction appelée par le bouton "Changer le style"
function changerStyle() {
 //On récupère les éléments HTML grâce à leur id et on les stocke dans des variables
    let titre = document.getElementById("titre");
    let texte = document.getElementById("texte");

    //Modification du style du titre (h1)
     titre.style.color = "blue"; // Couleur du texte en bleu
     titre.style.fontSize = "35px";  // Taille de la police
     titre.style.textAlign = "center"; // Titre centré horizontalement


    // Modification du style du paragraphe
    texte.style.color = "green";  // Couleur du texte en vert
    texte.style.fontSize = "24px";  // Taille de la police
    texte.style.backgroundColor = "lightblue"; // Fond bleu clair
    texte.style.border = "2px solid blue";  // Bordure bleue pleine de 2px
    texte.style.margin = "20px"; // Espace de 20px autour du paragraphe
}

//Fonction appelée par le bouton "Réinitialiser"
function reinitialiser() {
// On récupère à nouveau les éléments à modifier
     let titre = document.getElementById("titre");
     let texte = document.getElementById("texte");


    // Une chaîne vide "" supprime le style ajouté par JavaScript,
     //l'élément reprend alors le style défini dans style.css (ou celui par défaut)
    titre.style.color = "";
    titre.style.fontSize = "";
    titre.style.textAlign = "";
    texte.style.color = "";
    texte.style.fontSize = "";
    texte.style.backgroundColor = "";
    texte.style.border = "";
    texte.style.margin = ""
}


