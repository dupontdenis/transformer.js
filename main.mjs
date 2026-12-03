import { pipeline } from "@huggingface/transformers";

console.log("Chargement du modèle...");

const classifier = await pipeline(
  "sentiment-analysis",
  "Xenova/bert-base-multilingual-uncased-sentiment",
);

const avis = document.querySelector("#avis");
const bouton = document.querySelector("#analyser");
const resultat = document.querySelector("#resultat");

bouton.addEventListener("click", async function () {
  const texte = avis.value.trim();

  if (texte === "") {
    resultat.textContent = "Veuillez saisir un avis.";
    return;
  }

  resultat.textContent = "Analyse en cours...";

  const prediction = await classifier(texte);

  resultat.textContent =
    "Résultat : " +
    prediction[0].label +
    " (score : " +
    prediction[0].score.toFixed(3) +
    ")";
});