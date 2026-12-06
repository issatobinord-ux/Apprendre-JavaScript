const boutonEntrer = document.querySelector("#entrer"); // récupère le bouton
const champCode = document.querySelector("#code"); // récupère le champ de saisie du code
const boutonAccueil = document.querySelector("#retourAccueil"); // récupère le bouton de retour
const codeHache = 11478450999605n; // hachage du code secret, le code n'apparaît donc pas en clair

// 1. Action quand on clique sur le bouton "Entrer"
boutonEntrer.addEventListener("click", () => {
  const messageErreur = document.querySelector("#messageErreur"); // récupère le message d'erreur
  const pageVictoire = document.querySelector("#victoire"); // récupère la page de victoire
  if (hachage(champCode.value.toLowerCase()) === codeHache) {
    const nom = localStorage.getItem("nom"); // récupère le nom enregistré sur la page d'accueil
    document.querySelector("#messageVictoire").textContent =
      `${nom} vous avez trouvé le code`;
    messageErreur.classList.add("hidden"); // cache le message d'erreur
    pageVictoire.classList.remove("hidden"); // affiche la page de victoire
  } else {
    messageErreur.classList.remove("hidden"); // affiche le message d'erreur
  }
});

// 2. Action quand on appuie sur "Entrée" dans le champ de saisie
champCode.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    boutonEntrer.click(); // Déclenche exactement le même clic que la souris
  }
});

// 3. Action quand on clique sur le bouton "Retour Accueil"
boutonAccueil.addEventListener("click", () => {
  window.location.href = "Accueil.html"; // renvoie vers la première page
});
