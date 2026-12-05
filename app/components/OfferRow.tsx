import Link from "next/link";
import { cn } from "../../lib/utils";
import type { OfferSummary } from "../../lib/offer-summary";
import Icon from "./Icon";
import { AvailabilityBadge, DailyLoginBadge, ProviderMark } from "./OfferCard";
import SaveButton from "./SaveButton";
import ModelLogos from "./ModelLogos";

export default function OfferRow({ offer, reveal = false, revealDelay = 0 }: { offer: OfferSummary; reveal?: boolean; revealDelay?: number }) {
  return (
    <article
      className={cn(
        "group relative grid rounded-xl px-3 py-4 outline-none transition-colors duration-200 hover:bg-muted/60 focus-within:bg-muted/60 sm:px-4",
        "[grid-template-areas:'main_actions''reward_reward''models_models'] [grid-template-columns:minmax(0,1fr)_88px] items-start gap-y-2",
        "sm:min-h-[96px] sm:items-center sm:gap-x-6 sm:[grid-template-areas:'main_reward_models_actions'] sm:[grid-template-columns:minmax(0,1.35fr)_minmax(190px,1fr)_minmax(150px,0.9fr)_96px]",
        "border-b border-border last:border-b-0"
      )}
      data-offer-id={offer.id}
      data-reveal={reveal ? "" : undefined}
      data-reveal-delay={reveal ? revealDelay : undefined}
    >
      <Link
        href={`/offers/${offer.id}`}
        className="[grid-area:main] flex items-center gap-3 outline-none after:absolute after:inset-0 after:rounded-xl after:content-['']"
        aria-label={`View ${offer.provider} offer`}
        prefetch={false}
      >
        <ProviderMark offer={offer} />
        <span className="min-w-0">
          <span className="block truncate text-[15px] font-semibold tracking-tight transition-colors group-hover:text-primary">{offer.provider}</span>
          <span className="mt-0.5 line-clamp-2 block text-xs leading-snug text-muted-foreground sm:line-clamp-1">{offer.title}</span>
          <span className="mt-1.5 block w-fit"><AvailabilityBadge offer={offer} /></span>
        </span>
      </Link>
      <div className="[grid-area:reward] min-w-0">
        <strong className="block text-sm font-semibold leading-snug [font-variant-numeric:tabular-nums]">{offer.amount}</strong>
        <span className="mt-0.5 block text-2xs leading-snug text-muted-foreground [font-variant-numeric:tabular-nums]">{offer.rewardLabel}</span>
        <span className="mt-1.5 flex w-fit"><DailyLoginBadge offer={offer} /></span>
      </div>
      <div className="[grid-area:models] min-w-0 pl-11 sm:pl-0"><ModelLogos offer={offer} /></div>
      <div className="[grid-area:actions] relative z-10 flex items-center justify-end gap-1">
        <SaveButton id={offer.id} provider={offer.provider} />
        <Link
          href={`/offers/${offer.id}`}
          className="grid h-10 w-10 place-items-center rounded-lg text-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
          aria-label={`View ${offer.provider} offer`}
          prefetch={false}
        >
          <Icon name="arrow" className="transition-transform duration-200 ease-out motion-safe:group-hover:translate-x-0.5" />
        </Link>
      </div>
    </article>
  );
}
