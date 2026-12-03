const question = document.querySelector("#question");
const bouton = document.querySelector("#generer");
const statut = document.querySelector("#statut");
const reponse = document.querySelector("#reponse");

// Le modèle s'exécutera dans un autre fil d'exécution.
const worker = new Worker(new URL("./qwen-worker.mjs", import.meta.url), {
  type: "module",
});

bouton.addEventListener("click", function () {
  const texte = question.value.trim();

  if (texte === "") {
    statut.textContent = "Veuillez saisir une question.";
    return;
  }

  bouton.disabled = true;
  reponse.textContent = "";
  statut.textContent = "Préparation de la demande...";

  worker.postMessage({ text: texte });
});

worker.addEventListener("message", function (event) {
  const data = event.data;

  if (data.type === "status") {
    statut.textContent = data.message;
  }

  if (data.type === "token") {
    reponse.textContent += data.text;
  }

  if (data.type === "done") {
    statut.textContent = "Génération terminée.";
    bouton.disabled = false;
  }

  if (data.type === "error") {
    statut.textContent = "Une erreur est survenue.";
    reponse.textContent = data.message;
    bouton.disabled = false;
    console.error(data.message);
  }
});

worker.addEventListener("error", function (event) {
  statut.textContent = "Erreur dans le Web Worker.";
  reponse.textContent = event.message;
  bouton.disabled = false;
  console.error(event);
});
