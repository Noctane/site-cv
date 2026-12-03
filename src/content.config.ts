import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

/** Dossier du contenu : `contenu/` par défaut, un jeu de données de test pendant les tests. */
const contenu = process.env.CONTENU ?? "./contenu";

const presentation = defineCollection({
  loader: glob({ base: contenu, pattern: "presentation.md" }),
  schema: ({ image }) =>
    z.object({
      /** Chemin de la photo, relatif au fichier. Sans photo, une photo provisoire s'affiche. */
      photo: image().optional(),
      accroche: z.string().min(1),
      liens: z.object({
        linkedin: z.url(),
        github: z.url(),
        email: z.email(),
      }),
    }),
});

/** Année et mois, par exemple « 2021-03 » pour mars 2021. */
const mois = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, "Date attendue au format AAAA-MM, par exemple 2021-03");

/** Un fichier par Poste. L'Apprentissage, facultatif, est le corps du fichier. */
const postes = defineCollection({
  loader: glob({ base: `${contenu}/postes`, pattern: "*.md" }),
  schema: z.object({
    intitule: z.string().min(1),
    employeur: z.string().min(1),
    ville: z.string().min(1),
    debut: mois,
    /** Sans date de fin, le Poste est en cours. */
    fin: mois.optional(),
    texte: z.string().min(1),
  }),
});

/** Les Compétences, rangées par domaine, dans l'ordre d'affichage. */
const competences = defineCollection({
  loader: glob({ base: contenu, pattern: "competences.md" }),
  schema: z.object({
    domaines: z
      .array(
        z.object({
          domaine: z.string().min(1),
          competences: z.array(z.string().min(1)).min(1),
        }),
      )
      .min(1),
  }),
});

export const collections = { presentation, postes, competences };
