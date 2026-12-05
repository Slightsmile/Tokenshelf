"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { cn } from "../../lib/utils";
import Icon from "./Icon";
import ThemeToggle from "./ThemeToggle";
import { useSavedOffers } from "./SavedOffersProvider";
import { Button } from "./ui/button";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "./ui/sheet";

export function Wordmark({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("inline-flex items-center gap-2.5 whitespace-nowrap font-display text-[22px] font-semibold tracking-[-0.02em]", className)} aria-label="TokenShelf home">
      <span aria-hidden="true" className="flex flex-col justify-center gap-1">
        <span className="h-1 w-[18px] rounded-[2px] bg-primary transition-transform duration-200 ease-out" />
        <span className="ml-0.5 h-1 w-[22px] rounded-[2px] bg-primary" />
        <span className="ml-1.5 h-1 w-[18px] rounded-[2px] bg-primary" />
      </span>
      <span>TokenShelf<span className="text-primary">.</span></span>
    </Link>
  );
}

const navLinks = [
  { href: "/browse", label: "Offers" },
  { href: "/categories", label: "Categories" },
  { href: "/integration", label: "API docs" },
  { href: "/methodology", label: "How it works" },
];

function NavLink({ href, label, onNavigate }: { href: string; label: string; onNavigate?: () => void }) {
  const pathname = usePathname();
  const current = pathname === href;
  return (
    <Link
      href={href}
      aria-current={current ? "page" : undefined}
      onClick={onNavigate}
      className={cn(
        "relative w-fit rounded-sm py-1 text-[13px] font-medium outline-none transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-200 after:ease-out hover:text-foreground hover:after:scale-x-100 focus-visible:ring-2 focus-visible:ring-ring aria-[current=page]:text-foreground aria-[current=page]:after:scale-x-100",
        current ? "text-foreground" : "text-muted-foreground"
      )}
    >
      {label}
    </Link>
  );
}

export default function SiteHeader() {
  const pathname = usePathname();
  const { savedIds } = useSavedOffers();
  const [open, setOpen] = useState(false);

  return (
    <header className="safe-px sticky top-0 z-40 border-b border-border bg-card/85 backdrop-blur-md">
      <div className="shell grid h-[72px] grid-cols-[1fr_auto] items-center gap-4 md:grid-cols-[1fr_auto_1fr] md:gap-6">
        <Wordmark className="justify-self-start" />
        <nav aria-label="Main navigation" className="hidden items-center justify-center gap-7 md:flex">
          {navLinks.map((link) => <NavLink key={link.href} {...link} />)}
        </nav>
        <div className="flex items-center justify-end gap-1.5">
          <ThemeToggle />
          <Link
            href="/saved"
            prefetch={false}
            aria-label={`Saved offers${savedIds.length ? `, ${savedIds.length} saved` : ""}`}
            aria-current={pathname === "/saved" ? "page" : undefined}
            className={cn(
              "hidden min-h-10 items-center gap-1.5 rounded-lg px-2.5 text-[13px] font-medium outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring sm:inline-flex",
              pathname === "/saved" || savedIds.length > 0 ? "text-foreground" : "text-muted-foreground"
            )}
          >
            <Icon name="bookmark" filled={savedIds.length > 0} className="h-4 w-4" />
            <span>Saved</span>
            {savedIds.length > 0 && (
              <span className="grid min-w-[18px] place-items-center rounded-md bg-accent px-1 text-2xs font-semibold [font-variant-numeric:tabular-nums] text-accent-foreground">{savedIds.length}</span>
            )}
          </Link>
          <Button asChild variant="secondary" size="sm" className="hidden sm:inline-flex">
            <Link href="/submit"><Icon name="plus" className="h-4 w-4" /><span><span className="lg:hidden">Submit</span><span className="hidden lg:inline">Submit an offer</span></span></Link>
          </Button>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              aria-label="Open menu"
              className="grid h-10 w-10 place-items-center rounded-lg text-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background md:hidden"
            >
              <Icon name="menu" />
            </SheetTrigger>
            <SheetContent className="w-[300px]">
              <SheetHeader>
                <SheetTitle asChild>
                  <div><Wordmark className="text-xl" /></div>
                </SheetTitle>
                <SheetDescription>Free AI credits, tokens, and tools.</SheetDescription>
              </SheetHeader>
              <nav aria-label="Mobile navigation" className="mt-2 flex flex-col gap-1">
                {navLinks.map((link) => (
                  <SheetClose asChild key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={pathname === link.href ? "page" : undefined}
                      className={cn(
                        "flex min-h-11 items-center rounded-lg px-3 text-[15px] font-medium outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring",
                        pathname === link.href ? "bg-accent text-accent-foreground" : "text-foreground"
                      )}
                    >
                      {link.label}
                    </Link>
                  </SheetClose>
                ))}
              </nav>
              <div className="mt-auto flex flex-col gap-2 border-t border-border pt-4">
                <SheetClose asChild>
                  <Button asChild variant="secondary">
                    <Link href="/submit"><Icon name="plus" className="h-4 w-4" />Submit an offer</Link>
                  </Button>
                </SheetClose>
                <SheetClose asChild>
                  <Button asChild variant="ghost">
                    <Link href="/saved"><Icon name="bookmark" className="h-4 w-4" />Saved offers{savedIds.length > 0 ? ` (${savedIds.length})` : ""}</Link>
                  </Button>
                </SheetClose>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
