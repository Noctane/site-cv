import { describe, expect, it } from "vitest";
import { construire } from "./construire";

describe("validation du contenu", () => {
  it("refuse de construire le site si la présentation n'a pas d'accroche", () => {
    const site = construire("presentation-sans-accroche");
    expect(site.reussie).toBe(false);
    expect(site.journal).toContain("accroche");
  });

  it("refuse de construire le site si un Poste n'a pas d'employeur", () => {
    const site = construire("poste-sans-employeur");
    expect(site.reussie).toBe(false);
    expect(site.journal).toContain("employeur");
  });

  it("refuse de construire le site si la date d'un Poste est mal formée", () => {
    const site = construire("poste-date-mal-formee");
    expect(site.reussie).toBe(false);
    expect(site.journal).toContain("debut");
    expect(site.journal).toContain("AAAA-MM");
  });

  it("refuse de construire le site si un domaine n'a aucune Compétence", () => {
    const site = construire("domaine-sans-competences");
    expect(site.reussie).toBe(false);
    expect(site.journal).toContain("competences");
  });
});
