import { IO, pure, suspendre, map, flatMap } from "./libs/io.js";

/**
 * ============================================================================
 * PARTIE 1 : Lancers de dés synchrones avec la monade IO<A>
 * ============================================================================
 *
 * Dans cette première partie, vous allez manipuler `Math.random()` de manière
 * purement fonctionnelle grâce à la monade `IO<A>` (définie dans `src/libs/io.ts`).
 */

/**
 * Exercice 1.1 : Lancer un dé à `faces` faces (de 1 à `faces` inclusivement).
 *
 * Indice : Utilisez `suspendre(() => ...)` pour encapsuler l'appel impur à `Math.random()`.
 * Indice : `Math.floor(Math.random() * faces) + 1` génère un entier entre 1 et `faces`.
 */
export function lancerDe(faces: number): IO<number> {
  // TODO
  throw new Error("À implémenter : Exercice 1.1 (lancerDe)");
}

/**
 * Exercice 1.2 : Lancer un dé avec un modificateur (ex: 1d20 + 5).
 *
 * Utilisez `lancerDe(faces)` et transformez son résultat futur avec `map`
 * pour y ajouter `modificateur`.
 */
export function lancerAvecModificateur(faces: number, modificateur: number): IO<number> {
  // TODO
  throw new Error("À implémenter : Exercice 1.2 (lancerAvecModificateur)");
}

/**
 * Exercice 1.3 : Lancer une paire de dés et calculer leur somme (ex: 2d6).
 *
 * Utilisez `flatMap` (et `map`) pour :
 * 1. Lancer un premier dé à `faces` faces
 * 2. Lancer un second dé à `faces` faces
 * 3. Retourner un objet contenant le détail des deux dés et leur somme :
 *    `{ de1, de2, total: de1 + de2 }`
 */
export interface ResultatPaire {
  de1: number;
  de2: number;
  total: number;
}

export function lancerPaire(faces: number): IO<ResultatPaire> {
  // TODO
  throw new Error("À implémenter : Exercice 1.3 (lancerPaire)");
}

/**
 * Exercice 1.4 : Combiner une liste d'actions IO en une seule action retournant
 * la liste des résultats (`sequenceIO`), puis l'utiliser pour lancer `n` dés.
 *
 * Étape A : Implémentez `sequenceIO<A>(actions: IO<A>[]): IO<A[]>`.
 * - Si la liste `actions` est vide, retournez `pure([])`.
 * - Sinon, exécutez chaque action dans l'ordre (avec `flatMap`, `map`, `reduce`)
 *   et accumulez leurs résultats dans un tableau.
 * - Voir la présentation du cours si vous avez besoin d'aide.
 *
 * Étape B : Implémentez `lancerPlusieurs(nbDes: number, faces: number): IO<number[]>`
 * en créant un tableau de `nbDes` actions `lancerDe(faces)` et en les combinant avec `sequenceIO`.
 * Vous pouvez utiliser Array(#).fill(#) pour la création du tableau.
 */
export function sequenceIO<A>(actions: IO<A>[]): IO<A[]> {
  // TODO
  throw new Error("À implémenter : Exercice 1.4a (sequenceIO)");
}

export function lancerPlusieurs(nbDes: number, faces: number): IO<number[]> {
  // TODO
  throw new Error("À implémenter : Exercice 1.4b (lancerPlusieurs)");
}

/**
 * Exercice 1.5 : Le dé explosif
 *
 * Dans plusieurs jeux, lorsqu'un dé obtient sa valeur maximale (c.-à-d. `resultat === faces`),
 * le dé « explose » : on le relance immédiatement et on additionne le nouveau résultat au total.
 * Si le nouveau lancer obtient encore `faces`, il explose à nouveau.
 *
 * Implémentez `lancerDeExplosif(faces: number): IO<number>` avec `flatMap` et `pure` :
 * - Lancez un dé à `faces` faces.
 * - Si le résultat est inférieur à `faces`, terminez en retournant ce résultat avec `pure(resultat)`.
 * - Si le résultat est égal à `faces`, relancez récursivement `lancerDeExplosif(faces)`
 *   et ajoutez `faces` au résultat obtenu (avec `map`).
 */
export function lancerDeExplosif(faces: number): IO<number> {
  // TODO
  throw new Error("À implémenter : Exercice 1.5 (lancerDeExplosif)");
}
