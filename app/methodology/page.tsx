import type { Metadata } from "next";
import { formatCheckedDate, offers } from "../../lib/offers";
import { VerificationBadge } from "../components/OfferCard";
import ArrowLink from "../components/ArrowLink";
import PageShell from "../components/PageShell";

export const metadata: Metadata = { title: "How TokenShelf verifies AI offers", description: "Understand TokenShelf's confirmed, partial, and community offer labels, sources, and referral-link disclosures.", alternates: { canonical: "/methodology" } };

const railSection = "border-t border-border py-9 first:border-t-0 first:pt-1 lg:grid lg:grid-cols-[minmax(200px,320px)_minmax(0,1fr)] lg:gap-x-16";
const railHeading = "font-display text-xl font-semibold tracking-[-0.01em] lg:sticky lg:top-[96px] lg:self-start";
const body = "max-w-[88ch] text-sm leading-[1.8] text-muted-foreground [&>strong]:font-medium [&>strong]:text-foreground";

export default function MethodologyPage() {
  const lastChecked = offers.map((offer) => offer.checkedAt).sort().at(-1)!;

  return (
    <PageShell title="Good offers. Clear details." intro="A little context about where the information comes from and what the labels mean.">
      <div>
        <section className={railSection}>
          <h2 className={railHeading}>We start with the source</h2>
          <div className="mt-4 lg:col-start-2 lg:mt-0">
            <p className={body}>We read provider sign-up pages, pricing, public gateway settings, and integration guides. Each offer links to its sources and includes a last-checked date.</p>
            <p className={`${body} mt-3.5`}>The current collection has {offers.length} offers. Its latest content check was <strong>{formatCheckedDate(lastChecked)}</strong>. Public-page checks establish what a provider publishes; successful code redemption and account-specific balances require a separate check.</p>
          </div>
        </section>
        <section className={railSection}>
          <h2 className={railHeading}>A label you can understand</h2>
          <dl className="mt-4 lg:col-start-2 lg:mt-0">
            {([
              { verification: "confirmed", text: "The listed free programme or allowance is described by the provider. Activity availability and account-specific eligibility can still change." },
              { verification: "partial", text: "Some details are confirmed, but a reward amount or invite code comes from the community. The offer page explains which parts were checked." },
              { verification: "community", text: "The offer was submitted by a community member and its reward has not been independently confirmed." },
            ] as const).map((item) => (
              <div key={item.verification} className="grid gap-2 border-t border-border py-4 first:border-t-0 first:pt-0 sm:grid-cols-[180px_minmax(0,1fr)] sm:gap-6 lg:border-t lg:first:pt-4">
                <dt className="pt-0.5"><VerificationBadge offer={{ verification: item.verification }} /></dt>
                <dd className="text-[13px] leading-[1.8] text-muted-foreground">{item.text}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section className={railSection}>
          <h2 className={railHeading}>Referral links and invite codes</h2>
          <div className="mt-4 lg:col-start-2 lg:mt-0">
            <p className={body}>Some provider links contain a referral ID, and some offers use a shared invite code. A successful referral may reward the person who supplied the link or code as well as the new user.</p>
            <p className={`${body} mt-3.5`}>Reward values, claim windows, model scope, and reset rules belong on the offer page, alongside the instructions. We keep the homepage short so you can get to those details quickly.</p>
            <div className="mt-4"><ArrowLink href="/browse">Explore the offers</ArrowLink></div>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
