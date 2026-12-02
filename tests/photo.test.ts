import { describe, expect, it } from "vitest";
import { construire } from "./construire";

describe("photo de la présentation", () => {
  it("affiche une photo provisoire tant que la présentation n'en déclare pas", () => {
    const site = construire("valide");
    const page = site.page();
    expect(page.querySelector('.photo [aria-label="Photo provisoire"]')).not.toBeNull();
    expect(page.querySelector(".photo img")).toBeNull();
  });

  it("affiche la photo déclarée dans la présentation", () => {
    const site = construire("avec-photo");
    if (!site.reussie) throw new Error(site.journal);
    const page = site.page();
    const photo = page.querySelector(".photo img");
    expect(photo?.getAttribute("alt")).toBe("Arnaud Prat");
    expect(photo?.getAttribute("src")).toMatch(/^\/site-cv\/_astro\/photo\..+/);
    expect(page.querySelector('[aria-label="Photo provisoire"]')).toBeNull();
  });
});
