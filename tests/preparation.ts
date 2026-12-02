import { rmSync } from "node:fs";
import { resolve } from "node:path";

/** Repart d'un dossier de constructions de test vide à chaque lancement. */
export default function () {
  rmSync(resolve(import.meta.dirname, "../.cache-tests"), { recursive: true, force: true });
}
