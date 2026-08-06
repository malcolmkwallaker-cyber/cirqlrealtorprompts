import type { Generation } from "../types";

/**
 * Pure helper — deliberately NOT a zustand store method. Store selectors
 * must return referentially-stable values (or primitives); a selector that
 * computes and returns a brand-new array on every call breaks
 * useSyncExternalStore's getSnapshot contract and causes a render loop.
 * Call this from a component with useMemo, keyed on the `generations`
 * array reference from the store.
 */
export function computeRecentSkillSlugs(generations: Generation[], limit = 5): string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const g of generations) {
    if (!seen.has(g.skillId)) {
      seen.add(g.skillId);
      result.push(g.skillId);
    }
    if (result.length >= limit) break;
  }
  return result;
}
