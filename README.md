# 🧠 Flashcards Pro - Spaced Repetition System

Une application moderne de flashcards inspirée par Anki, utilisant l'algorithme **SM-2** pour optimiser votre mémorisation.

## ✨ Fonctionnalités

- **Spaced Repetition (SM-2)** : Planification intelligente des révisions.
- **Interface Épurée** : Thème clair, moderne et entièrement centré.
- **Import JSON Massif** : Ajoutez des dizaines de cartes en un seul copier-coller.
- **Mobile First** : Entièrement responsive pour réviser partout.
- **Local First** : Vos données restent dans votre navigateur (LocalStorage).

---

## 📥 Importation de Cartes (Format JSON)

Vous pouvez importer plusieurs cartes d'un coup en utilisant un tableau JSON. 

### Format Attendu
```json
[
  {
    "front": "Question 1",
    "back": "Réponse 1"
  },
  {
    "front": "Question 2",
    "back": "Réponse 2"
  }
]
```

### Comment Importer :
1. Cliquez sur le bouton **"Ajouter"** sur le tableau de bord.
2. Sélectionnez l'onglet **"Import JSON"**.
3. Collez votre code JSON (comme l'exemple ci-dessus).
4. Cliquez sur **"Fusionner"**.

---

## 🚀 Déploiement sur GitHub Pages

Pour héberger cette application gratuitement sur GitHub Pages, suivez ces étapes :

### 1. Préparation du Projet
Modifiez votre fichier `vite.config.ts` pour inclure le nom de votre dépôt :
```typescript
export default defineConfig({
  base: '/NOM_DE_VOTRE_REPO/', // Remplacez par le nom de votre projet GitHub
  plugins: [react()],
})
```

### 2. Installation de l'utilitaire de déploiement
```bash
npm install -D gh-pages
```

### 3. Ajout des scripts dans `package.json`
Ajoutez ces lignes dans la section `"scripts"` :
```json
"predeploy": "npm run build",
"deploy": "gh-pages -d dist"
```

### 4. Déploiement
Exécutez la commande suivante :
```bash
npm run deploy
```

---

## 🛠️ Développement Local

```bash
# Installation des dépendances
npm install

# Lancer le serveur de développement
npm run dev

# Construire pour la production
npm run build
```
