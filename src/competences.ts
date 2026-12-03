import type { CollectionEntry } from "astro:content";

/** Un domaine (Management, Développement, Design…) et ses Compétences. */
export type Domaine = CollectionEntry<"competences">["data"]["domaines"][number];
