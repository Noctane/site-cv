import { beforeAll, describe, expect, it } from "vitest";
import { construireSansErreur } from "./construire";

describe("navigation de l'en-tête", () => {
  let page: Document;

  beforeAll(() => {
    page = construireSansErreur("valide").page();
  });

  it("mène aux sections Parcours et Compétences", () => {
    const nav = page.querySelector('header nav[aria-label="Navigation principale"]');
    const liens = [...(nav?.querySelectorAll("a") ?? [])].map((a) => [a.textContent?.trim(), a.getAttribute("href")]);
    expect(liens).toEqual([
      ["Parcours", "#parcours"],
      ["Compétences", "#competences"],
    ]);
  });

  it("mène à des sections titrées par leur titre", () => {
    for (const [cible, titre] of [
      ["parcours", "Parcours"],
      ["competences", "Compétences"],
    ]) {
      const section = page.getElementById(cible);
      expect(section?.tagName).toBe("SECTION");
      const titreSection = page.getElementById(section?.getAttribute("aria-labelledby") ?? "");
      expect(titreSection?.tagName).toBe("H2");
      expect(titreSection?.textContent?.trim()).toBe(titre);
    }
  });
});
