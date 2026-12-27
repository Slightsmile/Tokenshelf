"use client";

import { useEffect, useMemo, useState } from "react";
import { categories } from "../../lib/offer-categories";
import type { OfferSummary } from "../../lib/offer-summary";
import { getModelFamilies, modelFamilyInfo, modelFamilyOrder, type ModelFamily } from "../../lib/model-families";
import { cn } from "../../lib/utils";
import Icon from "./Icon";
import OfferCard from "./OfferCard";
import OfferRow from "./OfferRow";
import MotionResults from "./MotionResults";
import { Button } from "./ui/button";

const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "updated", label: "Recently Updated" },
  { value: "name-asc", label: "Name A to Z" },
  { value: "name-desc", label: "Name Z to A" },
] as const;
type SortOrder = typeof sortOptions[number]["value"];

const chipBase = "inline-flex min-h-9 cursor-pointer select-none items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 text-[13px] font-medium outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background aria-pressed:border-primary/40 aria-pressed:bg-accent aria-pressed:text-accent-foreground";

function FilterGroupLabel({ children }: { children: React.ReactNode }) {
  return <h3 className="text-2xs font-semibold uppercase tracking-wide text-muted-foreground/80">{children}</h3>;
}

export default function OfferDirectory({ offers, initialQuery = "", initialCategory = "", initialSort = "", initialModel = "" }: { offers: OfferSummary[]; initialQuery?: string; initialCategory?: string; initialSort?: string; initialModel?: string }) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(categories.some((item) => item.name === initialCategory) ? initialCategory : "");
  const [sort, setSort] = useState<SortOrder>(sortOptions.some((item) => item.value === initialSort) ? initialSort as SortOrder : "featured");
  const [model, setModel] = useState<ModelFamily | "">(modelFamilyOrder.includes(initialModel as ModelFamily) ? initialModel as ModelFamily : "");
  const [view, setView] = useState<"cards" | "list" | null>(null);

  useEffect(() => {
    const phone = window.matchMedia("(max-width: 767px)");
    function updateView() { setView(phone.matches ? "list" : "cards"); }
    updateView();
    phone.addEventListener("change", updateView);
    return () => phone.removeEventListener("change", updateView);
  }, []);

  useEffect(() => {
    const url = new URL(window.location.href);
    if (query.trim()) url.searchParams.set("q", query); else url.searchParams.delete("q");
    if (category) url.searchParams.set("category", category); else url.searchParams.delete("category");
    if (sort !== "featured") url.searchParams.set("sort", sort); else url.searchParams.delete("sort");
    if (model) url.searchParams.set("model", model); else url.searchParams.delete("model");
    window.history.replaceState(window.history.state, "", `${url.pathname}${url.search}`);
  }, [query, category, sort, model]);

  const filteredOffers = useMemo(() => {
    const normalized = query.toLowerCase().trim();
    const results = offers.filter((offer) => (!category || offer.category === category) && (!model || getModelFamilies(offer).includes(model)) && `${offer.provider} ${offer.title} ${offer.description} ${offer.amount} ${offer.category} ${offer.models.join(" ")} ${getModelFamilies(offer).map((family) => modelFamilyInfo[family].name).join(" ")} ${offer.code ?? ""} ${offer.codes?.map((extra) => extra.value).join(" ") ?? ""}`.toLowerCase().includes(normalized));
    if (sort === "featured") return results;
    if (sort === "updated") {
      const order = new Map(offers.map((offer, index) => [offer.id, index]));
      return results.sort((a, b) => b.checkedAt.localeCompare(a.checkedAt) || (order.get(a.id) ?? 0) - (order.get(b.id) ?? 0));
    }
    if (sort === "name-asc") return results.sort((a, b) => a.provider.localeCompare(b.provider) || a.id.localeCompare(b.id));
    return results.sort((a, b) => b.provider.localeCompare(a.provider) || a.id.localeCompare(b.id));
  }, [offers, query, category, sort, model]);

  function reset() { setQuery(""); setCategory(""); setModel(""); }

  const hasFilters = Boolean(query.trim() || category || model);

  return (
    <section className="directory grid grid-cols-1 gap-8 lg:grid-cols-[264px_minmax(0,1fr)] lg:gap-12" aria-label="AI offer directory" data-view={view ?? "auto"}>
      <aside className="flex flex-col gap-7 self-start lg:sticky lg:top-[96px]" aria-label="Search and filters">
        <label className="flex min-h-[52px] items-center gap-2.5 rounded-xl border border-border bg-card px-4 text-muted-foreground outline-none transition-[border-color,box-shadow] duration-200 focus-within:border-primary focus-within:ring-2 focus-within:ring-ring/25">
          <Icon name="search" className="h-[18px] w-[18px]" />
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search providers, models…" aria-label="Search offers" className="min-h-10 min-w-0 flex-1 border-0 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground/80" />
          {query && (
            <button type="button" className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring" onClick={() => setQuery("")} aria-label="Clear search">
              <Icon name="close" />
            </button>
          )}
        </label>

        <div className="flex flex-col gap-2.5">
          <FilterGroupLabel>Category</FilterGroupLabel>
          <div className="flex flex-wrap gap-2 lg:flex-col lg:items-stretch" role="group" aria-label="Filter by category">
            <button type="button" aria-pressed={category === ""} onClick={() => setCategory("")} className={cn(chipBase, "justify-between border-border bg-card text-muted-foreground hover:bg-muted hover:text-foreground lg:w-full")}>
              All offers<span className="text-2xs opacity-75 [font-variant-numeric:tabular-nums]">{offers.length}</span>
            </button>
            {categories.map((item) => (
              <button type="button" aria-pressed={category === item.name} onClick={() => setCategory(item.name)} key={item.name} className={cn(chipBase, "justify-between border-border bg-card text-muted-foreground hover:bg-muted hover:text-foreground lg:w-full")}>
                {item.name}<span className="text-2xs opacity-75 [font-variant-numeric:tabular-nums]">{offers.filter((offer) => offer.category === item.name).length}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-2.5">
          <FilterGroupLabel>Model family</FilterGroupLabel>
          <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1.5 lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0 lg:pb-0" role="group" aria-label="Filter by AI model family">
            <button type="button" aria-pressed={model === ""} onClick={() => setModel("")} className={cn(chipBase, "shrink-0 border-border bg-card text-muted-foreground hover:bg-muted hover:text-foreground")}>All models</button>
            {modelFamilyOrder.map((family) => {
              const info = modelFamilyInfo[family];
              return (
                <button type="button" aria-pressed={model === family} onClick={() => setModel(model === family ? "" : family)} key={family} title={info.name} className={cn(chipBase, "shrink-0 border-border bg-card text-muted-foreground hover:bg-muted hover:text-foreground")}>
                  <img src={`/model-logos/${info.logo}`} alt="" width={20} height={20} loading="lazy" decoding="async" className={`h-5 w-5 shrink-0 object-contain${info.mono ? " dark:invert" : ""}`} />
                  <span>{info.name.split(" / ")[0]}</span>
                </button>
              );
            })}
          </div>
        </div>

        {hasFilters && (
          <Button variant="ghost" size="sm" type="button" onClick={reset} className="w-fit">
            <Icon name="close" className="h-3.5 w-3.5" />Reset filters
          </Button>
        )}
      </aside>

      <div className="min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
          <p role="status" aria-live="polite" className="text-[13px] text-muted-foreground [overflow-wrap:anywhere]">
            <strong className="font-semibold text-foreground [font-variant-numeric:tabular-nums]">{filteredOffers.length}</strong> {filteredOffers.length === 1 ? "offer" : "offers"}{query.trim() && <> for <strong className="font-medium text-foreground">“{query.trim()}”</strong></>}
          </p>
          <div className="flex items-center gap-3">
            <label className="flex items-center gap-2 whitespace-nowrap text-xs text-muted-foreground">
              Sort by
              <select value={sort} onChange={(event) => setSort(event.target.value as SortOrder)} className="min-h-9 max-w-full cursor-pointer rounded-lg border border-border bg-card px-2.5 py-1.5 text-[13px] text-foreground outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring">
                {sortOptions.map((option) => <option value={option.value} key={option.value}>{option.label}</option>)}
              </select>
            </label>
            <div className="flex gap-0.5 rounded-lg border border-border bg-card p-1" role="group" aria-label="Offer view">
              <button type="button" aria-label="Card view" title="Card view" aria-pressed={view === "cards"} onClick={() => setView("cards")} className="grid h-8 w-9 place-items-center rounded-md text-muted-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring aria-pressed:bg-accent aria-pressed:text-accent-foreground">
                <Icon name="grid" />
              </button>
              <button type="button" aria-label="List view" title="List view" aria-pressed={view === "list"} onClick={() => setView("list")} className="grid h-8 w-9 place-items-center rounded-md text-muted-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring aria-pressed:bg-accent aria-pressed:text-accent-foreground">
                <Icon name="list" />
              </button>
            </div>
          </div>
        </div>
        <MotionResults revision={filteredOffers.map((offer) => offer.id).join(":")} view={view ?? "auto"}>
          {filteredOffers.length > 0 ? (
            <>
              {view !== "list" && (
                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {filteredOffers.map((offer) => <OfferCard offer={offer} key={offer.id} />)}
                </div>
              )}
              {view === "list" && (
                <div className="mt-2">
                  <div className="hidden border-b border-border px-4 py-2.5 text-2xs font-medium text-muted-foreground sm:grid sm:grid-cols-[minmax(0,1.35fr)_minmax(190px,1fr)_minmax(150px,0.9fr)_96px] sm:items-center sm:gap-6" aria-hidden="true">
                    <span>Offer</span><span>What you get</span><span>Models</span><span />
                  </div>
                  <div className="border-t border-border sm:border-t-0">
                    {filteredOffers.map((offer) => <OfferRow offer={offer} key={offer.id} />)}
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="mt-6 rounded-xl border border-dashed border-border px-6 py-16 text-center">
              <span className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-xl bg-muted text-muted-foreground"><Icon name="search" /></span>
              <h2 className="text-xl font-semibold tracking-tight">No offers found</h2>
              <p className="mx-auto mt-2 max-w-[48ch] text-[13px] text-muted-foreground">Try a different provider or model, or reset your filters.</p>
              <Button variant="secondary" size="sm" type="button" className="mt-5" onClick={reset}>Reset filters<Icon name="arrow" className="h-4 w-4" /></Button>
            </div>
          )}
        </MotionResults>
        <p className="mt-7 flex items-start gap-2 text-2xs leading-relaxed text-muted-foreground">
          <Icon name="link" className="mt-0.5 h-3.5 w-3.5" />
          Provider-confirmed details and community rewards are labeled on each offer page.
        </p>
      </div>
    </section>
  );
}
