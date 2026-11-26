import DiceBox from "@3d-dice/dice-box";
import { run as runIO } from "./libs/io.js";
import { run as runTask } from "./libs/task.js";
import {
  lancerAvecModificateur,
  lancerDe,
  lancerDeExplosif,
  lancerPaire,
  lancerPlusieurs,
} from "./dice-io.js";
import {
  genererPersonnage3D,
  lancerAvantage3D,
  lancerCaracteristique3D,
  lancerNotation3D,
  lancerSomme3D,
} from "./dice-task.js";

const output = document.getElementById("output")!;
const log = (label: string, msg: string) => {
  output.textContent = `${label} → ${msg}\n` + output.textContent;
};

function onClick(id: string, label: string, fn: () => unknown) {
  document.getElementById(id)!.addEventListener("click", async () => {
    try {
      log(label, JSON.stringify(await fn()));
    } catch (e) {
      log(label, e instanceof Error ? e.message : String(e));
    }
  });
}

// Partie 1 — Boutons IO (synchrones)
onClick("btn-io-d6", "[IO] lancerDe(6)", () => runIO(lancerDe(6)));
onClick("btn-io-mod", "[IO] 1d20 + 5", () =>
  runIO(lancerAvecModificateur(20, 5)),
);
onClick("btn-io-paire", "[IO] lancerPaire(6)", () => runIO(lancerPaire(6)));
onClick("btn-io-plusieurs", "[IO] lancerPlusieurs(4, 6)", () =>
  runIO(lancerPlusieurs(4, 6)),
);
onClick("btn-io-explosif", "[IO] lancerDeExplosif(6)", () =>
  runIO(lancerDeExplosif(6)),
);

// Partie 2 — Boutons Task (asynchrones 3D)
const box = new DiceBox({ container: "#dice-box" });
await box.init();
output.textContent = "Table 3D prête ! Cliquez sur un bouton.";

onClick("btn-task-notation", '[3D] lancerNotation3D("2d6")', () =>
  runTask(lancerNotation3D(box, "2d6")),
);
onClick("btn-task-somme", '[3D] lancerSomme3D("3d8")', () =>
  runTask(lancerSomme3D(box, "3d8")),
);
onClick("btn-task-avantage", "[3D] lancerAvantage3D(20)", () =>
  runTask(lancerAvantage3D(box, 20)),
);
onClick("btn-task-carac", "[3D] lancerCaracteristique3D()", () =>
  runTask(lancerCaracteristique3D(box)),
);
onClick("btn-task-perso", "[3D] genererPersonnage3D()", () =>
  runTask(genererPersonnage3D(box)),
);
