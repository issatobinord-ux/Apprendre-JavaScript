function hachage(code) {
  let resultat = 0n; // on utilise des bigint

  for (let i = 0; i < code.length; i++) {
    // boucle sur la longueur du mot
    resultat = resultat * 37n + BigInt(code.charCodeAt(i)); // création du resultat
  }

  console.log(resultat);
  return resultat;
}
hachage("code");
verifierString("code");
