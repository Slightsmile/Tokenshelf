import Link from "next/link";
import { categories, featuredOffers, landingMoreOffers, offers } from "../lib/offers";
import { modelFamilyInfo, modelFamilyOrder } from "../lib/model-families";
import HeroShelf from "./components/HeroShelf";
import Icon from "./components/Icon";
import OfferCard from "./components/OfferCard";
import OfferRow from "./components/OfferRow";
import ArrowLink from "./components/ArrowLink";
import JsonLd from "./components/JsonLd";
import { Button } from "./components/ui/button";
import { absoluteUrl } from "../lib/site";

const heroOffers = featuredOffers.slice(0, 3);

function InfectechMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" fill="currentColor" aria-hidden="true" className={className}>
      <polygon points="30,6 44,12 44,90 30,84" />
      <polygon points="54,14 72,20 72,38 54,32" />
      <polygon points="54,44 72,50 72,92 54,86" />
    </svg>
  );
}

function SectionHeading({ title, intro, link, id, className }: { title: React.ReactNode; intro?: string; link?: React.ReactNode; id?: string; className?: string }) {
  return (
    <div className={className ?? "mb-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 md:mb-7"} data-reveal="">
      <div>
        <h2 id={id} className="font-display text-[clamp(22px,2.2vw,30px)] font-semibold leading-tight tracking-[-0.02em]">{title}</h2>
        {intro && <p className="mt-1.5 text-sm text-muted-foreground">{intro}</p>}
      </div>
      {link}
    </div>
  );
}

export default function Home() {
  const faq = [
    { question: "What is TokenShelf?", answer: "TokenShelf is a directory of free AI credits, API tokens, trials, and tools. Each listing explains the offer, requirements, limits, claim steps, and verification status." },
    { question: "Are TokenShelf offers verified?", answer: "Each offer has a confirmed, partial, or community label. Confirmed details come from a provider's public information; partial and community listings explain what still needs checking." },
    { question: "How can I submit a free AI offer?", answer: "Use the Submit an offer page to share the provider link, free amount, eligibility, and claim instructions. TokenShelf reviews submissions before listing them." },
    { question: "Do offers expire?", answer: "Some do. Each offer shows its refresh schedule, daily limits, and any redeem-by deadline, plus the date we last checked the details." },
  ];
  const structuredData = [
    { "@context": "https://schema.org", "@type": "WebSite", name: "TokenShelf", url: absoluteUrl(), description: "A directory of free AI credits, API tokens, trials, and tools.", potentialAction: { "@type": "SearchAction", target: `${absoluteUrl("/browse")}?q={search_term_string}`, "query-input": "required name=search_term_string" } },
    { "@context": "https://schema.org", "@type": "Organization", name: "TokenShelf", url: absoluteUrl(), sameAs: ["https://github.com/Slightsmile/Tokenshelf"] },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map(({ question, answer }) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) },
  ];
  return (
    <main id="main">
      <JsonLd data={structuredData} />

      {/* Bento hero: headline tile, the shelf, and a way in by model. */}
      <section className="bg-hero text-hero-foreground" aria-labelledby="hero-title">
        <div className="shell grid gap-3 py-6 md:py-10 lg:grid-cols-12 lg:gap-3.5 lg:py-12">
          <div className="relative flex flex-col justify-center overflow-hidden rounded-2xl border border-white/10 bg-[hsl(233_50%_20%)] p-7 motion-safe:animate-hero-arrive sm:p-10 lg:col-span-7 lg:row-span-2 dark:border-border dark:bg-[hsl(232_38%_15%)]">
            <h1 id="hero-title" className="font-display text-[clamp(38px,4.6vw,72px)] font-semibold leading-[1.05] tracking-[-0.025em] text-hero-foreground">
              More AI.<br />
              <span className="text-[hsl(233_88%_74%)]">Less spend.</span>
            </h1>
            <p className="mt-4 max-w-[48ch] text-[15px] leading-relaxed text-hero-muted">
              Free credits, token offers, and useful AI tools. All the details. None of the digging.
            </p>
            <form action="/browse" method="get" className="mt-6 flex max-w-[520px] items-center gap-1.5 rounded-xl bg-card p-1.5 shadow-search focus-within:ring-2 focus-within:ring-ring/40">
              <label className="flex min-w-0 flex-1 items-center gap-2.5 pl-2.5 text-muted-foreground">
                <Icon name="search" className="h-[18px] w-[18px]" />
                <input type="search" name="q" placeholder="Search models or providers" aria-label="Search AI offers" className="min-h-10 w-full min-w-0 border-0 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground/80" />
              </label>
              <Button type="submit" size="sm" className="min-h-10 gap-1.5">Explore<Icon name="arrow" className="h-4 w-4" /></Button>
            </form>
            <p className="mt-4 text-xs text-hero-muted">
              <span className="font-semibold text-hero-foreground [font-variant-numeric:tabular-nums]">{offers.length} offers</span> to give your next idea a head start.
            </p>
          </div>

          <div className="flex min-w-0 flex-col rounded-2xl border border-white/10 bg-[hsl(232_40%_15%)] motion-safe:animate-hero-arrive [animation-delay:70ms] lg:col-span-5 dark:border-border dark:bg-card" data-reveal="">
            <div className="flex items-center justify-between px-5 pb-1 pt-4">
              <h2 className="text-[13px] font-semibold text-hero-foreground">On the shelf</h2>
              <Link href="/browse" className="text-xs text-hero-muted outline-none transition-colors hover:text-hero-foreground focus-visible:ring-2 focus-visible:ring-ring">All offers</Link>
            </div>
            <HeroShelf offers={heroOffers.map(({ id, provider, amount, tone, mark, models, modelFamilies, availability, category, dailyLogin, refresh }) => ({ id, provider, amount, tone, mark, models, modelFamilies, availability, category, dailyLogin, refresh }))} />
          </div>

          <div className="rounded-2xl border border-white/10 bg-[hsl(232_40%_15%)] p-5 motion-safe:animate-hero-arrive [animation-delay:140ms] lg:col-span-5 dark:border-border dark:bg-card" data-reveal="">
            <h2 className="text-[13px] font-semibold text-hero-foreground">Browse by model</h2>
            <div className="mt-3.5 grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-3 xl:grid-cols-4">
              {modelFamilyOrder.map((family) => {
                const info = modelFamilyInfo[family];
                return (
                  <Link key={family} href={`/browse?model=${family}`} title={info.name} className="flex min-w-0 items-center gap-2 rounded-lg bg-white/5 px-2.5 py-2 text-xs font-medium text-hero-foreground outline-none transition-colors hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-ring dark:bg-muted/60 dark:hover:bg-muted">
                    <img src={`/model-logos/${info.logo}`} alt="" width={20} height={20} loading="lazy" decoding="async" className={`h-5 w-5 shrink-0 object-contain${info.mono ? " dark:invert" : ""}`} />
                    <span className="truncate">{info.name.split(" / ")[0]}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Featured: three cards with tinted reward panels. */}
      <section className="shell mt-14 md:mt-20" id="featured" aria-labelledby="featured-title">
        <SectionHeading
          id="featured-title"
          title={<>Featured offers<span className="text-primary">.</span></>}
          intro="Big token drops and useful everyday access."
          link={<ArrowLink href="/browse">Browse all {offers.length}</ArrowLink>}
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {featuredOffers.slice(0, 3).map((offer, index) => <OfferCard offer={offer} variant="featured" revealDelay={index * 65} key={offer.id} />)}
        </div>
      </section>

      {/* More offers: a quiet full-width band with the list in one panel. */}
      <section className="mt-16 border-y border-border bg-muted/40 py-12 md:mt-24 md:py-16" aria-labelledby="other-title">
        <div className="shell" data-reveal="">
          <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-card">
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-border px-5 py-4 sm:px-7">
              <div>
                <h2 id="other-title" className="font-display text-lg font-semibold tracking-tight">More offers</h2>
                <p className="mt-0.5 text-xs text-muted-foreground">More free access to explore.</p>
              </div>
              <ArrowLink href="/methodology" variant="quiet">How we check</ArrowLink>
            </div>
            <div className="hidden border-b border-border px-4 py-2.5 text-2xs font-medium text-muted-foreground sm:grid sm:grid-cols-[minmax(0,1.35fr)_minmax(190px,1fr)_minmax(150px,0.9fr)_96px] sm:items-center sm:gap-6 sm:px-7" aria-hidden="true">
              <span>Offer</span><span>What you get</span><span>Models</span><span />
            </div>
            {landingMoreOffers.map((offer, index) => <OfferRow offer={offer} reveal revealDelay={index * 45} key={offer.id} />)}
          </div>
        </div>
      </section>

      {/* Categories: roomy tiles. */}
      <section className="shell mt-14 md:mt-20" aria-labelledby="category-title">
        <SectionHeading
          id="category-title"
          title="Find your kind of AI"
          link={<ArrowLink href="/categories" variant="quiet">All categories</ArrowLink>}
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category, index) => {
            const count = offers.filter((offer) => offer.category === category.name).length;
            return (
              <Link
                href={`/browse?category=${encodeURIComponent(category.name)}`}
                className="group relative rounded-2xl border border-border bg-card p-5 shadow-card outline-none transition-[border-color,box-shadow] duration-200 ease-out motion-safe:hover:-translate-y-1 hover:border-primary/35 hover:shadow-lift focus-visible:ring-2 focus-visible:ring-ring"
                data-reveal=""
                data-reveal-delay={index * 45}
                key={category.name}
              >
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent text-accent-foreground transition-transform duration-200 ease-out motion-safe:group-hover:scale-105">
                  <Icon name={category.icon} className="h-5 w-5" />
                </span>
                <strong className="mt-4 block text-[15px] font-semibold transition-colors group-hover:text-primary">{category.name}</strong>
                <span className="mt-1 block text-xs text-muted-foreground">{category.description}</span>
                <span className="mt-3 block text-2xs text-muted-foreground [font-variant-numeric:tabular-nums]">{count} {count === 1 ? "offer" : "offers"}</span>
                <Icon name="arrow" className="absolute right-5 top-5 h-4 w-4 text-muted-foreground/50 transition-all duration-200 ease-out motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:text-primary" />
              </Link>
            );
          })}
        </div>
      </section>

      {/* FAQ: plain rows, two columns. */}
      <section className="shell mt-14 md:mt-20" aria-labelledby="answers-title">
        <SectionHeading
          id="answers-title"
          title="Free AI offers, explained clearly."
          intro="Quick answers before you choose an offer."
          link={<ArrowLink href="/methodology" variant="quiet">How we check</ArrowLink>}
        />
        <div className="grid grid-cols-1 gap-x-14 md:grid-cols-2">
          {faq.map((item) => (
            <div key={item.question} className="border-b border-border py-5" data-reveal="">
              <h3 className="text-[15px] font-semibold tracking-tight">{item.question}</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">{item.answer}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Submit banner: the indigo bookend. */}
      <section className="shell mb-3 mt-14 md:mb-4 md:mt-20" data-reveal="">
        <div className="flex flex-col gap-5 rounded-2xl bg-hero p-7 text-hero-foreground sm:flex-row sm:items-center sm:gap-6 sm:p-10">
          <div className="flex items-center gap-4 sm:min-w-0 sm:flex-1">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white/10">
              <Icon name="plus" className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <h2 className="font-display text-xl font-semibold tracking-tight text-hero-foreground">Found something good?</h2>
              <p className="mt-1 text-[13px] text-hero-muted">Share an offer. Give someone else a head start.</p>
            </div>
          </div>
          <Button asChild size="sm" className="w-full border-white bg-white text-[hsl(232_45%_15%)] hover:bg-white/90 hover:border-white sm:w-auto">
            <Link href="/submit">Share an offer<Icon name="arrow" className="h-4 w-4" /></Link>
          </Button>
        </div>
      </section>

      {/* Infectech: studio CTA for production engineering work. */}
      <section className="shell mb-16 md:mb-24" aria-labelledby="infectech-title" data-reveal="">
        <div className="flex flex-col gap-5 rounded-2xl border border-border bg-card p-7 shadow-card sm:flex-row sm:items-center sm:gap-6 sm:p-10">
          <div className="flex items-center gap-4 sm:min-w-0 sm:flex-1">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-accent text-accent-foreground">
              <InfectechMark className="h-6 w-6" />
            </span>
            <div className="min-w-0">
              <h2 id="infectech-title" className="font-display text-xl font-semibold tracking-tight">Ready to go from prototype to production?</h2>
              <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">Infectech builds modern AI systems, SaaS platforms, and custom software solutions.</p>
            </div>
          </div>
          <Button asChild size="sm" variant="secondary" className="w-full sm:w-auto">
            <a href="https://infec.tech" target="_blank" rel="noopener noreferrer">infec.tech<Icon name="external" className="h-4 w-4" /></a>
          </Button>
        </div>
      </section>
    </main>
  );
}
