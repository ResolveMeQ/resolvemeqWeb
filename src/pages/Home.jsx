import { Link } from "react-router-dom";
import { FiArrowRight, FiCheck } from "react-icons/fi";
import { PageSeo } from "../seo/PageSeo";
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE } from "../seo/siteDefaults";
import Container from "../components/ui/Container";
import Button from "../components/ui/Button";
import HeroDemo from "../components/home/HeroDemo";
import { trackEvent } from "../utils/analytics";

const JOB_STEPS = [
  { title: "Request", text: "Ticket arrives from Slack, Teams, email, web, or API." },
  { title: "Identify", text: "Normalize the ask into a structured job the system can reason about." },
  { title: "Verify", text: "Match the person in your directory before any directory action." },
  { title: "Authorize", text: "Check the client policy dial: off, supervised, or autonomous." },
  { title: "Act", text: "Execute only what policy allows against the connected directory or workflow." },
  { title: "Confirm", text: "Post-check the directory state. Prefer explicit user confirmation when required." },
  { title: "Log", text: "Append an immutable resolution event with evidence and outcome." },
];

const TRUST = [
  {
    title: "Identity before action",
    text: "Directory actions do not run until the requester is verified against Okta, Google Workspace, or Microsoft 365.",
  },
  {
    title: "Earned autonomy",
    text: "Each client and action type has a dial: off, supervised, or autonomous. You move the dial. Failure rates can demote autonomy.",
  },
  {
    title: "Verified resolutions",
    text: "Closes require confirmation. Explicit user confirmation and confirmation-by-silence are reported separately.",
  },
  {
    title: "Append-only ledger",
    text: "Every decision, action, and post-check lands in a resolution ledger your MSP can audit.",
  },
];

const INTEGRATIONS = [
  { name: "Slack", status: "live" },
  { name: "Microsoft Teams", status: "live" },
  { name: "Okta", status: "live" },
  { name: "Google Workspace", status: "live" },
  { name: "Microsoft 365", status: "live" },
  { name: "ConnectWise Manage", status: "live" },
  { name: "Jira", status: "live" },
  { name: "Autotask", status: "coming" },
  { name: "HaloPSA", status: "coming" },
  { name: "NinjaOne", status: "coming" },
];

const FAQ = [
  {
    q: "What will ResolveMeQ not do automatically?",
    a: "Anything outside the action policy for that client. Off means no execution. Supervised means a human gate. Broad destructive changes stay human-owned.",
  },
  {
    q: "What still needs human approval?",
    a: "Depends on the dial you set per action type. MFA resets, unlocks, and onboarding steps can move from supervised to autonomous as you gain confidence.",
  },
  {
    q: "Where does data live?",
    a: "Tickets, policies, and the resolution ledger live in your ResolveMeQ workspace. Directory credentials are stored for connector use. Ask us about region and retention during a pilot.",
  },
  {
    q: "How do I turn autonomy off?",
    a: "Set the client or action dial to Off. Kill switches and demotion on elevated failure rates are part of the trust model. Details are on the Security page.",
  },
];

export default function Home() {
  return (
    <main>
      <PageSeo title={DEFAULT_TITLE} description={DEFAULT_DESCRIPTION} path="/" />

      {/* 1. Hero */}
      <section className="border-b border-line">
        <Container className="grid items-center gap-12 py-16 lg:grid-cols-12 lg:gap-10 lg:py-24">
          <div className="lg:col-span-5">
            <p className="type-eyebrow mb-4">For managed service providers</p>
            <h1 className="type-display">
              An autonomous IT technician for MSPs. It does the work, proves it worked, and logs
              everything.
            </h1>
            <p className="type-lede mt-6 max-w-xl">
              Password resets, MFA resets, account unlocks, onboarding and offboarding. Identity
              checked first. Autonomy earned per client. Every resolution verified.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button
                to="/pilot"
                onClick={() => trackEvent("cta_pilot", { placement: "hero" })}
              >
                Run a free replay on your tickets
                <FiArrowRight className="h-4 w-4" aria-hidden />
              </Button>
              <Button to="/how-it-works" variant="secondary">
                See how it works
              </Button>
            </div>
          </div>
          <div className="lg:col-span-7">
            <HeroDemo />
          </div>
        </Container>
      </section>

      {/* 2. Problem */}
      <section className="border-b border-line bg-white/40 dark:bg-white/[0.02]">
        <Container className="grid gap-10 py-20 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="type-eyebrow mb-3">The L1 grind</p>
            <h2 className="type-section">Routine identity tickets still burn technician time</h2>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="type-lede">
              After-hours unlocks. MFA loops. New-hire account setup. The work is repetitive, policy
              sensitive, and easy to get wrong when a human is tired. ResolveMeQ takes the jobs your
              dial allows, verifies the person, and leaves an audit trail your clients can trust.
            </p>
            <p className="type-body mt-4">
              No invented savings percentages. No fake customer counts. If a replay on your tickets
              does not show clear handleable volume, you should not buy.
            </p>
          </div>
        </Container>
      </section>

      {/* 3. How a job runs */}
      <section className="border-b border-line">
        <Container className="py-20">
          <div className="max-w-2xl">
            <p className="type-eyebrow mb-3">Job path</p>
            <h2 className="type-section">How a job runs</h2>
            <p className="type-lede mt-4">
              One path from request to ledger. Same sequence whether the dial is supervised or
              autonomous.
            </p>
          </div>
          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {JOB_STEPS.map((step, i) => (
              <li key={step.title} className="panel p-5">
                <span className="font-mono text-xs text-brand">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 font-sans text-base font-semibold text-ink">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-8">
            <Link to="/how-it-works" className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline">
              Full walkthrough
              <FiArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </Container>
      </section>

      {/* 4. Trust layer */}
      <section className="border-b border-line bg-surface-dark text-on-dark">
        <Container className="py-20">
          <div className="max-w-2xl">
            <p className="mb-3 font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-soft">
              Trust layer
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-on-dark">
              Trust is the product
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-white/65">
              The model is simple. Verify who is asking. Honor the autonomy dial. Confirm the
              result. Write the ledger.
            </p>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {TRUST.map((item) => (
              <article
                key={item.title}
                className="rounded-xl border border-white/10 bg-white/[0.03] p-6"
              >
                <h3 className="font-sans text-lg font-semibold text-on-dark">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/65">{item.text}</p>
              </article>
            ))}
          </div>
          <div className="mt-10">
            <Button to="/security" variant="secondary" className="border-white/20 bg-transparent text-on-dark hover:bg-white/5">
              Security and trust
            </Button>
          </div>
        </Container>
      </section>

      {/* Autonomy dial sample */}
      <section className="border-b border-line">
        <Container className="grid items-center gap-10 py-20 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="type-eyebrow mb-3">Earned autonomy</p>
            <h2 className="type-section">A dial per client and action type</h2>
            <p className="type-lede mt-4">
              Start supervised. Promote actions that stay clean. Demote when post-checks fail. You
              stay in control of what the technician is allowed to finish alone.
            </p>
          </div>
          <div className="panel lg:col-span-7 p-5 sm:p-6">
            <div className="mb-4 flex items-center justify-between gap-3">
              <h3 className="font-sans text-sm font-semibold text-ink">Client workspace · Acme Retail</h3>
              <span className="sample-badge">Sample data</span>
            </div>
            <ul className="divide-y divide-line">
              {[
                { action: "password.reset", mode: "Autonomous", note: "92 handled / 0 demotions" },
                { action: "mfa.reset", mode: "Supervised", note: "41 handled / 2 human denies" },
                { action: "account.unlock", mode: "Autonomous", note: "67 handled / 0 demotions" },
                { action: "offboarding.revoke", mode: "Off", note: "Human only" },
              ].map((row) => (
                <li key={row.action} className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between">
                  <span className="font-mono text-sm text-ink">{row.action}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-muted">{row.note}</span>
                    <span className="rounded-md border border-line px-2 py-1 text-xs font-semibold text-ink">
                      {row.mode}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* 5. MSP operations */}
      <section className="border-b border-line bg-white/40 dark:bg-white/[0.02]">
        <Container className="py-20">
          <div className="max-w-2xl">
            <p className="type-eyebrow mb-3">MSP operations</p>
            <h2 className="type-section">Multi-client workspaces with PSA sync and clean handoff</h2>
            <p className="type-lede mt-4">
              Parent MSP account. Isolated client workspaces. ConnectWise Manage sync for tickets
              you already track. Escalation carries context and SLA expectations to your humans.
            </p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              {
                title: "MSP hub",
                text: "Operate multiple clients without mixing ledgers, policies, or directories.",
              },
              {
                title: "PSA sync",
                text: "ConnectWise Manage today. Autotask and HaloPSA are on the roadmap.",
              },
              {
                title: "Escalation",
                text: "When policy says stop, a technician gets the trail: what was tried and why.",
              },
            ].map((card) => (
              <article key={card.title} className="panel p-6">
                <h3 className="font-semibold text-ink">{card.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{card.text}</p>
              </article>
            ))}
          </div>
          <div className="mt-8">
            <Link to="/for-msps" className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline">
              Built for MSP desks
              <FiArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </Container>
      </section>

      {/* 6. Integrations */}
      <section className="border-b border-line">
        <Container className="py-20">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <p className="type-eyebrow mb-3">Integrations</p>
              <h2 className="type-section">Chat, identity, PSA, and ticketing</h2>
            </div>
            <Link to="/integrations" className="text-sm font-semibold text-brand hover:underline">
              Integration details
            </Link>
          </div>
          <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {INTEGRATIONS.map((item) => (
              <li
                key={item.name}
                className="panel flex flex-col gap-2 px-4 py-4"
              >
                <span className="text-sm font-semibold text-ink">{item.name}</span>
                <span
                  className={`w-fit rounded-md px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                    item.status === "live"
                      ? "bg-success/10 text-success"
                      : "bg-warning/10 text-warning"
                  }`}
                >
                  {item.status === "live" ? "Live" : "Coming"}
                </span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* 7. Pilot */}
      <section className="border-b border-line bg-white/40 dark:bg-white/[0.02]">
        <Container className="grid gap-10 py-20 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="type-eyebrow mb-3">Pilot</p>
            <h2 className="type-section">What we ask. What you get back.</h2>
            <p className="type-lede mt-4">
              Send a slice of historical tickets. We run them through ResolveMeQ in simulation and
              return a replay report: what would have been handled, what needed a human, and where
              policy would have stopped the agent.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "No production changes required for the replay",
                "Sample outputs clearly labeled",
                "Honest view of fit before any commercial talk",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-ink">
                  <FiCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="panel lg:col-span-5 lg:col-start-8 p-6">
            <h3 className="font-semibold text-ink">Replay report</h3>
            <p className="mt-2 text-sm text-muted">Illustrative layout. Not your data.</p>
            <div className="mt-5 space-y-3 font-mono text-xs">
              <div className="flex justify-between border-b border-line pb-2">
                <span>Tickets reviewed</span>
                <span>250</span>
              </div>
              <div className="flex justify-between border-b border-line pb-2">
                <span>Handleable under policy</span>
                <span>138</span>
              </div>
              <div className="flex justify-between border-b border-line pb-2">
                <span>Needs human</span>
                <span>91</span>
              </div>
              <div className="flex justify-between">
                <span>Blocked by dial = Off</span>
                <span>21</span>
              </div>
            </div>
            <span className="sample-badge mt-4">Sample data</span>
            <Button
              to="/pilot"
              className="mt-6 w-full"
              onClick={() => trackEvent("cta_pilot", { placement: "home_pilot" })}
            >
              Request a free ticket replay
            </Button>
          </div>
        </Container>
      </section>

      {/* 8. FAQ */}
      <section id="faq" className="scroll-mt-24 border-b border-line">
        <Container className="py-20">
          <div className="max-w-2xl">
            <p className="type-eyebrow mb-3">FAQ</p>
            <h2 className="type-section">Straight answers</h2>
          </div>
          <div className="mt-10 divide-y divide-line border-y border-line">
            {FAQ.map((item) => (
              <details key={item.q} className="group py-5">
                <summary className="cursor-pointer list-none font-sans text-base font-semibold text-ink marker:content-none">
                  <span className="flex items-center justify-between gap-4">
                    {item.q}
                    <span className="text-muted transition group-open:rotate-45">+</span>
                  </span>
                </summary>
                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted">{item.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      {/* 9. Closing CTA */}
      <section className="bg-surface-dark">
        <Container className="py-20 text-center">
          <h2 className="font-display text-3xl font-medium tracking-tight text-on-dark sm:text-4xl">
            Ready to see what ResolveMeQ would handle?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-white/65">
            Run a free replay on your tickets. No invented metrics. Just a clear report.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button
              to="/pilot"
              onClick={() => trackEvent("cta_pilot", { placement: "home_close" })}
            >
              Run a free replay on your tickets
            </Button>
            <Button
              to="/how-it-works"
              variant="secondary"
              className="border-white/20 bg-transparent text-on-dark hover:bg-white/5"
            >
              See how it works
            </Button>
          </div>
        </Container>
      </section>
    </main>
  );
}
