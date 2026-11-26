import { afterEach, describe, expect, test, vi } from "vitest";
import { pure, run, suspendre } from "../src/libs/io.js";
import {
  lancerAvecModificateur,
  lancerDe,
  lancerDeExplosif,
  lancerPaire,
  lancerPlusieurs,
  sequenceIO,
} from "../src/dice-io.js";

describe("Partie 1 — Lancers de dés synchrones avec IO<A>", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe("Exercice 1.1 : lancerDe", () => {
    test("ne déclenche pas Math.random() tant que run() n'est pas appelé (pureté / suspension)", () => {
      const spy = vi.spyOn(Math, "random").mockReturnValue(0.5);

      const action = lancerDe(6);
      expect(spy).not.toHaveBeenCalled();

      const resultat = run(action);
      expect(spy).toHaveBeenCalledTimes(1);
      expect(resultat).toBe(4); // Math.floor(0.5 * 6) + 1 = 4
    });

    test("retourne une valeur entre 1 et faces inclusivement selon Math.random()", () => {
      const spy = vi
        .spyOn(Math, "random")
        .mockReturnValueOnce(0.0) // minimum -> 1
        .mockReturnValueOnce(0.9999); // maximum -> 20

      const d20 = lancerDe(20);
      expect(run(d20)).toBe(1);
      expect(run(d20)).toBe(20);
      expect(spy).toHaveBeenCalledTimes(2);
    });
  });

  describe("Exercice 1.2 : lancerAvecModificateur", () => {
    test("ajoute le modificateur au résultat du dé sans exécuter l'effet immédiatement", () => {
      const spy = vi.spyOn(Math, "random").mockReturnValue(0.5); // sur d20: Math.floor(0.5 * 20) + 1 = 11

      const action = lancerAvecModificateur(20, 5);
      expect(spy).not.toHaveBeenCalled();

      expect(run(action)).toBe(16);
      expect(spy).toHaveBeenCalledTimes(1);
    });

    test("fonctionne aussi avec un modificateur négatif", () => {
      vi.spyOn(Math, "random").mockReturnValue(0.0); // sur d8 -> 1

      const action = lancerAvecModificateur(8, -2);
      expect(run(action)).toBe(-1);
    });
  });

  describe("Exercice 1.3 : lancerPaire", () => {
    test("lance deux dés indépendants dans l'ordre et retourne { de1, de2, total }", () => {
      const spy = vi
        .spyOn(Math, "random")
        .mockReturnValueOnce(0.2) // sur d6 -> Math.floor(1.2) + 1 = 2
        .mockReturnValueOnce(0.85); // sur d6 -> Math.floor(5.1) + 1 = 6

      const action = lancerPaire(6);
      expect(spy).not.toHaveBeenCalled();

      const resultat = run(action);
      expect(spy).toHaveBeenCalledTimes(2);
      expect(resultat).toEqual({
        de1: 2,
        de2: 6,
        total: 8,
      });
    });
  });

  describe("Exercice 1.4 : sequenceIO et lancerPlusieurs", () => {
    test("sequenceIO retourne pure([]) pour une liste vide", () => {
      const action = sequenceIO([]);
      expect(run(action)).toEqual([]);
    });

    test("sequenceIO exécute les actions dans l'ordre seulement à l'appel de run()", () => {
      const trace: string[] = [];
      const a1 = suspendre(() => {
        trace.push("un");
        return 10;
      });
      const a2 = suspendre(() => {
        trace.push("deux");
        return 20;
      });
      const a3 = pure(30);

      const combinee = sequenceIO([a1, a2, a3]);
      expect(trace).toEqual([]);

      const resultats = run(combinee);
      expect(trace).toEqual(["un", "deux"]);
      expect(resultats).toEqual([10, 20, 30]);
    });

    test("lancerPlusieurs lance nbDes dés à faces faces", () => {
      const spy = vi
        .spyOn(Math, "random")
        .mockReturnValueOnce(0.0) // 1
        .mockReturnValueOnce(0.5) // 4
        .mockReturnValueOnce(0.99); // 6

      const action = lancerPlusieurs(3, 6);
      expect(spy).not.toHaveBeenCalled();

      expect(run(action)).toEqual([1, 4, 6]);
      expect(spy).toHaveBeenCalledTimes(3);
    });
  });

  describe("Exercice 1.5 : lancerDeExplosif", () => {
    test("s'arrête au premier lancer si le résultat est inférieur à faces", () => {
      const spy = vi.spyOn(Math, "random").mockReturnValueOnce(0.5); // sur d6 -> 4

      const action = lancerDeExplosif(6);
      expect(spy).not.toHaveBeenCalled();

      expect(run(action)).toBe(4);
      expect(spy).toHaveBeenCalledTimes(1);
    });

    test("relance et additionne tant que le dé obtient sa valeur maximale (explosion en chaîne)", () => {
      const spy = vi
        .spyOn(Math, "random")
        .mockReturnValueOnce(0.99) // 6 -> explose !
        .mockReturnValueOnce(0.99) // 6 -> explose encore !
        .mockReturnValueOnce(0.4); // 3 -> s'arrête (total = 6 + 6 + 3 = 15)

      const action = lancerDeExplosif(6);
      expect(spy).not.toHaveBeenCalled();

      expect(run(action)).toBe(15);
      expect(spy).toHaveBeenCalledTimes(3);
    });
  });
});
