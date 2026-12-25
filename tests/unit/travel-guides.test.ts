import { describe, expect, it } from "vitest";
import { RESIDENCE_COUNTRIES } from "@/content/agency";
import { getTravelGuide } from "@/content/travel-guides";

describe("origin-specific travel guides", () => {
  it("builds a distinct guide for every destination and residence option", () => {
    const guides = (["chile", "brazil"] as const).flatMap((destination) =>
      RESIDENCE_COUNTRIES.map(({ code }) => getTravelGuide(destination, code))
    );
    expect(guides).toHaveLength(14);
    expect(
      new Set(guides.map(({ destination, residence }) => `${destination}:${residence}`)).size
    ).toBe(14);
  });

  it("gives an exact general path for other countries, with anti-fraud warning", () => {
    const guide = getTravelGuide("chile", "other");
    expect(guide.limited).toBe(false);
    expect(guide.situation).toContain("viza konsilè anvan");
    expect(guide.warning).toContain("fwod");
    expect(guide.steps.length).toBeGreaterThanOrEqual(5);
    expect(guide.consularUrl).toMatch(/^https:\/\//);
    expect(guide.sources.length).toBeGreaterThanOrEqual(3);
  });

  it("states the real Brazil situation: no individual humanitarian visa", () => {
    for (const residence of [
      "haiti",
      "dominican-republic",
      "mexico",
      "usa",
      "chile",
      "other"
    ] as const) {
      const guide = getTravelGuide("brazil", residence);
      expect(guide.situation).toContain("Portaria 60/2025");
      expect(guide.situation).toContain("pa gen òganizasyon otorize");
      expect(guide.steps.some(({ title }) => title.includes("VITEM XI"))).toBe(true);
      expect(guide.steps.some(({ title }) => title.includes("VIVIS"))).toBe(true);
      expect(guide.checklist.length).toBeGreaterThanOrEqual(5);
    }
    expect(getTravelGuide("brazil", "haiti").consularBody).toContain(
      "consular.principe@itamaraty.gov.br"
    );
    expect(getTravelGuide("brazil", "dominican-republic").consularBody).toContain(
      "visa.sdomingos@itamaraty.gov.br"
    );
  });

  it("states the real Chile situation: prior consular visa and suspended Port-au-Prince", () => {
    const haiti = getTravelGuide("chile", "haiti");
    expect(haiti.situation).toContain("Permanencia Transitoria");
    expect(haiti.steps[0]?.title).toContain("sispann");
    expect(haiti.steps.some(({ body }) => body.includes("7 jou ouvrab"))).toBe(true);
    expect(haiti.steps.some(({ body }) => body.includes("Rezidans Definitif"))).toBe(true);
    for (const residence of ["dominican-republic", "mexico", "usa", "brazil", "other"] as const) {
      const guide = getTravelGuide("chile", residence);
      expect(guide.steps.length).toBeGreaterThanOrEqual(5);
      expect(guide.warning).toContain("SERMIG");
    }
  });

  it("changes the journey when the person already lives at the destination", () => {
    const guide = getTravelGuide("brazil", "brazil");
    expect(guide.title).toBe("Ou deja ap viv nan Brezil");
    expect(guide.steps.some(({ body }) => body.includes("Polícia Federal"))).toBe(true);
  });

  it("creates a friendly Haiti-to-Chile route with official actions", () => {
    const guide = getTravelGuide("chile", "haiti");
    expect(guide.title).toBe("Ale Chili pandan wap viv Ayiti");
    expect(guide.introduction).toContain("Zanmi");
    expect(guide.steps).toHaveLength(6);
    expect(guide.consularUrl).toContain("consulado.gob.cl");
  });
});
