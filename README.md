# SkinPredict - Application d'Analyse Dermatologique Personnalisée

Une application web moderne et responsive qui recommande des produits cosmétiques selon l'état de la peau de l'utilisateur.

## 🎯 Fonctionnalités

- **Single Page Application (SPA)** - Navigation fluide sans rechargement
- **100% Statique** - Aucun backend requis, fonctionne entièrement côté client
- **Responsive Mobile-First** - Interface optimisée pour iPhone, Android et PC
- **Analyse Personnalisée** - Recommandations basées sur un questionnaire détaillé
- **Animations Fluides** - Transitions et micro-interactions avec Framer Motion
- **Design Premium** - Interface inspirée des sites dermatologiques haut de gamme

## 🛠 Technologies Utilisées

- **React 18** - Framework UI moderne
- **Vite** - Build tool ultra-rapide
- **TailwindCSS** - Framework CSS utility-first
- **Framer Motion** - Animations et transitions fluides
- **Google Fonts** - Typographie élégante (Playfair Display + Inter)

## 📁 Structure du Projet

```
src/
├── components/          # Composants réutilisables
│   ├── Navbar.jsx      # Barre de navigation
│   ├── Hero.jsx        # Section hero
│   ├── HowItWorks.jsx  # Explication du processus
│   ├── Features.jsx    # Avantages du produit
│   ├── Testimonials.jsx # Témoignages clients
│   ├── Footer.jsx      # Pied de page
│   ├── AnalysisForm.jsx # Formulaire d'analyse
│   └── ResultPage.jsx  # Page de résultats
├── pages/              # Pages principales
│   └── Landing.jsx     # Page d'accueil
├── data/               # Données statiques
│   └── products.js     # Base de données produits
├── recommendationEngine.js  # Logique de recommandation
├── App.jsx            # Composant principal
├── main.jsx           # Point d'entrée
└── index.css          # Styles globaux
```

## 🚀 Installation et Lancement

### Prérequis
- Node.js 16+ installé
- npm ou yarn

### Instructions

1. **Installer les dépendances**
   ```bash
   npm install
   ```

2. **Lancer le serveur de développement**
   ```bash
   npm run dev
   ```

3. **Ouvrir dans le navigateur**
   
   L'application sera accessible sur `http://localhost:5173`

4. **Build pour la production**
   ```bash
   npm run build
   ```
   Les fichiers optimisés seront générés dans le dossier `dist/`

## 📱 Fonctionnement de l'Application

### 1. Landing Page
- Hero section avec appel à l'action
- Explication du processus en 3 étapes
- Mise en avant des avantages
- Témoignages clients
- Footer avec liens et contacts

### 2. Formulaire d'Analyse (3 étapes)

**Étape 1 : Type de peau**
- Sèche
- Grasse
- Mixte
- Sensible

**Étape 2 : Préoccupations cutanées**
- Acné (oui/non)
- Rougeurs (oui/non)
- Taches pigmentaires (oui/non)
- Rides (oui/non)

**Étape 3 : Sensibilité au soleil**
- Faible
- Moyenne
- Élevée

### 3. Page Résultat
- Produit recommandé avec image
- Description détaillée
- Raisons de la recommandation
- Bénéfices clés
- Option pour refaire l'analyse

## 🧠 Logique de Recommandation

Le moteur de recommandation (`recommendationEngine.js`) analyse le profil de l'utilisateur selon un système de priorités :

1. **Acné sur peau grasse** → PureBalance Clarifying Serum
2. **Rides + taches** → AgeReverse Complex
3. **Taches seules** → BrightEven Tone Corrector
4. **Rides seules** → AgeReverse Complex
5. **Peau sensible/rougeurs** → CalmPlex Sensitive Relief
6. **Peau sèche + rougeurs** → HydraCalm Soothing Cream
7. **Peau sèche** → HydraCalm Soothing Cream
8. **Peau grasse sans acné** → MattePure Oil Control
9. **Par défaut** → Daily Skin Protector SPF 50

## 🎨 Personnalisation des Couleurs

Les couleurs sont définies dans `tailwind.config.js` :

- **Beige** : Tons chauds et naturels (50-500)
- **Sage** : Vert doux pour les accents (50-500)

Pour modifier les couleurs, éditez le fichier de configuration Tailwind.

## 🌐 Déploiement

### Netlify
```bash
npm run build
# Drag & drop le dossier dist/ sur Netlify
```

### Vercel
```bash
npm run build
# Connectez votre repo GitHub et Vercel détectera automatiquement Vite
```

## 📝 Notes Importantes

- **Aucune authentification** - Application publique
- **Pas de backend** - Toute la logique est côté client
- **Données statiques** - Les produits sont définis dans `src/data/products.js`
- **Projet de démonstration** - Les produits et témoignages sont fictifs
- **Images** - Utilise Unsplash pour les images placeholder

## 🔧 Modification des Produits

Pour ajouter ou modifier des produits, éditez `src/data/products.js` :

```javascript
{
  id: 8,
  name: "Nouveau Produit",
  category: "Catégorie",
  description: "Description du produit",
  benefits: ["Bénéfice 1", "Bénéfice 2", "Bénéfice 3"],
  skinTypes: ["seche", "mixte"],
  concerns: ["acne"],
  image: "URL_de_l_image"
}
```

Puis adaptez la logique dans `recommendationEngine.js` si nécessaire.

## 🐛 Résolution de Problèmes

### L'application ne se lance pas
```bash
# Supprimez node_modules et réinstallez
rm -rf node_modules package-lock.json
npm install
```

### Les animations ne fonctionnent pas
Vérifiez que Framer Motion est bien installé :
```bash
npm install framer-motion
```

### Les images ne s'affichent pas
Les images proviennent d'Unsplash. Vérifiez votre connexion internet.

## 📄 Licence

Ce projet est une démonstration à usage éducatif. Libre d'utilisation et de modification.

## 👨‍💻 Auteur

Développé avec React + Vite + TailwindCSS + Framer Motion

---

**Pour toute question ou suggestion, n'hésitez pas à ouvrir une issue !** 🚀
