import type { Offer } from "./offers";

type SortableOffer = Pick<Offer, "id" | "featured" | "checkedAt" | "provider">;

export function compareOffers(a: SortableOffer, b: SortableOffer) {
  if (a.id === "hcnsec" && b.id === "freebuff") return -1;
  if (a.id === "freebuff" && b.id === "hcnsec") return 1;
  const endRank = (id: string) => id === "freegg" ? 2 : ["seekai", "freeapi", "orbitrouter", "budsin"].includes(id) ? 1 : 0;
  const preferredOrder = new Map([["clixad", 0], ["ccode", 1], ["sleepyai", 2], ["gemini", 3], ["xingchi", 4], ["vyceai", 5], ["hcnsec", 6], ["freebuff", 7], ["openrouter", 8], ["synterolink", 9]]);

  return endRank(a.id) - endRank(b.id) || (preferredOrder.get(a.id) ?? Number.MAX_SAFE_INTEGER) - (preferredOrder.get(b.id) ?? Number.MAX_SAFE_INTEGER) || (a.featured ?? Number.MAX_SAFE_INTEGER) - (b.featured ?? Number.MAX_SAFE_INTEGER) || b.checkedAt.localeCompare(a.checkedAt) || a.provider.localeCompare(b.provider);
}
