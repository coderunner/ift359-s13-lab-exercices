// CODE 1

import { flatMap, IO, run, suspendre } from "./libs/io.js";
import * as Result from "./libs/result.js";
import * as Task from "./libs/task.js";

const action: IO<number> = flatMap(
  suspendre(() => {
    console.log("A");
    return 10;
  }),
  (n) =>
    suspendre(() => {
      console.log("B");
      return n * 2;
    }),
);
console.log("C");
const res = run(action);
console.log(res);

// CODE 2
export function essayerAsync<E, A>(tache: Task.Task<A>, surErreur: (err: unknown) => E) {
  return Task.suspendre(() =>
    tache()
      .then((valeur) => Result.value<A, E>(valeur))
      .catch((raison) => Result.error<E, A>(surErreur(raison))),
  );
}
