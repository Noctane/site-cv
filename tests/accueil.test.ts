import { readdirSync } from "node:fs";
import { beforeAll, describe, expect, it } from "vitest";
import { construireSansErreur, type Construction } from "./construire";

describe("page d'accueil", () => {
  let site: Construction;
  let page: Document;

  beforeAll(() => {
    site = construireSansErreur("valide");
    page = site.page();
  });

  it("présente Arnaud avec l'accroche du fichier de présentation", () => {
    expect(page.querySelector("h1")?.textContent).toBe("Bonjour, je suis Arnaud.");
    expect(page.body.textContent).toContain(
      "Designer de formation, passé par le code, je m'occupe aujourd'hui d'une équipe de test.",
    );
  });

  it("propose les liens de contact du fichier de présentation", () => {
    const liens = [...page.querySelectorAll("a")].map((a) => [a.textContent?.trim(), a.getAttribute("href")]);
    expect(liens).toEqual(
      expect.arrayContaining([
        ["LinkedIn", "https://www.linkedin.com/in/exemple-test"],
        ["GitHub", "https://github.com/exemple-test"],
        ["E-mail", "mailto:test@example.com"],
      ]),
    );
  });

  it("héberge ses polices sans appeler Google Fonts", () => {
    const css = readdirSync(site.sortie, { recursive: true, encoding: "utf8" })
      .filter((f) => f.endsWith(".css"))
      .map((f) => site.fichier(f))
      .join("\n");
    const tout = site.fichier("index.html") + css;
    expect(tout).not.toMatch(/fonts\.(googleapis|gstatic)\.com/);
    for (const police of ["Inter", "Big Shoulders Display", "DM Mono"]) {
      expect(css).toMatch(new RegExp(`@font-face\\s*{[^}]*font-family:\\s*['"]?${police}`));
    }
  });

  it("se déclare en français, avec un titre, une description et le favicon AP", () => {
    expect(page.documentElement.getAttribute("lang")).toBe("fr");
    expect(page.title).toBe("Arnaud Prat : parcours");
    expect(page.querySelector('meta[name="description"]')?.getAttribute("content")).toMatch(/Arnaud Prat/);
    const favicon = page.querySelector('link[rel="icon"]')?.getAttribute("href");
    expect(favicon).toBe("/site-cv/favicon.svg");
    expect(site.fichier("favicon.svg")).toContain(">AP<");
  });

  it("n'affiche pas encore de lien vers le CV", () => {
    expect(page.body.textContent).not.toMatch(/\bCV\b/);
  });

  it("demande à ne pas être indexée tant que le contenu est provisoire", () => {
    expect(page.querySelector('meta[name="robots"]')?.getAttribute("content")).toBe("noindex");
  });
});
