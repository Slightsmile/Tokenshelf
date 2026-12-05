import type { Metadata } from "next";
import CopyField from "../components/CopyField";
import PageShell from "../components/PageShell";

export const metadata: Metadata = { title: "Connect free AI APIs", description: "Learn how to connect OpenAI-compatible and Anthropic-compatible AI APIs to coding tools, CLIs, agents, and SDKs.", alternates: { canonical: "/integration" } };

const discovery = `curl "$BASE_URL/models" \\\n  -H "Authorization: Bearer $API_KEY"`;

const aiInstruction = [
  "Connect the API I use to the tool I am configuring.",
  "",
  "Tool: [IDE, CLI, or agent name]",
  "Protocol: [OpenAI-compatible or Anthropic-compatible]",
  "Base URL: [paste the provider's base URL]",
  "API key env var: [e.g. OPENAI_API_KEY or ANTHROPIC_AUTH_TOKEN]",
  "",
  "Do this:",
  "1. Discover the available model IDs using the provider's models endpoint (usually GET [base URL]/models).",
  "2. Configure the tool with the base URL that matches its protocol.",
  "3. Choose a model ID returned by that call.",
  "4. Read the key from an environment variable; never hardcode it.",
  "5. Tell me which file or setting you changed, and ask before guessing any missing value.",
].join("\n");

const railSection = "border-t border-border py-9 first:border-t-0 first:pt-1 lg:grid lg:grid-cols-[minmax(200px,320px)_minmax(0,1fr)] lg:gap-x-16";
const railHeading = "font-display text-xl font-semibold tracking-[-0.01em] lg:sticky lg:top-[96px] lg:self-start";
const docsCopy = "max-w-[80ch] text-sm leading-relaxed text-muted-foreground";
const codeBlock = "overflow-x-auto rounded-lg border border-border bg-background p-3";
const codeInline = "break-all font-mono text-xs";

export default function IntegrationPage() {
  return (
    <PageShell
      title="Connect any compatible provider."
      intro="These steps work with any OpenAI- or Anthropic-compatible API. Point the tool at the provider's base URL, paste a key, and let it discover models."
    >
      <section className={railSection} aria-labelledby="docs-steps-title">
        <h2 id="docs-steps-title" className={railHeading}>Three things every tool needs</h2>
        <ol className="mt-4 flex list-none flex-col gap-3 p-0 lg:col-start-2 lg:mt-0">
          {[
            <><strong className="font-semibold text-foreground">An API key</strong> from your provider's dashboard.</>,
            <><strong className="font-semibold text-foreground">A base URL</strong> that matches the protocol the tool expects.</>,
            <><strong className="font-semibold text-foreground">A model ID</strong> from the provider's model list.</>,
          ].map((item, index) => (
            <li key={index} className="grid grid-cols-[28px_minmax(0,1fr)] items-start gap-3.5 text-sm leading-relaxed text-muted-foreground">
              <span className="grid h-7 w-7 place-items-center rounded-full border border-border bg-card text-xs font-semibold text-foreground">{index + 1}</span>
              <span>{item}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className={railSection} aria-labelledby="docs-base-title">
        <h2 id="docs-base-title" className={railHeading}>Pick the right base URL</h2>
        <div className="mt-4 lg:col-start-2 lg:mt-0">
          <p className={docsCopy}>Use the OpenAI-compatible URL for most IDEs, CLIs, and agents. Use the Anthropic-compatible URL only when a tool explicitly asks for Anthropic Messages.</p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 sm:gap-5">
            <div className="min-w-0">
              <span className="inline-block rounded-md border border-border bg-card px-2 py-1 text-2xs font-medium text-muted-foreground">OpenAI-compatible</span>
              <pre className={`${codeBlock} mt-2`}><code className="whitespace-pre font-mono text-xs leading-relaxed">https://&lt;provider-host&gt;/v1</code></pre>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">Most providers end in <code className={codeInline}>/v1</code>. The client adds <code className={codeInline}>/chat/completions</code> for you.</p>
            </div>
            <div className="min-w-0">
              <span className="inline-block rounded-md border border-border bg-card px-2 py-1 text-2xs font-medium text-muted-foreground">Anthropic-compatible</span>
              <pre className={`${codeBlock} mt-2`}><code className="whitespace-pre font-mono text-xs leading-relaxed">https://&lt;provider-host&gt;</code></pre>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">Usually the root URL without <code className={codeInline}>/v1</code>. Use the exact value from the provider's docs.</p>
            </div>
          </div>
          <ul className="mt-5 list-disc space-y-2 pl-4 text-[13px] leading-relaxed text-muted-foreground">
            <li>Do not include <code className={codeInline}>/chat/completions</code> or <code className={codeInline}>/messages</code> in the base URL.</li>
            <li>If the provider publishes a separate compatibility URL, use that instead of guessing.</li>
            <li>Keep keys in environment variables or the tool's secret store, never in a commit.</li>
          </ul>
        </div>
      </section>

      <section className={railSection} aria-labelledby="docs-models-title">
        <h2 id="docs-models-title" className={railHeading}>Find models automatically</h2>
        <div className="mt-4 lg:col-start-2 lg:mt-0">
          <p className={docsCopy}>Most tools fetch the model list once you enter the base URL and key. If yours does not, run this with your key:</p>
          <div className="mt-4 max-w-[560px]"><CopyField label="Model discovery" value={discovery} /></div>
          <p className={`${docsCopy} mt-4`}>Use an <code className={codeInline}>id</code> from the response. If the provider does not expose <code className={codeInline}>/models</code>, copy an exact model ID from its model page.</p>
        </div>
      </section>

      <section className={railSection} aria-labelledby="docs-tools-title">
        <h2 id="docs-tools-title" className={railHeading}>Connect your tool</h2>
        <div className="mt-4 lg:col-start-2 lg:mt-0">
          <p className={docsCopy}>The setting names differ, but every tool below needs the same three values.</p>
          <dl className="mt-4">
            {[
              {
                term: "IDEs",
                items: [
                  <><strong className="font-semibold text-foreground">Cursor:</strong> open Settings, go to Models, add an OpenAI API key, then set the OpenAI base URL override.</>,
                  <><strong className="font-semibold text-foreground">VS Code (Cline, Roo Code, Kilo Code, Continue):</strong> choose the OpenAI-compatible or Anthropic provider, paste the base URL and key, then fetch models.</>,
                  <><strong className="font-semibold text-foreground">Windsurf:</strong> add a custom OpenAI provider and set the base URL.</>,
                  <><strong className="font-semibold text-foreground">JetBrains AI and Zed:</strong> add a custom OpenAI provider or endpoint.</>,
                ],
              },
              {
                term: "CLI & terminal",
                items: [
                  <><strong className="font-semibold text-foreground">Claude Code (Anthropic):</strong> export <code className={codeInline}>ANTHROPIC_BASE_URL</code> and <code className={codeInline}>ANTHROPIC_AUTH_TOKEN</code> before launching.</>,
                  <><strong className="font-semibold text-foreground">Codex CLI (OpenAI):</strong> export <code className={codeInline}>OPENAI_BASE_URL</code> and <code className={codeInline}>OPENAI_API_KEY</code> before launching.</>,
                  <><strong className="font-semibold text-foreground">OpenCode, Aider, Goose:</strong> set the OpenAI-compatible base URL in the tool's provider config.</>,
                  <><strong className="font-semibold text-foreground">curl:</strong> POST to <code className={codeInline}>$BASE_URL/chat/completions</code> with an <code className={codeInline}>Authorization: Bearer</code> header.</>,
                ],
              },
              {
                term: "AI agents",
                items: [
                  <><strong className="font-semibold text-foreground">OpenAI SDKs:</strong> create the client with <code className={codeInline}>baseURL</code> and <code className={codeInline}>apiKey</code>.</>,
                  <><strong className="font-semibold text-foreground">Anthropic SDKs:</strong> create the client with <code className={codeInline}>baseURL</code> and <code className={codeInline}>apiKey</code>.</>,
                  <><strong className="font-semibold text-foreground">LangChain, LlamaIndex, CrewAI, AutoGen:</strong> use their OpenAI-compatible connector and override the base URL.</>,
                  <><strong className="font-semibold text-foreground">MCP hosts and custom agents:</strong> point the model provider at the base URL and use a discovered model ID.</>,
                ],
              },
            ].map((group) => (
              <div key={group.term} className="grid gap-1.5 border-t border-border py-4 first:border-t-0 first:pt-0 sm:grid-cols-[118px_minmax(0,1fr)] sm:gap-4 lg:border-t lg:py-4 lg:first:pt-4">
                <dt className="pt-0.5 text-xs font-medium text-muted-foreground">{group.term}</dt>
                <dd className="min-w-0">
                  <ul className="m-0 max-w-[110ch] list-disc space-y-1.5 pl-4 text-[13px] leading-relaxed text-muted-foreground">
                    {group.items.map((item, index) => <li key={index} className="mb-0">{item}</li>)}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className={railSection} aria-labelledby="docs-env-title">
        <h2 id="docs-env-title" className={railHeading}>Environment variables</h2>
        <div className="mt-4 lg:col-start-2 lg:mt-0">
          <p className={docsCopy}>These names are widely used. Some tools expect <code className={codeInline}>ANTHROPIC_API_KEY</code> instead of <code className={codeInline}>ANTHROPIC_AUTH_TOKEN</code>; either works when the provider accepts a bearer token.</p>
          <div className="mt-4 grid max-w-[640px] gap-4">
            <CopyField label="OpenAI-compatible" value={"OPENAI_BASE_URL=https://<provider-host>/v1\nOPENAI_API_KEY=your-key"} />
            <CopyField label="Anthropic-compatible" value={"ANTHROPIC_BASE_URL=https://<provider-host>\nANTHROPIC_AUTH_TOKEN=your-key"} />
          </div>
        </div>
      </section>

      <section className={railSection} aria-labelledby="docs-ai-title">
        <h2 id="docs-ai-title" className={railHeading}>Give this to your AI</h2>
        <div className="mt-4 lg:col-start-2 lg:mt-0">
          <p className={docsCopy}>Paste this into the AI that is configuring your tool. Fill in the four bracketed values and it will make the changes for you.</p>
          <div className="mt-4 max-w-[640px]"><CopyField label="AI setup instruction" value={aiInstruction} /></div>
        </div>
      </section>

      <section className="mt-6 border-t border-border py-9 lg:grid lg:grid-cols-[minmax(200px,320px)_minmax(0,1fr)] lg:gap-x-16" aria-labelledby="docs-note-title">
        <h2 id="docs-note-title" className={railHeading}>What it works with</h2>
        <div className="mt-4 lg:col-start-2 lg:mt-0">
          <p className={docsCopy}>Most current coding tools speak one of these two protocols. If a tool accepts an OpenAI base URL, an OpenAI-compatible provider works. If it asks for an Anthropic base URL or Anthropic Messages, use an Anthropic-compatible provider.</p>
          <p className={`${docsCopy} mt-3.5`}>When a tool lists models itself, enter the base URL and key first, then use its refresh or fetch action. When it does not, use the model discovery request above and paste a returned ID.</p>
        </div>
      </section>
    </PageShell>
  );
}
