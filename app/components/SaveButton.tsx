"use client";

import type { MouseEvent } from "react";
import { cn } from "../../lib/utils";
import Icon from "./Icon";
import { useSavedOffers } from "./SavedOffersProvider";
import { Button } from "./ui/button";

export default function SaveButton({ id, provider, showLabel = false, className }: { id: string; provider: string; showLabel?: boolean; className?: string }) {
  const { savedIds, loaded, toggleSaved } = useSavedOffers();
  const saved = savedIds.includes(id);

  function save(event: MouseEvent<HTMLButtonElement>) {
    toggleSaved(id);
    if (event.detail === 0 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const icon = event.currentTarget.querySelector("svg");
    if (!icon || typeof icon.animate !== "function") return;
    icon.getAnimations().forEach((animation) => animation.cancel());
    icon.animate([{ transform: "scale(0.82)", opacity: 0.65 }, { transform: "scale(1)", opacity: 1 }], { duration: 210, easing: "cubic-bezier(0.22, 1, 0.36, 1)" });
  }

  if (showLabel) {
    return (
      <Button
        type="button"
        variant={saved ? "accent" : "secondary"}
        size="sm"
        className={className}
        aria-label={`${saved ? "Unsave" : "Save"} ${provider}`}
        aria-pressed={saved}
        disabled={!loaded}
        onClick={save}
        title={saved ? "Remove from saved offers" : "Save for later"}
      >
        <Icon name="bookmark" filled={saved} className="h-4 w-4" />
        {saved ? "Saved" : "Save offer"}
      </Button>
    );
  }

  return (
    <button
      type="button"
      className={cn(
        "grid h-11 w-11 place-items-center rounded-lg outline-none transition-[background-color,color] duration-200 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 sm:h-10 sm:w-10",
        saved ? "bg-accent/70 text-primary hover:bg-accent" : "text-muted-foreground hover:bg-muted hover:text-foreground",
        className
      )}
      aria-label={`${saved ? "Unsave" : "Save"} ${provider}`}
      aria-pressed={saved}
      disabled={!loaded}
      onClick={save}
      title={saved ? "Remove from saved offers" : "Save for later"}
    >
      <Icon name="bookmark" filled={saved} />
    </button>
  );
}
