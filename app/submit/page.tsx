"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Icon from "../components/Icon";
import PageShell from "../components/PageShell";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";

const formEndpoint = "https://formspree.io/f/xlgqpkwg";

const labelClass = "block text-[13px] font-medium";
const optionalClass = "text-2xs font-normal text-muted-foreground";
const inputClass = "mt-2";

export default function SubmitPage() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const readyHeading = useRef<HTMLHeadingElement>(null);

  useEffect(() => { if (submitted) readyHeading.current?.focus(); }, [submitted]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;
    const data = new FormData(event.currentTarget);
    setSubmitting(true);
    setError("");
    try {
      const response = await fetch(formEndpoint, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (!response.ok) {
        setError("Your offer couldn’t be submitted. Please try again in a moment.");
        return;
      }
      setSubmitted(true);
    } catch {
      setError("We couldn’t connect. Check your internet connection and try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <PageShell title="Share a good find." intro="Found a free offer? Send us the details so someone else can try it.">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-16">
        {submitted ? (
          <section className="min-w-0">
            <span className="mb-5 grid h-11 w-11 place-items-center rounded-xl bg-success/10 text-success">
              <Icon name="check" />
            </span>
            <h2 ref={readyHeading} tabIndex={-1} className="font-display text-xl font-semibold tracking-tight outline-none">Thanks for sharing!</h2>
            <p className="mt-2 text-[13px] text-muted-foreground">Your offer has been submitted for review.</p>
            <div className="mt-6">
              <Button variant="secondary" size="sm" type="button" onClick={() => setSubmitted(false)}>Submit another offer<Icon name="arrow" className="h-4 w-4" /></Button>
            </div>
          </section>
        ) : (
          <form className="min-w-0" action={formEndpoint} method="post" onSubmit={submit} aria-busy={submitting}>
            <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2">
              <label className={labelClass}>Offer name<Input required name="title" maxLength={160} placeholder="e.g. Free starter API credits" className={inputClass} /></label>
              <label className={labelClass}>Provider<Input required name="provider" maxLength={100} placeholder="e.g. Qronos AI" className={inputClass} /></label>
            </div>
            <label className={`${labelClass} mt-5 block`}>Provider or offer link<Input required name="url" type="url" placeholder="https://" className={inputClass} /></label>
            <div className="mt-5 grid gap-x-4 gap-y-5 sm:grid-cols-2">
              <label className={labelClass}>What’s free?<Input required name="amount" maxLength={160} placeholder="e.g. 10 million tokens" className={inputClass} /></label>
              <label className={labelClass}>Invite or redeem code <span className={optionalClass}>(optional)</span><Input name="code" maxLength={100} placeholder="If the offer needs one" className={inputClass} /></label>
            </div>
            <label className={`${labelClass} mt-5 block`}>How do you claim it?
              <textarea
                required
                name="instructions"
                maxLength={5000}
                placeholder="Include the claim steps, requirements, limits, and any expiry date."
                rows={5}
                className="mt-2 block w-full rounded-lg border border-input bg-card px-3.5 py-2.5 text-sm text-foreground outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-muted-foreground/80 focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-ring/25"
              />
            </label>
            {error && <p className="mt-4 text-[13px] leading-relaxed text-red-600 dark:text-red-400" role="alert">{error}</p>}
            <div className="mt-6 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <Button type="submit" disabled={submitting}>{submitting ? "Submitting…" : "Submit an offer"}<Icon name="arrow" className="h-4 w-4" /></Button>
              <p role="status" className="max-w-[36ch] text-2xs leading-relaxed text-muted-foreground">{submitting ? "Sending your offer…" : "We’ll review the details before adding your offer."}</p>
            </div>
          </form>
        )}
        <aside className="border-t border-border pt-6 lg:border-t-0 lg:pt-1.5">
          <h2 className="text-sm font-semibold">The useful details</h2>
          <ul className="mt-3 list-disc space-y-3 pl-4 text-[13px] leading-relaxed text-muted-foreground">
            <li>The free amount and what it can be used for.</li>
            <li>Who can claim it and how to get started.</li>
            <li>Any code, deadline, daily limit, or reset schedule.</li>
            <li>A provider page or documentation link.</li>
          </ul>
        </aside>
      </div>
    </PageShell>
  );
}
