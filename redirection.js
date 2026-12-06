const bouton = document.querySelector("#entrer"); // récupère le bouton
const champNom = document.querySelector("#nom"); // récupère le champ de saisie

// 1. Action quand on clique sur le bouton "Entrer"
bouton.addEventListener("click", () => {
  const messageErreur = document.querySelector("#messageErreur"); // récupère le message d'erreur
  if (!estUniquementLettres()) {
    messageErreur.classList.remove("hidden"); // affiche le message d'erreur
  } else {
    localStorage.setItem("nom", champNom.value); // enregistre le nom pour la page du jeu
    window.location.href = "Jeu.html"; // redirige vers la page du jeu si le mot est valide
  }
});

// 2. Action quand on appuie sur "Entrée" dans le champ de saisie
champNom.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    bouton.click(); // Déclenche exactement le même clic que la souris
  }
});
