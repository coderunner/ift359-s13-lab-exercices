import { Task, pure, suspendre, map, flatMap } from "./libs/task.js";

/**
 * ============================================================================
 * PARTIE 2 : Lancers de dés 3D asynchrones avec la monade Task<A>
 * ============================================================================
 *
 * Dans cette seconde partie, le lancer d'un dé n'est plus une opération instantanée.
 * Elle est confiée à un moteur graphique et physique 3D (`@3d-dice/dice-box`), qui
 * projette les dés en 3D et attend qu'ils s'immobilisent avant de
 * résoudre une `Promise` avec les valeurs obtenues.
 *
 * Pour garder notre code purement fonctionnel et composable malgré l'asynchronisme,
 * nous utilisons la monade `Task<A>` (`() => Promise<A>`, définie dans `src/libs/task.ts`).
 */

/**
 * Résultat d'un dé 3D individuel retourné par la librairie `@3d-dice/dice-box`.
 */
export interface De3DResultat {
  /** Nombre de faces du dé (ex: 6, 8, 20) */
  sides: number;
  /** Type de dé (ex: "d6", "d8", "d20") */
  dieType: string;
  /** Valeur obtenue une fois le dé 3D immobilisé */
  value: number;
}

/**
 * Interface minimale représentant le lanceur de dés 3D (`DiceBox`).
 */
export interface LanceurDe3D {
  /**
   * Lance un ou plusieurs dés 3D selon la notation standard (ex: "1d20", "2d6", "4d6")
   * et retourne une Promise qui se résout lorsque l'animation 3D est terminée.
   */
  roll(notation: string): Promise<De3DResultat[]>;
}

/**
 * Exercice 2.1 : Encapsuler le lancer 3D dans une `Task<number[]>`.
 *
 * La méthode `box.roll(notation)` démarre immédiatement l'animation 3D et retourne
 * une `Promise<De3DResultat[]>`.
 *
 * Utilisez `suspendre` et `map` pour :
 * 1. Suspendre l'appel `box.roll(notation)` afin qu'il ne s'exécute que lors d'un `run`.
 * 2. Transformer le tableau de `De3DResultat` en un simple tableau de nombres (`number[]`)
 *    contenant uniquement la propriété `.value` de chaque dé (ex: `[4, 2]`).
 */
export function lancerNotation3D(box: LanceurDe3D, notation: string): Task<number[]> {
  // TODO
  throw new Error("À implémenter : Exercice 2.1 (lancerNotation3D)");
}

/**
 * Exercice 2.2 : Lancer des dés 3D et calculer leur somme totale.
 *
 * Utilisez `lancerNotation3D(box, notation)` et `map` pour additionner
 * toutes les valeurs obtenues lors du lancer (ex: pour "3d6" donnant `[3, 5, 2]`, retourne `10`).
 */
export function lancerSomme3D(box: LanceurDe3D, notation: string): Task<number> {
  // TODO
  throw new Error("À implémenter : Exercice 2.2 (lancerSomme3D)");
}

/**
 * Exercice 2.3 : Lancer deux dés garder le plus élevé.
 *
 * Utilisez `lancerNotation3D` et `map` pour lancer `"2d" + faces` et retourner
 * un objet `{ des: [d1, d2], retenu: Math.max(d1, d2) }`.
 */
export interface ResultatAvantage {
  des: [number, number];
  retenu: number;
}

export function lancerAvantage3D(box: LanceurDe3D, faces: number): Task<ResultatAvantage> {
  // TODO
  throw new Error("À implémenter : Exercice 2.3 (lancerAvantage3D)");
}

/**
 * Exercice 2.4 : Séquencement de tâches 3D (`sequenceTask`).
 *
 * Dans certains jeux, pour générer une caractéristique de personnage,
 * la méthode classique « 4d6 drop lowest » consiste à :
 * - Lancer 4 dés à 6 faces (`"4d6"`)
 * - Éliminer le dé le plus faible
 * - Additionner les 3 autres dés
 *
 * Étape A : Implémentez `sequenceTask<A>(taches: Task<A>[]): Task<A[]>`.
 * Attention : Les tâches doivent s'exécuter SÉQUENTIELLEMENT (l'une après l'autre avec `flatMap`).
 *
 * Étape B : Implémentez `lancerCaracteristique3D(box: LanceurDe3D): Task<number>`
 * qui lance `"4d6"` avec `lancerNotation3D` et retourne la somme des 3 meilleurs dés.
 *
 * Étape C : Implémentez `genererPersonnage3D(box: LanceurDe3D): Task<number[]>`
 * qui utilise `sequenceTask` et `lancerCaracteristique3D` pour générer les 6 caractéristiques
 * d'un personnage l'une après l'autre sur la table 3D.
 */
export function sequenceTask<A>(taches: Task<A>[]): Task<A[]> {
  // TODO
  throw new Error("À implémenter : Exercice 2.4a (sequenceTask)");
}

export function lancerCaracteristique3D(box: LanceurDe3D): Task<number> {
  // TODO
  throw new Error("À implémenter : Exercice 2.4b (lancerCaracteristique3D)");
}

export function genererPersonnage3D(box: LanceurDe3D): Task<number[]> {
  // TODO
  throw new Error("À implémenter : Exercice 2.4c (genererPersonnage3D)");
}
