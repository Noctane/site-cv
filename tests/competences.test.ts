import { beforeAll, describe, expect, it } from "vitest";
import { construireSansErreur } from "./construire";

describe("Compétences", () => {
  let page: Document;

  beforeAll(() => {
    page = construireSansErreur("valide").page();
  });

  it("affiche chaque domaine avec ses Compétences", () => {
    const domaines = [...page.querySelectorAll("#competences h3")].map((titre) => [
      titre.textContent?.trim(),
      [...(titre.nextElementSibling?.querySelectorAll("li") ?? [])].map((li) => li.textContent?.trim()),
    ]);
    expect(domaines).toEqual([
      ["Management de test", ["Coaching de test", "Recrutement de test"]],
      ["Développement de test", ["JavaScript de test", "Astro de test", "Tests de test"]],
      ["Design de test", ["UI/UX de test"]],
    ]);
  });
});
