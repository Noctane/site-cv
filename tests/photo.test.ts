import { describe, expect, it } from "vitest";
import { construireSansErreur } from "./construire";

describe("photo de la présentation", () => {
  it("affiche une photo provisoire tant que la présentation n'en déclare pas", () => {
    const site = construireSansErreur("valide");
    const page = site.page();
    expect(page.querySelector('[aria-label="Photo provisoire"]')).not.toBeNull();
    expect(page.querySelector('img[alt="Arnaud Prat"]')).toBeNull();
  });

  it("affiche la photo déclarée dans la présentation", () => {
    const site = construireSansErreur("avec-photo");
    const page = site.page();
    const photo = page.querySelector('img[alt="Arnaud Prat"]');
    expect(photo).not.toBeNull();
    expect(photo?.getAttribute("src")).toMatch(/^\/site-cv\/_astro\/photo\..+/);
    expect(page.querySelector('[aria-label="Photo provisoire"]')).toBeNull();
  });
});
