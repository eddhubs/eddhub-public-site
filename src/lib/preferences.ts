export const cookieKey = "eddhub.site.fees.v1";
export const figuresKey = "eddhub.figures.v1";
const life = 180 * 86400000;
export function readChoice(): boolean | null {
  try {
    const choice = JSON.parse(localStorage.getItem(cookieKey) || "null");
    const remaining = choice?.until - Date.now();
    if (
      typeof choice?.figures === "boolean" &&
      Number.isFinite(choice.until) &&
      remaining > 0 &&
      remaining <= life
    )
      return choice.figures;
    localStorage.removeItem(cookieKey);
    localStorage.removeItem(figuresKey);
  } catch {
    /* Storage can be disabled. Never opt in implicitly. */
  }
  return null;
}
export function saveChoice(figures: boolean) {
  try {
    if (!figures) localStorage.removeItem(figuresKey);
    localStorage.setItem(cookieKey, JSON.stringify({ figures, until: Date.now() + life }));
    return true;
  } catch {
    try {
      localStorage.removeItem(cookieKey);
      localStorage.removeItem(figuresKey);
    } catch {}
    return false;
  }
}
