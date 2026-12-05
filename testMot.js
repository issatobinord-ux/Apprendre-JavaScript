//Correction Ex 1
function verifierString(mot) {
  const estNonVide = Boolean(mot);
  const longueurMot = mot.length;
  mot = mot.toLowerCase();
  console.log(
    "Il y a un mot : " +
      estNonVide +
      "\nLe mot est de longueur : " +
      longueurMot +
      "\nLe mot en minuscule est : " +
      mot,
  );
  return [estNonVide, longueurMot, mot];
}
verifierString("Prénom");
