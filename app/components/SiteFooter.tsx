import Link from "next/link";

const footerLinks = [
  { href: "/about", label: "About" },
  { href: "https://github.com/Slightsmile/Tokenshelf", label: "Star on GitHub", external: true },
  { href: "https://www.tokentracker.cc/", label: "TokenTracker", external: true },
  { href: "https://github-treasure.vercel.app/", label: "GitHub Treasure", external: true },
];

export default function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="shell grid gap-4 py-8 md:grid-cols-[1fr_auto_1fr] md:items-center md:gap-6">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 md:justify-self-start">
          <Link href="/" className="font-display text-[15px] font-semibold tracking-tight text-foreground">TokenShelf.</Link>
          <span className="text-[13px] text-muted-foreground">Good AI access, all in one place.</span>
        </div>
        <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 md:justify-self-center">
          {footerLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              {...("external" in link && link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="text-[13px] text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:rounded focus-visible:ring-2 focus-visible:ring-ring"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <span className="whitespace-nowrap text-[13px] text-muted-foreground md:justify-self-end">© 2026 TokenShelf</span>
      </div>
    </footer>
  );
}
