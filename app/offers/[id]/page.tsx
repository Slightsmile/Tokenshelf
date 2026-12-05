import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatCheckedDate, getOffer, offers } from "../../../lib/offers";
import CopyField from "../../components/CopyField";
import Icon from "../../components/Icon";
import { AvailabilityBadge, DailyLoginBadge, ProviderMark, VerificationBadge } from "../../components/OfferCard";
import ArrowLink from "../../components/ArrowLink";
import ModelLogos from "../../components/ModelLogos";
import SaveButton from "../../components/SaveButton";
import JsonLd from "../../components/JsonLd";
import { Button } from "../../components/ui/button";
import { absoluteUrl } from "../../../lib/site";


export function generateStaticParams() { return offers.map((offer) => ({ id: offer.id })); }

export function generateMetadata({ params }: { params: { id: string } }): Metadata {
  const offer = getOffer(params.id);
  if (!offer) return { title: "Offer not found", robots: { index: false, follow: false } };
  const path = `/offers/${offer.id}`;
  return {
    title: `${offer.provider}: ${offer.title}`,
    description: offer.description,
    alternates: { canonical: path },
    robots: offer.availability === "offline" ? { index: false, follow: true } : undefined,
    openGraph: { type: "article", url: path, title: `${offer.provider}: ${offer.title} | TokenShelf`, description: offer.description },
  };
}

const sectionBase = "border-b border-border py-7 first:pt-0 last:border-b-0";
const sectionTitle = "text-xl font-semibold tracking-[-0.01em]";

export default function OfferPage({ params }: { params: { id: string } }) {
  const offer = getOffer(params.id);
  if (!offer) notFound();
  const offerUrl = absoluteUrl(`/offers/${offer.id}`);
  const structuredData = [
    { "@context": "https://schema.org", "@type": "WebPage", name: `${offer.provider}: ${offer.title}`, description: offer.description, url: offerUrl, dateModified: offer.checkedAt, isPartOf: { "@type": "WebSite", name: "TokenShelf", url: absoluteUrl() } },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl() }, { "@type": "ListItem", position: 2, name: "Offers", item: absoluteUrl("/browse") }, { "@type": "ListItem", position: 3, name: offer.provider, item: offerUrl }] },
  ];

  return (
    <main id="main" className="pb-20">
      <JsonLd data={structuredData} />

      {/* Full-width offer band: identity, reward, and the next step. */}
      <section className="bg-hero text-hero-foreground" data-reveal="">
        <div className="shell safe-px py-7 md:py-10">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <ProviderMark offer={offer} size="lg" />
            <div className="min-w-0">
              <p className="text-sm font-semibold text-hero-foreground">{offer.provider}</p>
              <Link href={`/browse?category=${encodeURIComponent(offer.category)}`} className="text-xs text-hero-muted outline-none transition-colors hover:text-hero-foreground focus-visible:ring-2 focus-visible:ring-ring">
                {offer.category}
              </Link>
            </div>
            <span className="ml-1 flex flex-wrap items-center gap-2">
              <VerificationBadge offer={offer} className="border-white/15 bg-white/10 text-white" />
              <AvailabilityBadge offer={offer} className="border-white/15 bg-white/10 text-white" />
            </span>
          </div>
          <h1 className="mt-4 max-w-[26ch] font-display text-[clamp(28px,3.4vw,44px)] font-semibold leading-[1.12] tracking-[-0.02em] text-hero-foreground">{offer.title}</h1>
          <p className="mt-3 max-w-[70ch] text-[15px] leading-relaxed text-hero-muted">{offer.description}</p>
          <div className="mt-7 flex flex-wrap items-end justify-between gap-x-10 gap-y-5 border-t border-white/10 pt-6">
            <div className="min-w-0">
              <p className="text-xs text-hero-muted">What you get</p>
              <p className="mt-1 font-display text-[clamp(24px,2.4vw,32px)] font-semibold leading-tight tracking-[-0.02em] text-hero-foreground [font-variant-numeric:tabular-nums]">{offer.amount}</p>
              <p className="mt-1 text-xs text-hero-muted [font-variant-numeric:tabular-nums]">{offer.rewardLabel}</p>
              <div className="mt-3 flex flex-wrap items-center gap-2.5">
                <ModelLogos offer={offer} />
                <DailyLoginBadge offer={offer} />
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <Button asChild className="border-white bg-white text-[hsl(232_45%_15%)] hover:bg-white/90 hover:border-white">
                <a href={offer.url} target="_blank" rel="noopener noreferrer">Visit {offer.id === "muse" ? "Muse" : "provider"}<Icon name="external" className="h-4 w-4" /></a>
              </Button>
              <SaveButton id={offer.id} provider={offer.provider} showLabel className="border-white/20 bg-white/10 text-white hover:bg-white/20 hover:border-white/30" />
            </div>
          </div>
        </div>
      </section>

      <div className="shell safe-px pt-10 md:pt-12">
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-16">
          <aside className="min-w-0 lg:order-2 lg:sticky lg:top-[96px]" aria-label="Offer facts" data-reveal="">
            <div className="rounded-2xl border border-border bg-card p-5 shadow-card sm:p-6">
              {(offer.code || offer.codes?.length) && (
                <div className="space-y-3">
                  {offer.code && <CopyField label={offer.codeLabel ?? "Redeem code"} value={offer.code} />}
                  {offer.codes?.map((extra) => <CopyField key={extra.value} label={extra.label} value={extra.value} />)}
                </div>
              )}
              <dl className={offer.code || offer.codes?.length ? "mt-4 border-t border-border pt-1" : ""}>
                {([
                  ["To get started", offer.requirement],
                  ["Refresh", offer.refresh],
                  ["Access", offer.access],
                  ...(offer.deadline ? [["Redeem by", offer.deadline] as const] : []),
                  ["Last checked", <time dateTime={offer.checkedAt}>{formatCheckedDate(offer.checkedAt)}</time>],
                ] as [string, React.ReactNode][]).map(([term, detail]) => (
                  <div key={term} className="border-b border-border py-3 last:border-b-0">
                    <dt className="text-2xs text-muted-foreground">{term}</dt>
                    <dd className="mt-1 text-[13px] font-medium leading-relaxed [font-variant-numeric:tabular-nums]">{detail}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>

          <div className="min-w-0 lg:order-1">
            {offer.notice && (
              <div className={`mb-7 flex items-start gap-3 rounded-xl border p-4 ${offer.availability === "offline" ? "border-warning/25 bg-warning/10" : "border-primary/20 bg-accent"}`} data-reveal="">
                <Icon name="clock" className={`mt-0.5 h-5 w-5 shrink-0 ${offer.availability === "offline" ? "text-warning" : "text-primary"}`} />
                <div>
                  <strong className="block text-[13px] font-semibold">{offer.notice.title}</strong>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{offer.notice.description}</p>
                </div>
              </div>
            )}

            <section aria-labelledby="included-title" className={sectionBase} data-reveal="">
              <h2 id="included-title" className={sectionTitle}>What’s included</h2>
              <ul className="mt-4 grid list-none gap-3.5 p-0">
                {offer.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2.5 text-sm leading-[1.8] text-muted-foreground">
                    <Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-success" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="claim-title" className={sectionBase} data-reveal="">
              <div className="flex items-baseline justify-between gap-4">
                <h2 id="claim-title" className={sectionTitle}>How to claim</h2>
                <span className="whitespace-nowrap text-2xs text-muted-foreground [font-variant-numeric:tabular-nums]">{offer.steps.length} steps</span>
              </div>
              <ol className="mt-5 grid list-none gap-6 p-0">
                {offer.steps.map((step, index) => (
                  <li key={step.title} className="grid grid-cols-[29px_minmax(0,1fr)] items-start gap-3.5">
                    <span aria-hidden="true" className="mt-0.5 grid h-7 w-7 place-items-center rounded-full border border-border bg-card text-xs font-semibold">{index + 1}</span>
                    <div>
                      <h3 className="text-[15px] font-semibold leading-snug">{step.title}</h3>
                      {step.description && <p className="mt-1.5 text-sm leading-[1.8] text-muted-foreground">{step.description}</p>}
                      {step.items && <ul className="mt-1.5 list-disc space-y-1.5 pl-4 text-sm leading-[1.8] text-muted-foreground">{step.items.map((item) => <li key={item}>{item}</li>)}</ul>}
                      {step.link && <div className="mt-2.5"><ArrowLink href={step.link.url} external>{step.link.label}</ArrowLink></div>}
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            {offer.referrals && (
              <section aria-labelledby="referrals-title" className={sectionBase} data-reveal="">
                <div className="flex items-baseline justify-between gap-4">
                  <h2 id="referrals-title" className={sectionTitle}>{offer.referrals.title}</h2>
                  <span className="whitespace-nowrap text-2xs text-muted-foreground [font-variant-numeric:tabular-nums]">{offer.referrals.links.length} referral lanes</span>
                </div>
                <p className="mt-3 text-sm leading-[1.8] text-muted-foreground">{offer.referrals.intro}</p>
                <ul className="mt-4 grid list-none gap-3 p-0">
                  {offer.referrals.links.map((link) => (
                    <li key={link.url} className="grid gap-1.5 rounded-xl border border-border bg-card p-4">
                      <h3 className="text-sm font-semibold">{link.title}</h3>
                      <p className="text-[13px] leading-relaxed text-muted-foreground">{link.reward}</p>
                      {link.code && <code className="w-fit justify-self-start rounded-md border border-border bg-background px-2 py-0.5 font-mono text-xs">{link.code}</code>}
                      <div className="mt-1"><ArrowLink href={link.url} external>Open in Telegram</ArrowLink></div>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <section aria-labelledby="models-title" className={sectionBase} data-reveal="">
              <h2 id="models-title" className={sectionTitle}>Models &amp; access</h2>
              {offer.models.length > 0 && (
                <ul className="mb-4 mt-4 flex list-none flex-wrap gap-2 p-0">
                  {offer.models.map((model) => (
                    <li key={model} className="rounded-lg border border-border bg-card px-2.5 py-1.5 text-xs">{model}</li>
                  ))}
                </ul>
              )}
              <p className="mt-4 text-sm leading-[1.8] text-muted-foreground">{offer.modelNote}</p>
              {offer.apiBase && <div className="mt-4 max-w-[480px]"><CopyField label="API base URL" value={offer.apiBase} /></div>}
              {(offer.modelsUrl || offer.docsUrl) && (
                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2.5">
                  {offer.modelsUrl && <ArrowLink href={offer.modelsUrl} external>View model list</ArrowLink>}
                  {offer.docsUrl && <ArrowLink href={offer.docsUrl} external>Provider documentation</ArrowLink>}
                </div>
              )}
            </section>

            <section aria-labelledby="conditions-title" className={sectionBase} data-reveal="">
              <h2 id="conditions-title" className={sectionTitle}>Good to know</h2>
              <ul className="mt-4 list-disc space-y-3 pl-4 text-sm leading-[1.8] text-muted-foreground">
                {offer.conditions.map((condition) => <li key={condition}>{condition}</li>)}
              </ul>
            </section>

            <section aria-labelledby="sources-title" className={sectionBase} data-reveal="">
              <div className="flex items-baseline justify-between gap-4">
                <h2 id="sources-title" className={sectionTitle}>Sources &amp; verification</h2>
                <time dateTime={offer.checkedAt} className="whitespace-nowrap text-2xs text-muted-foreground">{formatCheckedDate(offer.checkedAt)}</time>
              </div>
              <p className="mt-3 text-sm leading-[1.8] text-muted-foreground">{offer.sourceNote}</p>
              <ul className="mt-4 list-none p-0">
                {offer.sources.map((source) => (
                  <li key={source.url} className="border-b border-border last:border-b-0">
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2.5 py-3 text-xs outline-none transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                    >
                      <Icon name="link" className="h-4 w-4 shrink-0 text-muted-foreground" />
                      <span className="min-w-0">
                        {source.label}
                        <small className="mt-0.5 block text-2xs text-muted-foreground">{new URL(source.url).hostname}</small>
                      </span>
                      <Icon name="external" className="ml-auto h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform duration-200 ease-out motion-safe:hover:-translate-y-0.5 motion-safe:hover:translate-x-0.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
