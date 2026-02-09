# Mutuelle Néhémie - Frontend

## 🚀 Description

Frontend Next.js pour l'application de gestion de la Mutuelle Néhémie. Interface moderne et responsive avec support bilingue (français/anglais).

## 📋 Fonctionnalités

- **Authentification** : Connexion, inscription, gestion de session JWT
- **Dashboard** : Statistiques en temps réel
- **Gestion des membres** : Liste, détails, paiements
- **Exercices et Sessions** : Suivi des opérations financières
- **Épargnes et Emprunts** : Consultation et gestion
- **Aides sociales** : Demandes et suivi
- **Renflouements** : Consultation des dettes
- **Thème sombre** : Interface moderne dark mode

## 🛠️ Technologies

- **Next.js 14** (App Router)
- **TypeScript**
- **TailwindCSS**
- **Zustand** (State Management)
- **React Hook Form + Zod** (Formulaires)
- **Axios** (HTTP Client)
- **Lucide React** (Icons)
- **Recharts** (Charts)

## 🚀 Démarrage

### Installation des dépendances

```bash
npm install
```

### Configuration

Créer un fichier `.env.local` :

```env
NEXT_PUBLIC_API_URL=http://localhost:8080
```

### Démarrage en développement

```bash
npm run dev
```

L'application sera disponible sur http://localhost:3000

### Build production

```bash
npm run build
npm start
```

## 📂 Structure du projet

```
src/
├── app/                    # App Router pages
│   ├── auth/               # Pages d'authentification
│   │   ├── login/
│   │   └── register/
│   ├── dashboard/          # Pages du tableau de bord
│   │   ├── members/
│   │   ├── exercises/
│   │   ├── savings/
│   │   ├── borrowings/
│   │   ├── helps/
│   │   └── renflouements/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/             # Composants réutilisables
│   ├── ui/                 # Composants UI de base
│   └── providers.tsx
├── services/               # Services API
│   ├── api.ts
│   ├── authService.ts
│   └── mutuelleService.ts
├── stores/                 # State management
│   └── authStore.ts
├── hooks/                  # Custom hooks
├── lib/                    # Utilitaires
└── types/                  # Types TypeScript
```

## 🎨 Design System

L'application utilise un design system personnalisé avec :

- **Couleurs primaires** : Bleu (#3b82f6)
- **Couleurs accent** : Or/Ambre (#f59e0b)
- **Thème sombre** par défaut
- **Glassmorphism** pour les cartes
- **Animations fluides**

## 🌐 Internationalisation

Le frontend supporte le français (par défaut) et l'anglais.

## 🚀 Déploiement

### Vercel (recommandé)

1. Connecter le repository GitHub
2. Configurer les variables d'environnement
3. Déployer

### Variables d'environnement production

```env
NEXT_PUBLIC_API_URL=https://api.mutuelle-nehemie.com
```

## 📝 License

MIT License
