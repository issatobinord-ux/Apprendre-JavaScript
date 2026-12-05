const texte = "code";
let resultat = 0n; // on utilise des bigint

for (let i = 0; i < texte.length; i++) {
  // boucle sur la longueur du mot
  resultat = resultat * 37n + BigInt(texte.charCodeAt(i)); // création du resultat
}

console.log(resultat);
