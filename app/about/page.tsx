import type { Metadata } from "next";
import ArrowLink from "../components/ArrowLink";
import PageShell from "../components/PageShell";

export const metadata: Metadata = {
  title: "About",
  description: "TokenShelf is an initiative to make useful AI access easier to find for everyone.",
  alternates: { canonical: "/about" },
};

const railSection = "border-t border-border py-9 first:border-t-0 first:pt-1 lg:grid lg:grid-cols-[minmax(200px,320px)_minmax(0,1fr)] lg:gap-x-16";
const railHeading = "font-display text-xl font-semibold tracking-[-0.01em] lg:sticky lg:top-[96px] lg:self-start";
const body = "max-w-[88ch] text-sm leading-[1.8] text-muted-foreground";

export default function AboutPage() {
  return (
    <PageShell title="Free AI for all." intro="TokenShelf makes worthwhile free AI offers easier to find, understand, and use.">
      <div>
        <section className={railSection}>
          <h2 className={railHeading}>Why TokenShelf exists</h2>
          <div className="mt-4 lg:col-start-2 lg:mt-0">
            <p className={body}>Useful AI should not be difficult to access. This initiative collects free credits, token allowances, trials, tools, and APIs in one place, so more people can build, learn, and experiment without cost being the first barrier.</p>
            <p className={`${body} mt-3.5`}>Each listing aims to make the practical details clear: what is free, how to claim it, any limits to expect, and where the information came from.</p>
          </div>
        </section>
        <section className={railSection}>
          <h2 className={railHeading}>Share an offer</h2>
          <div className="mt-4 lg:col-start-2 lg:mt-0">
            <p className={body}>Know a good free AI offer? You can submit it for review and help someone else discover it.</p>
            <div className="mt-4"><ArrowLink href="/submit">Submit an offer</ArrowLink></div>
          </div>
        </section>
        <section className={railSection}>
          <h2 className={railHeading}>For companies</h2>
          <div className="mt-4 lg:col-start-2 lg:mt-0">
            <p className={body}>If your company has a free offer and would like to attract customers by featuring it at the top of TokenShelf, contact <a href="mailto:akibh987@gmail.com" className="text-primary underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">akibh987@gmail.com</a>.</p>
          </div>
        </section>
        <section className={railSection}>
          <h2 className={railHeading}>Follow the project</h2>
          <div className="mt-4 lg:col-start-2 lg:mt-0">
            <p className={body}>Explore more of the work behind TokenShelf, or support the project with a GitHub star.</p>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
              <ArrowLink href="https://mohi-uddin.dev" external>Visit Mohi Uddin&apos;s portfolio</ArrowLink>
              <ArrowLink href="https://github.com/Slightsmile/Tokenshelf" external>Star TokenShelf on GitHub</ArrowLink>
            </div>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
