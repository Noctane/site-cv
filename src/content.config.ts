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

export const collections = { presentation };
