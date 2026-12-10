import { COURSE, FORMATION_MODULES, lessonId, type CourseModule } from "@/data/course";
import { getTotalLessonCount } from "@/lib/formation-journey";
import { hasModuleAccess } from "@/lib/entitlements";

/** Ce qu'un apprenant a acheté : le pack 42h et/ou des modules à l'unité. */
export type LearnerPurchase = {
  hasPack: boolean;
  /** Slugs des modules achetés à l'unité (hors pack). */
  modules: readonly string[];
};

/**
 * Modules sur lesquels l'apprenant est suivi : ceux qu'il a achetés (pack ⇒
 * parcours 42h, plus ses éventuelles formations autonomes). Sans aucun achat
 * connu (compte ancien ou créé à la main), on retombe sur le parcours 42h.
 */
export function learnerScopeModules(purchase: LearnerPurchase): CourseModule[] {
  const ent = { hasPack: purchase.hasPack, modules: new Set(purchase.modules) };
  const owned = COURSE.filter((mod) => hasModuleAccess(ent, mod.slug));
  return owned.length > 0 ? owned : FORMATION_MODULES;
}

/** Progression sur les modules achetés : leçons faites, total, pourcentage. */
export function scopeProgress(
  completedKeys: ReadonlySet<string>,
  modules: readonly CourseModule[],
): { done: number; total: number; pct: number } {
  let done = 0;
  let total = 0;
  for (const mod of modules) {
    for (const l of mod.lessons) {
      total++;
      if (completedKeys.has(lessonId(mod.slug, l.slug))) done++;
    }
  }
  const pct = total > 0 ? Math.min(100, Math.round((done / total) * 100)) : 0;
  return { done, total, pct };
}

/** Libellé court de l'achat pour l'admin : "Pack 42h", "Pack 42h + Murs & fonds…", ou la liste des modules. */
export function purchaseLabel(purchase: LearnerPurchase): string {
  const titleOf = (slug: string) =>
    (COURSE.find((m) => m.slug === slug)?.title ?? slug).replace(/^Module \d+\s*[—-]\s*/, "");
  const extras = purchase.modules.map(titleOf);
  if (purchase.hasPack) {
    // Seuls les modules hors pack ajoutent quelque chose au pack.
    const addOns = purchase.modules
      .filter((slug) => !FORMATION_MODULES.some((m) => m.slug === slug))
      .map(titleOf);
    return addOns.length > 0 ? `Pack 42h + ${addOns.join(", ")}` : "Pack 42h";
  }
  return extras.length > 0 ? extras.join(", ") : "Aucun achat enregistré";
}

/**
 * Progression admin scoppée au PARCOURS certifiant (42h = FORMATION_MODULES).
 *
 * Les formations autonomes (add-ons 59€ : murs & fonds, rénovation énergétique,
 * immobilier & IA) ont leur propre attestation et ne font PAS partie du parcours.
 * Sans ce cadrage, une cliente pack qui a fini ses 42h plafonnait sous 100 %
 * (bug Curel) car le dénominateur incluait des leçons qu'elle n'a jamais achetées.
 */

/** Clés de leçons du parcours certifiant (`slug/lecon`), add-ons exclus. */
export function parcoursLessonKeySet(): Set<string> {
  const keys = new Set<string>();
  for (const mod of FORMATION_MODULES) {
    for (const l of mod.lessons) keys.add(lessonId(mod.slug, l.slug));
  }
  return keys;
}

/** Leçons du parcours réellement complétées (ignore les leçons d'add-ons). */
export function completedParcoursCount(completedKeys: Iterable<string>): number {
  const parcours = parcoursLessonKeySet();
  let n = 0;
  for (const k of completedKeys) if (parcours.has(k)) n++;
  return n;
}

/** Taux de progression sur le parcours certifiant (entier 0–100, borné). */
export function parcoursProgressPct(completedKeys: Iterable<string>): number {
  const total = getTotalLessonCount();
  if (total <= 0) return 0;
  return Math.min(100, Math.round((completedParcoursCount(completedKeys) / total) * 100));
}
