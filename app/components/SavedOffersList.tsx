"use client";

import Link from "next/link";
import { compareOffers } from "../../lib/offer-order";
import type { OfferSummary } from "../../lib/offer-summary";
import Icon from "./Icon";
import OfferRow from "./OfferRow";
import { useSavedOffers } from "./SavedOffersProvider";
import { Button } from "./ui/button";
import { Skeleton } from "./ui/skeleton";

export default function SavedOffersList({ offers }: { offers: OfferSummary[] }) {
  const { savedIds, loaded, persistent } = useSavedOffers();
  const savedOffers = savedIds.map((id) => offers.find((offer) => offer.id === id)).filter((offer) => offer !== undefined).sort(compareOffers);

  if (!loaded) {
    return (
      <div aria-busy="true" aria-label="Loading saved offers" className="flex flex-col gap-3">
        <Skeleton className="h-20" />
        <Skeleton className="h-20" />
        <Skeleton className="h-20" />
      </div>
    );
  }

  return (
    <section aria-label="Saved offers">
      {!persistent && <p className="mb-5 text-[13px] text-muted-foreground">Browser storage is unavailable. Your offers are kept for this session.</p>}
      {savedOffers.length ? (
        <>
          <div className="mb-4 flex items-center justify-between gap-4">
            <p className="text-[13px] text-muted-foreground">{savedOffers.length} {savedOffers.length === 1 ? "offer" : "offers"} on your shelf</p>
            <Link href="/browse" className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-primary outline-none transition-colors hover:text-primary/80 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
              Find more<Icon name="arrow" className="h-4 w-4" />
            </Link>
          </div>
          <div className="border-t border-border">
            <div className="hidden border-b border-border px-4 py-2.5 text-2xs font-medium text-muted-foreground sm:grid sm:grid-cols-[minmax(0,1.35fr)_minmax(190px,1fr)_minmax(150px,0.9fr)_96px] sm:items-center sm:gap-6" aria-hidden="true">
              <span>Offer</span><span>What you get</span><span>Models</span><span />
            </div>
            {savedOffers.map((offer) => <OfferRow offer={offer} key={offer.id} />)}
          </div>
        </>
      ) : (
        <div className="rounded-xl border border-dashed border-border px-6 py-16 text-center">
          <span className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-xl bg-muted text-muted-foreground"><Icon name="bookmark" /></span>
          <h2 className="text-xl font-semibold tracking-tight">Nothing saved yet</h2>
          <p className="mx-auto mt-2 max-w-[48ch] text-[13px] text-muted-foreground">Use the bookmark on an offer to keep it here for later.</p>
          <Button asChild size="sm" className="mt-5">
            <Link href="/browse">Explore offers<Icon name="arrow" className="h-4 w-4" /></Link>
          </Button>
        </div>
      )}
    </section>
  );
}
