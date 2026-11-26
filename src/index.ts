import { run } from "./libs/io.js";
import {
  lancerAvecModificateur,
  lancerDe,
  lancerDeExplosif,
  lancerPaire,
  lancerPlusieurs,
} from "./dice-io.js";

console.log("=== Démonstration CLI : Partie 1 (Monade IO) ===");
console.log("Lancer 1d6 :", run(lancerDe(6)));
console.log("Lancer 1d20 + 5 :", run(lancerAvecModificateur(20, 5)));
console.log("Lancer paire 2d6 :", run(lancerPaire(6)));
console.log("Lancer 4d6 :", run(lancerPlusieurs(4, 6)));
console.log("Lancer dé explosif 1d6 :", run(lancerDeExplosif(6)));
