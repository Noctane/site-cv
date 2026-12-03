import { spawnSync } from "node:child_process";
import { readFileSync, rmSync } from "node:fs";
import { resolve } from "node:path";
import { parseHTML } from "linkedom";

const racine = resolve(import.meta.dirname, "..");

export type Construction = {
  reussie: boolean;
  journal: string;
  sortie: string;
  page: (chemin?: string) => Document;
  fichier: (chemin: string) => string;
};

let compteur = 0;

/** L'environnement du terminal, sans les variables que Vitest injecte (BASE_URL, MODE…) et qu'Astro reprendrait. */
function environnementPropre(): NodeJS.ProcessEnv {
  const injectees = ["BASE_URL", "MODE", "DEV", "PROD", "SSR", "NODE_ENV", "TEST"];
  return Object.fromEntries(
    Object.entries(process.env).filter(([nom]) => !injectees.includes(nom) && !nom.startsWith("VITEST")),
  );
}

/** Construit le site sur un jeu de données de test (dossier sous tests/fixtures). */
export type JeuDeTest =
  | "valide"
  | "avec-photo"
  | "presentation-sans-accroche"
  | "poste-sans-employeur"
  | "poste-date-mal-formee"
  | "domaine-sans-competences";

export function construire(jeu: JeuDeTest): Construction {
  // Un dossier par construction : les fichiers de test tournent en parallèle.
  const dossier = resolve(racine, ".cache-tests", `${jeu}-${process.pid}-${compteur++}`);
  const sortie = resolve(dossier, "dist");
  rmSync(dossier, { recursive: true, force: true });
  const resultat = spawnSync(
    resolve(racine, "node_modules/.bin/astro"),
    ["build", "--outDir", sortie],
    {
      cwd: racine,
      encoding: "utf8",
      env: {
        ...environnementPropre(),
        CONTENU: resolve(racine, "tests/fixtures", jeu),
        ASTRO_CACHE_DIR: resolve(dossier, "cache"),
        ASTRO_TELEMETRY_DISABLED: "1",
      },
    },
  );
  const fichier = (chemin: string) => readFileSync(resolve(sortie, chemin), "utf8");
  return {
    reussie: resultat.status === 0,
    journal: `${resultat.stdout}\n${resultat.stderr}`,
    sortie,
    fichier,
    page: (chemin = "index.html") => parseHTML(fichier(chemin)).document,
  };
}

/** Construit le site et échoue avec le journal d'Astro si la construction rate. */
export function construireSansErreur(jeu: JeuDeTest): Construction {
  const site = construire(jeu);
  if (!site.reussie) throw new Error(site.journal);
  return site;
}
