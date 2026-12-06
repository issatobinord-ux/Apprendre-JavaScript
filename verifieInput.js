//Correction Ex 3
function estUniquementLettres() {
  const nom = document.querySelector("#nom").value; // récupère la valeur du champ de saisie
  const [estNonVide, longueurMot, motMinuscule] = verifierString(nom);
  const lettresAutorisees = "abcdefghijklmnopqrstuvwxyzàâäéèêëïîôöùûüÿç";
  if (!estNonVide) {
    // vérifie si le mot est vide
    console.log("Le mot est vide");
    return false; // retourne false si le mot est vide
  }
  // 3. Parcourir chaque caractère du nom
  for (let i = 0; i < longueurMot; i++) {
    const lettre = motMinuscule[i];
    // Si le caractère n'est pas dans la liste autorisée, on arrête tout
    if (!lettresAutorisees.includes(lettre)) {
      console.log("Le mot contient un caractère non autorisé");
      return false; // retourne false si le mot contient un caractère non autorisé
    }
  }
  console.log("Le mot est valide");
  return true; // retourne true si le mot ne contient que des caractères autorisés
}
