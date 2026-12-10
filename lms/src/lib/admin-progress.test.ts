import { describe, it, expect } from "vitest";
import { STANDALONE_MODULE_SLUGS, lessonId } from "@/data/course";
import { getTotalLessonCount } from "./formation-journey";
import {
  parcoursLessonKeySet,
  completedParcoursCount,
  parcoursProgressPct,
} from "./admin-progress";

/**
 * Bug production (Curel, juillet 2026) : une cliente PACK (42h) affichait 77 %
 * de progression dans l'admin car le dénominateur incluait les formations
 * autonomes (add-ons 59€) qu'elle n'a pas achetées. La progression admin doit
 * être scoppée au PARCOURS certifiant (FORMATION_MODULES), pas à COURSE entier.
 */
describe("progression admin scoppée au parcours (hors add-ons autonomes)", () => {
  const allParcoursKeys = [...parcoursLessonKeySet()];

  it("le dénominateur = le parcours (getTotalLessonCount), pas COURSE entier", () => {
    expect(parcoursLessonKeySet().size).toBe(getTotalLessonCount());
  });

  it("finir TOUT le parcours affiche 100 % (Curel plafonnait sous 100)", () => {
    expect(completedParcoursCount(allParcoursKeys)).toBe(getTotalLessonCount());
    expect(parcoursProgressPct(allParcoursKeys)).toBe(100);
  });

  it("les leçons d'un module autonome (add-on) ne comptent PAS", () => {
    const addonSlug = [...STANDALONE_MODULE_SLUGS][0];
    const addonKey = lessonId(addonSlug, "une-lecon-addon");
    expect(parcoursLessonKeySet().has(addonKey)).toBe(false);
    expect(completedParcoursCount([addonKey])).toBe(0);
    expect(parcoursProgressPct([addonKey])).toBe(0);
  });

  it("la progression est bornée à 100 même avec des clés d'add-on en plus", () => {
    const mixed = [...allParcoursKeys, "murs-fonds-commerce/bail-commercial"];
    expect(completedParcoursCount(mixed)).toBe(getTotalLessonCount());
    expect(parcoursProgressPct(mixed)).toBe(100);
  });

  it("aucune leçon => 0 %", () => {
    expect(parcoursProgressPct([])).toBe(0);
  });
});

describe("progression admin selon l'achat", () => {
  it("achat de 3 modules à l'unité : périmètre = ces 3 modules, add-on compris", async () => {
    const { learnerScopeModules, scopeProgress, purchaseLabel } = await import("./admin-progress");
    const purchase = { hasPack: false, modules: ["financement", "terrain", "murs-fonds-commerce"] };
    const scope = learnerScopeModules(purchase);

    expect(scope.map((m) => m.slug).sort()).toEqual(["financement", "murs-fonds-commerce", "terrain"]);

    const murs = scope.find((m) => m.slug === "murs-fonds-commerce")!;
    const done = new Set(murs.lessons.map((l) => lessonId(murs.slug, l.slug)));
    const progress = scopeProgress(done, scope);
    const total = scope.reduce((a, m) => a + m.lessons.length, 0);

    expect(progress).toEqual({ done: murs.lessons.length, total, pct: Math.round((murs.lessons.length / total) * 100) });
    expect(purchaseLabel(purchase)).toContain("Murs & fonds");
  });

  it("pack seul : périmètre = parcours 42h, add-ons exclus", async () => {
    const { learnerScopeModules, purchaseLabel } = await import("./admin-progress");
    const scope = learnerScopeModules({ hasPack: true, modules: [] });

    expect(scope.some((m) => STANDALONE_MODULE_SLUGS.has(m.slug))).toBe(false);
    expect(scope.reduce((a, m) => a + m.lessons.length, 0)).toBe(getTotalLessonCount());
    expect(purchaseLabel({ hasPack: true, modules: [] })).toBe("Pack 42h");
  });

  it("pack + formation autonome : l'add-on entre dans le périmètre et le libellé", async () => {
    const { learnerScopeModules, purchaseLabel } = await import("./admin-progress");
    const purchase = { hasPack: true, modules: ["renovation-energetique"] };

    expect(learnerScopeModules(purchase).some((m) => m.slug === "renovation-energetique")).toBe(true);
    expect(purchaseLabel(purchase)).toMatch(/^Pack 42h \+ /);
  });

  it("aucun achat connu : retombe sur le parcours 42h", async () => {
    const { learnerScopeModules, purchaseLabel } = await import("./admin-progress");
    expect(learnerScopeModules({ hasPack: false, modules: [] }).length).toBeGreaterThan(0);
    expect(purchaseLabel({ hasPack: false, modules: [] })).toBe("Aucun achat enregistré");
  });
});
