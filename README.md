# FocusPomodoro

Application Pomodoro moderne construite avec React, Vite et Tailwind CSS.

## Site en ligne

Lien officiel: https://pomodoro.arthurp.fr

Ce lien est la référence publique du projet pour le référencement et le partage.

## Stack technique

- React 19
- Vite 7
- TypeScript
- Tailwind CSS 4
- Nginx (via Docker)

## Lancer en local

```bash
npm install
npm run dev
```

## Build de production

```bash
npm run build
npm run preview
```

## Déploiement Docker

```bash
docker compose up --build
```

## Sécurité et publication

- Les artefacts locaux sont exclus via `.gitignore` (`dist/`, `node_modules/`, fichiers `.env*`).
- Le projet est prêt pour un premier push GitHub.
