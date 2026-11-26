/**
 * Fichier de déclaration de types TypeScript (`.d.ts`) pour `@3d-dice/dice-box`.
 *
 * La librairie `@3d-dice/dice-box` est écrite en JavaScript pur et ne fournit pas
 * ses propres fichiers de typage TypeScript. Ce fichier décrit à TypeScript
 * la signature minimale de `DiceBox` utilisée dans le projet.
 */
declare module "@3d-dice/dice-box" {
  import { De3DResultat, LanceurDe3D } from "../dice-task.js";

  export default class DiceBox implements LanceurDe3D {
    /**
     * Crée une table de dés 3D dans le conteneur CSS indiqué (ex: `{ container: "#dice-box" }`).
     */
    constructor(config: { container: string });

    /** Initialise le moteur 3D WebGL et la physique (à attendre avant de lancer). */
    init(): Promise<this>;

    /** Lance les dés 3D selon la notation (ex: "1d20", "2d6") et résout les résultats. */
    roll(notation: string): Promise<De3DResultat[]>;
  }
}
