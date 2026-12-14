/**
 * Normalizes a question stem for comparison.
 *
 * @param stem - question stem
 * @returns normalized stem
 */
export function normalizeStem(stem: string): string {
  return stem.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}
