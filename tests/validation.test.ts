import { describe, expect, it } from "vitest";
import { construire } from "./construire";

describe("validation du contenu", () => {
  it("refuse de construire le site si la présentation n'a pas d'accroche", () => {
    const site = construire("presentation-sans-accroche");
    expect(site.reussie).toBe(false);
    expect(site.journal).toContain("accroche");
  });
});
