const boutonsCouleur = document.querySelectorAll(".couleur"); // récupère tous les boutons de couleur
const lettres = "MXGBOAKVQTFZWNCLREHYJUIDPS"; // la i-ème couleur correspond à la i-ème lettre

// Action quand on clique sur un bouton de couleur
for (let i = 0; i < boutonsCouleur.length; i++) {
  boutonsCouleur[i].addEventListener("click", () => {
    // 1. Crée la fenêtre et écrit son HTML avec la lettre de cette couleur
    const fenetreLettre = document.createElement("div");
    fenetreLettre.className = "fixed inset-0 bg-black/90";
    fenetreLettre.innerHTML = `
      <div class="flex h-full w-full flex-col items-center justify-center gap-10">
        <p class="text-9xl font-extrabold text-zinc-100">${lettres[i]}</p>
        <button
          class="quitter w-52 rounded-2xl bg-zinc-50 py-4 font-bold text-zinc-950 transition-all hover:scale-110 hover:bg-zinc-600 hover:shadow-lg active:scale-95"
        >
          Quitter
        </button>
      </div>`;

    // 2. Ajoute la fenêtre à la page
    document.body.appendChild(fenetreLettre);

    // 3. Action quand on clique sur "Quitter" : supprime la fenêtre de la page
    fenetreLettre.querySelector(".quitter").addEventListener("click", () => {
      fenetreLettre.remove();
    });
  });
}
