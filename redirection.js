const bouton = document.querySelector("#entrer"); // récupère le bouton
bouton.addEventListener("click", () => {
  const nom = document.querySelector("#nom").value; // récupère la valeur du champ de saisie
  const messageErreur = document.querySelector("#messageErreur"); // récupère le message d'erreur
  if (!estUniquementLettres()) {
    messageErreur.classList.remove("hidden");
  } else {
    window.location.href = "page2.html"; // redirige vers la page 2 si le mot est valide
  }
});
