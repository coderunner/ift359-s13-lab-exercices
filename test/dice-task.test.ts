import { describe, expect, test, vi } from "vitest";
import { pure, run, suspendre } from "../src/libs/task.js";
import {
  De3DResultat,
  genererPersonnage3D,
  lancerAvantage3D,
  lancerCaracteristique3D,
  lancerNotation3D,
  lancerSomme3D,
  LanceurDe3D,
  sequenceTask,
} from "../src/dice-task.js";

/**
 * Crée un faux lanceur de dés 3D (mock) qui retourne dans l'ordre les séquences
 * de résultats passées en paramètre.
 */
function creerFauxLanceur3D(reponses: number[][]): {
  box: LanceurDe3D;
  rollSpy: ReturnType<typeof vi.fn>;
} {
  let index = 0;
  const rollSpy = vi.fn(async (notation: string): Promise<De3DResultat[]> => {
    const match = notation.match(/(\d+)d(\d+)/i);
    const sides = match ? Number(match[2]) : 6;
    const valeurs = reponses[index++] ?? [1];
    return valeurs.map((value) => ({
      sides,
      dieType: `d${sides}`,
      value,
    }));
  });

  return {
    box: { roll: rollSpy },
    rollSpy,
  };
}

describe("Partie 2 — Lancers de dés 3D asynchrones avec Task<A>", () => {
  describe("Exercice 2.1 : lancerNotation3D", () => {
    test("ne déclenche pas box.roll() tant que run() n'est pas appelé", async () => {
      const { box, rollSpy } = creerFauxLanceur3D([[14, 7]]);

      const tache = lancerNotation3D(box, "2d20");
      expect(rollSpy).not.toHaveBeenCalled();

      const valeurs = await run(tache);
      expect(rollSpy).toHaveBeenCalledTimes(1);
      expect(rollSpy).toHaveBeenCalledWith("2d20");
      expect(valeurs).toEqual([14, 7]);
    });
  });

  describe("Exercice 2.2 : lancerSomme3D", () => {
    test("calcule la somme des dés 3D lancés sans déclencher l'effet à la construction", async () => {
      const { box, rollSpy } = creerFauxLanceur3D([[3, 5, 6]]);

      const tache = lancerSomme3D(box, "3d6");
      expect(rollSpy).not.toHaveBeenCalled();

      const somme = await run(tache);
      expect(rollSpy).toHaveBeenCalledWith("3d6");
      expect(somme).toBe(14);
    });
  });

  describe("Exercice 2.3 : lancerAvantage3D", () => {
    test("lance 2d{faces} et retient le meilleur des deux dés", async () => {
      const { box, rollSpy } = creerFauxLanceur3D([[8, 17]]);

      const tache = lancerAvantage3D(box, 20);
      expect(rollSpy).not.toHaveBeenCalled();

      const resultat = await run(tache);
      expect(rollSpy).toHaveBeenCalledWith("2d20");
      expect(resultat).toEqual({
        des: [8, 17],
        retenu: 17,
      });
    });
  });

  describe("Exercice 2.4 : sequenceTask, lancerCaracteristique3D et genererPersonnage3D", () => {
    test("sequenceTask retourne pure([]) pour une liste vide", async () => {
      const resultat = await run(sequenceTask([]));
      expect(resultat).toEqual([]);
    });

    test("sequenceTask exécute les tâches strictement l'une après l'autre (séquentiellement)", async () => {
      const evenements: string[] = [];

      const t1 = suspendre(async () => {
        evenements.push("debut-1");
        await new Promise((r) => setTimeout(r, 15));
        evenements.push("fin-1");
        return "A";
      });

      const t2 = suspendre(async () => {
        evenements.push("debut-2");
        await new Promise((r) => setTimeout(r, 5));
        evenements.push("fin-2");
        return "B";
      });

      const t3 = pure("C");

      const combinee = sequenceTask([t1, t2, t3]);
      expect(evenements).toEqual([]);

      const resultats = await run(combinee);
      expect(resultats).toEqual(["A", "B", "C"]);
      // Si t1 et t2 étaient lancées en parallèle, "debut-2" arriverait avant "fin-1"
      expect(evenements).toEqual(["debut-1", "fin-1", "debut-2", "fin-2"]);
    });

    test("lancerCaracteristique3D lance 4d6 et additionne les 3 meilleurs dés (drop lowest)", async () => {
      const { box, rollSpy } = creerFauxLanceur3D([[6, 2, 5, 4]]); // 6 + 5 + 4 = 15 (le 2 est écarté)

      const tache = lancerCaracteristique3D(box);
      expect(rollSpy).not.toHaveBeenCalled();

      const score = await run(tache);
      expect(rollSpy).toHaveBeenCalledWith("4d6");
      expect(score).toBe(15);
    });

    test("genererPersonnage3D génère 6 caractéristiques séquentiellement avec 4d6", async () => {
      const { box, rollSpy } = creerFauxLanceur3D([
        [6, 6, 6, 1], // 18
        [5, 4, 3, 2], // 12
        [4, 4, 4, 4], // 12
        [6, 5, 4, 1], // 15
        [3, 3, 2, 1], // 8
        [6, 5, 5, 3], // 16
      ]);

      const tache = genererPersonnage3D(box);
      expect(rollSpy).not.toHaveBeenCalled();

      const stats = await run(tache);
      expect(rollSpy).toHaveBeenCalledTimes(6);
      expect(stats).toEqual([18, 12, 12, 15, 8, 16]);
    });
  });
});
