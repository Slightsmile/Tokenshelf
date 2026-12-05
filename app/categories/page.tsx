import type { Metadata } from "next";
import Link from "next/link";
import { categories, offers } from "../../lib/offers";
import Icon from "../components/Icon";
import PageShell from "../components/PageShell";

export const metadata: Metadata = { title: "Free AI offer categories", description: "Explore free AI offers for developer APIs, chat, agents, and multimodal tools.", alternates: { canonical: "/categories" } };

export default function CategoriesPage() {
  return (
    <PageShell title="Find your kind of AI." intro="Start with what you want to try.">
      <div className="border-t border-border">
        {categories.map((category) => {
          const count = offers.filter((offer) => offer.category === category.name).length;
          return (
            <Link className="group grid grid-cols-[38px_minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1 border-b border-border py-5 outline-none transition-colors focus-visible:bg-muted/60 hover:bg-muted/60 sm:gap-x-5" href={`/browse?category=${encodeURIComponent(category.name)}`} key={category.name}>
              <span className="grid h-[38px] w-[38px] place-items-center rounded-lg bg-accent text-accent-foreground transition-transform duration-200 ease-out motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:scale-105">
                <Icon name={category.icon} className="h-[17px] w-[17px]" />
              </span>
              <div className="min-w-0">
                <h2 className="text-[17px] font-semibold tracking-tight transition-colors group-hover:text-primary">{category.name}</h2>
                <p className="mt-0.5 text-xs text-muted-foreground">{category.description}</p>
              </div>
              <span className="text-xs text-muted-foreground [font-variant-numeric:tabular-nums]">{count} {count === 1 ? "offer" : "offers"}</span>
            </Link>
          );
        })}
      </div>
    </PageShell>
  );
}
