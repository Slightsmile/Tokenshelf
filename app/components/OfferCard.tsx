import Link from "next/link";
import type { Offer } from "../../lib/offers";
import type { OfferSummary } from "../../lib/offer-summary";
import { cn } from "../../lib/utils";
import Icon from "./Icon";
import SaveButton from "./SaveButton";
import ModelLogos from "./ModelLogos";
import { Badge } from "./ui/badge";

const toneMark: Record<Offer["tone"], string> = {
  blue: "bg-[hsl(var(--tone-blue)/0.12)] text-[hsl(var(--tone-blue))]",
  violet: "bg-[hsl(var(--tone-violet)/0.12)] text-[hsl(var(--tone-violet))]",
  green: "bg-[hsl(var(--tone-green)/0.12)] text-[hsl(var(--tone-green))]",
  orange: "bg-[hsl(var(--tone-orange)/0.12)] text-[hsl(var(--tone-orange))]",
  slate: "bg-[hsl(var(--tone-slate)/0.12)] text-[hsl(var(--tone-slate))]",
};

export const tonePanel: Record<Offer["tone"], string> = {
  blue: "bg-[hsl(var(--tone-blue)/0.07)]",
  violet: "bg-[hsl(var(--tone-violet)/0.07)]",
  green: "bg-[hsl(var(--tone-green)/0.07)]",
  orange: "bg-[hsl(var(--tone-orange)/0.07)]",
  slate: "bg-[hsl(var(--tone-slate)/0.07)]",
};

export function ProviderMark({ offer, size = "default" }: { offer: Pick<Offer, "id" | "tone" | "mark">; size?: "default" | "lg" }) {
  const single = offer.mark.length <= 1;
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-grid shrink-0 select-none place-items-center rounded-[10px] font-semibold tracking-tight",
        toneMark[offer.tone],
        size === "lg" ? "h-11 w-11" : "h-10 w-10",
        single ? "font-display text-xl" : "text-xs"
      )}
    >
      {offer.mark}
    </span>
  );
}

export function VerificationBadge({ offer, className }: { offer: Pick<Offer, "verification">; className?: string }) {
  const label = offer.verification === "confirmed" ? "Provider confirmed" : offer.verification === "partial" ? "Details checked" : "Community offer";
  return (
    <Badge variant={offer.verification === "confirmed" ? "success" : offer.verification === "partial" ? "default" : "outline"} className={className}>
      <Icon name={offer.verification === "confirmed" ? "check-circle" : offer.verification === "partial" ? "check" : "link"} />
      {label}
    </Badge>
  );
}

export function AvailabilityBadge({ offer, className }: { offer: Pick<Offer, "availability">; className?: string }) {
  return offer.availability === "offline" ? (
    <Badge variant="warning" className={className}><Icon name="clock" />Unavailable</Badge>
  ) : null;
}

export function DailyLoginBadge({ offer }: { offer: Pick<Offer, "dailyLogin" | "refresh"> }) {
  return offer.dailyLogin ? (
    <Badge variant="success" title={offer.refresh}><Icon name="check-circle" />Daily login</Badge>
  ) : null;
}

export default function OfferCard({ offer, revealDelay = 0, variant = "default" }: { offer: OfferSummary; revealDelay?: number; variant?: "default" | "featured" }) {
  const featured = variant === "featured";
  return (
    <article
      className={cn(
        "group relative flex min-w-0 flex-col rounded-xl border border-border bg-card shadow-card outline-none transition-[border-color,box-shadow] duration-200 ease-out motion-safe:hover:-translate-y-1 hover:border-primary/35 hover:shadow-lift focus-within:border-primary/40",
        featured ? "rounded-2xl p-5 sm:p-6 md:p-7" : "p-4 sm:p-5 md:p-6"
      )}
      data-offer-id={offer.id}
      data-reveal=""
      data-reveal-delay={revealDelay}
    >
      <div className="flex items-center gap-3">
        <ProviderMark offer={offer} size={featured ? "lg" : "default"} />
        <div className="min-w-0 flex-1">
          <h3 className={cn("truncate font-semibold tracking-tight", featured ? "text-[17px]" : "text-base")}>
            <Link href={`/offers/${offer.id}`} className="card-link outline-none after:absolute after:inset-0 after:rounded-xl after:content-[''] hover:text-primary transition-colors" aria-label={`View ${offer.provider} offer`} prefetch={false}>
              {offer.provider}
            </Link>
          </h3>
          <span className="mt-0.5 block truncate text-2xs text-muted-foreground">{offer.category}</span>
        </div>
        <SaveButton id={offer.id} provider={offer.provider} className="relative z-10 -mr-2" />
      </div>
      <div className={cn("mt-4 rounded-xl px-3.5 py-3 sm:mt-5 sm:px-4 sm:py-3.5", tonePanel[offer.tone])}>
        <p className={cn("font-display font-semibold leading-tight tracking-[-0.02em] [font-variant-numeric:tabular-nums]", featured ? "text-[26px] sm:text-[30px]" : "text-[23px] sm:text-[26px]")}>{offer.amount}</p>
        <span className="mt-1 block text-2xs text-muted-foreground [font-variant-numeric:tabular-nums]">{offer.rewardLabel}</span>
      </div>
      {offer.dailyLogin && <div className="mt-2.5 sm:mt-3"><DailyLoginBadge offer={offer} /></div>}
      <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-muted-foreground sm:mt-2.5 sm:line-clamp-none">{offer.description}</p>
      <div className="mt-3.5 min-h-[26px] sm:mt-4"><ModelLogos offer={offer} /></div>
      {(offer.deadline || offer.availability === "offline") && (
        <div className="mt-3 flex items-center gap-1.5 text-2xs text-muted-foreground sm:mt-3.5">
          {offer.availability === "offline" ? <AvailabilityBadge offer={offer} /> : <><Icon name="clock" className="h-3.5 w-3.5" /><span>{offer.deadline}</span></>}
        </div>
      )}
      <div className="mt-3.5 flex items-center justify-between gap-2.5 border-t border-border pt-3.5 sm:mt-4 sm:pt-4">
        <VerificationBadge offer={offer} />
        <span className="inline-flex items-center gap-1.5 text-2xs font-semibold text-foreground transition-colors group-hover:text-primary" aria-hidden="true">
          View offer
          <Icon name="arrow" className="h-3.5 w-3.5 transition-transform duration-200 ease-out motion-safe:group-hover:translate-x-0.5" />
        </span>
      </div>
    </article>
  );
}
