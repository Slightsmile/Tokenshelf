export default function PageShell({ children, title, intro }: { children: React.ReactNode; title: React.ReactNode; intro?: string }) {
  return (
    <main id="main" className="shell safe-px min-h-[calc(100svh-72px-160px)] pb-20 pt-10 md:pt-14">
      <header className="mb-8 md:mb-10">
        <h1 className="font-display text-[clamp(28px,3.2vw,40px)] font-semibold leading-[1.15] tracking-[-0.02em]">{title}</h1>
        {intro && <p className="mt-3 max-w-[68ch] text-[15px] leading-relaxed text-muted-foreground">{intro}</p>}
      </header>
      {children}
    </main>
  );
}
