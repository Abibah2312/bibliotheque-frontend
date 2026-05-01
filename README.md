# 📚 BiblioTech — Application de Gestion de Bibliothèque

> Application frontend complète pour la gestion d'emprunts de livres.  
> Stack : **React + TypeScript + Tailwind CSS**

---

## 🌐 Liens

| Ressource | Lien |
|-----------|------|
| 🚀 Déploiement Vercel | `https://votre-projet.vercel.app` |
| 💻 Dépôt GitHub | `https://github.com/votre-username/bibliotheque-app` |

---

## 📁 Structure du projet

```
src/
├── components/
│   ├── auth/
│   │   └── AuthLayout.tsx        # Layout split-screen auth
│   ├── layout/
│   │   ├── Navbar.tsx            # Navbar landing page
│   │   ├── Sidebar.tsx           # Sidebar dashboard
│   │   └── DashboardLayout.tsx   # Layout dashboard avec topbar
│   └── ui/
│       ├── Button.tsx            # Bouton réutilisable (variants)
│       ├── Input.tsx             # Input réutilisable
│       └── Cards.tsx             # StatCard, Card, Badge
├── data/
│   └── mockData.ts               # Données fictives (livres, emprunts)
├── hooks/
│   └── useAuth.tsx               # Context + hook d'authentification
├── pages/
│   ├── LandingPage.tsx           # Page d'accueil
│   ├── LoginPage.tsx             # Connexion
│   ├── RegisterPage.tsx          # Inscription
│   ├── ForgotPasswordPage.tsx    # Réinitialisation mot de passe
│   ├── DashboardPage.tsx         # Vue d'ensemble (charts)
│   ├── BorrowsPage.tsx           # Emprunts en cours
│   ├── HistoryPage.tsx           # Historique
│   ├── CataloguePage.tsx         # Catalogue des livres
│   ├── ProfilePage.tsx           # Mon profil
│   └── SettingsPage.tsx          # Paramètres
├── types/
│   └── index.ts                  # Types TypeScript
├── App.tsx                       # Routeur principal
├── main.tsx                      # Point d'entrée
└── index.css                     # Styles globaux Tailwind
```

---

## 🎨 Charte graphique

| Élément | Valeur |
|---------|--------|
| Couleur primaire | `#2d6b2d` (Vert forêt) |
| Couleur accent | `#f59e0b` (Ambre doré) |
| Fond | `#faf6f0` (Crème) |
| Police titres | Playfair Display (serif) |
| Police corps | DM Sans (sans-serif) |

---

## 🚀 Installation locale

```bash
# 1. Cloner le dépôt
git clone https://github.com/votre-username/bibliotheque-app.git
cd bibliotheque-app

# 2. Installer les dépendances
npm install

# 3. Lancer en développement
npm run dev

# 4. Build de production
npm run build
```

**Connexion démo :** n'importe quel email + mot de passe ≥ 6 caractères

---

## 🌿 GitFlow — Guide de collaboration

### Branches principales

```
main          # Production stable
develop       # Intégration des features
```

### Branches de travail

```
feature/landing-page      # Nouvelle fonctionnalité
feature/auth-pages        # Page d'authentification
feature/dashboard         # Tableau de bord
fix/login-validation      # Correction de bug
hotfix/security-patch     # Correctif urgent
```

### Workflow complet

```bash
# 1. Mettre à jour develop
git checkout develop
git pull origin develop

# 2. Créer une branche feature
git checkout -b feature/nom-de-la-feature

# 3. Travailler + committer
git add .
git commit -m "feat: ajouter composant BookCard avec props"

# 4. Pousser la branche
git push origin feature/nom-de-la-feature

# 5. Créer une Pull Request vers develop sur GitHub
# 6. Code review par un coéquipier
# 7. Merge après approbation

# 8. Merge develop → main pour déploiement
git checkout main
git merge develop
git push origin main
```

### Convention de commits

```
feat:     Nouvelle fonctionnalité
fix:      Correction de bug
style:    Changement de style/CSS
refactor: Refactoring sans changement fonctionnel
docs:     Documentation
chore:    Maintenance (deps, config)
```

---

## ☁️ Déploiement

### Vercel (recommandé)

```bash
npm install -g vercel
vercel login
vercel --prod
```

### Netlify

```bash
npm run build
# Glisser le dossier dist/ sur netlify.com/drop
```

### GitHub Pages

```bash
# Ajouter dans vite.config.ts : base: '/nom-repo/'
npm run build
# Pousser dist/ sur la branche gh-pages
```

---

## ✅ Checklist des exigences

- [x] Landing Page avec design personnalisé
- [x] Page Login (maquette adaptée thème bibliothèque)
- [x] Page Inscription avec validation
- [x] Page Réinitialisation mot de passe
- [x] Dashboard avec stats (StatCards)
- [x] Graphique linéaire (emprunts/retours)
- [x] Graphique barres (activité mensuelle)
- [x] Graphique donut (genres préférés)
- [x] Liste des emprunts en cours
- [x] Historique des emprunts
- [x] Catalogue avec recherche et filtres
- [x] Profil utilisateur
- [x] Paramètres
- [x] Composants réutilisables (Button, Input, Card, Badge, StatCard)
- [x] Props & State utilisés
- [x] React Router DOM (routing entre pages)
- [x] Interface responsive (mobile/tablette/desktop)
- [x] TypeScript strict
- [x] Code organisé et structuré
- [x] Authentification protégée (routes privées)
