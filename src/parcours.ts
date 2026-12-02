import { getCollection, type CollectionEntry } from "astro:content";

export type Poste = CollectionEntry<"postes">;

/** Les Postes, du plus récent au plus ancien (par date de début). */
export async function postesDuPlusRecent(): Promise<Poste[]> {
  const postes = await getCollection("postes");
  return postes.sort((a, b) => b.data.debut.localeCompare(a.data.debut));
}

const MOIS = [
  "janvier", "février", "mars", "avril", "mai", "juin",
  "juillet", "août", "septembre", "octobre", "novembre", "décembre",
];

/** « 2021-03 » devient « mars 2021 ». */
export function moisEnToutesLettres(date: string): string {
  const [annee, mois] = date.split("-");
  return `${MOIS[Number(mois) - 1]} ${annee}`;
}
