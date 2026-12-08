// ===== Étape 1 : préparer le script =====
const formulaire = document.querySelector("#formulaire");
const inputUsername = document.querySelector("#username");
const inputPassword = document.querySelector("#password");
const erreurPassword = document.querySelector("#erreur-password");
const bouton = document.querySelector("#bouton");
const message = document.querySelector("#message");

const MOT_DE_PASSE = "javascript2026";


const longueurValide = password => password.length >= 8;

// ===== Étape 2 : validation en direct =====
inputPassword.addEventListener("input", () => {
  if (!longueurValide(inputPassword.value)) {
    erreurPassword.textContent = "Le mot de passe doit contenir au moins 8 caractères.";
  } else {
    erreurPassword.textContent = "";
  }
});


function verifierSaisie(username, password) {
  if (username === "" || password === "") {
    throw new Error("Veuillez remplir tous les champs.");
  }
  if (!longueurValide(password)) {
    throw new Error("Le mot de passe doit contenir au moins 8 caractères.");
  }
}


function verifierConnexion(username, password) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (password === MOT_DE_PASSE) {
        resolve(username);
      } else {
        reject(new Error("Nom d'utilisateur ou mot de passe incorrect."));
      }
    }, 1500);
  });
}

formulaire.addEventListener("submit", async (e) => {
  e.preventDefault(); 
  message.textContent = "";
  message.classList.remove("erreur");

  const username = inputUsername.value.trim();
  const password = inputPassword.value;

  try {
    verifierSaisie(username, password);
    bouton.disabled = true;
    bouton.textContent = "Connexion...";

    await verifierConnexion(username, password);

    
    window.location.href = `todo.html?username=${encodeURIComponent(username)}`;
  } catch (erreur) {
    message.textContent = erreur.message;
    message.classList.add("erreur");
  } finally {
    bouton.disabled = false;
    bouton.textContent = "Se connecter";
  }
});
