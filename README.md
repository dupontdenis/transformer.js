# Analyse de sentiment

Une application web qui analyse le sentiment d'un avis en français à l'aide de
Transformers.js et du modèle `Xenova/bert-base-multilingual-uncased-sentiment`.
L'application est servie en local avec Vite.

## Prérequis

- [Git](https://git-scm.com/downloads)
- [Node.js](https://nodejs.org/) avec npm (utilisez une version récente compatible avec Vite)

## Cloner le projet et installer les dépendances

Depuis un terminal, remplacez `<URL_DU_DEPOT>` par l'URL HTTPS ou SSH du dépôt
GitHub :

```sh
git clone <URL_DU_DEPOT>
cd transformer.js
npm install
```

`npm install` lit `package.json` et installe les dépendances du projet, notamment
Vite et `@huggingface/transformers`. Vous n'avez pas besoin de cloner ces modules
séparément : npm les télécharge et les place dans `node_modules`.

Si une dépendance doit vraiment être installée directement depuis un dépôt
GitHub, utilisez la forme `npm install utilisateur/depot` (ou l'URL Git du
dépôt), puis vérifiez les changements apportés à `package.json`.

## Lancer l'application

```sh
npm start
```

Ouvrez dans votre navigateur l'adresse locale affichée par Vite dans le
terminal, généralement `http://localhost:5173`.

Au premier lancement de l'analyse, le modèle peut être téléchargé ; une
connexion Internet est donc nécessaire.
