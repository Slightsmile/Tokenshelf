import type { Offer } from "../../lib/offers";
import { getModelFamilies, modelFamilyInfo } from "../../lib/model-families";

export default function ModelLogos({ offer }: { offer: Pick<Offer, "provider" | "models" | "modelFamilies" | "availability" | "category"> }) {
  const families = getModelFamilies(offer);
  if (!families.length) {
    return <span className="inline-block align-middle text-2xs text-muted-foreground">{offer.availability === "offline" ? "Offline" : offer.category === "AI agents" ? "AI agent" : "See model list"}</span>;
  }

  return (
    <ul className="flex list-none flex-wrap items-center gap-1.5 p-0" aria-label={`${offer.provider} model families`}>
      {families.map((family) => {
        const info = modelFamilyInfo[family];
        return (
          <li key={family}>
            <span className="grid h-[26px] w-[26px] place-items-center rounded-md border border-border bg-card" title={info.name}>
              <img src={`/model-logos/${info.logo}`} alt={info.name} width={20} height={20} loading="lazy" decoding="async" className={`block h-5 w-5 object-contain${info.mono ? " dark:invert" : ""}`} />
            </span>
          </li>
        );
      })}
    </ul>
  );
}
