import { beforeAll, describe, expect, it } from "vitest";
import { construireSansErreur } from "./construire";

describe("Parcours : les Postes", () => {
  let page: Document;
  const postes = () => [...page.querySelectorAll("#parcours article")];

  beforeAll(() => {
    page = construireSansErreur("valide").page();
  });

  it("liste les Postes du plus récent au plus ancien", () => {
    expect(postes().map((p) => p.querySelector("h3")?.textContent)).toEqual([
      "Engineering manager de test",
      "Lead développeur de test",
      "Designer de test",
    ]);
  });

  it("affiche les dates en français, au mois près", () => {
    expect(postes().map((p) => p.querySelector("time")?.parentElement?.textContent?.trim())).toEqual([
      "mars 2021 à aujourd'hui",
      "janvier 2018 à février 2021",
      "septembre 2012 à décembre 2017",
    ]);
  });

  it("indique « En poste » seulement sur le Poste sans date de fin", () => {
    expect(postes().map((p) => p.textContent?.includes("En poste"))).toEqual([true, false, false]);
  });

  it("affiche le Poste en cours sous le titre de la présentation", () => {
    const presentation = page.querySelector("h1")?.parentElement;
    expect(presentation?.textContent).toContain("Engineering manager de test chez Atelier Test");
  });

  it("affiche l'Apprentissage dans l'encart « Ce que j'en retiens », absent sans Apprentissage", () => {
    const [enCours, lead, designer] = postes().map((p) => p.textContent ?? "");
    expect(enCours).toContain("Ce que j'en retiens");
    expect(enCours).toContain("Manager, c'est d'abord écouter l'équipe de test.");
    expect(lead).toContain("Relire le code des autres apprend autant qu'en écrire.");
    expect(designer).not.toContain("Ce que j'en retiens");
  });
});
