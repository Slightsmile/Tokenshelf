import Link from "next/link";
import type { Offer } from "../../lib/offers";
import Icon from "./Icon";
import { DailyLoginBadge, ProviderMark } from "./OfferCard";
import ModelLogos from "./ModelLogos";

type ShelfOffer = Pick<Offer, "id" | "provider" | "amount" | "tone" | "mark" | "models" | "modelFamilies" | "availability" | "category" | "dailyLogin" | "refresh">;

export default function HeroShelf({ offers }: { offers: ShelfOffer[] }) {
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-2.5 px-4 pb-4">
      {offers.map((offer) => (
        <Link
          className="group flex min-h-[76px] items-center gap-3 rounded-xl bg-card p-3.5 text-foreground shadow-sm outline-none transition-[background-color,box-shadow] duration-200 ease-out focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-hero motion-safe:hover:-translate-y-0.5 hover:shadow-lift"
          href={`/offers/${offer.id}`}
          prefetch={false}
          key={offer.id}
        >
          <ProviderMark offer={offer} />
          <span className="min-w-0 flex-1">
            <span className="block truncate text-xs text-muted-foreground">{offer.provider}</span>
            <strong className="mt-0.5 block truncate text-[15px] font-semibold tracking-tight">{offer.amount}</strong>
            <span className="mt-1.5 flex flex-wrap items-center gap-1.5">
              <ModelLogos offer={offer} />
              <DailyLoginBadge offer={offer} />
            </span>
          </span>
          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-accent text-accent-foreground transition-transform duration-200 ease-out motion-safe:group-hover:translate-x-0.5">
            <Icon name="arrow" className="h-3.5 w-3.5" />
          </span>
        </Link>
      ))}
      <span aria-hidden="true" className="mx-1 mt-auto h-2 rounded-[3px] bg-[hsl(233_45%_27%)] dark:bg-[hsl(231_30%_21%)]" />
    </div>
  );
}
