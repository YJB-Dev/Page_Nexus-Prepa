const formulaire = document.getElementById("formulaire");
const messageErreur = document.getElementById("message-erreur");
const messageSucces = document.getElementById("message-succes");

formulaire.addEventListener("submit", function(event) {
  const nom = document.querySelector('input[placeholder="Nom"]').value.trim();
  const prenom = document.querySelector('input[placeholder="Prénom"]').value.trim();
  const typeChoisi = document.querySelector('input[name="type"]:checked');

  if (nom === "" || prenom === "" || !typeChoisi) {
    event.preventDefault();
    messageSucces.style.display = "none";
    messageErreur.textContent = "Merci de remplir le nom, le prénom et de choisir si vous êtes élève ou enseignant.";
    messageErreur.style.display = "block";
  } else {
    event.preventDefault(); // pour l'instant on bloque l'envoi réel, on teste juste
    messageErreur.style.display = "none";
    messageSucces.textContent = "Merci" + prenom + ", ton inscription est bien prise en compte !";
    messageSucces.style.display = "block";
    formulaire.reset();
  }
});
