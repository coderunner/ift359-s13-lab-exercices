# Laboratoire Semaine 13 — Monades `IO` et `Task` (Lancers de dés & Dés 3D)

## Prérequis et installation

Assurez-vous que les dépendances sont installées :

```bash
npm install
```

## Commandes utiles pendant le laboratoire

| Commande             | Description                                                                             |
| :------------------- | :-------------------------------------------------------------------------------------- |
| `npm run test:watch` | Lance les tests unitaires Vitest en mode interactif (se relancent à chaque sauvegarde). |
| `npm run test`       | Exécute toute la suite de tests une seule fois.                                         |
| `npm run web`        | Démarre le serveur web Vite pour visualiser et tester vos lancers de dés **en 3D** !    |
| `npm run build`      | Vérifie le typage TypeScript de l'ensemble du projet.                                   |

---

## Partie 1 — Lancers de dés synchrones avec `IO<A>`

Ouvrez le fichier [`src/dice-io.ts`](src/dice-io.ts) et lancez `npm run test:watch io` dans un terminal.

---

## Partie 2 — Lancers de dés 3D asynchrones avec `Task<A>`

Ouvrez le fichier [`src/dice-task.ts`](src/dice-task.ts). Vous pouvez à la fois vérifier votre logique avec `npm run test:watch task` et voir les dés rouler en 3D dans votre navigateur avec `npm run web` !
